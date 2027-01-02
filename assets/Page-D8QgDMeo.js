const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Calendar-CbM28Frh.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/index-CmWGz3Fm.js","assets/index-DUK2XwjL.css","assets/Timeline-rEUoFwSX.js","assets/images-DkiFnXDX.js","assets/list-Cdte5Cga.js","assets/share-2-CgtqIRQM.js","assets/Insights-BP0pWvTA.js","assets/Songs-ihENxsbr.js","assets/external-link-B-TSR4jZ.js","assets/Reviews-OYnlh1GJ.js","assets/ReviewPage-CJ4f7mdm.js","assets/arrow-left-DdWJ0rtv.js","assets/AnimatePresence-CzqXzokp.js","assets/facts-DRYn8AiE.js","assets/Letters-BIzh03uF.js","assets/mail-B0CUIM-H.js","assets/ResetPage-CDNTtf3t.js","assets/minus-Cpccr3tf.js","assets/gather-Bru3Y3YB.js","assets/dayplan-BaD6ysgI.js","assets/autoplan-Dlyk-UbZ.js","assets/writeup-C7lw_J_Y.js","assets/ResetPage-0-ayTBWI.css","assets/Export-Kk5Elf23.js","assets/download-VT7duEll.js","assets/printer-BnHzUQeE.js","assets/SpotifyReturn-ClbDJcbO.js"])))=>i.map(i=>d[i]);
import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{$S as n,$v as C,Av as i,Ay as a,Cu as o,Db as s,Du as c,Dv as l,Eu as u,Ex as d,Fu as f,Fv as p,G_ as m,Gg as h,Hu as g,Hy as _,I_ as v,Iv as y,Ju as b,Jy as x,Kg as S,Lx as r,Mv as w,My as T,Ou as E,Ov as ee,Pb as D,Ru as te,Rv as O,Rx as ne,S_ as re,Tu as ie,Tv as ae,Tx as oe,Uu as se,Uv as ce,V_ as le,Vu as k,_d as A,ad as ue,b_ as de,bb as j,bv as et,cy as tt,db as nt,dd as rt,eb as M,fb as it,fd as at,gd as ot,ix as st,ku as ct,kx as lt,lb as N,ld as P,ly as F,md as ut,nd as I,ny as dt,p_ as en,pb as tn,qv as nn,rx as rn,tC as an,td as on,ub as sn,ud as cn,v_ as ln,vb as L,vd as un,wu as dn,wv as er,wx as tr,x_ as nr,xb as rr,xv as ir,y_ as ar,yb as R,yv as z,zu as or,zv as sr,zx as B}from"./index-CmWGz3Fm.js";import{t as cr}from"./download-VT7duEll.js";import{t as lr}from"./image-plus-BHHGhFuw.js";import{t as ur}from"./lightbulb-C_BIIFdd.js";import{t as dr}from"./settings-2-UAbS1k6I.js";import{t as ei}from"./shuffle-BPd8Uumw.js";import{t as ti}from"./AnimatePresence-CzqXzokp.js";import{r as ni,t as ri}from"./facts-DRYn8AiE.js";import{t as ii}from"./external-link-B-TSR4jZ.js";import{t as ai}from"./eighth-note-BecFk8UE.js";var oi={name:`dices`,size:24,node:[[`rect`,{width:`12`,height:`12`,x:`2`,y:`10`,rx:`2`,ry:`2`,key:`6agr2n`}],[`path`,{d:`m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6`,key:`1o487t`}],[`path`,{d:`M6 18h.01`,key:`uhywen`}],[`path`,{d:`M10 14h.01`,key:`ssrbsk`}],[`path`,{d:`M15 6h.01`,key:`cblpky`}],[`path`,{d:`M18 9h.01`,key:`2061c0`}]]};oi.node;var si=r(oi),ci={name:`pen-line`,size:24,node:[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]],aliases:[`edit-3`]};ci.node;var li=r(ci),V=t(an(),1),H=n(),U=()=>({...ie,...sn(`journal.prefs`,{})[0]}),W=e=>`/journal/${e}`,ui=[{href:`/journal`,label:`Write`},{href:`/journal/calendar`,label:`Calendar`},{href:`/journal/timeline`,label:`Timeline`},{href:`/journal/reviews`,label:`Reviews`},{href:`/journal/insights`,label:`Insights`},{href:`/journal/songs`,label:`Songs`},{href:`/journal/letters`,label:`Letters`}],G=({at:e})=>H.jsx(v,{tabs:ui,current:e}),K=({pieces:e})=>H.jsx(H.Fragment,{children:e.map((e,t)=>e.hit?H.jsx(`mark`,{className:`jr-mark`,children:e.text},t):e.text)});function di({e,q:t=``,kicker:n}){let r=I(e.reflection),i=(e.gratitude??[]).filter(e=>!!e?.trim()),a=r||i.join(` · `);return H.jsxs(L,{href:W(e.day),className:`jr-row`,children:[H.jsxs(`span`,{className:`jr-row-day num`,children:[H.jsx(`b`,{children:F(e.day,`d`)}),H.jsx(`span`,{children:F(e.day,`EEE`)})]}),H.jsxs(`span`,{className:`jr-row-main`,children:[n&&H.jsx(`span`,{className:`small muted jr-block`,children:n}),a?H.jsx(`span`,{className:`jr-row-text`,children:H.jsx(K,{pieces:P(a,t,220)})}):H.jsx(`span`,{className:`muted`,children:e.photos?.length?x(e.photos.length,`photo`):e.mood?`Just a mood`:e.energy?`Just energy`:`No words`}),t&&r&&i.some(e=>P(e,t).some(e=>e.hit))&&H.jsxs(`span`,{className:`small muted jr-block`,children:[`Grateful for `,H.jsx(K,{pieces:P(i.join(` · `),t,120)})]}),(!!e.tags?.length||e.song?.title)&&H.jsxs(`span`,{className:`jr-row-meta small muted`,children:[e.song?.title&&H.jsxs(`span`,{className:`truncate`,children:[`♫ `,H.jsx(K,{pieces:P([e.song.title,e.song.artist].filter(Boolean).join(`, `),t,80)})]}),e.tags?.map(e=>H.jsxs(`span`,{children:[`#`,H.jsx(K,{pieces:P(e,t)})]},e))]})]}),!!e.photos?.length&&H.jsxs(`span`,{className:`jr-row-photo`,children:[H.jsx(ln,{path:e.photos[0].thumb??e.photos[0].path}),e.photos.length>1&&H.jsxs(`i`,{className:`num`,children:[`+`,e.photos.length-1]})]}),e.mood?H.jsx(o,{mood:e.mood,size:38}):H.jsx(`span`,{className:`jr-nomood`})]})}function q({song:e,size:t=56}){let[n,r]=V.useState(!1);if(V.useEffect(()=>r(!1),[e.artUrl]),e.artUrl&&!n)return H.jsx(`img`,{className:`jr-sleeve`,src:e.artUrl,alt:``,width:t,height:t,loading:`lazy`,onError:()=>r(!0)});let i=0;for(let t of e.title+(e.artist??``))i=i*31+t.charCodeAt(0)>>>0;let a=i%360,o=(i>>>9)%3;return H.jsxs(`svg`,{className:`jr-sleeve`,viewBox:`0 0 60 60`,width:t,height:t,"aria-hidden":!0,style:{background:`oklch(.55 .12 ${a})`},children:[o===0&&H.jsxs(H.Fragment,{children:[H.jsx(`circle`,{cx:`42`,cy:`20`,r:`26`,fill:`oklch(.75 .13 ${(a+50)%360})`}),H.jsx(`path`,{d:`M0 44Q20 30 60 46V60H0z`,fill:`oklch(.38 .1 ${a})`})]}),o===1&&[0,1,2,3,4].map(e=>H.jsx(`rect`,{x:6+e*10,y:12+(i>>>e)%4*6,width:`7`,height:`48`,fill:`oklch(${.62+e*.06} .13 ${(a+30*e)%360})`},e)),o===2&&[26,18,10].map((e,t)=>H.jsx(`circle`,{cx:`30`,cy:`30`,r:e,fill:`oklch(${.44+t*.17} .13 ${(a+40*t)%360})`},e))]})}var ea=({v:e})=>H.jsx(`span`,{className:`jr-energy-read`,role:`img`,"aria-label":`Energy: ${k[e]}`,children:[1,2,3,4,5].map(t=>H.jsx(`i`,{className:t<=e?`on`:``,style:{height:6+t*3}},t))}),ta=({mood:e,size:t=14,title:n})=>H.jsx(`i`,{className:`jr-dot`,title:n,style:{width:t,height:t,background:e?g[e]:void 0}});function na({has:e,typing:t}){let n=nt();return!n.durable||n.state===`error`&&e?H.jsx(`span`,{role:`alert`,className:`bad small`,children:n.durable?`Kept on this device, but not accepted by the server: ${n.error??`unknown problem`}`:`Not stored on this device. ${n.error??``}`}):H.jsxs(`span`,{role:`status`,className:`small muted jr-saved`,children:[H.jsx(`i`,{className:t?`busy`:e?`ok`:``}),t?`Saving`:e?n.state===`offline`?`Saved on this device, will sync when you are online`:n.state===`demo`?`Saved for this visit`:`Saved`:`Nothing written yet`]})}function ra({day:e}){let t=U(),n=N(()=>ni(e),ri,[e]),[r,i]=V.useState(!1),a=r||n.length<=8?n:n.slice(0,7);return!t.strip||!n.length?null:H.jsxs(`section`,{className:`panel jr-strip`,children:[H.jsxs(`button`,{type:`button`,className:`jr-fold`,"aria-expanded":t.stripOpen,onClick:()=>or({stripOpen:!t.stripOpen}),children:[H.jsxs(`span`,{className:`grow`,children:[H.jsx(`b`,{children:`A day in the life`}),!t.stripOpen&&H.jsxs(`span`,{className:`small muted jr-block`,children:[x(n.length,`thing`),` from other sections`]})]}),H.jsx(d,{size:18,style:{transform:t.stripOpen?`rotate(180deg)`:void 0}})]}),t.stripOpen&&H.jsxs(H.Fragment,{children:[H.jsx(`ul`,{children:a.map(e=>{let t=le(e.module)?.icon??rn,n=H.jsxs(H.Fragment,{children:[H.jsx(`span`,{className:`jr-badge`,style:{background:`var(--c-${e.module})`},children:H.jsx(t,{size:15})}),H.jsxs(`span`,{className:`item-main`,children:[H.jsx(`span`,{className:`item-title`,children:e.title}),e.detail&&H.jsx(`span`,{className:`item-sub`,children:e.detail})]})]});return H.jsx(`li`,{children:e.href?H.jsx(L,{href:e.href,className:`jr-fact`,children:n}):H.jsx(`span`,{className:`jr-fact`,children:n})},e.module+e.id)})}),a.length<n.length&&H.jsxs(`button`,{type:`button`,className:`jr-link jr-morefacts`,onClick:()=>i(!0),children:[`Show `,n.length-a.length,` more`]})]})]})}function ia({onClose:e}){let t=U(),n=(e,n,r)=>H.jsx(C,{checked:t[e],onChange:t=>or({[e]:t}),label:n,hint:r});return H.jsxs(ir,{title:`Journal settings`,onClose:e,children:[H.jsxs(`div`,{className:`panel flush list`,children:[n(`lock`,`Lock past days`,`Past pages open for reading until you tap Edit`),n(`nudge`,`Tell me when a review is ready`,`On Today, at the end of a week, month or year`)]}),H.jsx(`p`,{className:`field-label`,style:{margin:`20px 0 8px`},children:`On the page`}),H.jsxs(`div`,{className:`panel flush list`,children:[n(`energy`,`Energy`),n(`gratitude`,`Three good things`),n(`prompt`,`A question to start from`),n(`song`,`Song of the day`),n(`photos`,`Photos`),n(`tags`,`Tags`),n(`strip`,`A day in the life`,`What that day held in your other sections`)]}),H.jsx(`p`,{className:`small muted`,style:{marginTop:10},children:`Turning something off hides the empty box. Anything you already wrote stays.`})]})}var aa=({tag:e})=>H.jsxs(w,{tint:!0,onClick:()=>oa(e),children:[`#`,e]}),J={q:``,mood:null,tag:null,photos:!1},Y={filter:J,shown:50},oa=e=>{Y.filter={...J,tag:e},Y.shown=50,l(`/journal/timeline`)},X=`What made you laugh today?
What did today smell like?
Which ten minutes would you keep?
What did you notice that nobody else would have?
What was the best thing you ate?
What colour was today?
What was the light like when you woke up?
What did you hear today that you want to remember?
What was quietly good about today?
Which part of today would make a good photograph?
What did you do slowly?
What surprised you?
What was the last thing that made you stop and look?
What did the weather do to your mood?
What small thing went exactly right?
What was the first thing you thought about this morning?
What song belongs to today, and why?
What felt easier than it used to?
What did you almost forget to enjoy?
What was the softest moment of the day?
If today had a title, what would it be?
What did you touch today that felt nice?
Where were you happiest today, exactly?
What would you tell someone who missed today?
What did you do today just because you wanted to?
What was the view like from where you spent most of the day?
What was worth getting up for?
What did you see on the way somewhere?
What tiny luxury did you have today?
What did you finish?
What was the best sentence you heard or read?
Who made today better?
Who did you think about but not contact?
What did someone teach you lately without meaning to?
Who do you feel most like yourself around?
What did you say today that you are glad you said?
What did you leave unsaid?
Who would you like to know better?
What is something kind you saw somebody do?
Which friend would enjoy hearing about today?
What did you learn about somebody this week?
Who has been patient with you?
What conversation are you still thinking about?
Who do you miss, and what do you miss about them?
What do people come to you for?
What would you thank a parent, or someone like one, for?
Who has your back?
What compliment stayed with you?
What do you wish people asked you about?
Who did you make smile?
What does a good friend look like to you now?
Which stranger do you remember from this week?
Who taught you something you use every day?
What kind of quiet do you like with other people?
Whose advice would you want tonight?
What did you do for someone else today?
Who are you proud of?
What is a boundary that helped you?
Which old friend would you invite to dinner?
What do you admire in someone very different from you?
What would you like to be asked at the end of a day like this?
How did you show someone you care?
What do you want to remember about the people in your life right now?
What took more energy than it should have?
What gave you energy?
What did your body ask for today?
When did you last feel properly rested?
What are you carrying that could be put down?
What helped, even a little?
What would make tomorrow ten per cent easier?
Where did you feel tension, and when did it go?
What does enough look like today?
What did you do to look after yourself?
What would you say to a friend who had your day?
What is one worry you can answer with a fact?
What feeling keeps visiting lately?
What did you avoid, and what was it trying to tell you?
What is hard right now, in plain words?
What has got better without you noticing?
When did you feel calm?
What can wait?
What did you handle better than last time?
What do you need more of this week?
What do you need less of this week?
What was loud today, and what was quiet?
What would it look like to go gently tomorrow?
What did you forgive yourself for?
What are you pretending is fine?
What is one thing you know helps, that you have not done lately?
What did your mind keep going back to?
How did you sleep, and how did it shape the day?
What made you feel strong?
What would you do with a completely empty afternoon?
What is a sign that you are doing okay?
When did time go quickly?
What did you make today?
What problem did you get a little further with?
What was the most useful thing you did?
What did you start?
What are you putting off, and what is the first tiny step?
What did you learn at work that has nothing to do with work?
What would you do again tomorrow in exactly the same way?
What is a mistake you are glad you made?
What felt like play, even though it was work?
What are you getting good at?
What do you want to be asked for help with?
What is taking up space on your desk or in your head?
What does a good working day look like for you?
What idea keeps tapping you on the shoulder?
What could you drop and nobody would mind?
What did you decide today?
What would you work on if nobody ever saw it?
Which skill would you like to pick up slowly?
What did you do carefully?
What was a good use of an hour?
What did you say no to?
What did you say yes to, and are you glad?
What is one thing you would like to finish this month?
Where did you get stuck, and what got you moving?
What would make your work feel lighter?
What have you been curious about?
What did you change your mind about?
What was the bravest thing you did this week?
What is something you did without being asked?
What would past you be impressed by?
What did you practise?
What do you remember about being ten?
What was your favourite place as a child?
What did your family do on Sundays?
What is a smell that takes you straight back?
What were you doing this time last year?
What is a small memory you have never written down?
Which house do you still walk through in your mind?
What was the first song you loved?
What did you believe five years ago that you do not now?
What trip do you still think about?
What was the best meal of your life, and who was there?
What is something you were wrong about, happily?
What did you want to be, and what did you like about it?
Which year would you visit for a day?
What object do you own that has a story?
What was the kindest thing anyone did for you when you were young?
What did you use to do all the time and have stopped doing?
What was the best summer you remember?
What teacher do you remember, and why?
What is a family saying you still use?
What did you lose that turned out to be fine to lose?
What was a turning point you did not see at the time?
What is the bravest thing you have ever done?
What would you tell yourself on this day three years ago?
Which photo of you do you actually like?
What gig, film or book changed something for you?
What did you learn the hard way?
What is a tradition you would like to start?
What is the oldest thing you own?
What was a perfect day, from start to finish?
What did home sound like when you were small?
What are you looking forward to?
What would you like more of next month?
What does your ideal ordinary Tuesday look like?
Where would you like to be sitting a year from now?
What is a place you want to go back to?
What do you want to be true by winter?
What do you want to try once?
If you had one extra hour a day, where would it go?
What would you do if you were not worried about being good at it?
What is something you want to learn from someone, not from a screen?
What would you like to be known for by people close to you?
What is a promise you would like to make yourself?
What would make this season a good one?
What do you want to remember when things get busy?
What are you slowly becoming?
What could you look forward to tomorrow, however small?
What would you plant if you knew it would grow?
What do you want to spend more money on, happily?
What do you want to spend less time on?
What is one thing to do before the year is out?
Where in the city have you never been?
What would a braver version of this week look like?
What does "settled" mean to you?
What would you like to cook for people?
What are you ready to let go of?
What do you hope stays exactly the same?
What is the next good thing, and who is it with?
What would you put in a time capsule tonight?
What question would you like answered in a year?
What do you want your mornings to feel like?
What are you saving for, and is it still the right thing?
If today were a film, what would the poster be?
If your mood were a place, where would it be?
What animal were you today?
What would the museum of your week have on display?
What is your most harmless strong opinion?
What would you order if someone else were paying?
What three objects would explain you to a stranger?
What superpower would have helped today?
What would your pet, real or imagined, say about your day?
What is a word you like the sound of?
What would you name a boat?
If you opened a tiny shop, what would it sell?
What rule would you make if you ran the city for a day?
What is the most ridiculous thing that happened lately?
What would you put on a mixtape for tonight?
Which fictional place would you move to?
What were you overthinking that turned out to be nothing?
What would you like a robot to do for you, and what should it never touch?
What is your comfort film, and what do you do while it is on?
What did you nearly buy?
What is the best thing within reach right now?
If tonight had a soundtrack, what plays first?
What was today's plot twist?
What would you give a prize for today?
Which snack describes your week?
What would you write on a postcard from today?
What is something ordinary that would amaze someone from 1900?
What would you do with a snow day in Melbourne?
What is the best noise in your home?
What do you love about where you live?
Which corner of your home do you like most?
What did you see out of the window?
What is growing or changing outside right now?
What is your favourite walk, and when did you last take it?
What do you always notice about this season?
What sound tells you the day is over?
What made your home feel like home today?
What part of your routine do you actually love?
What do you do better in the morning than at night?
What is the nicest thing about being alone lately?
What is the nicest thing about not being alone lately?
What did you walk past that deserves a second look?
What café, bench or tram stop feels like yours?
What do you want to thank your past self for?
What have you got now that you once really wanted?
What went well that you had nothing to do with?
What did you get to do that you do not have to do?
What are you glad you kept?
What made today different from yesterday?
What is something true you have not said out loud?
What do you know now that you did not know on Monday?
What was the moment the day turned?
What is one thing you want to remember about this age?
What would you do differently, without being hard on yourself?
What did you give your attention to, and was it worth it?
What is one honest sentence about today?
What has been on your mind that you have not written down?
What felt like you today?
What can you leave here on the page and not take to bed?
How are you, really?`.split(`
`),sa=X.map((e,t)=>t).sort((e,t)=>(e*7919+13)%251-(t*7919+13)%251),Z=Math.floor(X.length/8),Q=()=>{try{return!!localStorage.getItem(`lifeos2-spotify`)}catch{return!1}},$=async()=>(await B(async()=>{let{spotify:e}=await import(`./spotify-CdxyY1hJ.js`);return{spotify:e}},[])).spotify(ae);async function ca(e){return tn.status.state===`demo`?`Spotify stays off while you look around with sample data. Typing a song in works.`:(await tn.settled(),await(await $()).connect(e),null)}function la({day:e,song:t,editing:n}){let[r,i]=V.useState(!1);if(!t?.title&&!n)return null;let a=t=>{f(e,{song:t?{trackId:t.trackId??null,title:t.title,artist:t.artist??null,artUrl:t.artUrl??null}:null},t?`Song saved`:`Song removed`,t?void 0:{toast:!0}),i(!1)};return H.jsxs(`section`,{className:`panel jr-song`,children:[H.jsx(`h2`,{children:`Song of the day`}),t?.title&&!r?H.jsxs(`div`,{className:`row`,children:[H.jsx(q,{song:t,size:72}),H.jsxs(`div`,{className:`grow`,children:[H.jsx(`p`,{className:`strong`,children:t.title}),t.artist&&H.jsx(`p`,{className:`small muted`,children:t.artist}),H.jsxs(`div`,{className:`row gap-s wrap jr-song-do`,children:[H.jsxs(`a`,{className:`jr-link`,href:at(t),target:`_blank`,rel:`noreferrer`,children:[`Open in Spotify `,H.jsx(ii,{size:14})]}),n&&H.jsx(`button`,{type:`button`,className:`jr-link`,onClick:()=>i(!0),children:`Change`})]})]}),n&&H.jsx(O,{label:`Remove song`,small:!0,onClick:()=>a(null),children:H.jsx(s,{size:16})})]}):r?H.jsx(ua,{day:e,onPick:a,onCancel:()=>i(!1)}):H.jsxs(`button`,{type:`button`,className:`jr-ghost`,onClick:()=>i(!0),children:[H.jsx(ai,{size:18}),`Add a song`]})]})}function ua({day:e,onPick:t,onCancel:n}){let[r,a]=V.useState(Q),[o,s]=V.useState(``),[c,l]=V.useState(``),[u,d]=V.useState(null),[f,p]=V.useState(null),[m,h]=V.useState(!1),g=V.useRef(null),v=V.useMemo(()=>rt(cn(E())).songs.map(e=>e.song),[]);V.useEffect(()=>{g.current?.querySelector(`input`)?.focus()},[]),V.useEffect(()=>{let e=o.trim();if(!r||e.length<2){d(null),h(!1);return}let t=new AbortController;h(!0);let n=setTimeout(async()=>{try{let n=await(await $()).search(e,t.signal);t.signal.aborted||(d(n),p(null))}catch(e){if(t.signal.aborted)return;d(null),p(e instanceof Error?e.message:String(e));let{SpotifyError:n}=await B(async()=>{let{SpotifyError:e}=await import(`./spotify-CdxyY1hJ.js`);return{SpotifyError:e}},[]);e instanceof n&&(e.problem===`expired`||e.problem===`signed-out`)&&a(!1)}finally{t.signal.aborted||h(!1)}},300);return()=>{clearTimeout(n),t.abort()}},[o,r]);let b=o.trim()?v.filter(e=>_(o,e.title,e.artist)).slice(0,3):v.slice(0,3),x=()=>{o.trim()&&t({title:o.trim(),artist:c.trim()||null})},S=({s:e,sub:n})=>H.jsxs(`button`,{type:`button`,className:`jr-pick`,onClick:()=>t(e),children:[H.jsx(q,{song:e,size:44}),H.jsxs(`span`,{className:`item-main`,children:[H.jsx(`span`,{className:`item-title truncate`,children:e.title}),H.jsx(`span`,{className:`item-sub truncate`,children:n})]})]});return H.jsxs(`div`,{className:`col`,ref:g,children:[r?H.jsx(nn,{value:o,onChange:s,placeholder:`Search Spotify`}):H.jsxs(`div`,{className:`col`,onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),x())},children:[H.jsx(y,{label:`Song`,children:H.jsx(sr,{value:o,onChange:e=>s(e.target.value)})}),H.jsx(y,{label:`Artist`,children:H.jsx(sr,{value:c,onChange:e=>l(e.target.value)})})]}),f&&H.jsx(ce,{children:f}),r&&m&&!u&&H.jsx(`p`,{className:`small muted`,role:`status`,children:`Searching`}),!!u?.length&&H.jsx(`div`,{className:`jr-picks`,children:u.map(e=>H.jsx(S,{s:e,sub:[e.artist,e.album].filter(Boolean).join(`, `)},e.trackId))}),u&&!u.length&&H.jsxs(`p`,{className:`small muted`,children:[`Spotify has nothing for “`,o,`”.`]}),!u?.length&&!!b.length&&H.jsxs(`div`,{className:`jr-picks`,children:[H.jsx(`p`,{className:`small muted`,children:`You have picked before`}),b.map((e,t)=>H.jsx(S,{s:e,sub:e.artist??``},t))]}),H.jsxs(`div`,{className:`row wrap gap-s`,children:[!r&&H.jsx(i,{variant:`primary`,small:!0,disabled:!o.trim(),onClick:x,children:`Add song`}),H.jsx(i,{variant:`plain`,small:!0,onClick:n,children:`Cancel`}),r?H.jsx(i,{variant:`plain`,small:!0,onClick:()=>a(!1),children:`Type it in instead`}):Q()?H.jsx(i,{variant:`plain`,small:!0,onClick:()=>{p(null),a(!0)},children:`Search Spotify`}):H.jsx(i,{variant:`plain`,small:!0,onClick:()=>void ca(`/journal/${e}`).then(p,()=>p(`Spotify could not be opened. Check your connection.`)),children:`Connect Spotify to search`})]})]})}function da(){let e=T(),[t,n]=V.useState(e);return V.useEffect(()=>{t!==e&&!(document.visibilityState===`visible`&&document.hasFocus()&&document.activeElement?.closest(`.jr-write`))&&n(e);let r=()=>{document.visibilityState===`visible`&&n(e)};return document.addEventListener(`visibilitychange`,r),()=>document.removeEventListener(`visibilitychange`,r)},[e,t]),H.jsx(eo,{day:t,writing:!0,late:t===e?void 0:()=>n(e)},t)}function eo({day:e,writing:t,late:n}){let r=T(),a=N(()=>ct(e),[`journal`],[e]),o=U(),[s,u]=V.useState(!1),[d,f]=V.useState(!1),[p,g]=er(),_=t||!o.lock||s,v=e===r,y=N(()=>ut(E().map(e=>e.day),r),[`journal`],[r]),b=N(()=>on(E(),e),[`journal`],[e]),C=t=>{let n=dt(e,t);n<=r&&l(n===r?`/journal`:W(n))};V.useEffect(()=>{let e=e=>{e.metaKey||e.ctrlKey||e.altKey||e.target.closest(`input,textarea,select,[contenteditable=true],dialog,[role=tablist],.menu`)||(e.key===`ArrowLeft`&&C(-1),e.key===`ArrowRight`&&C(1))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)});let w=a?A(a):0,ee=v?y.today?[y.current>1&&`${y.current} days running`,w&&x(w,`word`)].filter(Boolean).join(`, `)||`A good start`:y.current>1?`${y.current} days running so far. Nothing has to be filled in.`:`Start anywhere. Nothing has to be filled in.`:a?[w&&x(w,`word`),a.photos?.length&&x(a.photos.length,`photo`)].filter(Boolean).join(`, `)||void 0:`Nothing written on this day`,te=()=>{let t=E().filter(t=>t.day!==e&&t.day!==r);t.length&&l(W(t[Math.floor(Math.random()*t.length)].day))},ne=async()=>{if(!a)return;let t=a.photos??[];if(t.length){if(!await p({title:`Delete ${F(e,`EEEE d MMMM`)}?`,body:`This also deletes ${x(t.length,`photo`)} for good. It cannot be undone.`,confirm:`Delete entry`}))return;c(e,!1),M(...t)}else c(e)};return H.jsxs(S,{hero:H.jsx(h,{sub:ee,module:`journal`,tabs:H.jsx(G,{at:`/journal`}),range:H.jsxs(H.Fragment,{children:[H.jsxs(`div`,{className:`period`,children:[H.jsx(O,{label:`Day before`,onClick:()=>C(-1),children:H.jsx(oe,{size:20})}),H.jsxs(`button`,{type:`button`,className:`mid row gap-s`,title:`Pick a day`,onClick:()=>l(`/journal/calendar`),children:[H.jsx(lt,{size:17,"aria-hidden":!0}),F(e,e.slice(0,4)===r.slice(0,4)?`EEE d MMMM`:`EEE d MMM yyyy`)]}),H.jsx(O,{label:`Day after`,disabled:e>=r,onClick:()=>C(1),children:H.jsx(tr,{size:20})})]}),!v&&H.jsx(i,{onClick:()=>l(`/journal`),children:`Today`})]}),actions:H.jsxs(H.Fragment,{children:[!_&&H.jsx(i,{variant:`primary`,icon:H.jsx(li,{size:17}),onClick:()=>u(!0),children:a?`Edit`:`Write`}),H.jsxs(m,{inline:!0,label:`Journal options`,children:[H.jsx(z,{icon:H.jsx(si,{size:18}),onClick:te,children:`Open a random day`}),H.jsx(z,{icon:H.jsx(cr,{size:18}),onClick:()=>l(`/journal/export`),children:`Export or print`}),H.jsx(z,{icon:H.jsx(dr,{size:18}),onClick:()=>f(!0),children:`Journal settings`}),a&&H.jsxs(H.Fragment,{children:[H.jsx(et,{}),H.jsx(z,{danger:!0,icon:H.jsx(D,{size:18}),onClick:()=>void ne(),children:`Delete this entry`})]})]})]})}),children:[n&&H.jsx(`div`,{style:{marginBottom:16},children:H.jsxs(ce,{action:H.jsxs(i,{small:!0,variant:`primary`,onClick:n,children:[`Start `,F(r,`EEEE`)]}),children:[`It is past midnight. This page is still `,F(e,`EEEE`),`’s.`]})}),H.jsxs(`div`,{className:`jr-day`,children:[_?H.jsx(no,{day:e,e:a}):H.jsx(so,{day:e,e:a,onEdit:()=>u(!0)}),H.jsxs(`aside`,{className:`jr-side`,children:[o.song||a?.song?H.jsx(la,{day:e,song:a?.song,editing:_}):null,H.jsx(ra,{day:e}),!!b.length&&H.jsxs(`section`,{className:`panel`,children:[H.jsx(`h2`,{children:`On this day`}),H.jsx(`div`,{className:`jr-rows slim`,children:b.slice(0,5).map(t=>H.jsx(di,{e:t,kicker:`${un(t.day,e)}, ${t.day.slice(0,4)}`},t.id))})]})]})]}),d&&H.jsx(ia,{onClose:()=>f(!1)}),g]})}var to=[`Something small`,`Someone who helped`,`Something about today`];function no({day:e,e:t}){let n=U(),r=T(),[i,a]=V.useState(!1),o=it(`journal`),s=V.useRef(void 0);V.useEffect(()=>{a(!1)},[o]),V.useEffect(()=>()=>clearTimeout(s.current),[]);let c=t?.gratitude??[],l=Math.max(3,c.length),u=e===r?`today`:F(e,`EEEE`);return H.jsxs(`div`,{className:`panel jr-paper jr-write`,onInput:()=>{a(!0),clearTimeout(s.current),s.current=setTimeout(()=>a(!1),1500)},children:[H.jsxs(`section`,{children:[H.jsxs(`h2`,{children:[`How was `,u,`?`]}),H.jsx(dn,{value:t?.mood,onChange:t=>te(e,t)}),n.energy&&H.jsx(ro,{value:t?.energy,onChange:t=>f(e,{energy:t},`Energy saved`)})]}),n.gratitude&&H.jsxs(`section`,{children:[H.jsx(`h2`,{children:`Three good things`}),H.jsx(`ol`,{className:`jr-lines`,children:Array.from({length:l},(t,n)=>H.jsxs(`li`,{children:[H.jsx(`span`,{className:`num`,"aria-hidden":!0,children:n+1}),H.jsx(ee,{bare:!0,value:c[n],"aria-label":`Good thing ${n+1}`,placeholder:c.some(Boolean)?``:to[n],maxLength:300,onSave:t=>((t,n)=>f(e,e=>{let r=[...e.gratitude??[]];for(;r.length<Math.max(3,t+1);)r.push(null);for(r[t]=n.trim()?n:null;r.length>3&&!r.at(-1);)r.pop();return{gratitude:r.some(Boolean)?r:[]}}))(n,t),onKeyDown:e=>{if(e.key===`Enter`){e.preventDefault();let t=[...e.currentTarget.closest(`ol`).querySelectorAll(`input`)],n=t[t.indexOf(e.currentTarget)+1];n?n.focus():e.currentTarget.blur()}}})]},n))})]}),H.jsx(io,{day:e,e:t}),(n.photos||!!t?.photos?.length)&&H.jsx(ao,{day:e,e:t,editing:!0}),(n.tags||!!t?.tags?.length)&&H.jsx(oo,{day:e,e:t}),H.jsxs(`footer`,{className:`row wrap between`,children:[H.jsx(na,{has:!!t,typing:i}),!!t&&A(t)>0&&H.jsx(`span`,{className:`small muted num`,children:x(A(t),`word`)})]})]})}function ro({value:e,onChange:t}){return H.jsxs(`div`,{className:`jr-energy`,role:`group`,"aria-label":`Energy`,children:[H.jsx(`span`,{className:`jr-energy-label`,children:`Energy`}),H.jsx(`div`,{className:`row`,style:{gap:0},children:[1,2,3,4,5].map(n=>H.jsx(`button`,{type:`button`,"aria-label":k[n],title:k[n],"aria-pressed":e===n,className:e&&n<=e?`on`:``,onClick:()=>{navigator.vibrate?.(8),t(e===n?null:n)},children:H.jsx(`i`,{style:{height:8+n*5}})},n))}),H.jsx(`span`,{className:`muted jr-energy-word`,children:e?k[e]:``})]})}function io({day:e,e:t}){let n=U(),r=V.useMemo(()=>function(e){let t=(tt(e,`2024-01-01`)%Z+Z)%Z;return sa.slice(t*8,t*8+8).map(e=>X[e])}(e),[e]),[a,o]=V.useState(0),[c,l]=V.useState(null),u=V.useRef(null),d=V.useRef(null),p=t?.prompt??c,m=!I(t?.reflection);return H.jsxs(`section`,{className:`jr-reflect`,children:[H.jsxs(`h2`,{children:[p?H.jsx(`span`,{className:`jr-asked`,children:p}):`What happened`,p&&H.jsx(O,{small:!0,label:`Remove question`,onClick:()=>{u.current=null,l(null),t?.prompt&&f(e,{prompt:null})},children:H.jsx(s,{size:16})})]}),n.prompt&&!p&&m&&H.jsxs(`div`,{className:`jr-prompt`,children:[H.jsx(ur,{size:18}),H.jsx(ti,{mode:`wait`,initial:!1,children:H.jsx(ne.p,{initial:{opacity:0,y:6},animate:{opacity:1,y:0},exit:{opacity:0,y:-6},transition:{duration:.16},children:r[a]},a)}),H.jsx(i,{small:!0,onClick:()=>{u.current=r[a],l(r[a]),m||f(e,{prompt:r[a]}),d.current?.commands.focus(`end`)},children:`Answer this`}),H.jsx(O,{label:`Another question`,onClick:()=>o(e=>(e+1)%r.length),children:H.jsx(ei,{size:17})})]}),H.jsx(nr,{docKey:e,value:t?.reflection,full:!0,minHeight:170,placeholder:`A sentence is plenty`,onEditor:e=>{d.current=e},onSave:t=>f(e,{reflection:t,...t&&u.current?{prompt:u.current}:{}})})]})}function ao({day:e,e:t,editing:n}){let[r,a]=er(),o=t?.photos??[];if(!o.length&&!n)return null;let s=async(t,n)=>{let i=o.find(e=>e.id===t);i&&await r({title:`Delete this photo?`,body:`The photo is deleted for good. This cannot be undone.`,confirm:`Delete photo`})&&(n(),f(e,e=>({photos:(e.photos??[]).filter(e=>e.id!==t)}),`Photo deleted`,{undoable:!1}),M(i))},c=H.jsx(de,{folder:`journal`,multiple:!0,onFiles:t=>u(e,t),className:o.length?`jr-tile`:`jr-ghost`,children:o.length?H.jsxs(en,{children:[H.jsx(lr,{size:22}),H.jsx(`span`,{className:`sr`,children:`Add photos`})]}):H.jsxs(H.Fragment,{children:[H.jsx(lr,{size:18}),`Add photos`]})});return H.jsxs(`section`,{children:[o.length?H.jsx(ar,{shots:o.map(e=>({id:e.id,path:e.path,thumb:e.thumb})),add:n?c:void 0,actions:n?(e,t)=>H.jsx(i,{variant:`soft`,icon:H.jsx(D,{size:16}),onClick:()=>void s(e.id,t),children:`Delete photo`}):void 0}):c,a]})}function oo({day:e,e:t}){let[n,r]=V.useState(``),i=t?.tags??[],a=N(()=>ot(E()).map(e=>e.tag),[`journal`]),[o,s]=V.useState(!1),c=t=>{let n=b(t);r(``),n&&f(e,e=>({tags:[...new Set([...e.tags??[],n])]}),`Tag added`)},l=a.filter(e=>!i.includes(e)&&(!n||e.startsWith(b(n)))).slice(0,6);return H.jsxs(`section`,{className:`jr-tagbox`,onFocus:()=>s(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||(s(!1),n.trim()&&c(n))},children:[H.jsxs(`div`,{className:`row wrap gap-s`,children:[i.map(t=>H.jsxs(w,{tint:!0,onRemove:()=>f(e,e=>({tags:(e.tags??[]).filter(e=>e!==t)}),`Tag removed`),children:[`#`,t]},t)),H.jsx(`input`,{className:`jr-taginput`,"aria-label":`Add a tag`,placeholder:i.length?`Add another`:`Add tags`,value:n,autoCapitalize:`none`,enterKeyHint:`done`,autoComplete:`off`,onChange:e=>{/[,#]$/.test(e.target.value)&&e.target.value.length>1?c(e.target.value):r(e.target.value)},onKeyDown:t=>{t.key===`Enter`&&(t.preventDefault(),c(n)),t.key===`Backspace`&&!n&&i.length&&f(e,e=>({tags:(e.tags??[]).slice(0,-1)}),`Tag removed`)}})]}),o&&!!l.length&&H.jsx(`div`,{className:`row wrap gap-s jr-offer`,children:l.map(e=>H.jsx(`button`,{type:`button`,className:`chip`,onClick:()=>c(e),children:e},e))})]})}function so({day:e,e:t,onEdit:n}){if(!t)return H.jsx(`div`,{className:`panel jr-paper`,children:H.jsx(p,{title:`A blank page`,icon:H.jsx(st,{size:24,className:`faint`}),action:H.jsx(i,{variant:`primary`,onClick:n,children:`Write about this day`}),children:`Past days stay locked so nothing changes by accident.`})});let r=(t.gratitude??[]).filter(e=>!!e?.trim());return H.jsxs(`article`,{className:`panel jr-paper jr-read`,children:[(t.mood||t.energy)&&H.jsxs(`section`,{className:`row gap-l wrap`,children:[t.mood&&H.jsxs(`div`,{className:`row`,children:[H.jsx(o,{mood:t.mood,size:64,label:!1}),H.jsx(`p`,{className:`jr-mood-word`,children:se[t.mood]})]}),t.energy&&H.jsxs(`div`,{className:`row`,children:[H.jsx(ea,{v:t.energy}),H.jsxs(`span`,{className:`muted`,children:[k[t.energy],` energy`]})]})]}),!!I(t.reflection)&&H.jsxs(`section`,{children:[t.prompt&&H.jsx(`h2`,{className:`jr-asked`,children:t.prompt}),H.jsx(re,{html:t.reflection,className:`jr-prose`})]}),!!r.length&&H.jsxs(`section`,{children:[H.jsx(`h2`,{children:`Good things`}),H.jsx(`ul`,{className:`jr-good`,children:r.map((e,t)=>H.jsx(`li`,{children:e},t))})]}),H.jsx(ao,{day:e,e:t}),!!t.tags?.length&&H.jsx(`section`,{className:`row wrap gap-s`,children:t.tags.map(e=>H.jsx(aa,{tag:e},e))})]})}var co=e({default:()=>ls}),lo=V.lazy(()=>B(()=>import(`./Calendar-CbM28Frh.js`),__vite__mapDeps([0,1,2,3]))),uo=V.lazy(()=>B(()=>import(`./Timeline-rEUoFwSX.js`),__vite__mapDeps([4,1,5,2,3,6,7]))),es=V.lazy(()=>B(()=>import(`./Insights-BP0pWvTA.js`).then(e=>e.t),__vite__mapDeps([8,1,2,3]))),ts=V.lazy(()=>B(()=>import(`./Songs-ihENxsbr.js`),__vite__mapDeps([9,1,2,3,10]))),ns=V.lazy(()=>B(()=>import(`./Reviews-OYnlh1GJ.js`),__vite__mapDeps([11,1,2,3]))),rs=V.lazy(()=>B(()=>import(`./ReviewPage-CJ4f7mdm.js`),__vite__mapDeps([12,1,13,2,3,14,15,11,8]))),is=V.lazy(()=>B(()=>import(`./Letters-BIzh03uF.js`),__vite__mapDeps([16,1,17,2,3]))),as=V.lazy(()=>B(()=>import(`./ResetPage-CDNTtf3t.js`),__vite__mapDeps([18,1,2,3,19,20,21,22,23,15,24]))),os=V.lazy(()=>B(()=>import(`./Export-Kk5Elf23.js`),__vite__mapDeps([25,1,26,2,3,27]))),ss=V.lazy(()=>B(()=>import(`./SpotifyReturn-ClbDJcbO.js`),__vite__mapDeps([28,1,2,3]))),cs=e=>/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(e)&&Number(e.slice(8))<=new Date(Number(e.slice(0,4)),Number(e.slice(5,7)),0).getDate();function ls(){return H.jsx(V.Suspense,{fallback:H.jsx(`div`,{style:{minHeight:`100dvh`}}),children:H.jsxs(rr,{children:[H.jsx(j,{path:`/journal`,children:H.jsx(da,{})}),H.jsx(j,{path:`/journal/calendar`,children:H.jsx(lo,{})}),H.jsx(j,{path:`/journal/timeline/:view?`,children:e=>H.jsx(uo,{view:e.view===`photos`||e.view===`tags`?e.view:`entries`})}),H.jsx(j,{path:`/journal/insights`,children:H.jsx(es,{})}),H.jsx(j,{path:`/journal/songs`,children:H.jsx(ts,{})}),H.jsx(j,{path:`/journal/reviews`,children:H.jsx(ns,{})}),H.jsx(j,{path:`/journal/reviews/:kind/:start`,children:e=>{if(!([`week`,`month`,`year`].includes(e.kind)&&cs(e.start)))return H.jsx(R,{to:`/journal/reviews`});let t=ue(e.kind,e.start)[0];return t===e.start?t>a()?H.jsx(R,{to:`/journal/reviews`}):H.jsx(rs,{kind:e.kind,start:t},e.kind+t):H.jsx(R,{to:`/journal/reviews/${e.kind}/${t}`})}}),H.jsx(j,{path:`/journal/letters/:id?`,children:e=>H.jsx(is,{id:e.id})}),H.jsx(j,{path:`/journal/reset`,children:H.jsx(as,{})}),H.jsx(j,{path:`/journal/export`,children:H.jsx(os,{})}),H.jsx(j,{path:`/journal/spotify`,children:H.jsx(ss,{})}),H.jsx(j,{path:`/journal/:day`,children:e=>{let t=e.day;return!cs(t)||t>=a()?H.jsx(R,{to:`/journal`}):H.jsx(eo,{day:t},t)}}),H.jsx(j,{children:H.jsx(R,{to:`/journal`})})]})})}export{di as a,J as c,W as d,ls as default,Y as f,$ as i,na as l,li as m,ca as n,G as o,oa as p,Q as r,ta as s,co as t,q as u};