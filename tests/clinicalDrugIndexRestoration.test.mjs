import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {clinicalDrugGroupProfileIds} from '../src/clinicalDrugIndexGroups.js';
import {getClinicalSubgroups} from '../src/clinicalDrugSubgroups.js';
import {readFileSync} from 'node:fs';

const GROUPS=[
 'antibiotic','antipyretic','analgesic','antiinflammatory','antifungal','antiviral',
 'antidepressant','antipsychotic','anxiolytic','antiepileptic','anthelmintic',
 'antiprotozoal','antihistamine','respiratory','antihypertensive','diuretic',
 'cardiac','anticoagulant','lipid','antidiabetic','gastro','corticosteroid',
 'hormone','dermatology','vitamin','urology','obgyn','anesthetic','oncology',
 'vaccines','antigout'
].map(id=>({id,terms:[]}));

test('restored index maps every current drug profile to at least one therapeutic category',()=>{
 assert.equal(CLINICAL_DRUG_PROFILES.length,81);
 const mapped=new Set(GROUPS.flatMap(g=>clinicalDrugGroupProfileIds(g.id,GROUPS,CLINICAL_DRUG_PROFILES,getClinicalSubgroups)));
 const missing=CLINICAL_DRUG_PROFILES.filter(p=>!mapped.has(p.id)).map(p=>p.id);
 assert.deepEqual(missing,[]);
});

test('restored index keeps independent category cards, advanced search and full drug monographs',()=>{
 const source=readFileSync(new URL('../src/ClinicalDrugIndex.jsx',import.meta.url),'utf8');
 for(const token of ['cdiGroupGrid','Advanced filters','آلية العمل','الاستطبابات','موانع الاستعمال','التداخلات الدوائية','cdiModal']) assert.ok(source.includes(token),'Missing index feature: '+token);
});

test('antibiotic and antidepressant subgroup navigation remains connected to available profiles',()=>{
 for(const id of ['penicillins','cephalosporins','macrolides','tetracyclines']) assert.ok(getClinicalSubgroups('antibiotic').some(s=>s.id===id));
 assert.ok(getClinicalSubgroups('antidepressant').length>0);
});
