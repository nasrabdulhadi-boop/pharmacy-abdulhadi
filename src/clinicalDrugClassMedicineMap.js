import {getClinicalSubgroups} from './clinicalDrugSubgroups.js';

const CLASS_SUBGROUPS = {
 cephalosporins:['cephalosporins','cephamycins'],
 sulfonamides:['folate-antagonists'],
 tetracyclines:['tetracyclines','glycylcyclines'],
 'analgesic-antipyretic-paracetamol':['central-analgesic'],
 'nsaid-nonselective':['propionic-acids','acetic-acids','oxicams','fenamates','salicylates','other-traditional-nsaids'],
 'cox2-selective':['cox2-selective']
};

export function getClinicalClassDrugIds(classId, category) {
 if (!classId) return [];
 const source = category === 'antibiotic' ? 'antibiotic' :
  category === 'antidepressant' ? 'antidepressant' :
  classId === 'analgesic-antipyretic-paracetamol' ? 'antipyretic' :
  classId === 'nsaid-nonselective' ? 'antiinflammatory' : null;
 if (source) {
  const subgroupIds = CLASS_SUBGROUPS[classId] || [classId];
  return [...new Set(subgroupIds.flatMap(id => getClinicalSubgroups(source).find(group => group.id === id)?.drugIds || []))];
 }
 return [];
}
