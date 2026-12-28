import {CLINICAL_DOSE_RULES,CLINICAL_DRUGS} from './clinicalDoseRules.js';

export function calculateClinicalDose(input){
 const errors=[];
 const ageMonths=Number(input.ageMonths),weightKg=Number(input.weightKg);
 if(!Number.isFinite(ageMonths)||ageMonths<0||!Number.isInteger(ageMonths))errors.push("age");
 if(!Number.isFinite(weightKg)||weightKg<=0||weightKg>250)errors.push("weight");
 const drug=CLINICAL_DRUGS.find(x=>x.id===input.drugId);
 if(!drug)errors.push("drug");
 const riskKeys=["allergy","duplicateIngredient","renal","hepatic"];
 if(input.drugId==="ibuprofen")riskKeys.push("dehydration","ulcer","nsaidAllergy","pregnancy","chickenpox","anticoagulant");
 if(input.drugId==="azithromycin")riskKeys.push("qtRisk","qtDrug");
 if(input.drugId==="amoxicillin-clavulanate")riskKeys.push("priorAmoxClavLiver");
 for(const key of riskKeys)if(input[key])errors.push(key);
 if(errors.length)return {ok:false,errors};
 const population=ageMonths>=216||(input.drugId==="amoxicillin-clavulanate"&&weightKg>=40)||(input.drugId==="cefixime"&&(ageMonths>144||weightKg>45))?"adult":"pediatric";
 const rule=input.ruleId?CLINICAL_DOSE_RULES.find(r=>r.id===input.ruleId&&r.drugId===input.drugId&&r.indicationId===input.indicationId):CLINICAL_DOSE_RULES.find(r=>r.drugId===input.drugId&&r.population===population&&r.indicationId===input.indicationId);
 if(!rule)return {ok:false,errors:["noVerifiedRule"]};
 if(ageMonths<rule.minAgeMonths||(rule.maxAgeMonths!=null&&ageMonths>rule.maxAgeMonths))return {ok:false,errors:["ageOutOfRange"]};
 if(rule.minWeightKg&&weightKg<rule.minWeightKg)return {ok:false,errors:["weightBelowMinimum"]};
 if(rule.maxWeightKg&&weightKg>=rule.maxWeightKg)return {ok:false,errors:["weightAboveValidatedRange"]};
 if(rule.mode==="fixed"&&population==="adult"&&weightKg<(rule.minWeightKg??40))return {ok:false,errors:["adultLowWeightReview"]};
 if(rule.requiredFormulation&&input.formulation!==rule.requiredFormulation)return {ok:false,errors:["formulationNotSupported"]};
 let minMg,maxMg,dailyMinMg,dailyMaxMg;
 if(rule.mode==="mgkgdose"){
  minMg=weightKg*rule.doseMin;maxMg=weightKg*rule.doseMax;
  dailyMinMg=minMg*rule.dosesPerDay;dailyMaxMg=maxMg*rule.dosesPerDay;
 }else if(rule.mode==="mgkgday"){
  dailyMinMg=weightKg*rule.doseMin;dailyMaxMg=weightKg*rule.doseMax;
  minMg=dailyMinMg/rule.dosesPerDay;maxMg=dailyMaxMg/rule.dosesPerDay;
 }else{
  minMg=rule.doseMin;maxMg=rule.doseMax;dailyMinMg=minMg*rule.dosesPerDay;dailyMaxMg=maxMg*rule.dosesPerDay;
 }
 const maxDailyDose=Math.min(rule.maxDailyDoseMg??Infinity,rule.maxDailyDoseMgPerKg?weightKg*rule.maxDailyDoseMgPerKg:Infinity);
 const doseCap=Math.min(rule.maxDoseMg??Infinity,maxDailyDose/rule.dosesPerDay);
 maxMg=Math.min(maxMg,doseCap);
 minMg=Math.min(minMg,maxMg);
 dailyMinMg=Math.min(dailyMinMg,maxDailyDose);
 dailyMaxMg=Math.min(dailyMaxMg,maxDailyDose);
 if(!Number.isFinite(minMg)||!Number.isFinite(maxMg)||maxMg<=0)return {ok:false,errors:["calculationError"]};
 const concentration=Number(input.concentrationMgPer5ml);
 const clavulanateConcentration=Number(input.clavulanateConcentrationMgPer5ml);
 const tabletStrength=Number(input.tabletStrengthMg);
 let volumeMinMl=null,volumeMaxMl=null,tabletsMin=null,tabletsMax=null;
 if(input.formulation==="liquid"){
  if(!Number.isFinite(concentration)||concentration<=0)return {ok:false,errors:["concentrationRequired"]};
  if(rule.requiresDualConcentration){if(!Number.isFinite(clavulanateConcentration)||clavulanateConcentration<=0)return {ok:false,errors:["concentrationPairRequired"]};if(Math.abs(concentration-rule.expectedAmoxicillinMgPer5ml)>0.05||Math.abs(clavulanateConcentration-rule.expectedClavulanateMgPer5ml)>0.05)return {ok:false,errors:["concentrationPairMismatch"]};}
  volumeMinMl=minMg*5/concentration;volumeMaxMl=maxMg*5/concentration;
 }else if(input.formulation==="tablet"){
  if(!Number.isFinite(tabletStrength)||tabletStrength<=0)return {ok:false,errors:["tabletStrengthRequired"]};
  if(rule.requiresDualConcentration){const clavulanateTabletStrength=Number(input.clavulanateTabletStrengthMg);if(!Number.isFinite(clavulanateTabletStrength)||clavulanateTabletStrength<=0)return {ok:false,errors:["tabletStrengthPairRequired"]};if(Math.abs(tabletStrength-rule.expectedAmoxicillinMgPerTablet)>0.05||Math.abs(clavulanateTabletStrength-rule.expectedClavulanateMgPerTablet)>0.05)return {ok:false,errors:["tabletStrengthPairMismatch"]};}
  tabletsMin=minMg/tabletStrength;tabletsMax=maxMg/tabletStrength;
 }
 const clavulanateRatio=rule.requiresDualConcentration?(input.formulation==="tablet"?Number(input.clavulanateTabletStrengthMg)/tabletStrength:clavulanateConcentration/concentration):null;
 const clavulanateDoseMinMg=rule.requiresDualConcentration?minMg*clavulanateRatio:null;
 const clavulanateDoseMaxMg=rule.requiresDualConcentration?maxMg*clavulanateRatio:null;
 const clavulanateDailyMaxMg=rule.requiresDualConcentration?clavulanateDoseMaxMg*rule.dosesPerDay:null;
 if(rule.requiresDualConcentration&&clavulanateDailyMaxMg>weightKg*rule.maxDailyClavulanateMgPerKg+0.01)return {ok:false,errors:["clavulanateExposureExceeded"]};
 const phases=(rule.phases??[]).map(p=>{
  const rawDose=p.mode==="mgkgday"
   ? (weightKg*p.dose)/(p.dosesPerDay??rule.dosesPerDay)
   : p.mode==="mgkgdose" ? weightKg*p.dose : p.dose;
  const phaseFrequency=p.dosesPerDay??rule.dosesPerDay;
  const phaseDose=Math.min(rawDose,p.maxDoseMg??Infinity,maxDailyDose/phaseFrequency);
  const phaseDaily=phaseDose*phaseFrequency;
  return {days:p.days,doseMg:phaseDose,dailyMg:phaseDaily,volumeMl:input.formulation==="liquid"&&concentration>0?phaseDose*5/concentration:null,tablets:input.formulation==="tablet"&&tabletStrength>0?phaseDose/tabletStrength:null};
 });
 return {ok:true,drug,rule,population,weightKg,ageMonths,doseMinMg:minMg,doseMaxMg:maxMg,dailyMinMg,dailyMaxMg,maxDailyDoseMg:Number.isFinite(maxDailyDose)?maxDailyDose:null,dailyLimitApplied:dailyMaxMg>=maxDailyDose-0.01,
  dosesPerDay:rule.dosesPerDay,intervalHours:rule.intervalHours,intervalMaxHours:rule.intervalMaxHours??null,intervalMinimumOnly:!!rule.intervalMinimumOnly,durationDays:rule.durationDays??null,phases,
  volumeMinMl,volumeMaxMl,tabletsMin,tabletsMax,clavulanateDoseMinMg,clavulanateDoseMaxMg,clavulanateDailyMaxMg,source:rule.source,noteAr:rule.noteAr,noteEn:rule.noteEn};
}
