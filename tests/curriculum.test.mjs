import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

test('curriculum baseline and references stay intact', () => {
  const window={};
  runInNewContext(readFileSync(new URL('../curriculum.js',import.meta.url),'utf8'),{window});
  const {parts,resources}=window.CURRICULUM;
  const chapters=parts.flatMap(part=>part.chapters);
  const topics=chapters.flatMap(chapter=>chapter.topics);
  assert.deepEqual([parts.length,chapters.length,topics.length,resources.length],[6,32,64,46]);
  assert.equal(new Set(chapters.map(c=>c.id)).size,chapters.length);
  assert.equal(new Set(topics.map(t=>t.id)).size,topics.length);
  assert.equal(new Set(resources.map(r=>r.id)).size,resources.length);
  const refs=new Set(resources.map(r=>r.id));
  for(const chapter of chapters){
    for(const ref of chapter.refs) assert.ok(refs.has(ref),`${chapter.id} missing resource ${ref}`);
    for(const topic of chapter.topics){
      assert.ok(topic.id.startsWith(`${chapter.id}.`));
      assert.ok(topic.title && topic.detail && topic.keywords.length && topic.questions.length);
    }
  }
});
