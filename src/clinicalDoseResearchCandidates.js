// Research candidates only. These records are deliberately not imported into
// CLINICAL_DOSE_RULES and cannot be used by the calculator until local review.
export const CLINICAL_DOSE_RESEARCH_CANDIDATES = [
 {
  id:"cefalexin-cellulitis-pediatric-rch",
  ingredient:"cefalexin",
  ingredientInn:"cefalexin",
  population:"pediatric",
  indicationId:"cellulitis-mild-moderate",
  indicationAr:"التهاب النسيج الخلوي الخفيف إلى المتوسط",
  indicationEn:"Mild-to-moderate cellulitis",
  route:"oral",
  dosageMode:"mg/kg/dose",
  doseMgPerKg:20,
  frequencyPerDay:3,
  intervalHours:8,
  maxDoseMg:750,
  durationDaysMin:5,
  durationDaysMax:10,
  ageMinimumDays:28,
  exclusions:["neonates","immunocompromised"],
  notes:"Australian RCH empiric guidance. Choice must be checked against local susceptibility patterns, allergy history and clinical severity. Not a Syrian national protocol.",
  source:{
   title:"Royal Children's Hospital Melbourne – Antimicrobial guidelines",
   url:"https://www.rch.org.au/clinicalguide/guideline_index/Antibiotics/",
   section:"Skin and soft tissue infections – Cellulitis, mild/moderate (outpatient)",
   accessed:"2026-12-29"
  },
  approvalStatus:"PROVISIONAL_REVIEW_REQUIRED",
  calculatorEnabled:false
 },
 {
  id:"cefalexin-impetigo-pediatric-rch",
  ingredient:"cefalexin",
  ingredientInn:"cefalexin",
  population:"pediatric",
  indicationId:"impetigo-systemic-treatment",
  indicationAr:"القوباء عند الحاجة إلى علاج جهازي",
  indicationEn:"Impetigo when systemic treatment is indicated",
  route:"oral",
  dosageMode:"mg/kg/dose",
  doseMgPerKg:20,
  frequencyPerDay:3,
  intervalHours:8,
  maxDoseMg:750,
  durationDaysMin:5,
  durationDaysMax:5,
  ageMinimumDays:28,
  exclusions:["neonates","immunocompromised"],
  notes:"RCH lists topical mupirocin for localized disease; oral cefalexin is not the default for every impetigo case. Confirm extent and local guidance.",
  source:{
   title:"Royal Children's Hospital Melbourne – Antimicrobial guidelines",
   url:"https://www.rch.org.au/clinicalguide/guideline_index/Antibiotics/",
   section:"Skin and soft tissue infections – Impetigo",
   accessed:"2026-12-29"
  },
  approvalStatus:"PROVISIONAL_REVIEW_REQUIRED",
  calculatorEnabled:false
 },
 {
  id:"cefalexin-lymphadenitis-mild-pediatric-rch",
  ingredient:"cefalexin",
  ingredientInn:"cefalexin",
  population:"pediatric",
  indicationId:"cervical-lymphadenitis-mild",
  indicationAr:"التهاب العقد اللمفية الرقبية الخفيف",
  indicationEn:"Mild cervical lymphadenitis",
  route:"oral",
  dosageMode:"mg/kg/dose",
  doseMgPerKg:20,
  frequencyPerDay:3,
  intervalHours:8,
  maxDoseMg:750,
  durationDaysMin:7,
  durationDaysMax:7,
  ageMinimumDays:28,
  exclusions:["neonates","immunocompromised"],
  notes:"RCH empiric recommendation; reassess for severe disease, abscess, progression or failure to improve. Local resistance patterns may change antibiotic choice.",
  source:{
   title:"Royal Children's Hospital Melbourne – Antimicrobial guidelines",
   url:"https://www.rch.org.au/clinicalguide/guideline_index/Antibiotics/",
   section:"Skin and soft tissue infections – Lymphadenitis, mild",
   accessed:"2026-12-29"
  },
  approvalStatus:"PROVISIONAL_REVIEW_REQUIRED",
  calculatorEnabled:false
 }
];
