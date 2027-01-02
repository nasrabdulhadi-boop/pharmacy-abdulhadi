import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const index=readFileSync(new URL('../src/ClinicalDrugIndex.jsx',import.meta.url),'utf8');
const classes=readFileSync(new URL('../src/ClinicalDrugClasses.jsx',import.meta.url),'utf8');
test('subgroup selection renders a dedicated nested page with a back action and no inline trailing list',()=>{
 assert.match(index,/cdiSubgroupPage/);
 assert.match(index,/Back to subgroups/);
 assert.match(index,/setSubgroup\(null\)/);
 assert.match(index,/clinicalDrugSubgroupProfileIds/);
});
test('class profile exposes the exact linked medicine count and puts medicines before mechanisms',()=>{
 const list=classes.indexOf('<section className="classRelated">');
 const notice=classes.indexOf('<div className="drugClassNotice">');
 const mechanism=classes.indexOf('{t.mechanism}');
 assert.ok(list>=0 && notice>=0 && mechanism>=0);
 assert.ok(list<mechanism,'linked medicines must appear before mechanism details');
 assert.match(classes,/related\.length/);
 assert.ok(index.includes('cdiSubgroupPageHead'));
});

test('category cards and category medicine lists use resolved subgroup profile IDs, and subgroup heading has a defined selection',()=>{
 assert.match(index,/const idsFor=g=>clinicalDrugGroupProfileIds/);
 assert.match(index,/const countFor=g=>idsFor\(g\)\.length/);
 assert.match(index,/const activeSubgroup=subgroup\?/);
 assert.doesNotMatch(index,/g\.terms\.includes\(d\.id\)/);
 assert.match(index,/clinicalDrugSubgroupProfileIds\(group,subgroup/);
});
