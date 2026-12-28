import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
const source=fs.readFileSync(new URL('../src/lib/pastor-phones.ts',import.meta.url),'utf8');
const {pastorPhones}=await import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText).toString('base64'));
test('multiple international numbers remain independent callable links',()=>{
 assert.deepEqual(pastorPhones('+231 77 000 0000 / +225 07 00 00 00 00').map(p=>p.href),['tel:+231770000000','tel:+2250700000000']);
 assert.deepEqual(pastorPhones('00224600000001 00224600000002').map(p=>p.href),['tel:+224600000001','tel:+224600000002']);
 assert.deepEqual(pastorPhones(undefined),[]);
 assert.deepEqual(pastorPhones('+123+4567890'),[]);
});
