import test from 'node:test';import assert from 'node:assert/strict';import {MemoryStore} from '../src/store.js';
test('seed contains cross-platform audience debt',()=>{const s=new MemoryStore();assert.ok(s.loops.length>=3);assert.ok(new Set(s.loops.map(x=>x.platform)).size>=2)});test('stats reflect lifecycle',()=>{const s=new MemoryStore();const before=s.stats();assert.ok(before.open>=1);});
