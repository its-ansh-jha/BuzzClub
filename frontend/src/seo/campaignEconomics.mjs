// Illustrative planning arithmetic only, not Buzz Club pricing or a forecast.
export const DEFAULT_SCENARIO = {adSpend:20000,otherCost:10000,cpl:250,closeRate:10,orderValue:6000,margin:60};
export function calculateScenario(values) {
 const {adSpend,otherCost,cpl,closeRate,orderValue,margin}=values;
 const all=[adSpend,otherCost,cpl,closeRate,orderValue,margin];
 if(!all.every(v=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1000000000)||cpl<0.01||closeRate>100||margin>100)return null;
 const total=adSpend+otherCost, leads=adSpend/cpl, customers=leads*closeRate/100;
 const revenue=customers*orderValue, contribution=revenue*margin/100;
 const divide=(a,b)=>b>0?a/b:null;
 return {total,leads,customers,revenue,contribution,net:contribution-total,mediaROAS:divide(revenue,adSpend),allInCAC:divide(total,customers),marketingROI:divide((contribution-total)*100,total),breakEvenROAS:divide(total,adSpend*margin/100),breakEvenCPL:adSpend>0&&total>0 ? adSpend*closeRate/100*orderValue*margin/100/total : null};
}
