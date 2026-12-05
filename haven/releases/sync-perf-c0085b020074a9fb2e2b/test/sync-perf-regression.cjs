'use strict';

const assert = require('node:assert/strict');
const {setTimeout: delay} = require('node:timers/promises');
const {startFakeDiscord,GUILD_ID,TEXT_ID}=require('./fakeDiscord');
const {createRecovery}=require('../src/ferry-recovery');
const {createPinSync}=require('../src/ferry-pins');
const {indexLegacyStickers}=require('../src/ferry-media');
const db=require('../src/database').initDatabase();

function snowflake(ms=Date.now()) { return String(BigInt(ms - 1420070400000) << 22n); }
async function until(fn, timeout=6000) {
  const end=Date.now()+timeout;
  do { const value=fn(); if(value)return value; await delay(25); } while(Date.now()<end);
  assert.fail('Timed out waiting for fixture state');
}

const addChannel=db.prepare('INSERT INTO channels(name,code) VALUES (?,?)');
const channel=Number(addChannel.run('Fixture','sync-perf-fixture').lastInsertRowid);
const user=Number(db.prepare("INSERT INTO users (username,password_hash) VALUES ('sync_fixture','unused')").run().lastInsertRowid);
db.prepare("INSERT INTO ferry_links(channel_id,guild_id,discord_channel_id,direction,out_mode) VALUES (?,?,?,'both','all')").run(channel,GUILD_ID,TEXT_ID);
const link=db.prepare('SELECT * FROM ferry_links WHERE channel_id=?').get(channel);
const insertLocal=(content,discord=null)=>Number((discord
  ? db.prepare('INSERT INTO messages(channel_id,content,is_webhook,discord_message_id) VALUES (?,?,1,?)').run(channel,content,discord)
  : db.prepare('INSERT INTO messages(channel_id,user_id,content) VALUES (?,?,?)').run(channel,user,content)).lastInsertRowid);
const pair=(id,remote,author=null)=>db.prepare("INSERT INTO ferry_message_map(haven_message_id,discord_message_id,discord_channel_id,discord_author_id) VALUES (?,?,?,?)").run(id,remote,TEXT_ID,author);
const existing=snowflake(Date.now()-10000), found=insertLocal('before restart',existing), actor=snowflake(Date.now()-200000);
pair(found,existing,actor);
const pinned=db.prepare('SELECT * FROM pinned_messages WHERE message_id=?');

async function run() {
  let remotePins=new Set([existing]);
  const pinEvents=[];
  db.prepare('INSERT INTO pinned_messages(message_id,channel_id,pinned_by) VALUES (?,?,?)').run(found,channel,user);
  const pins=createPinSync({db,io:{to:()=>({emit:(...args)=>pinEvents.push(args)})},enqueue:(_,job)=>Promise.resolve().then(job),
    request:async(method,url)=>{
      if(method==='GET') return {items:[...remotePins].map(id=>({message:{id}})),has_more:false};
      const id=url.split('/').at(-1);
      if(method==='PUT')remotePins.add(id);
      if(method==='DELETE')remotePins.delete(id);
    }
  });
  assert.equal(pinned.get(found).pinned_by,user);
  remotePins.clear();
  pins.schedule(TEXT_ID,GUILD_ID);
  await until(()=>pinEvents.some(([name])=>name==='message-unpinned'));
  remotePins.add(existing);
  pins.schedule(TEXT_ID,GUILD_ID);
  await until(()=>pinned.get(found));
  assert.equal(pinned.get(found).pinned_by,null);
  db.prepare('DELETE FROM pinned_messages WHERE message_id=?').run(found);
  await pins.push(found,false);
  assert.equal(remotePins.has(existing),false);
  pins.stop();

  const received=[], edits=[], deleted=[];
  const lost=snowflake(Date.now()-9000), lostHaven=insertLocal('will be deleted');
  pair(lostHaven,lost);
  const unknown=Object.assign(new Error('Unknown Message'),{status:404,discordCode:10008});
  let protection=false;
  let additional=null;
  const recovery=createRecovery({db,supportsHistory:()=>true,onNew:m=>received.push(m.id),onEdit:m=>edits.push(m.id),
    onDeleted:m=>deleted.push(m.id),onPins:()=>{},
    request:async(_method,path)=>{
      if(path.includes('?limit='))return [{id:existing,channel_id:TEXT_ID,edited_timestamp:new Date().toISOString()},...(additional?[{id:additional,channel_id:TEXT_ID}]:[])];
      if(path.endsWith('/'+lost))throw protection ? Object.assign(new Error('Missing Access'),{status:403}) : unknown;
      return {};
    }
  });
  recovery.schedule();
  await until(()=>edits.length===1 && deleted.length===1);
  assert.deepEqual(deleted,[lost]);
  assert.deepEqual(received,[]);
  protection=true;
  additional=snowflake();
  recovery.schedule();
  await until(()=>received.length===1);
  assert.deepEqual(received,[additional]);
  assert.deepEqual(deleted,[lost]);
  recovery.stop();

  db.prepare("INSERT INTO stickers(name,pack_name,filename) VALUES ('fixture','Fixture','legacy.png')").run();
  assert.equal(await indexLegacyStickers(db,{head:async rel=>rel==='stickers/legacy.png'?{size:70}:null}),1);
  assert.equal(await indexLegacyStickers(db,{head:async()=>({size:70})}),0);

  const fake=await startFakeDiscord(37994);
  process.env.NODE_ENV='test';
  process.env.FERRY_TEST_DISCORD_API='http://127.0.0.1:37994';
  process.env.FERRY_TEST_DISCORD_GATEWAY='ws://127.0.0.1:37994';
  const ferry=require('../src/ferry');
  const st=db.prepare("INSERT INTO server_settings(key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value");
  st.run('ferry_enabled','1'); st.run('ferry_bot_token','fixture-local-token');
  let seenSilent;
  try {
    ferry.initFerry({db,insertHavenMessage:({content,discordMessageId,silent})=>{
      seenSilent=silent;
      return insertLocal(content,discordMessageId);
    },editHavenMessage:({havenMessageId,content})=>db.prepare('UPDATE messages SET content=? WHERE id=?').run(content,havenMessageId)});
    await until(()=>ferry.getFerryState().connected);
    const msg={id:existing,guild_id:GUILD_ID,channel_id:TEXT_ID,content:'edit after restart',attachments:[],type:0,author:{id:actor,username:'fixture'}};
    fake.dispatch('MESSAGE_UPDATE',msg);
    await until(()=>db.prepare('SELECT content FROM messages WHERE id=?').get(found).content===msg.content);
    fake.dispatch('MESSAGE_CREATE',{...msg,id:snowflake(),flags:4096,content:'quiet inbound'});
    await until(()=>seenSilent===true);
    await ferry.sendToDiscord(link,{username:'fixture',content:'quiet outbound',sender:{id:user},silent:true});
    assert.equal(fake.executions.at(-1).body.flags,4096);
    assert.deepEqual(fake.executions.at(-1).body.allowed_mentions,{parse:[]});
    console.log('Ferry replay, persisted edit targets, pin migration and directions, legacy PNG index, and silent flags passed');
  } finally {ferry.stopFerry(); await fake.close();}
}

run().then(()=>process.exit(0),err=>{console.error(err);process.exit(1);});
