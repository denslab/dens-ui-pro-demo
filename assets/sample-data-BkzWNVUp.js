/*! Dens-UI Pro preview build v0.1.0. Copyright (c) 2026 Denslab. All rights reserved. This is a compiled preview, not open source. It is not covered by the MIT license of Dens-UI. You may view and try it in a browser. Copying, extracting or reusing any part of it is not allowed. Get the source with a Dens-UI Pro licence: https://dendense.github.io/dens-ui/#/pro TradingView Lightweight Charts (Apache-2.0) and TanStack Table (MIT) keep their own licences. */
import{n as e}from"./conversations-Cq0OYaOc.js";var t=(e,t)=>new Promise((n,r)=>{if(t?.aborted)return r(new DOMException(`Aborted`,`AbortError`));let i=setTimeout(n,e);t?.addEventListener(`abort`,()=>{clearTimeout(i),r(new DOMException(`Aborted`,`AbortError`))},{once:!0})}),n={code:`Here is a small \`debounce\` that keeps the latest arguments and can be cancelled:

\`\`\`ts
export function debounce<A extends unknown[]>(fn: (...args: A) => void, wait = 250) {
  let timer: ReturnType<typeof setTimeout> | undefined
  const run = (...args: A) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), wait)
  }
  run.cancel = () => clearTimeout(timer)
  return run
}
\`\`\`

Use it for a search field, and cancel it when the component unmounts:

\`\`\`tsx
const search = useMemo(() => debounce((q: string) => fetchResults(q), 300), [])
useEffect(() => () => search.cancel(), [search])
\`\`\`

A **leading** call (run at once, then wait) is a different pattern; say if you need that instead.`,table:`The main difference is how long the beans stay in the drum after **first crack**:

| Roast | Time after first crack | Taste | Good for |
| --- | ---: | --- | --- |
| Light | 0–60 s | Bright, fruity, tea-like | Pour-over, filter |
| Medium | 60–120 s | Balanced, caramel, nutty | Everyday filter, espresso blends |
| Dark | 120 s+ | Bittersweet, smoky, heavy body | Milk drinks, moka pot |

Two things matter more than the label:

1. **Development time ratio**, the share of the roast after first crack. Around 20–25% is a common target.
2. **Rest time.** Most roasts taste best 5–14 days after roasting, once the CO₂ has settled.`,plan:`Here is a plan for opening the second cupping room, in order:

1. **Space**
   - Confirm the lease and the ventilation for two roasters
   - Order a 3-group sink and a dedicated water filter
2. **Staff**
   - Train two baristas on the cupping protocol
   - Write the booking rules: 8 guests a session, 90 minutes
3. **Launch**
   - [x] Pick the opening date
   - [x] Print the tasting cards
   - [ ] Send the invite to the mailing list
   - [ ] Post the booking page

> Keep the first two weeks invite-only, so the team can adjust the timing before it opens to everyone.

Want me to turn this into a checklist with owners and dates?`,default:`Good question. A few things decide how fresh coffee tastes at home:

- **Grind just before brewing.** Ground coffee loses aroma within minutes.
- **Use water just off the boil**, around 92–96 °C for filter.
- **Weigh it.** Start at 1:16, so 15 g of coffee to 240 g of water, then adjust to taste.

If the cup tastes sour, grind finer or brew longer. If it tastes bitter, grind coarser. Change one thing at a time so you can tell what helped.`};function r(e){let t=e.toLowerCase();return/\b(code|function|debounce|typescript|react|hook)\b/.test(t)?n.code:/\b(compare|table|roast|difference|vs)\b/.test(t)?n.table:/\b(plan|steps|checklist|launch|open)\b/.test(t)?n.plan:n.default}function i(e){return e.match(/\s+|[^\s]{1,5}/g)??[]}var a=36e5,o=24*a;function s(e){let t=[{id:`c-roast`,title:`Light, medium and dark roasts`,updatedAt:e-2*a},{id:`c-plan`,title:`Second cupping room plan`,updatedAt:e-o-3*a},{id:`c-code`,title:`Debounce for the search field`,updatedAt:e-4*o},{id:`c-water`,title:`Water for filter coffee`,updatedAt:e-19*o}],r=(e,t,n,r)=>[{id:`${e}-u`,role:`user`,content:t,createdAt:r},{id:`${e}-a`,role:`assistant`,content:n,createdAt:r+4e3,status:`done`}];return{convs:t,messages:new Map([[`c-roast`,r(`c-roast`,`What is the real difference between light, medium and dark roasts? A table would help.`,n.table,e-2*a)],[`c-plan`,r(`c-plan`,`Make a plan for opening our second cupping room.`,n.plan,e-o-3*a)],[`c-code`,r(`c-code`,`Write a debounce function in TypeScript for our search field.`,n.code,e-4*o)],[`c-water`,r(`c-water`,`How do I make filter coffee taste fresher at home?`,n.default,e-19*o)]])}}function c(n={}){let{convs:a,messages:o}=s(Date.now()),c=a,l=0,u=n.speed??1;return{async listConversations(e){if(await t(450,e),n.failList)throw Error(`The server did not answer.`);return c.map(e=>({...e}))},async loadMessages(e,n){return await t(320,n),(o.get(e)??[]).map(e=>({...e}))},async createConversation(n){await t(120);let r={id:`c-new-${++l}`,title:e(n),updatedAt:Date.now()};return c=[r,...c],o.set(r.id,[]),r},async*reply({messages:e,signal:n}){let a=[...e].reverse().find(e=>e.role===`user`),o=a?.content??``,s=a?.attachments??[];await t(550/u,n);let c=/\berror\b|\bfail/i.test(o),l=r(o);s.length&&(l=`I can see ${s.length===1?`**${s[0].name}**`:`${s.length} files`}. In this preview I cannot read them, but your server can pass them to the model.\n\n${l}`);let d=i(l);for(let e=0;e<d.length;e++){if(c&&e===40)throw Error(`The model is busy. Try again in a moment.`);await t((14+Math.random()*26)/u,n),yield d[e]}},async saveMessages(e,t){o.set(e,t.map(e=>({...e}))),c=c.map(t=>t.id===e?{...t,updatedAt:Date.now()}:t)},async renameConversation(e,t){c=c.map(n=>n.id===e?{...n,title:t}:n)},async deleteConversation(e){c=c.filter(t=>t.id!==e)},async restoreConversation(e){c=[e,...c.filter(t=>t.id!==e.id)]}}}export{c as t};