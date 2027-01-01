export function clinicalDrugGroupProfileIds(groupId, groups, profiles, getSubgroups) {
 const group = groups.find(item => item.id === groupId);
 if (!group) return [];
 const subgroups = getSubgroups(groupId);
 const declaredIds = subgroups.length ? subgroups.flatMap(item => item.drugIds || []) : (group.terms || []);
 const available = new Set(profiles.map(profile => profile.id));
 return [...new Set(declaredIds)].filter(id => available.has(id));
}

export function clinicalDrugSubgroupProfileIds(groupId, subgroupId, profiles, getSubgroups) {
 const subgroup = getSubgroups(groupId).find(item => item.id === subgroupId);
 if (!subgroup) return [];
 const available = new Set(profiles.map(profile => profile.id));
 return [...new Set(subgroup.drugIds || [])].filter(id => available.has(id));
}
