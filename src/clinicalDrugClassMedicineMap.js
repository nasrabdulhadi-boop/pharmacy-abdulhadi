import {getClinicalSubgroups} from './clinicalDrugSubgroups.js';

const DIRECT_CLASS_MEDICINES = {
 'analgesic-antipyretic-paracetamol':['paracetamol'],
 'nsaid-nonselective':['ibuprofen','naproxen','diclofenac','meloxicam','indomethacin'],
 'nsaid-cox2-selective':['celecoxib'],
 'ssri':['sertraline','fluoxetine','escitalopram','paroxetine'],
 'snri':['venlafaxine','duloxetine']
};

const ANTIBIOTIC_SUBGROUP_ALIASES = {
 sulfonamides:'folate-antagonists'
};

export function getClinicalClassDrugIds(classId, category) {
 if (!classId) return [];
 if (category === 'antibiotic') {
  const subgroupId = ANTIBIOTIC_SUBGROUP_ALIASES[classId] || classId;
  return getClinicalSubgroups('antibiotic').find(group => group.id === subgroupId)?.drugIds || [];
 }
 return DIRECT_CLASS_MEDICINES[classId] || [];
}
