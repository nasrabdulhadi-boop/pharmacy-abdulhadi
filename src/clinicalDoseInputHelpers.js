// Conservative age-based estimate for ages 2–10 years only.
// This is an estimate, never a substitute for a measured weight.
export function estimatePediatricWeightKg(ageMonths){
 const months=Number(ageMonths);
 if(!Number.isFinite(months)||months<24||months>120)return null;
 const years=months/12;
 return Math.round((2*years+8)*10)/10;
}

// Concentrations reported by the pharmacy owner for local stock checking.
// These are selectable only after matching the actual pack label.
export const PARACETAMOL_LIQUID_PRESETS=[
 {id:'para-120-5',mgPer5ml:120,labelAr:'شراب 120 mg / 5 mL',labelEn:'Syrup 120 mg / 5 mL'},
 {id:'para-160-5',mgPer5ml:160,labelAr:'شراب 160 mg / 5 mL',labelEn:'Syrup 160 mg / 5 mL'},
 {id:'para-200-5',mgPer5ml:200,labelAr:'شراب 200 mg / 5 mL',labelEn:'Syrup 200 mg / 5 mL'},
 {id:'para-250-5',mgPer5ml:250,labelAr:'شراب 250 mg / 5 mL',labelEn:'Syrup 250 mg / 5 mL'},
 {id:'para-drops-100-ml',mgPer5ml:500,labelAr:'قطرات 100 mg / 1 mL (مكافئ 500 mg / 5 mL)',labelEn:'Drops 100 mg / 1 mL (equivalent to 500 mg / 5 mL)'}
];
