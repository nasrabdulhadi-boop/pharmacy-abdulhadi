
const EXTRA_GROUP_PROFILE_IDS = {
 antiepileptic:['carbamazepine','lamotrigine','levetiracetam','valproate','phenytoin','topiramate','oxcarbazepine','clobazam','gabapentin','pregabalin'],
 antihistamine:['cetirizine','loratadine','fexofenadine','desloratadine','chlorpheniramine','diphenhydramine','hydroxyzine'],
 respiratory:['albuterol','montelukast','budesonide-inhalation','tiotropium'],
 antihypertensive:['amlodipine','losartan','valsartan','ramipril','bisoprolol','carvedilol','diltiazem'],
 diuretic:['furosemide','hydrochlorothiazide','spironolactone'],
 cardiac:['bisoprolol','carvedilol','diltiazem','amlodipine'],
 anticoagulant:['apixaban','rivaroxaban','warfarin','dabigatran','enoxaparin','clopidogrel'],
 lipid:['atorvastatin'],
 antidiabetic:['metformin','dapagliflozin','glipizide','sitagliptin','empagliflozin','linagliptin','insulin-glargine'],
 gastro:['omeprazole','pantoprazole','ondansetron'],
 antifungal:['fluconazole'],
 hormone:['levothyroxine','letrozole','tamoxifen'],
 urology:['tamsulosin','finasteride','oxybutynin-er','solifenacin','tolterodine-er','mirabegron','vibegron'],
 oncology:['methotrexate','azathioprine','hydroxychloroquine','letrozole','tamoxifen'],
 psychiatric:['sertraline','duloxetine'],
 hematologic:['clopidogrel','apixaban','rivaroxaban','warfarin','enoxaparin','dabigatran'],
 antigout:['allopurinol']
};

export function clinicalDrugGroupProfileIds(groupId, groups, profiles, getSubgroups) {
 const group = groups.find(item => item.id === groupId);
 if (!group) return [];
 const subgroups = getSubgroups(groupId);
 const declaredIds = [...(subgroups.length ? subgroups.flatMap(item => item.drugIds || []) : (group.terms || [])), ...(EXTRA_GROUP_PROFILE_IDS[groupId] || [])];
 const available = new Set(profiles.map(profile => profile.id));
 return [...new Set(declaredIds)].filter(id => available.has(id));
}

export function clinicalDrugSubgroupProfileIds(groupId, subgroupId, profiles, getSubgroups) {
 const subgroup = getSubgroups(groupId).find(item => item.id === subgroupId);
 if (!subgroup) return [];
 const available = new Set(profiles.map(profile => profile.id));
 return [...new Set(subgroup.drugIds || [])].filter(id => available.has(id));
}
