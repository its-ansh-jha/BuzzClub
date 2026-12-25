import React,{useState} from "react";
import {DEFAULT_SCENARIO,calculateScenario} from "../seo/campaignEconomics.mjs";
const fields=[
 ["adSpend","Monthly media spend (₹)",1000000000],
 ["otherCost","Monthly management, content and other campaign costs (₹)",1000000000],
 ["cpl","Assumed ad spend per lead (₹)",1000000000,0.01],
 ["closeRate","Assumed leads becoming customers (%)",100],
 ["orderValue","Average revenue per acquired customer (₹)",1000000000],
 ["margin","Contribution margin before marketing (%)",100]
];
const currency=new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
const count=new Intl.NumberFormat("en-IN",{maximumFractionDigits:1});
const money=v=>v===null?"Not applicable":currency.format(v);
export default function CampaignEconomics(){
 const [values,setValues]=useState(()=>Object.fromEntries(Object.entries(DEFAULT_SCENARIO).map(([k,v])=>[k,String(v)])));
 const numeric=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,v.trim()===""?NaN:Number(v)]));
 const result=calculateScenario(numeric);
 return <section id="campaign-budget-calculator" aria-labelledby="campaign-calculator-title" className="mt-12 max-w-4xl rounded-3xl border border-[#ffc83d]/30 bg-[#0b0e19] p-5 sm:p-8">
  <div className="eyebrow">Interactive planning tool</div>
  <h2 id="campaign-calculator-title" className="heading-md mt-4">Digital marketing budget &amp; lead cost calculator</h2>
  <p className="text-white/75 leading-relaxed mt-4">Estimate leads, customer acquisition cost (CAC), return on ad spend (ROAS) marketing return on investment (ROI), break-even ROAS and contribution after marketing. Change the illustrative amounts to match your own assumptions. These are not Buzz Club prices or promised results; no data is submitted or stored.</p>
  <div className="grid sm:grid-cols-2 gap-5 mt-7">
   {fields.map(([key,label,max,min=0])=><label key={key} className="block text-sm text-white/80" htmlFor={"calc-"+key}>{label}
    <input className="block w-full min-w-0 mt-2 py-3 px-3 rounded-lg border border-white/25 bg-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffc83d]" id={"calc-"+key} type="number" inputMode="decimal" min={min} max={max} step="any" value={values[key]} onChange={e=>setValues(v=>({...v,[key]:e.target.value}))} aria-invalid={values[key].trim()===""||!Number.isFinite(numeric[key])||numeric[key]<min||numeric[key]>max}/>
   </label>)}
  </div>
  <div className="flex flex-wrap gap-3 mt-5"><button type="button" className="btn-ghost" onClick={()=>setValues(Object.fromEntries(Object.entries(DEFAULT_SCENARIO).map(([k,v])=>[k,String(v)])))}>Reset example</button></div>
  <div className="mt-7" aria-live="polite" aria-atomic="true">
   {result?<dl className="grid sm:grid-cols-2 gap-3">
    {[
     ["Total marketing cost",money(result.total)],["Estimated leads",count.format(result.leads)],["Estimated customers",count.format(result.customers)],["Estimated revenue",money(result.revenue)],["Media-only ROAS",result.mediaROAS===null?"Not applicable":count.format(result.mediaROAS)+"×"],["All-in acquisition cost",money(result.allInCAC)],["Marketing ROI (contribution basis)",result.marketingROI===null?"Not applicable":count.format(result.marketingROI)+"%"],["Break-even media ROAS",result.breakEvenROAS===null?"Not applicable":count.format(result.breakEvenROAS)+"×"],["Contribution after marketing",money(result.net)],["Break-even ad spend per lead",money(result.breakEvenCPL)]
    ].map(([label,value])=><div key={label} className="min-w-0 rounded-xl bg-black/35 border border-white/10 p-4"><dt className="text-sm text-white/65">{label}</dt><dd className="mt-2 text-xl font-semibold text-[#ffc83d] break-words">{value}</dd></div>)}
   </dl>:<p role="status" className="text-[#ffc83d]">Enter valid non-negative amounts, a positive lead cost and percentages between 0 and 100.</p>}
  </div>
  <p className="text-white/65 text-sm mt-6 leading-relaxed">Leads = media spend ÷ assumed lead cost. Customers = leads × close rate. Revenue = customers × revenue per customer. ROAS divides revenue by media spend only, while CAC divides total marketing cost by customers. Contribution after marketing deducts all entered campaign costs from revenue × contribution margin. Marketing ROI is contribution after marketing divided by total campaign cost, expressed as a percentage. Break-even media ROAS is total marketing cost divided by media spend times the contribution margin (both in the denominator). Break-even lead cost holds your other assumptions constant; zero-spend or zero-customer scenarios may not have a meaningful ratio. Fractional estimates are not actual people. Taxes and other overheads are excluded unless entered as costs.</p>
 </section>;
}
