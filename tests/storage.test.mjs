import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const window = {};
runInNewContext(readFileSync(new URL('../storage.js', import.meta.url), 'utf8'), {window});
const store = window.StudyStorage;
const memory = (entries = {}) => {
  const map = new Map(Object.entries(entries));
  return {getItem:key=>map.has(key)?map.get(key):null,setItem:(key,value)=>map.set(key,value),map};
};

test('V1 migration resets completion and preserves history, notes and theme', () => {
  const legacy = {done:{'1.1.1':'2026-12-01T00:00:00Z'},logs:[{kind:'study',id:'1.1',at:'2026-12-01T00:00:00Z',note:'memo',minutes:30},{kind:'check',id:'1.1.1',at:'2026-12-01T00:00:00Z'}],drafts:{'1.1':'draft'},theme:'dark'};
  const storage = memory({[store.LEGACY_KEY]:JSON.stringify(legacy)});
  const result = store.load(storage);
  assert.equal(result.migrated,true);
  assert.equal(Object.keys(result.state.done).length,0);
  assert.equal(result.state.logs.length,2);
  assert.equal(result.state.drafts['1.1'],'draft');
  assert.equal(result.state.theme,'dark');
  assert.ok(storage.getItem(store.LEGACY_KEY));
  assert.equal(JSON.parse(storage.getItem(store.KEY)).schemaVersion,2);
});

test('V2 round trip retains completion and unknown IDs', () => {
  const state=store.empty();
  state.done['1.1.1']='2026-12-01T00:00:00Z';
  state.levels['1.1.1']=3;
  state.logs.push({kind:'study',id:'future-topic',at:'2026-12-01T00:00:00Z',minutes:20,note:'keep'});
  const storage=memory();
  store.save(storage,state);
  const loaded=store.load(storage).state;
  assert.equal(loaded.done['1.1.1'],state.done['1.1.1']);
  assert.equal(loaded.levels['1.1.1'],3);
  assert.equal(loaded.logs[0].id,'future-topic');
});

test('invalid saved data is not overwritten', () => {
  const storage=memory({[store.KEY]:'{broken'});
  assert.throws(()=>store.load(storage));
  assert.equal(storage.getItem(store.KEY),'{broken');
  assert.throws(()=>store.importBackup({schemaVersion:3,done:{},logs:[],drafts:{},levels:{}}));
});
