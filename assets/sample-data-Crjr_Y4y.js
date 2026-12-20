/*! Dens-UI Pro preview build v0.2.0. Copyright (c) 2026 Denslab. All rights reserved. This is a compiled preview, not open source. It is not covered by the MIT license of Dens-UI. You may view and try it in a browser. Copying, extracting or reusing any part of it is not allowed. Get the source with a Dens-UI Pro licence: https://dendense.github.io/dens-ui/#/pro TradingView Lightweight Charts (Apache-2.0) and TanStack Table (MIT) keep their own licences. */
import{r as e}from"./states-B6BOGEeT.js";var t={name:`Nadia Putri`,email:`nadia@teras.studio`},n=e=>({name:e,email:`${e.split(` `)[0].toLowerCase()}@${e.includes(`Bank`)?`bank.example`:`example.com`}`}),r={raka:n(`Raka Wijaya`),sinta:n(`Sinta Ayu`),dimas:n(`Dimas Saputra`),maya:n(`Maya Lestari`),lukas:n(`Lukas Tan`),eka:n(`Eka Wulandari`),fajar:n(`Fajar Nugroho`),billing:{name:`Cloud Billing`,email:`billing@cloud.example`},calendar:{name:`Calendar`,email:`calendar@example.com`},ship:{name:`Teras Coffee`,email:`orders@teras.example`}},i=36e5,a=24*i;function o(e){let n=t=>e-t,o=(e,t,n,r,i,a,o)=>({id:e,subject:t,folder:n,labels:r,unread:i,starred:a,messages:o.map((t,n)=>({...t,id:`${e}-${n}`}))});return[o(`t1`,`Homepage review moved to Thursday`,`inbox`,[`Work`],!0,!1,[{from:r.raka,to:[t],date:n(.4*i),body:`Hi Nadia,

The client asked to move the homepage review to Thursday 14:00. Same link as before.

Can you bring the two hero options and the mobile nav? They want to see the menu open.

Thanks,
Raka`}]),o(`t2`,`Invoice INV-2048 for November`,`inbox`,[`Finance`],!0,!0,[{from:r.billing,to:[t],date:n(3*i),body:`Your invoice for November is ready.

Amount due: $184.20
Due date: 20 December

The PDF is attached. Reply to this email if anything looks wrong.`,attachments:[{name:`INV-2048.pdf`,size:182400}]}]),o(`t3`,`Photos from the Bandung shoot`,`inbox`,[`Work`],!1,!0,[{from:r.sinta,to:[t],cc:[r.raka],date:n(26*i),body:`Nadia, here are the selects from Saturday. I kept the ones with the warm window light.

Raw files are on the shared drive in /Shoots/Bandung.`,attachments:[{name:`bandung-selects-01.jpg`,size:248e4},{name:`bandung-selects-02.jpg`,size:212e4},{name:`bandung-selects-03.jpg`,size:196e4}]},{from:t,to:[r.sinta],cc:[r.raka],date:n(25*i),body:`These are lovely, thank you! Can we get 02 in a square crop for the menu?`},{from:r.sinta,to:[t],cc:[r.raka],date:n(22*i),body:`Done, it's in the same folder as 02-square.jpg.`}]),o(`t4`,`Lunch on Friday?`,`inbox`,[`Personal`],!0,!1,[{from:r.maya,to:[t],date:n(1.2*a),body:`Hey! I'm near your office on Friday. Warung Kopi Teras at 12:30? I'll book a table.`}]),o(`t5`,`Your order TC-311845 has shipped`,`inbox`,[],!1,!1,[{from:r.ship,to:[t],date:n(1.6*a),body:`Good news: your order is on its way.

Kerinci Honey (Whole bean) × 2
Cone Dripper (Powder) × 1

Tracking: JNE 0081 2245 9910. Delivery in 2 to 3 working days.`}]),o(`t6`,`Design system: button tokens`,`inbox`,[`Work`],!1,!1,[{from:r.dimas,to:[t,r.lukas],date:n(2.2*a),body:`I've pushed the new button tokens to the branch. Main change: the hover state now darkens by 10% instead of using a separate color.

Could you both have a look before I open the PR?`},{from:r.lukas,to:[r.dimas,t],date:n(2.1*a),body:`Looks good to me. One thing: the destructive hover is a bit low contrast in dark mode.`},{from:r.dimas,to:[t,r.lukas],date:n(2*a),body:`Good catch. Fixed and pushed.`}]),o(`t7`,`Weekly planning`,`inbox`,[`Work`],!1,!1,[{from:r.calendar,to:[t],date:n(3*a),body:`Weekly planning
Monday 09:30 to 10:00
Organizer: Raka Wijaya

Agenda: priorities for the week, blockers, demo schedule.`}]),o(`t8`,`Re: Workshop slides`,`inbox`,[`Work`],!1,!1,[{from:r.eka,to:[t],date:n(4*a),body:`Thanks for the slides! The section on spacing scales was the most useful for the team. Would you be up for a second session in January?`}]),o(`t9`,`Apartment viewing confirmed`,`inbox`,[`Personal`],!1,!1,[{from:r.fajar,to:[t],date:n(6*a),body:`Confirmed for Saturday at 10:00. The building has visitor parking at the back. Bring an ID for the security desk.`}]),o(`t10`,`Proposal draft for Teras Coffee`,`sent`,[`Work`],!1,!1,[{from:t,to:[r.raka],date:n(5*i),body:`Raka,

Attached is the first draft of the proposal. Pricing is in section 4. Let me know what you think before I send it to the client.

Nadia`,attachments:[{name:`teras-proposal-v1.pdf`,size:124e4}]}]),o(`t11`,`Moodboard ideas`,`drafts`,[],!1,!1,[{from:t,to:[r.sinta],date:n(8*i),body:`Hi Sinta, for the next shoot I was thinking we`}]),o(`t12`,`Conference ticket receipt`,`archive`,[`Finance`],!1,!1,[{from:{name:`Design Days`,email:`tickets@designdays.example`},to:[t],date:n(40*a),body:`Thanks for your order. Your ticket for Design Days Jakarta is attached.`,attachments:[{name:`ticket.pdf`,size:96e3}]}])]}function s(n={}){let r=null,i=()=>r??=o(Date.now());return{me:t,async listThreads(t,r,a){if(await e(350,a),n.fail)throw Error(`The mail server did not answer (timeout after 30 s).`);let o=r.trim().toLowerCase();return i().filter(e=>t===`starred`?e.starred&&e.folder!==`trash`:e.folder===t).filter(e=>!o||`${e.subject} ${e.messages.map(e=>`${e.from.name} ${e.body}`).join(` `)}`.toLowerCase().includes(o)).sort((e,t)=>t.messages[t.messages.length-1].date-e.messages[e.messages.length-1].date).map(e=>structuredClone(e))},async update(t,n){await e(120),r=i().map(e=>t.includes(e.id)?{...e,...n}:e)},async send(n){await e(700);let a={id:`m${Date.now()}`,from:t,to:n.to,cc:n.cc,date:Date.now(),body:n.body,attachments:n.attachments},o=n.threadId&&i().find(e=>e.id===n.threadId);r=o?i().map(e=>e.id===o.id?{...e,messages:[...e.messages,a]}:e):[{id:`t${Date.now()}`,subject:n.subject||`(no subject)`,folder:`sent`,labels:[],unread:!1,starred:!1,messages:[a]},...i()]}}}var c={Work:`soft`,Finance:`warning`,Personal:`info`};export{c as LABEL_TONE,s as createSampleMail};