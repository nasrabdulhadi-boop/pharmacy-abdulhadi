import test from 'node:test';
import assert from 'node:assert/strict';
import {getClinicalClassDrugIds} from '../src/clinicalDrugClassMedicineMap.js';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {CLINICAL_DRUG_CLASSES} from '../src/clinicalDrugClassesData.js';

test('every medicine in populated antibiotic subgroups is reachable from its matching class card',()=>{
 const ids=new Set(CLINICAL_DRUG_PROFILES.map(profile=>profile.id));
 for(const group of CLINICAL_DRUG_CLASSES.filter(item=>item.category==='antibiotic')){
  for(const id of getClinicalClassDrugIds(group.id,group.category)) assert.ok(ids.has(id),group.id+' links missing profile '+id);
 }
});

test('sulfonamide class opens the trimethoprim-sulfamethoxazole medicine profile',()=>{
 assert.deepEqual(getClinicalClassDrugIds('sulfonamides','antibiotic'),['trimethoprim-sulfamethoxazole','sulfadiazine']);
});

test('all currently populated antibiotic monographs are reachable through exactly one subgroup',()=>{
 const antibiotics=CLINICAL_DRUG_PROFILES.filter(profile=>profile.category==='antibiotic').map(profile=>profile.id);
 const reachable=CLINICAL_DRUG_CLASSES.filter(group=>group.category==='antibiotic').flatMap(group=>getClinicalClassDrugIds(group.id,group.category));
 assert.equal(new Set(reachable).size,reachable.length,'a medicine is duplicated across antibiotic class navigation');
 assert.deepEqual([...reachable].sort(),[...antibiotics].sort());
});

test('non-antibiotic analgesic, anti-inflammatory and antidepressant classes open matching profiles',()=>{
 const ids=new Set(CLINICAL_DRUG_PROFILES.map(profile=>profile.id));
 const analgesic=CLINICAL_DRUG_CLASSES.find(group=>group.id==='analgesic-antipyretic-paracetamol');
 const antiinflammatory=CLINICAL_DRUG_CLASSES.find(group=>group.id==='nsaid-nonselective');
 const cox2=CLINICAL_DRUG_CLASSES.find(group=>group.id==='cox2-selective');
 const ssri=CLINICAL_DRUG_CLASSES.find(group=>group.id==='ssri');
 const snri=CLINICAL_DRUG_CLASSES.find(group=>group.id==='snri');
 assert.ok(analgesic);assert.ok(antiinflammatory);assert.ok(cox2);assert.ok(ssri);assert.ok(snri);
 for(const group of [analgesic,antiinflammatory,cox2,ssri,snri]) for(const id of getClinicalClassDrugIds(group.id,group.category)) assert.ok(ids.has(id),group.id+' links missing profile '+id);
 assert.ok(getClinicalClassDrugIds('analgesic-antipyretic-paracetamol','analgesic').includes('paracetamol'));
 assert.ok(getClinicalClassDrugIds('nsaid-nonselective','antiinflammatory').includes('ibuprofen'));
 assert.ok(!getClinicalClassDrugIds('nsaid-nonselective','antiinflammatory').includes('celecoxib'));
 assert.deepEqual(getClinicalClassDrugIds('cox2-selective','antiinflammatory'),['celecoxib','etoricoxib','parecoxib']);
 assert.deepEqual(getClinicalClassDrugIds('ssri','antidepressant'),['sertraline','fluoxetine','escitalopram','paroxetine','citalopram','fluvoxamine']);
 assert.deepEqual(getClinicalClassDrugIds('snri','antidepressant'),['venlafaxine','duloxetine','desvenlafaxine','milnacipran']);
});

test('carbapenem, aminoglycoside and glycopeptide classes expose their new monographs',()=>{
 assert.deepEqual(getClinicalClassDrugIds('carbapenems','antibiotic'),['meropenem','imipenem-cilastatin','ertapenem','meropenem-vaborbactam']);
 assert.deepEqual(getClinicalClassDrugIds('aminoglycosides','antibiotic'),['gentamicin','amikacin','tobramycin','streptomycin','neomycin','netilmicin']);
 assert.deepEqual(getClinicalClassDrugIds('glycopeptides','antibiotic'),['vancomycin','teicoplanin','dalbavancin','oritavancin']);
 assert.ok(getClinicalClassDrugIds('fluoroquinolones','antibiotic').includes('delafloxacin'));
 assert.ok(getClinicalClassDrugIds('rifamycins','antibiotic').includes('rifapentine'));
});

test('all major antibiotic families expose their added individual medicine profiles',()=>{
 assert.deepEqual(getClinicalClassDrugIds('fluoroquinolones','antibiotic'),['ciprofloxacin','levofloxacin','moxifloxacin','ofloxacin','norfloxacin','gatifloxacin','sparfloxacin','delafloxacin']);
 assert.deepEqual(getClinicalClassDrugIds('rifamycins','antibiotic'),['rifampin','rifaximin','rifabutin','rifapentine']);
 assert.deepEqual(getClinicalClassDrugIds('monobactams','antibiotic'),['aztreonam']);
 assert.deepEqual(getClinicalClassDrugIds('polymyxins','antibiotic'),['colistin','polymyxin-b']);
 assert.deepEqual(getClinicalClassDrugIds('lipopeptides','antibiotic'),['daptomycin']);
 assert.deepEqual(getClinicalClassDrugIds('phosphonic-acids','antibiotic'),['fosfomycin']);
 assert.deepEqual(getClinicalClassDrugIds('amphenicols','antibiotic'),['chloramphenicol']);
 assert.ok(getClinicalClassDrugIds('aminoglycosides','antibiotic').includes('amikacin'));
 assert.ok(getClinicalClassDrugIds('glycopeptides','antibiotic').includes('teicoplanin'));
});
test('cephamycins are separately classified while remaining reachable from cephalosporins',()=>{
 assert.deepEqual(getClinicalClassDrugIds('cephamycins','antibiotic'),['cefoxitin','cefotetan']);
 assert.deepEqual(getClinicalClassDrugIds('cephalosporins','antibiotic'),['cephalexin','cefuroxime','cefixime','cefazolin','cefaclor','cefpodoxime','ceftriaxone','cefotaxime','ceftazidime','cefepime','cefdinir','ceftaroline','cefadroxil','cephradine','cefprozil','cefpirome','cefoperazone-sulbactam','ceftriaxone-sulbactam','cefiderocol','ceftolozane-tazobactam','cefoxitin','cefotetan']);
});
test('all antibiotic class cards have at least one linked monograph and unique class identifiers',()=>{
 const groups=CLINICAL_DRUG_CLASSES.filter(group=>group.category==='antibiotic');
 const ids=groups.map(group=>group.id);
 assert.equal(new Set(ids).size,ids.length,'duplicate antibiotic class identifier');
 for(const group of groups) assert.ok(getClinicalClassDrugIds(group.id,group.category).length>0,group.id+' has no linked subgroup medicines');
});

test('additional beta-lactam, macrolide and specialist antibiotic monographs are linked to their groups',()=>{
 const checks=[
  ['penicillins',['cloxacillin','nafcillin']],
  ['cephalosporins',['cefdinir','ceftaroline','cefadroxil','cephradine','cefprozil','cefpirome']],
  ['carbapenems',['ertapenem']],
  ['aminoglycosides',['tobramycin','streptomycin']],
  ['macrolides',['roxithromycin']],
  ['fluoroquinolones',['norfloxacin','gatifloxacin','sparfloxacin','delafloxacin']],
  ['rifamycins',['rifabutin']],
  ['polymyxins',['polymyxin-b']],
  ['nitroimidazoles',['tinidazole']],
  ['oxazolidinones',['tedizolid']]
 ];
 for(const [group,ids] of checks) for(const id of ids) assert.ok(getClinicalClassDrugIds(group,'antibiotic').includes(id),group+' missing '+id);
});

test('new Syrian-market antibiotic monographs are individually reachable and carry source and formulation cautions',()=>{
 const profiles=CLINICAL_DRUG_PROFILES.filter(profile=>['cefadroxil','cephradine','cefprozil','cefpirome','gatifloxacin','sparfloxacin','cefoperazone-sulbactam','ceftriaxone-sulbactam','lincomycin','spiramycin'].includes(profile.id));
 assert.equal(profiles.length,10);
 for(const profile of profiles){
  assert.ok(profile.nameAr && profile.nameEn,profile.id+' missing bilingual name');
  assert.ok(profile.generic,profile.id+' missing generic ingredient');
  assert.ok(profile.doseNoteAr && profile.doseNoteEn,profile.id+' missing dose safety note');
  assert.ok(Array.isArray(profile.sources) && profile.sources.length>0,profile.id+' missing source');
 }
 assert.ok(profiles.find(profile=>profile.id==='gatifloxacin').counselingAr.some(note=>note.includes('عينياً')));
 const ceftriaxoneCombo=profiles.find(profile=>profile.id==='ceftriaxone-sulbactam');
 assert.deepEqual(ceftriaxoneCombo.ingredients,['Ceftriaxone','Sulbactam']);
 assert.ok(ceftriaxoneCombo.doseNoteAr.includes('لا توجد جرعة موحدة'));
});

test('lincomycin and spiramycin remain independently searchable by active ingredient',()=>{
 assert.ok(getClinicalClassDrugIds('lincosamides','antibiotic').includes('lincomycin'));
 assert.ok(getClinicalClassDrugIds('macrolides','antibiotic').includes('spiramycin'));
 const lincomycin=CLINICAL_DRUG_PROFILES.find(profile=>profile.id==='lincomycin');
 const spiramycin=CLINICAL_DRUG_PROFILES.find(profile=>profile.id==='spiramycin');
 assert.equal(lincomycin.generic,'Lincomycin');
 assert.equal(spiramycin.generic,'Spiramycin');
 assert.ok(spiramycin.doseNoteAr.includes('لا توجد جرعة موحدة'));
});

test('expanded NSAID class navigation exposes each chemical subgroup without duplicate profiles',()=>{
 const expected={
  'propionic-acids':['ibuprofen','naproxen','ketoprofen','dexketoprofen','flurbiprofen','fenoprofen','oxaprozin'],
  'acetic-acids':['diclofenac','indomethacin','ketorolac','sulindac','aceclofenac','tolmetin'],
  oxicams:['meloxicam','piroxicam','tenoxicam','lornoxicam'],
  fenamates:['mefenamic-acid'],
  salicylates:['aspirin','diflunisal'],
  'other-traditional-nsaids':['etodolac','nabumetone','nimesulide']
 };
 for(const [subgroup,ids] of Object.entries(expected)){
  assert.deepEqual(getClinicalClassDrugIds(subgroup,'antiinflammatory'),ids);
 }
 const traditional=getClinicalClassDrugIds('nsaid-nonselective','antiinflammatory');
 assert.equal(new Set(traditional).size,traditional.length);
 assert.equal(traditional.length,23);
 assert.ok(!traditional.includes('celecoxib'));
 assert.deepEqual(getClinicalClassDrugIds('cox2-selective','antiinflammatory'),['celecoxib','etoricoxib','parecoxib']);
});
test('all supplemental NSAID profiles are reachable and include formulation-specific safety notes',()=>{
 const ids=['ketoprofen','ketorolac','aspirin','piroxicam','tenoxicam','lornoxicam','mefenamic-acid','etodolac','sulindac','nabumetone','nimesulide','flurbiprofen','etoricoxib','parecoxib','dexketoprofen','aceclofenac','fenoprofen','oxaprozin','tolmetin','diflunisal'];
 const profiles=CLINICAL_DRUG_PROFILES.filter(profile=>ids.includes(profile.id));
 assert.equal(profiles.length,ids.length);
 for(const profile of profiles){
  assert.equal(profile.category,'antiinflammatory',profile.id);
  assert.ok(profile.nameAr && profile.nameEn && profile.generic,profile.id+' missing bilingual identity');
  assert.ok(profile.mechanismAr && profile.mechanismEn,profile.id+' missing mechanism');
  assert.ok(profile.contraindicationsAr?.length && profile.contraindicationsEn?.length,profile.id+' missing contraindications');
  assert.ok(profile.adverseAr?.length && profile.adverseEn?.length,profile.id+' missing adverse effects');
  assert.ok(profile.doseNoteAr && profile.doseNoteEn,profile.id+' missing dose safety note');
  assert.ok(profile.sources?.length,profile.id+' missing source');
 }
 assert.ok(profiles.find(profile=>profile.id==='ketorolac').counselingAr.some(note=>note.includes('5 أيام')));
 assert.ok(profiles.find(profile=>profile.id==='nimesulide').counselingAr.some(note=>note.includes('الترخيص')));
 assert.ok(profiles.find(profile=>profile.id==='parecoxib').counselingAr.some(note=>note.includes('حقني')));
});

test('all 26 NSAID profiles are reachable from exactly one main NSAID class card',()=>{
 const traditional=getClinicalClassDrugIds('nsaid-nonselective','antiinflammatory');
 const cox2=getClinicalClassDrugIds('cox2-selective','antiinflammatory');
 const all=[...traditional,...cox2];
 assert.equal(all.length,26);
 assert.equal(new Set(all).size,26);
 const expected=CLINICAL_DRUG_PROFILES.filter(profile=>profile.category==='antiinflammatory').map(profile=>profile.id);
 expected.push('ibuprofen');
 assert.deepEqual([...all].sort(),[...expected].sort());
});

test('every NSAID profile has a dedicated bilingual clinical-notes section',()=>{
 const ids=['ibuprofen','naproxen','diclofenac','indomethacin','meloxicam','celecoxib','ketoprofen','ketorolac','aspirin','piroxicam','tenoxicam','lornoxicam','mefenamic-acid','etodolac','sulindac','nabumetone','nimesulide','flurbiprofen','etoricoxib','parecoxib','dexketoprofen','aceclofenac','fenoprofen','oxaprozin','tolmetin','diflunisal'];
 const profiles=CLINICAL_DRUG_PROFILES.filter(profile=>ids.includes(profile.id));
 assert.equal(profiles.length,26);
 for(const profile of profiles){
  assert.ok(Array.isArray(profile.clinicalNotesAr) && profile.clinicalNotesAr.length>=2,profile.id+' missing Arabic clinical notes');
  assert.ok(Array.isArray(profile.clinicalNotesEn) && profile.clinicalNotesEn.length>=2,profile.id+' missing English clinical notes');
  assert.ok(profile.clinicalNotesAr.every(note=>typeof note==='string' && note.trim()),profile.id+' has empty Arabic clinical note');
  assert.ok(profile.clinicalNotesEn.every(note=>typeof note==='string' && note.trim()),profile.id+' has empty English clinical note');
 }
 const byId=Object.fromEntries(profiles.map(profile=>[profile.id,profile]));
 assert.ok(byId.ketorolac.clinicalNotesAr.some(note=>note.includes('5 أيام')));
 assert.ok(byId.aspirin.clinicalNotesAr.some(note=>note.includes('مضادة للصفيحات')));
 assert.ok(byId.nimesulide.clinicalNotesAr.some(note=>note.includes('سمية كبدية')));
 assert.ok(byId.parecoxib.clinicalNotesAr.some(note=>note.includes('حقني')));
 assert.ok(byId.etoricoxib.clinicalNotesAr.some(note=>note.includes('COX-2')));
});
