/* Pre-comp practice: skills, math question generators, English question bank, rule cards. */
window.PC=(function(){

/* ---------- Question bank: pure functions, no DOM ---------- */
const MIN='\u2212';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const r2=n=>Math.round(n*100)/100;
const num=n=>{const v=+(+n).toFixed(4);return (v<0?MIN:'')+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:4})};
const money=n=>'$'+r2(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const frac=(n,d)=>'<span class="fr"><sup>'+n+'</sup>\u2044<sub>'+d+'</sub></span>';
const sci=(m,e)=>num(m)+' \u00d7 10<sup>'+(e<0?MIN+Math.abs(e):e)+'</sup>';
const pw=(b,e)=>b+'<sup>'+(e<0?MIN+Math.abs(e):e)+'</sup>';
const ex=s=>'<span class="ex">'+s+'</span>';
function lin(terms){let o='';for(const [c,v] of terms){if(!c)continue;const a=Math.abs(c),b=(v&&a===1?'':num(a))+v;o+=o===''?(c<0?MIN:'')+b:(c<0?' '+MIN+' ':' + ')+b}return o||'0'}
function mc(skill,q,right,wrongs,why){const seen=new Set([right]);const w=[];for(const x of wrongs){if(!seen.has(x)&&!/\$-|\$0\.00/.test(x)){seen.add(x);w.push(x)}if(w.length===3)break}
  const ch=shuffle([right,...w]);return{skill,q,choices:ch,ans:[ch.indexOf(right)],multi:false,why}}
function ms(skill,q,rights,wrongs,why){const ch=shuffle([...rights,...wrongs]);return{skill,q,choices:ch,ans:rights.map(r=>ch.indexOf(r)).sort((a,b)=>a-b),multi:true,why}}

const SKILLS=[
 {id:'m_prop',subj:'math',name:'Proportional equations',focus:1},
 {id:'m_pct',subj:'math',name:'Percent of, discount, markup, tax',focus:0},
 {id:'m_chg',subj:'math',name:'Percent change and percent error',focus:0},
 {id:'m_int',subj:'math',name:'Simple interest',focus:0},
 {id:'m_like',subj:'math',name:'Combine and subtract expressions',focus:0},
 {id:'m_gcf',subj:'math',name:'Simplify, factor, evaluate',focus:0},
 {id:'m_intg',subj:'math',name:'Integers and equivalent operations',focus:0},
 {id:'m_sciw',subj:'math',name:'Write scientific notation',focus:1},
 {id:'m_scio',subj:'math',name:'Multiply and divide in scientific notation',focus:1},
 {id:'m_exp',subj:'math',name:'Zero and negative exponents',focus:1},
 {id:'m_root',subj:'math',name:'Roots, repeating decimals, fraction rates',focus:0},
 {id:'e_verb',subj:'eng',name:'Verb types',focus:1},
 {id:'e_parts',subj:'eng',name:'Objects and predicate words',focus:1},
 {id:'e_sent',subj:'eng',name:'Sentence types and clauses',focus:1},
 {id:'e_words',subj:'eng',name:'Nouns, adjectives, adverbs',focus:1},
 {id:'e_conj',subj:'eng',name:'Conjunctions and semicolons',focus:0},
 {id:'e_fig',subj:'eng',name:'Figurative language',focus:1},
 {id:'e_pov',subj:'eng',name:'Point of view and plot',focus:1},
 {id:'e_subj',subj:'eng',name:'Subjects, predicates, context clues',focus:0}
];

const G={
m_prop:[
 ()=>{const [b,s,k,inv]=pick([[2,5,0.4,2.5],[5,2,2.5,0.4],[1,4,0.25,4],[3,6,0.5,2],[4,5,0.8,1.25],[5,4,1.25,0.8]]);
  const [thing,unit]=pick([['A garden hose fills a '+b+'-gallon bucket','seconds'],['A pump fills a '+b+'-gallon tank','minutes'],['A faucet fills a '+b+'-gallon sink','minutes']]);
  return ms('m_prop',thing+' in '+s+' '+unit+'. The gallons, <i>g</i>, are proportional to the '+unit+', <i>t</i>. Select <b>all</b> the equations that fit.',
   ['<i>g</i> = '+k+'<i>t</i>','<i>t</i> = '+inv+'<i>g</i>','<i>g</i> = '+frac(b,s)+'<i>t</i>'],['<i>t</i> = '+k+'<i>g</i>','<i>g</i> = '+inv+'<i>t</i>'],
   'Unit rate: '+b+' ÷ '+s+' = '+k+' gallons per '+unit.slice(0,-1)+', so <i>g</i> = '+k+'<i>t</i>. The fraction '+frac(b,s)+' is the same number as '+k+'. Solving for <i>t</i> divides by '+k+', which gives <i>t</i> = '+inv+'<i>g</i>. Three answers are right, so keep checking after you find the first one.')},
 ()=>{const k=pick([20,25,30,40,60]),x=pick([5,10,15]),y=k*x;const [a,b]=pick([['bottles a machine fills','seconds'],['pages a printer prints','minutes'],['boxes a team packs','hours']]);
  return mc('m_prop','A graph of '+a+' is a straight line through (0, 0) and ('+x+', '+num(y)+'), with '+b+' on the <i>x</i>-axis. Which equation matches?',
   '<i>y</i> = '+k+'<i>x</i>',['<i>y</i> = '+x+'<i>x</i>','<i>y</i> = '+num(y)+'<i>x</i>','<i>y</i> = '+frac('<i>x</i>',k),'<i>y</i> = <i>x</i> + '+k],
   'The constant is <i>y</i> ÷ <i>x</i> = '+num(y)+' ÷ '+x+' = '+k+'. So <i>y</i> = '+k+'<i>x</i>.')},
 ()=>{const R=pick([75,450,1200,6000]);const [a,b]=pick([['A farm processes '+num(R)+' gallons of milk every hour','gallons'],['A factory makes '+num(R)+' bolts every hour','bolts'],['A bakery bakes '+num(R)+' rolls every hour','rolls']]);
  return mc('m_prop',a+'. Which equation gives the '+b+', <i>y</i>, in <i>x</i> hours?','<i>y</i> = '+num(R)+'<i>x</i>',
   ['<i>y</i> = '+num(R)+' + <i>x</i>','<i>y</i> = '+frac('<i>x</i>',num(R)),'<i>y</i> = '+frac(num(R),'<i>x</i>')],
   'Each hour adds another '+num(R)+', so multiply: <i>y</i> = '+num(R)+'<i>x</i>. Check with <i>x</i> = 2: that should be '+num(2*R)+'.')}
],
m_pct:[
 ()=>{const P=pick([39.99,64.5,48,25.5,79.99,120]),d=pick([15,20,25,30,40]),pay=r2(P*(1-d/100));
  return mc('m_pct','A '+pick(['video game','pair of running shoes','backpack','jacket'])+' usually costs '+money(P)+'. It is on sale for '+d+'% off. What is the sale price, to the nearest cent?',
   money(pay),[money(P*d/100),money(P-d),money(P-d/100),money(P*(1+d/100))],
   d+'% off means you pay '+(100-d)+'%. '+money(P)+' × '+num((100-d)/100)+' = '+money(pay)+'. The trap answer '+money(P*d/100)+' is the amount taken off, not the price.')},
 ()=>{const c=pick([40,50,54,60,80,85]),m=pick([20,25,35,45,60]),S=r2(c*(1+m/100));
  return mc('m_pct','A shop sells '+pick(['wireless keyboards','tennis rackets','desk lamps'])+' at a '+m+'% markup. The selling price is '+money(S)+'. What was the price before markup?',
   money(c),[money(S*(1-m/100)),money(S-m),money(S*m/100)],
   'Selling price = original × '+num(1+m/100)+'. So original = '+money(S)+' ÷ '+num(1+m/100)+' = '+money(c)+'. You cannot just take '+m+'% off the selling price, because the '+m+'% was of the smaller number.')},
 ()=>{const B=pick([24,34,42,56]),t=pick([6,8,10]),tot=r2(B*(1+t/100));
  return mc('m_pct','Dinner costs '+money(B)+' and there is a '+t+'% meals tax. What is the bill?',money(tot),[money(B*t/100),money(B+t),money(B*(1-t/100))],
   'Tax: '+money(B)+' × '+num(t/100)+' = '+money(B*t/100)+'. Add it on: '+money(tot)+'.')},
 ()=>{const N=pick([40,60,80,120,140]),p=pick([15,35,45,65,70,85]),v=N*p/100;
  return mc('m_pct',p+'% of the '+N+' students in a grade '+pick(['play an instrument','ride the bus','like hip-hop'])+'. How many students is that?',num(v),[num(N-p),num(p),num(Math.round(N/p*100)),num(v+10)],
   p+'% of '+N+' = '+num(p/100)+' × '+N+' = '+num(v)+'.')},
 ()=>{const W=pick([50,100,150,200,250]),p=pick([20,40,58,60,80]),part=W*p/100;
  return mc('m_pct','Clara has cycled '+num(part)+' km, which is '+p+'% of the trail. How long is the whole trail?',num(W)+' km',[num(Math.round(part*p/100))+' km',num(part+p)+' km',num(Math.round(part*(1+p/100)))+' km'],
   'Part = percent × whole, so whole = part ÷ percent = '+num(part)+' ÷ '+num(p/100)+' = '+num(W)+' km. The whole has to be bigger than the part.')}
],
m_chg:[
 ()=>{const w=pick([250,400,500,550,600,800]),a=50*ri(2,7),b=50*ri(2,7),p=Math.round((a+b)/w*100);
  return mc('m_chg','A kitten weighed '+w+' grams at its first visit. By the second visit it had gained '+a+' grams, and by the third visit another '+b+' grams. What is the percent increase since the first visit, to the nearest percent?',
   p+'%',[Math.round((w+a+b)/w*100)+'%',Math.round(a/w*100)+'%',Math.round((a+b)/(w+a+b)*100)+'%',(p+10)+'%'],
   'Total gain: '+a+' + '+b+' = '+(a+b)+'. Percent increase = gain ÷ <b>original</b> = '+(a+b)+' ÷ '+w+' ≈ '+p+'%.')},
 ()=>{const a=pick([7.5,12,20,25,40,48,60]),k=pick([5,8,10,12,15,20]),diff=a*k/100,e=r2(pick([a+diff,a-diff]));
  return mc('m_chg','Lucas estimates a board is '+num(e)+' inches wide. It is actually '+num(a)+' inches wide. What is the percent error?',
   k+'%',[r2(diff/e*100)+'%',(100-k)+'%',num(r2(diff*10))+'%',(k+5)+'%'],
   'Percent error = |estimate − actual| ÷ <b>actual</b>. The difference is '+num(r2(diff))+'. '+num(r2(diff))+' ÷ '+num(a)+' = '+num(k/100)+' = '+k+'%.')},
 ()=>{const o=pick([40,50,80,120,200]),k=pick([15,20,25,30,40]),n=o*(1-k/100);
  return mc('m_chg','A price drops from $'+o+' to $'+num(n)+'. What is the percent decrease?',k+'%',[r2((o-n)/n*100)+'%',num(o-n)+'%',(100-k)+'%',(k+10)+'%'],
   'Change: '+o+' − '+num(n)+' = '+num(o-n)+'. Divide by the starting price: '+num(o-n)+' ÷ '+o+' = '+k+'%.')}
],
m_int:[
 ()=>{const P=pick([800,1200,1500,2000,2200,2500,3000]),r=pick([3,4,5,6,8]),t=pick([2,3,4,5]),I=P*r*t/100;
  return mc('m_int','Elsa took out a '+t+'-year loan at a '+r+'% simple interest rate. She pays '+money(I)+' in interest. How much did she borrow?',
   money(P),[money(P*t),money(I*r*t/100),money(P/2),money(I*t)],
   '<i>I</i> = <i>Prt</i>, so <i>P</i> = <i>I</i> ÷ (<i>rt</i>) = '+num(I)+' ÷ ('+num(r/100)+' × '+t+') = '+num(I)+' ÷ '+num(r*t/100)+' = '+money(P)+'. Don\u2019t forget the '+t+' years.')},
 ()=>{const P=pick([800,1200,1500,2000,2500]),r=pick([3,4,5,6,8]),t=pick([2,3,4]),I=P*r*t/100;
  return mc('m_int','Noah borrowed '+money(P)+'. After '+t+' years he pays back the principal plus '+money(I)+' in simple interest. What was the annual interest rate?',
   r+'%',[(r*t)+'%',(r+1)+'%',num(r/10)+'%',(r+3)+'%'],
   'Interest for one year: '+num(I)+' ÷ '+t+' = '+num(I/t)+'. Rate: '+num(I/t)+' ÷ '+num(P)+' = '+num(r/100)+' = '+r+'%. The answer '+(r*t)+'% is the rate for all '+t+' years together.')},
 ()=>{const P=pick([600,900,1500,2400]),r=pick([2,4,5,7]),t=pick([2,3,5]),I=P*r*t/100;
  return mc('m_int','How much simple interest does '+money(P)+' earn at '+r+'% per year for '+t+' years?',money(I),[money(P*r/100),money(P+I),money(I*10),money(I/2)],
   '<i>I</i> = <i>Prt</i> = '+num(P)+' × '+num(r/100)+' × '+t+' = '+money(I)+'.')}
],
m_like:[
 ()=>{let a1,a2,b1,b2,c1,c2;do{a1=ri(-9,9);a2=ri(-9,9);b1=ri(-9,9);b2=ri(-9,9);c1=ri(2,15);c2=ri(2,15)}while(!a1||!a2||!b1||!b2||a1===a2||b1===b2||c1===c2||a1===-a2||b1===-b2);
  const [x,y]=pick([['b','k'],['m','n'],['x','y']]);
  return mc('m_like','Subtract:'+ex('('+lin([[a1,x],[c1,''],[b1,y]])+') '+MIN+' ('+lin([[c2,''],[a2,x],[b2,y]])+')'),
   lin([[a1-a2,x],[b1-b2,y],[c1-c2,'']]),[lin([[a1-a2,x],[b1+b2,y],[c1+c2,'']]),lin([[a1+a2,x],[b1+b2,y],[c1+c2,'']]),lin([[a2-a1,x],[b1-b2,y],[c1-c2,'']]),lin([[a1-a2,x],[b1-b2,y],[c1+c2,'']])],
   'The minus sign flips <b>every</b> term in the second parentheses: '+lin([[a1,x],[c1,''],[b1,y]])+' '+lin([[-c2,''],[-a2,x],[-b2,y]]).replace(/^\u2212/,MIN+' ').replace(/^(\d)/,'+ $1')+'. Then combine like terms: '+lin([[a1-a2,x],[b1-b2,y],[c1-c2,'']])+'.')},
 ()=>{let a,b,c,d;do{a=ri(2,9);b=ri(2,13);c=ri(2,9);d=ri(2,13)}while(a===c);
  return mc('m_like','Which expression is equivalent to'+ex(lin([[a,'x'],[b,'']])+' '+MIN+' ('+lin([[c,'x'],[-d,'']])+')'),
   lin([[a,'x'],[b,'']])+' + ('+lin([[-c,'x'],[d,'']])+')',[lin([[a,'x'],[b,'']])+' + ('+lin([[-c,'x'],[-d,'']])+')',lin([[a-c,'x'],[b-d,'']]),lin([[a+c,'x'],[b+d,'']])],
   'Subtracting a group is the same as adding its opposite. The opposite of '+lin([[c,'x'],[-d,'']])+' is '+lin([[-c,'x'],[d,'']])+': both signs change. It simplifies to '+lin([[a-c,'x'],[b+d,'']])+'.')},
 ()=>{let a,b,c,d;do{a=ri(2,6);b=ri(1,6);c=ri(-5,-1);d=ri(1,6)}while(a+c===0);const n=pick([frac(1,7),frac(1,5),frac(1,9)]);const den=n.match(/sub>(\d)/)[1];
  return mc('m_like','Find the sum:'+ex('('+frac(a,den)+'m '+MIN+' '+b+' + '+(d+2)+'n) + ('+frac(ri(1,1)*1,den)+'m '+MIN+' '+2+'n + '+(b+d)+')'),
   frac(a+1,den)+'m + '+d+'n + '+d,[frac(a+1,den)+'m + '+(d+4)+'n + '+(2*b+d),MIN+frac(a+1,den)+'m + '+d+'n '+MIN+' '+d,frac(a-1,den)+'m + '+d+'n + '+d],
   'Group like terms. The m terms: '+frac(a,den)+' + '+frac(1,den)+' = '+frac(a+1,den)+'. The n terms: '+(d+2)+' − 2 = '+d+'. The numbers: −'+b+' + '+(b+d)+' = '+d+'.')}
],
m_gcf:[
 ()=>gcfQ(0),()=>gcfQ(1),()=>gcfQ(2)
],
m_intg:[
 ()=>{const d=pick([4,5,6,8]),n=d*ri(3,12);
  return ms('m_intg','Select <b>all</b> the expressions equal to'+ex('('+MIN+n+') ÷ '+d),
   [n+' ÷ ('+MIN+d+')','('+MIN+n+') × '+frac(1,d),n+' × ('+MIN+frac(1,d)+')'],['('+MIN+n+') ÷ ('+MIN+d+')','('+MIN+n+') × ('+MIN+frac(1,d)+')'],
   'The answer is '+MIN+(n/d)+', a negative. One negative sign anywhere gives a negative; two negatives give a positive. Dividing by '+d+' is the same as multiplying by '+frac(1,d)+'.')},
 ()=>{const a=ri(2,12),b=ri(3,15);const t=pick([0,1,2]);
  if(t===0)return mc('m_intg','Evaluate:'+ex(MIN+a+' '+MIN+' ('+MIN+b+')'),num(b-a),[num(-a-b),num(a-b),num(a+b),num(b-a+1)],'Subtracting a negative is adding: −'+a+' + '+b+' = '+num(b-a)+'.');
  if(t===1)return mc('m_intg','Evaluate:'+ex('('+MIN+a+')('+MIN+b+')'),num(a*b),[num(-a*b),num(-a-b),num(a+b)],'Negative × negative is positive: '+a*b+'.');
  return mc('m_intg','Evaluate:'+ex(a+' '+MIN+' '+b+' × 2'),num(a-2*b),[num((a-b)*2),num(a+2*b),num(2*b-a)],'Multiply first: '+b+' × 2 = '+2*b+'. Then '+a+' − '+2*b+' = '+num(a-2*b)+'.')},
 ()=>{const v=pick([4.5,7,2.5,12,9.5]);const neg=pick([0,1]);
  return mc('m_intg',neg?'What is the additive inverse of '+MIN+v+'?':'Ari walks up '+v+' flights of stairs. How far down must Ari walk to represent the additive inverse?',
   neg?''+v:v+' flights',neg?[MIN+v,'0',frac(1,v)]:['0 flights',(v*2)+' flights',num(v/2)+' flights'],
   'A number plus its additive inverse equals 0. '+(neg?'−'+v+' + '+v+' = 0.':'Up '+v+' and down '+v+' puts Ari back at the start.'))}
],
m_sciw:[
 ()=>{const digits=pick(['1073','2504','36','815','47','6002','91']),e=pick([-9,-8,-7,-6,-5,-4]);const m=+(digits[0]+'.'+digits.slice(1));
  const s='0.'+'0'.repeat(-e-1)+digits;
  return mc('m_sciw','Which is '+s+' in scientific notation?',sci(m,e),[sci(m,e+1),sci(m,e-1),sci(m*10,e-1),sci(m,-e)],
   'Move the decimal point right until one nonzero digit is in front of it: '+num(m)+'. You moved it '+(-e)+' places, and the number is tiny, so the exponent is −'+(-e)+'. Count the jumps with your pencil, one at a time. (The answer with '+num(m*10)+' has the same value but is not scientific notation, because '+num(m*10)+' is not between 1 and 10.)')},
 ()=>{const digits=pick(['34','725','61','208','95','4']),e=pick([4,5,6,7,8]);const m=+(digits[0]+(digits.length>1?'.'+digits.slice(1):''));
  const s=(m*Math.pow(10,e)).toLocaleString('en-US',{maximumFractionDigits:0});
  return mc('m_sciw','Which is '+s+' in scientific notation?',sci(m,e),[sci(m,e+1),sci(m,e-1),sci(m,-e),sci(m*10,e-1)],
   'Put the decimal after the first digit: '+num(m)+'. It moved '+e+' places from the end of the number, and the number is large, so the exponent is +'+e+'.')},
 ()=>{const m=pick([3.2,7.05,1.9,4.6,8.01]),e=pick([-6,-5,-4,-3]);const d=String(m).replace('.','');const f=k=>'0.'+'0'.repeat(k-1)+d;
  return mc('m_sciw','Which number equals '+sci(m,e)+'?',f(-e),[f(-e+1),f(-e-1>0?-e-1:1),num(m*Math.pow(10,-e))],
   'A negative exponent makes a small number. Move the decimal '+(-e)+' places left: '+f(-e)+'. That leaves '+(-e-1)+' zeros between the decimal point and the '+d[0]+'.')}
],
m_scio:[
 ()=>{const a=pick([6.3,4.5,7.2,8.1,2.5,3.4]),b=pick([9,8,6,7,5,4]),m=ri(-6,-3),n=ri(-5,-2);const p=r2(a*b),big=p>=10,cm=big?r2(p/10):p,ce=big?m+n+1:m+n;
  return mc('m_scio','Find the product. Write the answer in scientific notation.'+ex('('+sci(a,m)+') × ('+sci(b,n)+')'),sci(cm,ce),
   big?[sci(p,m+n),sci(cm,m+n-1),sci(p,m+n-1),sci(cm,m*n)]:[sci(p,m*n),sci(p,m+n+1),sci(p,m+n-1),sci(p*10,m+n)],
   'Multiply the front numbers: '+a+' × '+b+' = '+num(p)+'. Add the exponents: '+m+' + '+n+' = '+(m+n)+'. That gives '+sci(p,m+n)+'.'+(big?' But '+num(p)+' is bigger than 10, so move the decimal one place left and raise the exponent by one: '+sci(cm,ce)+'. Going from −'+(-(m+n))+' up to −'+(-ce)+' is raising it.':''))},
 ()=>{const [q,b,x,y]=pick([[2.5,5.6,8,6],[2.5,4.8,7,5],[1.5,8,5,7],[3.5,4,9,5],[2.5,6,8,7]]),m=ri(-6,-3),n=ri(2,4);
  return mc('m_scio','Which is equivalent to'+ex('[('+sci(x,m)+') + ('+sci(y,m)+')] ÷ ('+sci(b,n)+')'),sci(q,m-n),[sci(q,m+n),sci(q,n-m),sci(q,m-n+1),sci(q,m-n-1)],
   'Top: the powers match, so add the fronts: '+x+' + '+y+' = '+(x+y)+', giving '+sci(x+y,m)+'. Divide the fronts: '+(x+y)+' ÷ '+b+' = '+q+'. <b>Subtract</b> the exponents: '+m+' − '+n+' = '+(m-n)+'. Answer: '+sci(q,m-n)+'.')},
 ()=>{const [q,b]=pick([[2,4],[3,2],[1.5,6],[4,2],[2.5,2]]),m=ri(3,8),n=ri(-4,-2);
  return mc('m_scio','Find the quotient in scientific notation.'+ex('('+sci(r2(q*b),m)+') ÷ ('+sci(b,n)+')'),sci(q,m-n),[sci(q,m+n),sci(q,n-m),sci(q,m-n-1)],
   'Divide the fronts: '+r2(q*b)+' ÷ '+b+' = '+q+'. Subtract exponents: '+m+' − (−'+(-n)+') = '+m+' + '+(-n)+' = '+(m-n)+'.')},
 ()=>{const [a,b,q]=pick([[2.4,6,0.4],[1.5,5,0.3],[3.6,9,0.4],[1.2,4,0.3],[4.5,9,0.5],[2.8,7,0.4],[1.8,3,0.6]]),m=ri(-6,6),n=pick([-4,-3,-2,2,3,4]),e=m-n,f=r2(q*10);
  return mc('m_scio','Find the quotient. Write the answer in scientific notation.'+ex('('+sci(a,m)+') ÷ ('+sci(b,n)+')'),sci(f,e-1),[sci(q,e),sci(f,e+1),sci(f,e),sci(f,m+n-1),sci(f,e-2)],
   'Divide the fronts: '+a+' ÷ '+b+' = '+q+'. Subtract the exponents: '+num(m)+' − '+(n<0?'('+num(n)+')':n)+' = '+num(e)+'. That gives '+sci(q,e)+'. But '+q+' is less than 1, so it is not finished. Move the decimal one place right to get '+f+'. The front got 10 times bigger, so the exponent goes <b>down</b> by one: '+sci(f,e-1)+'.')},
 ()=>{const big=Math.random()<0.6,p=big?pick([56.7,12.5,48,31.2,72.9,25.6,64]):pick([0.45,0.72,0.3,0.86,0.125]),e=pick([-9,-8,-7,-6,-5,-4,4,5,6,7]);
  const f=+(big?p/10:p*10).toFixed(4),ce=big?e+1:e-1,far=+(big?p/100:p*100).toFixed(4);
  return mc('m_scio','A calculation ends with the number below. Which is the same number written in correct scientific notation?'+ex(sci(p,e)),sci(f,ce),[sci(f,big?e-1:e+1),sci(f,e),sci(p,ce),sci(far,big?e+2:e-2)],
   'The front number has to be at least 1 and less than 10, and '+num(p)+' is not. Move the decimal one place '+(big?'left':'right')+' to get '+num(f)+'. That made the front 10 times '+(big?'smaller':'bigger')+', so the exponent goes '+(big?'<b>up</b>':'<b>down</b>')+' by one to keep the value the same: '+num(e)+' becomes '+num(ce)+'.'+(big&&e<0?' Up from '+num(e)+' is '+num(ce)+', because '+num(ce)+' is closer to zero.':'')+' Quick check: smaller front, bigger exponent. Bigger front, smaller exponent.')},
 ()=>{const a=pick([6.3,4.5,7.2,8.1,3.4]),b=pick([9,8,6,7,5]),m=ri(-6,-3),n=ri(-5,-2),p=r2(a*b),s=m+n,kind=pick(['s3','s3','s2','ok']),s2=kind==='s2'?m*n:s,e3=kind==='s3'?s2-1:s2+1;
  const work='Step 1: '+a+' × '+b+' = '+num(p)+'<br>Step 2: '+num(m)+' + ('+num(n)+') = '+num(s2)+'<br>Step 3: '+sci(p,s2)+' = '+sci(r2(p/10),e3);
  const ch=['Step 1','Step 2','Step 3','There is no mistake'],right=kind==='s2'?1:kind==='s3'?2:3;
  return {skill:'m_scio',q:'A student multiplied ('+sci(a,m)+') × ('+sci(b,n)+'). Where is the first mistake?'+ex(work),choices:ch,ans:[right],multi:false,
   why:kind==='s2'?'Step 2 multiplied the exponents. When you multiply powers of 10 you <b>add</b> the exponents: '+num(m)+' + ('+num(n)+') = '+num(s)+', not '+num(m*n)+'.'
     :kind==='s3'?'Step 3 moved the exponent the wrong way. Going from '+num(p)+' to '+num(r2(p/10))+' makes the front 10 times smaller, so the exponent has to go <b>up</b> by one: '+num(s)+' becomes '+num(s+1)+', not '+num(s-1)+'. The answer is '+sci(r2(p/10),s+1)+'.'
     :'Every step is right. The fronts multiply to '+num(p)+', the exponents add to '+num(s)+', and because '+num(p)+' is 10 or more the decimal moves left and the exponent goes up one to '+num(s+1)+'.'}},
 ()=>{const a=pick([6.3,4.5,7.2,8.1,2.5,3.4]),b=pick([9,8,6,7,5,4]);let m,n;do{m=ri(3,8);n=ri(-6,-2)}while(m+n===0||m+n===-1);const p=r2(a*b),s=m+n,f=r2(p/10);
  return mc('m_scio','Find the product. Write the answer in scientific notation.'+ex('('+sci(a,m)+') × ('+sci(b,n)+')'),sci(f,s+1),[sci(p,s),sci(f,s-1),sci(f,m-n),sci(f,s)],
   'Multiply the fronts: '+a+' × '+b+' = '+num(p)+'. Add the exponents: '+m+' + ('+num(n)+') = '+num(s)+'. That gives '+sci(p,s)+'. '+num(p)+' is 10 or more, so move the decimal one place left and raise the exponent by one: '+sci(f,s+1)+'.')}
],
m_exp:[
 ()=>{const x=pick([1,2,3]),y=pick([2,4,5]),k=ri(1,3),b=y*k,a=ri(7,16),v=a+k*x*x;
  return mc('m_exp','Evaluate for <i>x</i> = '+x+' and <i>y</i> = '+y+'.'+ex(a+'<i>x</i><sup>0</sup> + '+b+'<i>x</i><sup>2</sup> · <i>y</i><sup>'+MIN+'1</sup>'),num(v),
   [num(k*x*x),num(a+b*x*x*y),num(a*x+k*x*x+1),num(a+b*x*x-y),num(v+1)],
   'Anything (except 0) to the 0 power is 1, so '+a+'<i>x</i><sup>0</sup> = '+a+' × 1 = '+a+'. A power of −1 means divide: <i>y</i><sup>−1</sup> = '+frac(1,y)+'. So the second part is '+b+' × '+x*x+' ÷ '+y+' = '+k*x*x+'. Total: '+a+' + '+k*x*x+' = '+v+'.')},
 ()=>{const n=pick([2,3,4,5,10]),k=pick([2,3]),v=Math.pow(n,k);
  return mc('m_exp','What is '+pw(n,-k)+'?',frac(1,v),[MIN+v,MIN+(n*k),frac(1,n*k),''+v],
   'A negative exponent means "one over". '+pw(n,-k)+' = 1 ÷ '+pw(n,k)+' = '+frac(1,v)+'. It never makes the answer negative.')},
 ()=>{const n=pick([3,5,7,12,250]);const c=ri(2,9);
  return mc('m_exp','Evaluate:'+ex(c+' · '+pw(n,0)),''+c,['0',''+(c*n),'1',''+(c+n)],
   pw(n,0)+' = 1 (not 0). So '+c+' · 1 = '+c+'.')},
 ()=>{const b=pick([2,3,5,'x']),a=ri(2,6),c=ri(2,6);const t=pick([0,1]);
  if(t===0)return mc('m_exp','Simplify:'+ex(pw(b,a)+' · '+pw(b,c)),pw(b,a+c),[pw(b,a*c),pw(b,a+c+1),pw(b,Math.abs(a-c)||1)].concat(typeof b==='number'?[pw(b*b,a+c)]:[]),
   'Same base, multiplying: <b>add</b> the exponents. '+a+' + '+c+' = '+(a+c)+'.');
  return mc('m_exp','Simplify:'+ex(pw(b,-a)+' · '+pw(b,a+c)),pw(b,c),[pw(b,-a*(a+c)),pw(b,2*a+c),pw(b,-c)],
   'Add the exponents: −'+a+' + '+(a+c)+' = '+c+'.')}
],
m_root:[
 ()=>{const k=pick([26,15,37,50,11]);return mc('m_root','Solve: <i>x</i><sup>2</sup> = '+k,'<i>x</i> = ±√'+k,['<i>x</i> = √'+k,'<i>x</i> = ±'+k/2,'<i>x</i> = '+k/2],
   'Undo a square with a square root, and remember both signs: a positive and a negative number each square to '+k+'. Dividing by 2 is for 2<i>x</i>, not <i>x</i><sup>2</sup>.')},
 ()=>{const n=pick([6,7,8,9,11,12]);return mc('m_root','Solve: <i>x</i><sup>2</sup> = '+n*n,'<i>x</i> = ±'+n,['<i>x</i> = '+n,'<i>x</i> = ±'+(n*n/2),'<i>x</i> = '+(n*n/2)],
   n+' × '+n+' = '+n*n+', and (−'+n+') × (−'+n+') = '+n*n+' too. Both are solutions.')},
 ()=>{const n=pick([3,4,5,6,10]),V=n*n*n;return mc('m_root','A cube has a volume of '+num(V)+' cubic inches. What is its side length?',n+' in.',[num(r2(V/3))+' in.',num(r2(V/4))+' in.',num(r2(Math.sqrt(V)))+' in.',(n+1)+' in.'],
   'Volume of a cube = side × side × side. '+n+' × '+n+' × '+n+' = '+num(V)+', so the side is the cube root of '+num(V)+', which is '+n+'.')},
 ()=>{const n=pick([20,30,40,50,70,90,110]),f=Math.floor(Math.sqrt(n));return mc('m_root','√'+n+' is between which two whole numbers?',f+' and '+(f+1),[(f-1)+' and '+f,(f+1)+' and '+(f+2),(n/2-1)+' and '+(n/2)],
   f+'² = '+f*f+' and '+(f+1)+'² = '+(f+1)*(f+1)+'. '+n+' sits between them.')},
 ()=>{const d=pick([3,6,1,4,7,2,5,8]);const g=d%3===0?3:1;const rn=d/g,rd=9/g;
  return mc('m_root','Write the repeating decimal 0.'+d+d+d+'… (the '+d+' repeats forever) as a fraction.',frac(rn,rd),[frac(d,10),frac(d,100),frac(1,d===1?10:d),frac(d,99)],
   'One repeating digit goes over 9: 0.'+d+d+d+'… = '+frac(d,9)+(g>1?', which simplifies to '+frac(rn,rd):'')+'. '+frac(d,10)+' would be 0.'+d+' exactly, with no repeating.')},
 ()=>{const [gf,wf,amt,ans,per]=pick([[frac(1,4),frac(1,2),'1'+frac(1,2),'3 cups','2'],[frac(1,3),frac(2,3),'2','4 cups','2'],[frac(1,2),'1'+frac(1,2),'2','6 cups','3'],[frac(1,4),frac(3,4),'1','3 cups','3']]);
  return mc('m_root','A recipe uses '+gf+' cup of grits for every '+wf+' cup of water. How much water is needed for '+amt+' cups of grits?',ans,['1 cup','2 cups','7 cups','4 cups','3 cups','6 cups'],
   'Find the unit rate: '+wf+' ÷ '+gf+' = '+per+' cups of water for each cup of grits. Then '+amt+' × '+per+' = '+ans+'.')}
]};

function gcfQ(type){let g,a,b,c;const [x,y]=pick([['p','q'],['r','s'],['c','d'],['u','v'],['g','h']]);
  do{g=pick([3,4,5,6,7,8,9,12])*pick([1,1,-1]);a=pick([1,2]);b=ri(-5,5);c=ri(-6,6)}while(!b||!c||Math.abs(b)===1&&Math.abs(c)===1||a===2&&b%2===0||b===c);
  const A=g*a,B=g*b,C=g*c;const s1=ri(3,9)*pick([1,-1]),s2=ri(3,9)*pick([1,-1]),s3=ri(5,19)*pick([1,-1]);
  const long=lin([[A-s1,x],[B-s2,y],[C-s3,''],[s1,x],[s2,y],[s3,'']]);const simp=lin([[A,x],[B,y],[C,'']]);const fact=num(g)+'('+lin([[a,x],[b,y],[c,'']])+')';
  if(type===0)return mc('m_gcf','Simplify completely:'+ex(long),simp,[lin([[A-2*s1,x],[B,y],[C,'']]),lin([[A,x],[B-2*s2,y],[C,'']]),lin([[A,x],[B,y],[C-2*s3,'']]),lin([[A,x],[-B,y],[C,'']])],
   'Collect each kind of term, keeping the sign in front of it. '+x+' terms: '+num(A-s1)+' and '+num(s1)+' make '+num(A)+'. '+y+' terms: '+num(B-s2)+' and '+num(s2)+' make '+num(B)+'. Numbers: '+num(C-s3)+' and '+num(s3)+' make '+num(C)+'.');
  if(type===1)return mc('m_gcf','Factor using the GCF:'+ex(simp),fact,[num(g)+'('+lin([[a,x],[B,y],[C,'']])+')',num(g)+'('+lin([[a,x],[-b,y],[-c,'']])+')',num(g)+'('+lin([[a,x],[b,y],[c+1,'']])+')',num(g)+'('+lin([[a,x],[b,y],[-c,'']])+')'],
   'The greatest common factor of '+Math.abs(A)+', '+Math.abs(B)+' and '+Math.abs(C)+' is '+Math.abs(g)+(g<0?'. The first term is negative, so factor out '+num(g):'')+'. Divide every term by '+num(g)+': '+fact+'. Check by distributing back.');
  const x0=ri(-4,6)||2,y0=ri(-3,3)||-1,v=g*(a*x0+b*y0+c);
  return mc('m_gcf','What is the value when <i>'+x+'</i> = '+num(x0)+' and <i>'+y+'</i> = '+num(y0)+'?'+ex(fact),num(v),[num(g*(a*x0-b*y0+c)),num(g*(a*x0+b*y0-c)),num(-v),num(g*(a*x0+b*y0)+c),num(v+g)],
   'Substitute inside the parentheses: '+a*x0+' '+(b*y0<0?'− '+Math.abs(b*y0):'+ '+b*y0)+' '+(c<0?'− '+Math.abs(c):'+ '+c)+' = '+num(a*x0+b*y0+c)+'. Then multiply by '+num(g)+': '+num(v)+'. Watch the sign when a negative number goes in for the variable.');
}

const U=s=>'<u>'+s+'</u>';
const VT=['Transitive','Intransitive','Linking','Helping'];
const SP=['Direct object','Indirect object','Predicate nominative','Predicate adjective'];
const FL=['Simile','Metaphor','Personification','Hyperbole'];
const E=(skill,q,choices,a,why)=>({skill,q,choices,a,why});
const BANK=[
E('e_verb','What type of verb is underlined?'+ex('The soup '+U('tasted')+' salty after Dad added the broth.'),VT,2,'<b>Linking.</b> The soup is not doing any tasting. "Tasted" links the subject (soup) to a word that describes it (salty). Test: swap in "was". If the sentence still makes sense, it is linking.'),
E('e_verb','What type of verb is underlined?'+ex('Maya '+U('tasted')+' the soup before serving it.'),VT,0,'<b>Transitive.</b> Maya does the action, and "the soup" receives it. Ask "tasted what?" If there is an answer, the verb is transitive.'),
E('e_verb','Which word is the helping verb?'+ex('The team has practiced every day this week.'),['team','has','practiced','every'],1,'"Has" helps the main verb "practiced". A helping verb always comes with another verb right after it.'),
E('e_verb','Which word is the helping verb?'+ex('Leo was tired, but he did finish his project.'),['was','did','finish','tired'],1,'"Did" helps the main verb "finish". "Was" is a linking verb here, because no action verb follows it: it connects Leo to "tired". A helping verb needs a main verb to help.'),
E('e_verb','What type of verb is underlined?'+ex('The baby '+U('slept')+' through the thunderstorm.'),VT,1,'<b>Intransitive.</b> Ask "slept what?" There is no answer. "Through the thunderstorm" is a prepositional phrase telling when, not a direct object.'),
E('e_verb','What type of verb is underlined?'+ex('My brother '+U('became')+' the team captain.'),VT,2,'<b>Linking.</b> "Became" connects "brother" to a noun that renames him (captain). Become, seem, appear, feel, look, smell, taste and grow are common linking verbs.'),
E('e_verb','What type of verb is underlined?'+ex('The dog '+U('chased')+' the squirrel up the oak tree.'),VT,0,'<b>Transitive.</b> Chased what? The squirrel. A verb with a direct object is transitive.'),
E('e_verb','What type of verb is underlined?'+ex('She '+U('is')+' running in the relay tomorrow.'),VT,3,'<b>Helping.</b> The main verb is "running". "Is" helps it. Compare: "She is fast", where "is" stands alone and links.'),
E('e_verb','What type of verb is underlined?'+ex('The audience '+U('grew')+' restless during the long speech.'),VT,2,'<b>Linking.</b> Nobody is growing anything. "Grew" means "became" here and connects the audience to "restless".'),
E('e_verb','What type of verb is underlined?'+ex('The crowd '+U('cheered')+' loudly after the goal.'),VT,1,'<b>Intransitive.</b> "Loudly" tells how, and "after the goal" tells when. Nothing receives the action, so there is no direct object.'),

E('e_parts','How is the underlined word used?'+ex('Grandma mailed '+U('me')+' a birthday card.'),SP,1,'<b>Indirect object.</b> Mailed what? A card (direct object). To whom? Me. The indirect object sits between the verb and the direct object, with no "to" in front of it.'),
E('e_parts','How is the underlined word used?'+ex('Grandma mailed me a birthday '+U('card')+'.'),SP,0,'<b>Direct object.</b> Mailed what? A card. The direct object receives the action.'),
E('e_parts','How is the underlined word used?'+ex('I passed the ball to '+U('her')+'.'),['Direct object','Indirect object','Object of the preposition','Predicate nominative'],2,'<b>Object of the preposition.</b> "Her" comes right after the preposition "to". Once you see "to" or "for" in front, it is not an indirect object.'),
E('e_parts','How is the underlined word used?'+ex('My uncle is a '+U('pilot')+' for a cargo airline.'),SP,2,'<b>Predicate nominative.</b> After a linking verb (is), a <i>noun</i> that renames the subject is a predicate nominative. Uncle = pilot.'),
E('e_parts','How is the underlined word used?'+ex('The hallway seemed '+U('quiet')+' after the bell.'),SP,3,'<b>Predicate adjective.</b> After a linking verb (seemed), an <i>adjective</i> describing the subject is a predicate adjective.'),
E('e_parts','Which sentence has a direct object?',['The stew smells wonderful.','The cat hid under the porch.','We walked to the library.','He lent me his calculator.'],3,'Lent what? His calculator. In the others the verb is followed by an adjective or a prepositional phrase, and neither can be a direct object.'),
E('e_parts','How is the underlined word used?'+ex('Her backpack was a '+U('disaster')+' after the camping trip.'),SP,2,'<b>Predicate nominative.</b> "Disaster" is a noun (notice "a" in front of it) that renames the backpack after the linking verb "was". If it were an adjective like "messy", it would be a predicate adjective.'),
E('e_parts','How is the underlined word used?'+ex('The lemonade tasted '+U('sour')+'.'),SP,3,'<b>Predicate adjective.</b> "Sour" is an adjective describing lemonade after the linking verb "tasted".'),
E('e_parts','How is the underlined word used?'+ex('The coach gave the '+U('players')+' new jerseys.'),SP,1,'<b>Indirect object.</b> Gave what? Jerseys. To whom? The players.'),
E('e_parts','Which sentence has an indirect object?',['I wrote a letter to my aunt.','I wrote my aunt a letter.','I wrote neatly on the card.','My aunt is a writer.'],1,'"My aunt" sits between the verb and the direct object (letter). In the first choice "my aunt" follows "to", which makes it the object of a preposition.'),

E('e_sent','Classify the sentence.'+ex('Put your phone away before dinner.'),['Declarative','Imperative','Interrogative','Exclamatory'],1,'<b>Imperative.</b> It gives a command. The subject is an invisible "you". A declarative sentence states a fact instead.'),
E('e_sent','Classify the sentence.'+ex('Please hand me the stapler.'),['Declarative','Imperative','Interrogative','Exclamatory'],1,'<b>Imperative.</b> A polite request is still a command. It ends in a period, which is why it gets confused with declarative.'),
E('e_sent','Classify the sentence.'+ex('The museum opens at ten.'),['Declarative','Imperative','Interrogative','Exclamatory'],0,'<b>Declarative.</b> It makes a statement.'),
E('e_sent','Classify the sentence.'+ex('What a huge wave that was!'),['Declarative','Imperative','Interrogative','Exclamatory'],3,'<b>Exclamatory.</b> It shows strong feeling and ends in an exclamation point. It starts with "what" but does not ask anything.'),
E('e_sent','What type of sentence is this?'+ex('I wanted to go sledding, but the snow had melted.'),['Simple','Compound','Complex','Compound-complex'],1,'<b>Compound.</b> Two complete sentences joined by a comma and "but".'),
E('e_sent','What type of sentence is this?'+ex('Because the bus was late, we missed the first act.'),['Simple','Compound','Complex','Compound-complex'],2,'<b>Complex.</b> "Because the bus was late" cannot stand alone (dependent clause). One dependent clause plus one independent clause is complex.'),
E('e_sent','What type of sentence is this?'+ex('My cousin and I built a fort in the backyard.'),['Simple','Compound','Complex','Compound-complex'],0,'<b>Simple.</b> There are two subjects but only one clause: one subject group, one verb.'),
E('e_sent','Which choice is a dependent clause?',['The game ended early.','When the rain finally stopped','We ran outside.','I love thunderstorms.'],1,'It has a subject and verb, but "when" leaves you waiting for the rest. It cannot stand alone as a sentence.'),
E('e_sent','What type of sentence is this?'+ex('Although I studied, I was nervous, and my hands were shaking.'),['Simple','Compound','Complex','Compound-complex'],3,'<b>Compound-complex.</b> One dependent clause (although I studied) plus two independent clauses joined by "and".'),

E('e_words','What type of adjective is underlined?'+ex(U('Those')+' cookies are still warm.'),['Descriptive','Superlative','Demonstrative','Interrogative'],2,'<b>Demonstrative.</b> This, that, these and those point out which ones.'),
E('e_words','What type of adjective is underlined?'+ex('Of the two bikes, the red one is '+U('faster')+'.'),['Demonstrative','Interrogative','Comparative','Superlative'],2,'<b>Comparative.</b> It compares two things and ends in -er. Three or more things would use the superlative, "fastest".'),
E('e_words','What type of adjective is underlined?'+ex('That was the '+U('funniest')+' movie of the year.'),['Demonstrative','Interrogative','Comparative','Superlative'],3,'<b>Superlative.</b> -est compares three or more.'),
E('e_words','What type of adjective is underlined?'+ex(U('Which')+' jacket is yours?'),['Descriptive','Superlative','Demonstrative','Interrogative'],3,'<b>Interrogative.</b> Which, what and whose ask a question about a noun.'),
E('e_words','What type of adverb is underlined?'+ex('The dancer moved '+U('smoothly')+' across the stage.'),['Time','Place','Manner','Negation'],2,'<b>Manner.</b> It tells <i>how</i> the dancer moved. Most -ly adverbs are adverbs of manner.'),
E('e_words','What type of adverb is underlined?'+ex('We will leave '+U('tomorrow')+'.'),['Time','Place','Manner','Negation'],0,'<b>Time.</b> It tells <i>when</i>.'),
E('e_words','What type of adverb is underlined?'+ex('Please put the boxes '+U('outside')+'.'),['Time','Place','Manner','Negation'],1,'<b>Place.</b> It tells <i>where</i>.'),
E('e_words','What type of adverb is underlined?'+ex('She did '+U('not')+' hear the alarm.'),['Time','Place','Manner','Negation'],3,'<b>Negation.</b> "Not" and "never" make the verb negative. Negation is only for words that mean "no".'),
E('e_words','What type of adverb is underlined?'+ex('The goalie '+U('carefully')+' watched the ball.'),['Time','Place','Manner','Negation'],2,'<b>Manner.</b> How did the goalie watch? Carefully.'),
E('e_words','What type of noun is underlined?'+ex('We visited '+U('Chicago')+' last summer.'),['Abstract','Common','Proper','Plural'],2,'<b>Proper.</b> It names one specific place and is capitalized.'),
E('e_words','Which underlined word is an abstract noun?'+ex('The '+U('coach')+' praised the '+U('teamwork')+' of her '+U('players')+' at the '+U('stadium')+'.'),['coach','teamwork','players','stadium'],1,'You cannot see or touch teamwork. It is an idea, so it is abstract. The others are people or places.'),

E('e_conj','Identify the underlined words.'+ex(U('Neither')+' the cat '+U('nor')+' the dog wanted a bath.'),['Coordinating conjunctions','Correlative conjunctions','Subordinating conjunctions','Linking verbs'],1,'<b>Correlative.</b> They work as a pair: either/or, neither/nor, both/and, not only/but also.'),
E('e_conj','Identify the underlined words.'+ex(U('Both')+' my mom '+U('and')+' my dad came to the game.'),['Coordinating conjunctions','Correlative conjunctions','Subordinating conjunctions','Helping verbs'],1,'<b>Correlative.</b> "Both … and" is a pair that works together.'),
E('e_conj','Identify the underlined word.'+ex('We stayed inside '+U('because')+' it was hailing.'),['Coordinating conjunction','Correlative conjunction','Subordinating conjunction','Preposition'],2,'<b>Subordinating.</b> "Because" begins a dependent clause. Others: although, since, when, if, until, while.'),
E('e_conj','Identify the underlined word.'+ex('I like apples, '+U('but')+' my sister prefers pears.'),['Coordinating conjunction','Correlative conjunction','Subordinating conjunction','Preposition'],0,'<b>Coordinating.</b> The seven are FANBOYS: for, and, nor, but, or, yet, so.'),
E('e_conj','Which sentence has a coordinating conjunction?',['I slept late since it was Saturday.','He wanted pizza, so he called the shop.','The bird sat above the door.','She ran until she was tired.'],1,'"So" is one of the FANBOYS. "Since" and "until" are subordinating, and "above" is a preposition.'),
E('e_conj','Which word is <b>not</b> a coordinating conjunction?',['for','yet','although','nor'],2,'"Although" is subordinating. For, yet and nor are all in FANBOYS.'),
E('e_conj','Which sentence uses a semicolon correctly?',['I love winter; because it snows.','We packed; sandwiches, chips, and fruit.','The trail was steep; we rested often.','She likes; hiking and biking.'],2,'A semicolon joins two complete sentences. Cover the semicolon: both halves must stand alone. "Because it snows" cannot.'),
E('e_conj','Which sentence uses a semicolon correctly?',['My dog is small; but he is loud.','My dog is small; he is very loud.','My dog; is small and loud.','My dog is small and; loud.'],1,'Both sides are complete sentences and there is no conjunction. With "but", use a comma instead.'),

E('e_fig','What type of figurative language is this?'+ex('The classroom was a zoo after the fire drill.'),FL,1,'<b>Metaphor.</b> It says one thing <i>is</i> another, with no "like" or "as".'),
E('e_fig','What type of figurative language is this?'+ex('Her smile was as bright as the sun.'),FL,0,'<b>Simile.</b> It compares using "as". Similes always have "like" or "as".'),
E('e_fig','What type of figurative language is this?'+ex('The old stairs groaned under my feet.'),FL,2,'<b>Personification.</b> Stairs cannot groan. A human action is given to a thing.'),
E('e_fig','What type of figurative language is this?'+ex('I have told you a million times to shut the door.'),FL,3,'<b>Hyperbole.</b> A huge exaggeration that is not meant literally.'),
E('e_fig','What type of figurative language is this?'+ex('My brother is a bottomless pit at dinner.'),FL,1,'<b>Metaphor.</b> No "like" or "as", so it is not a simile. He <i>is</i> the pit.'),
E('e_fig','What type of figurative language is this?'+ex('The leaves danced across the playground.'),FL,2,'<b>Personification.</b> Dancing is something people do. When a thing does a living action (dance, swim, whisper, race), look for personification first.'),
E('e_fig','What type of figurative language is this?'+ex('He ran like a cheetah.'),FL,0,'<b>Simile.</b> The word "like" gives it away.'),
E('e_fig','What type of figurative language is this?'+ex('Raindrops raced down the window, chasing each other to the sill.'),['Simile','Metaphor','Personification','Alliteration'],2,'<b>Personification.</b> Raindrops cannot race or chase. Nothing is being called something else, so it is not a metaphor.'),
E('e_fig','Which sentence contains personification?',['The lake was a mirror.','My cat meowed at the door.','The alarm clock screamed at me to wake up.','He is as tall as a tree.'],2,'A clock cannot scream. The cat meowing is just what cats do, so that one is literal.'),
E('e_fig','What type of figurative language is this?'+ex('Busy bees buzzed by the blooming bushes.'),['Simile','Metaphor','Personification','Alliteration'],3,'<b>Alliteration.</b> The same beginning sound repeats: b, b, b.'),

E('e_pov','The narrator is <b>not</b> a character in the story, and the reader hears the thoughts and feelings of only <b>one</b> character. Which point of view is this?',['First person','Third person limited','Third person omniscient','Third person objective'],1,'<b>Third person limited.</b> "Not a character" rules out first person. One character\u2019s thoughts = limited. Everyone\u2019s thoughts = omniscient. No thoughts at all = objective.'),
E('e_pov','The narrator is not a character and knows the thoughts and feelings of <b>every</b> character. Which point of view is this?',['First person','Third person limited','Third person omniscient','Third person objective'],2,'<b>Omniscient</b> means "all-knowing".'),
E('e_pov','The narrator reports only what characters say and do, like a camera, and never shares anyone\u2019s thoughts. Which point of view is this?',['First person','Third person limited','Third person omniscient','Third person objective'],3,'<b>Third person objective.</b> Facts only, no thoughts.'),
E('e_pov','Which point of view is this passage?'+ex('I grabbed my helmet and sprinted to the field. My heart was pounding before the whistle even blew.'),['First person','Second person','Third person limited','Third person omniscient'],0,'<b>First person.</b> The narrator is in the story and says "I" and "my".'),
E('e_pov','Which point of view is this passage?'+ex('You open the door and step into the dark hallway. Your flashlight flickers.'),['First person','Second person','Third person limited','Third person objective'],1,'<b>Second person.</b> The reader is the character: "you".'),
E('e_pov','Which point of view is this passage?'+ex('Jada stared at the test and wondered whether she had studied enough. Across the room, Mr. Ortiz graded papers.'),['First person','Third person limited','Third person omniscient','Third person objective'],1,'<b>Third person limited.</b> It uses "she", and we hear only Jada\u2019s thoughts, not Mr. Ortiz\u2019s.'),
E('e_pov','Which part of a story introduces the characters and setting?',['Rising action','Exposition','Climax','Resolution'],1,'<b>Exposition</b> comes first and sets everything up.'),
E('e_pov','Which part of a story is the turning point, where the tension is highest?',['Rising action','Falling action','Climax','Exposition'],2,'<b>Climax.</b> Rising action builds up to it, and falling action comes after.'),
E('e_pov','In which part of a story does the conflict develop and the tension build?',['Rising action','Exposition','Falling action','Resolution'],0,'<b>Rising action</b> is everything between the setup and the climax.'),
E('e_pov','Which part of a story comes right after the climax, as events wind down?',['Exposition','Rising action','Falling action','Resolution'],2,'<b>Falling action</b> follows the climax. The resolution is the very end, where the last problems are settled.'),

E('e_subj','What is the simple subject?'+ex('After the storm, the tired hikers reached the cabin.'),['storm','the tired hikers','hikers','cabin'],2,'The simple subject is the one main noun, without "the" or describing words. "Storm" is inside a prepositional phrase, so it cannot be the subject.'),
E('e_subj','What is the simple subject?'+ex('The box of old photos sat in the attic.'),['box','photos','attic','The box of old photos'],0,'What sat? The box. "Of old photos" is a prepositional phrase. The subject is never inside one.'),
E('e_subj','What is the simple predicate?'+ex('The chef carefully sliced the onions.'),['chef','carefully','sliced','onions'],2,'The simple predicate is just the verb.'),
E('e_subj','Which sentence has a compound predicate?',['Tom and Ana raced home.','The puppy barked and wagged its tail.','I read before I fell asleep.','The road was blocked by snow and by ice.'],1,'One subject (puppy) does two verbs (barked, wagged). "Tom and Ana" is a compound <i>subject</i>.'),
E('e_subj','Which sentence has a compound subject?',['My sister and her friend baked cookies.','My sister baked and decorated cookies.','My sister baked cookies and brownies.','My sister baked cookies, and I ate them.'],0,'Two subjects (sister, friend) share one verb.'),
E('e_subj','Use context clues. What does the underlined word mean?'+ex('The puppy was '+U('timid')+' at first, hiding behind the couch whenever guests arrived.'),['Shy','Playful','Hungry','Loud'],0,'Hiding from guests is the clue.'),
E('e_subj','Use context clues. What does the underlined word mean?'+ex('The directions were so '+U('ambiguous')+' that each of us built something different.'),['Short','Unclear','Detailed','Simple'],1,'If everyone built something different, the directions could be read more than one way.'),
E('e_subj','Use context clues. What does the underlined word mean?'+ex('The trail looked dangerous, but Nora walked on, '+U('resolute')+', and never once looked back.'),['Frightened','Tired','Determined','Confused'],2,'The word "but" signals a contrast with "dangerous": she kept going anyway.')
].map((q,i)=>Object.assign(q,{id:q.skill+'-'+i}));

const K=(s,f,b)=>({s,f,b});
const CARDS=[
K('m_exp','What is any number (except 0) raised to the power 0?','1. So 16x⁰ = 16 × 1 = 16. It is never 0.'),
K('m_exp','What does a negative exponent mean?','"One over." y⁻¹ = 1/y and 2⁻³ = 1/8. It does not make the number negative.'),
K('m_exp','Same base: what happens to the exponents when you multiply? When you divide?','Multiply: add the exponents. Divide: subtract them. 3⁴ · 3² = 3⁶ and 3⁴ ÷ 3² = 3².'),
K('m_sciw','What makes a number proper scientific notation?','A front number from 1 up to (but not including) 10, times a power of 10. 56.7 × 10⁻⁸ is not. 5.67 × 10⁻⁷ is.'),
K('m_sciw','Writing a tiny number like 0.0000042 in scientific notation: what sign is the exponent, and how do you find it?','Negative. Count the jumps the decimal makes to land after the first nonzero digit: 6 jumps, so 4.2 × 10⁻⁶.'),
K('m_scio','How do you multiply two numbers in scientific notation?','Multiply the front numbers, add the exponents. If the front is 10 or more, move the decimal one place left and raise the exponent by 1.'),
K('m_scio','How do you divide two numbers in scientific notation?','Divide the front numbers, subtract the exponents (top minus bottom). Subtracting a negative means adding.'),
K('m_prop','In y = kx, how do you find k?','k = y ÷ x, the unit rate. 2 gallons in 5 seconds gives k = 2/5 = 0.4, so g = 0.4t.'),
K('m_prop','g = 0.4t. Is t = 2.5g the same relationship?','Yes. Divide both sides by 0.4. On "select all" questions, check every choice: decimals, fractions and the solved-for-t form can all be right.'),
K('m_chg','Percent change formula','Change ÷ original × 100. Always divide by the starting amount.'),
K('m_chg','Percent error formula','|estimate − actual| ÷ actual × 100. Divide by the actual value, not the estimate.'),
K('m_pct','Fast way to take 20% off a price','Multiply by 0.80. You pay 100% − 20% = 80%.'),
K('m_pct','A price already includes a 45% markup. How do you get back to the original?','Divide by 1.45. Do not subtract 45% of the marked-up price.'),
K('m_pct','You know the part and the percent. How do you find the whole?','Whole = part ÷ percent. 87 km is 58% of the trail: 87 ÷ 0.58 = 150 km.'),
K('m_int','Simple interest formula, and how to solve for P and r','I = Prt. P = I ÷ (rt). r = I ÷ (Pt). Write the rate as a decimal and do not forget the years.'),
K('m_like','What does a minus sign in front of parentheses do?','It flips the sign of every term inside. −(6 + 4b − 2k) becomes −6 − 4b + 2k.'),
K('m_gcf','How do you factor with the GCF?','Find the largest number that divides every term. Divide each term by it and write it out front. Check by distributing back.'),
K('m_intg','Sign rules for multiplying and dividing','One negative gives a negative. Two negatives give a positive. Dividing by 5 is the same as multiplying by 1/5.'),
K('m_root','How many solutions does x² = 26 have?','Two: x = ±√26. A positive and a negative number both square to 26.'),
K('m_root','How do you write 0.333… or 0.777… as a fraction?','One repeating digit goes over 9. 0.777… = 7/9. 0.333… = 3/9 = 1/3.'),
K('e_verb','How do you test for a linking verb?','Swap it for "is" or "was". If the sentence still makes sense, it is linking. "The soup tasted salty" → "The soup was salty."'),
K('e_verb','What makes a verb a helping verb?','It comes with a main verb right after it: has practiced, did finish, is running. Alone ("She was tired") it is a linking verb.'),
K('e_verb','Transitive or intransitive?','Ask "verb what?" An answer means transitive (chased the squirrel). No answer means intransitive (slept through the storm).'),
K('e_parts','Direct object vs. indirect object','Direct object answers "verb what?" Indirect object answers "to whom?" and sits between the verb and the direct object: gave the players jerseys.'),
K('e_parts','Predicate nominative vs. predicate adjective','Both follow a linking verb. A noun that renames the subject is a predicate nominative (is a pilot). An adjective that describes it is a predicate adjective (seemed quiet).'),
K('e_parts','A word comes right after "to", "for" or "with". What is it?','The object of the preposition. It cannot be a direct or indirect object.'),
K('e_sent','The four sentence purposes','Declarative states. Imperative commands (the subject is an invisible "you"). Interrogative asks. Exclamatory shows strong feeling.'),
K('e_sent','Simple, compound, complex, compound-complex','Simple: one independent clause. Compound: two joined by a comma + FANBOYS or a semicolon. Complex: one independent + a dependent clause. Compound-complex: two independent + a dependent.'),
K('e_words','The four adverb types on the test','Time (when: tomorrow). Place (where: outside). Manner (how: gracefully, most -ly words). Negation (not, never).'),
K('e_words','Comparative vs. superlative','Comparative compares two (-er, better). Superlative compares three or more (-est, best).'),
K('e_conj','Three kinds of conjunctions','Coordinating: FANBOYS (for, and, nor, but, or, yet, so). Correlative: pairs (either/or, neither/nor, both/and). Subordinating: because, although, when, since, if.'),
K('e_conj','When is a semicolon correct?','Between two complete sentences with no conjunction. Cover the semicolon: each side must stand alone.'),
K('e_fig','Simile, metaphor, personification, hyperbole','Simile: compares with like or as. Metaphor: says one thing is another. Personification: a thing does something living (sweat swimming, wind whispering). Hyperbole: huge exaggeration.'),
K('e_pov','The points of view','First: I/me, narrator is in the story. Second: you. Third limited: one character\'s thoughts. Third omniscient: everyone\'s thoughts. Third objective: no thoughts at all.'),
K('e_pov','Plot in order','Exposition → rising action → climax → falling action → resolution.'),
K('e_subj','Where is the simple subject never found?','Inside a prepositional phrase. "The box of old photos sat in the attic": the subject is box, not photos.')
].map((c,i)=>Object.assign(c,{id:'c'+i}));
const SENT4=['Declarative','Imperative','Interrogative','Exclamatory'],STRUCT=['Simple','Compound','Complex','Compound-complex'],ADV=['Time','Place','Manner','Negation'];
const CONJ=['Coordinating conjunction','Correlative conjunction','Subordinating conjunction','Preposition'],CONJS=['Coordinating conjunctions','Correlative conjunctions','Subordinating conjunctions','Helping verbs'];
const POV=['First person','Third person limited','Third person omniscient','Third person objective'],PLOT=['Exposition','Rising action','Climax','Falling action'];
const BANK2=[
E('e_verb','What type of verb is underlined?'+ex('The cookies '+U('smell')+' wonderful.'),VT,2,'<b>Linking.</b> Cookies cannot sniff anything. "Smell" links cookies to "wonderful". Swap test: "The cookies are wonderful" still works.'),
E('e_verb','What type of verb is underlined?'+ex('Dad '+U('smelled')+' the milk before pouring it.'),VT,0,'<b>Transitive.</b> Here Dad really does the smelling. Smelled what? The milk. Same verb as the cookie sentence, different job.'),
E('e_verb','Which word is the helping verb?'+ex('We should leave before the rain starts.'),['should','leave','before','starts'],0,'"Should" helps the main verb "leave". Should, could, would, can, may, might, must and will are always helping verbs.'),
E('e_verb','Which word is the helping verb?'+ex('The dog is happy because his owner has returned.'),['is','happy','has','returned'],2,'"Has" helps "returned". "Is" stands alone and links the dog to "happy", so it is a linking verb here.'),
E('e_verb','What type of verb is underlined?'+ex('The bell '+U('rang')+' at noon.'),VT,1,'<b>Intransitive.</b> Rang what? No answer. "At noon" is a prepositional phrase telling when.'),
E('e_verb','What type of verb is underlined?'+ex('Priya '+U('kicked')+' the ball over the fence.'),VT,0,'<b>Transitive.</b> Kicked what? The ball.'),
E('e_verb','What type of verb is underlined?'+ex('My grandmother '+U('was')+' a nurse for thirty years.'),VT,2,'<b>Linking.</b> No other verb follows "was", so it is not helping. It links grandmother to "nurse".'),
E('e_verb','What type of verb is underlined?'+ex('They '+U('were')+' building a treehouse all weekend.'),VT,3,'<b>Helping.</b> The main verb is "building". "Were" helps it.'),
E('e_verb','What type of verb is underlined?'+ex('The sky '+U('turned')+' orange at sunset.'),VT,2,'<b>Linking.</b> "Turned" means "became" here. It links sky to "orange".'),
E('e_verb','What type of verb is underlined?'+ex('The driver '+U('turned')+' the wheel sharply.'),VT,0,'<b>Transitive.</b> Turned what? The wheel. The driver is doing an action to something.'),
E('e_verb','What type of verb is underlined?'+ex('He '+U('remained')+' calm during the storm.'),VT,2,'<b>Linking.</b> "Remained" connects "he" to the describing word "calm". Swap test: "He was calm."'),
E('e_verb','Which sentence has a linking verb?',['She looked for her keys.','She looked tired after practice.','She looked at the map.','She looked under the bed.'],1,'Only in "looked tired" does the verb connect the subject to a describing word. In the others she is actually using her eyes.'),

E('e_parts','How is the underlined word used?'+ex('Mr. Lee taught the '+U('class')+' a new song.'),SP,1,'<b>Indirect object.</b> Taught what? A song. To whom? The class.'),
E('e_parts','How is the underlined word used?'+ex('Mr. Lee taught the class a new '+U('song')+'.'),SP,0,'<b>Direct object.</b> Taught what? A song.'),
E('e_parts','How is the underlined word used?'+ex('The winner of the contest was '+U('Maria')+'.'),SP,2,'<b>Predicate nominative.</b> A noun after the linking verb "was" that renames the subject. Winner = Maria.'),
E('e_parts','How is the underlined word used?'+ex('After the race, the runners felt '+U('exhausted')+'.'),SP,3,'<b>Predicate adjective.</b> "Exhausted" describes the runners after the linking verb "felt".'),
E('e_parts','How is the underlined word used?'+ex('We bought a gift for our '+U('teacher')+'.'),['Direct object','Indirect object','Object of the preposition','Predicate nominative'],2,'<b>Object of the preposition.</b> "Teacher" follows "for". Compare: "We bought our teacher a gift", where teacher would be the indirect object.'),
E('e_parts','How is the underlined word used?'+ex('Dad read '+U('us')+' a story.'),SP,1,'<b>Indirect object.</b> Read what? A story. To whom? Us.'),
E('e_parts','How is the underlined word used?'+ex('The puppy chewed my favorite '+U('shoe')+'.'),SP,0,'<b>Direct object.</b> Chewed what? My shoe.'),
E('e_parts','How is the underlined word used?'+ex('That building is the oldest '+U('library')+' in the city.'),SP,2,'<b>Predicate nominative.</b> Building = library. It is a noun, so it cannot be a predicate adjective.'),
E('e_parts','How is the underlined word used?'+ex('Tasha sent a postcard to her '+U('friend')+'.'),['Direct object','Indirect object','Object of the preposition','Predicate adjective'],2,'<b>Object of the preposition.</b> The word "to" in front makes it the object of a preposition, even though it answers "to whom?"'),
E('e_parts','Which sentence has a predicate adjective?',['The clown juggled five pins.','The milk smells sour.','My sister is a goalie.','He ran across the field.'],1,'"Sour" is an adjective describing milk after a linking verb. "Goalie" is a noun, so that one is a predicate nominative.'),
E('e_parts','Which sentence has a predicate nominative?',['The water felt cold.','We painted the fence.','Ms. Ruiz became our principal.','She walked quickly.'],2,'"Principal" is a noun that renames Ms. Ruiz after the linking verb "became".'),

E('e_sent','Classify the sentence.'+ex('Did you finish your science project?'),SENT4,2,'<b>Interrogative.</b> It asks a question.'),
E('e_sent','Classify the sentence.'+ex('I can\u2019t believe we won!'),SENT4,3,'<b>Exclamatory.</b> Strong feeling, exclamation point.'),
E('e_sent','Classify the sentence.'+ex('Take out the trash before you leave.'),SENT4,1,'<b>Imperative.</b> It tells someone to do something. If the sentence starts with a verb and the subject is an unwritten "you", it is imperative.'),
E('e_sent','Classify the sentence.'+ex('The library closes early on Sundays.'),SENT4,0,'<b>Declarative.</b> It states a fact.'),
E('e_sent','Classify the sentence.'+ex('Clean your room before tennis practice begins, please.'),SENT4,1,'<b>Imperative.</b> It starts with the verb "clean" and gives an order. The period at the end does not make it declarative.'),
E('e_sent','What type of sentence is this?'+ex('The rain stopped, so we went outside.'),STRUCT,1,'<b>Compound.</b> Two complete sentences joined by a comma and "so".'),
E('e_sent','What type of sentence is this?'+ex('When the bell rings, students line up.'),STRUCT,2,'<b>Complex.</b> "When the bell rings" is a dependent clause attached to one independent clause.'),
E('e_sent','What type of sentence is this?'+ex('Maya plays soccer and runs track.'),STRUCT,0,'<b>Simple.</b> One subject with two verbs is still one clause. A compound sentence needs a second subject: "Maya plays soccer, and she runs track."'),
E('e_sent','What type of sentence is this?'+ex('We can walk to the park, or we can ride our bikes.'),STRUCT,1,'<b>Compound.</b> Two independent clauses joined by a comma and "or".'),
E('e_sent','What type of sentence is this?'+ex('I will call you after I finish dinner.'),STRUCT,2,'<b>Complex.</b> "After I finish dinner" has a subject and verb but cannot stand alone.'),
E('e_sent','Which choice is an independent clause?',['Because I was hungry','While the cake baked','The dog barked.','If it snows tomorrow'],2,'It is the only one that is a complete thought. The others start with a subordinating word and leave you waiting.'),

E('e_words','What type of adjective is underlined?'+ex(U('This')+' backpack is mine.'),['Descriptive','Superlative','Demonstrative','Interrogative'],2,'<b>Demonstrative.</b> It points out which backpack.'),
E('e_words','What type of adjective is underlined?'+ex(U('What')+' time does the movie start?'),['Descriptive','Superlative','Demonstrative','Interrogative'],3,'<b>Interrogative.</b> It asks a question about the noun "time".'),
E('e_words','What type of adjective is underlined?'+ex('She is the '+U('smartest')+' person I know.'),['Demonstrative','Interrogative','Comparative','Superlative'],3,'<b>Superlative.</b> -est: the most out of everyone.'),
E('e_words','What type of adjective is underlined?'+ex('My new bike is '+U('lighter')+' than my old one.'),['Demonstrative','Interrogative','Comparative','Superlative'],2,'<b>Comparative.</b> Two bikes are being compared, and "than" is a clue.'),
E('e_words','What type of adverb is underlined?'+ex('The baby slept '+U('peacefully')+'.'),ADV,2,'<b>Manner.</b> How did the baby sleep? Peacefully.'),
E('e_words','What type of adverb is underlined?'+ex('He answered the question '+U('politely')+'.'),ADV,2,'<b>Manner.</b> It tells how he answered. An -ly word that tells how is manner, not negation.'),
E('e_words','What type of adverb is underlined?'+ex('I will call you '+U('later')+'.'),ADV,0,'<b>Time.</b> When? Later.'),
E('e_words','What type of adverb is underlined?'+ex('We arrived '+U('early')+' for the concert.'),ADV,0,'<b>Time.</b> It tells when we arrived.'),
E('e_words','What type of adverb is underlined?'+ex('The kids are playing '+U('upstairs')+'.'),ADV,1,'<b>Place.</b> Where? Upstairs.'),
E('e_words','What type of adverb is underlined?'+ex('Put your shoes '+U('here')+'.'),ADV,1,'<b>Place.</b> Here and there tell where.'),
E('e_words','What type of noun is underlined?'+ex('Her '+U('kindness')+' surprised the whole neighborhood.'),['Abstract','Common','Proper','Plural'],0,'<b>Abstract.</b> Kindness is a quality. You cannot touch it or see it.'),
E('e_words','Which words form a proper noun?'+ex('My aunt lives near Lake Michigan in a small town.'),['My aunt','Lake Michigan','small town','lives near'],1,'It names one specific lake and is capitalized. "Aunt" and "town" are common nouns.'),

E('e_conj','Identify the underlined words.'+ex(U('Either')+' we leave now '+U('or')+' we miss the bus.'),CONJS,1,'<b>Correlative.</b> Either/or work as a pair.'),
E('e_conj','Identify the underlined words.'+ex(U('Not only')+' did she sing, '+U('but')+' she '+U('also')+' danced.'),CONJS,1,'<b>Correlative.</b> "Not only … but also" is a pair.'),
E('e_conj','Identify the underlined word.'+ex(U('Although')+' it was cold, we went swimming.'),CONJ,2,'<b>Subordinating.</b> It starts a clause that cannot stand alone.'),
E('e_conj','Identify the underlined word.'+ex('He was tired, '+U('yet')+' he kept running.'),CONJ,0,'<b>Coordinating.</b> "Yet" is the Y in FANBOYS.'),
E('e_conj','Identify the underlined word.'+ex('I will wait here '+U('until')+' you get back.'),CONJ,2,'<b>Subordinating.</b> "Until you get back" depends on the main clause.'),
E('e_conj','Identify the underlined word.'+ex('She wanted to go, '+U('so')+' she packed her bag.'),CONJ,0,'<b>Coordinating.</b> "So" is the S in FANBOYS, joining two complete sentences.'),
E('e_conj','Which sentence has a subordinating conjunction?',['I like tea and coffee.','She smiled, for she had won.','We left when the movie ended.','He ran, but he missed the bus.'],2,'"When" begins a dependent clause. And, for and but are coordinating.'),
E('e_conj','Which sentence has correlative conjunctions?',['Both the coach and the players cheered.','The coach cheered, and the players clapped.','Because we won, the coach cheered.','The coach cheered loudly.'],0,'"Both … and" is a pair. A single "and" is coordinating.'),
E('e_conj','Which word is a subordinating conjunction?',['and','because','or','but'],1,'And, or and but are in FANBOYS. "Because" is subordinating.'),
E('e_conj','Which sentence uses a semicolon correctly?',['I have a test tomorrow; I need to study tonight.','Although I studied; I was nervous.','I need; pencils and paper.','When it rains; we stay inside.'],0,'Both halves are complete sentences. In the others, at least one side cannot stand alone.'),

E('e_fig','What type of figurative language is this?'+ex('The moon was a silver coin in the sky.'),FL,1,'<b>Metaphor.</b> The moon <i>is</i> a coin. No like or as.'),
E('e_fig','What type of figurative language is this?'+ex('The baby\u2019s skin was as soft as silk.'),FL,0,'<b>Simile.</b> "As … as" makes the comparison.'),
E('e_fig','What type of figurative language is this?'+ex('The wind howled all night.'),FL,2,'<b>Personification.</b> Howling is something a living creature does.'),
E('e_fig','What type of figurative language is this?'+ex('This backpack weighs a ton.'),FL,3,'<b>Hyperbole.</b> An exaggeration. It is not calling the backpack something else, so it is not a metaphor.'),
E('e_fig','What type of figurative language is this?'+ex('Time is a thief.'),FL,1,'<b>Metaphor.</b> Time <i>is</i> a thief.'),
E('e_fig','What type of figurative language is this?'+ex('The sun smiled down on the picnic.'),FL,2,'<b>Personification.</b> The sun cannot smile.'),
E('e_fig','What type of figurative language is this?'+ex('She swims like a dolphin.'),FL,0,'<b>Simile.</b> "Like" is the signal.'),
E('e_fig','What type of figurative language is this?'+ex('I am so hungry I could eat a horse.'),FL,3,'<b>Hyperbole.</b> Wild exaggeration for effect.'),
E('e_fig','What type of figurative language is this?'+ex('The fog crept into the harbor and wrapped its arms around the boats.'),FL,2,'<b>Personification.</b> Fog has no arms and cannot creep. A thing is acting like a living being.'),
E('e_fig','What type of figurative language is this?'+ex('Tears were streaming down her face, running races to her chin.'),FL,2,'<b>Personification.</b> Tears cannot run races. When a nonliving thing does a living action, choose personification over metaphor.'),
E('e_fig','Which sentence contains a metaphor?',['The snow was like a blanket.','The snow was a white blanket over the town.','The snow fell quietly.','The snow whispered as it fell.'],1,'It says the snow <i>was</i> a blanket. The first uses "like" (simile) and the last gives snow a voice (personification).'),
E('e_fig','Which sentence contains a simile?',['Her eyes were stars.','The car coughed and died.','His hands were as cold as ice.','I waited forever.'],2,'"As cold as" is the comparison. The others are metaphor, personification and hyperbole.'),

E('e_pov','Which point of view is this passage?'+ex('We climbed the hill together, and I could feel my legs burning.'),['First person','Second person','Third person limited','Third person omniscient'],0,'<b>First person.</b> "We", "I" and "my": the narrator is in the story.'),
E('e_pov','Which point of view is this passage?'+ex('Marcus hid the letter, hoping no one had noticed. Elena, watching from the stairs, felt her stomach drop.'),POV,2,'<b>Third person omniscient.</b> We hear what Marcus hopes <i>and</i> what Elena feels. Two minds means omniscient.'),
E('e_pov','Which point of view is this passage?'+ex('The man opened the door. The woman handed him a box and left. He set it on the table.'),POV,3,'<b>Third person objective.</b> Only actions. No one\u2019s thoughts or feelings appear.'),
E('e_pov','Which point of view is this passage?'+ex('Tomas looked at the scoreboard. He was sure he had let the whole team down.'),POV,1,'<b>Third person limited.</b> "He", not "I", and we are inside one character\u2019s head.'),
E('e_pov','A story uses "he" and "she", and the reader knows what only the main character is thinking. The narrator is…',['a character telling the story (first person)','outside the story, following one mind (third person limited)','outside the story, knowing every mind (omniscient)','outside the story, knowing no thoughts (objective)'],1,'He and she mean the narrator is outside the story. One mind = limited.'),
E('e_pov','Which pronouns signal first person narration?',['I, me, we','you, your','he, she, they','it, its'],0,'First person narrators talk about themselves.'),
E('e_pov','Which part of a story ties up the last loose ends at the very end?',['Rising action','Climax','Falling action','Resolution'],3,'<b>Resolution.</b> Falling action winds things down. Resolution is the final outcome.'),
E('e_pov','The hero finally faces the dragon in the most intense moment of the story. Which part is this?',PLOT,2,'<b>Climax.</b> The turning point with the highest tension.'),
E('e_pov','A story opens by describing a quiet fishing village and the girl who lives there. Which part is this?',PLOT,0,'<b>Exposition.</b> It introduces setting and characters.'),
E('e_pov','Which shows the parts of a plot in the correct order?',['Exposition, rising action, climax, falling action, resolution','Rising action, exposition, climax, resolution, falling action','Exposition, climax, rising action, falling action, resolution','Exposition, rising action, falling action, climax, resolution'],0,'Set up, build up, peak, wind down, wrap up.'),

E('e_subj','What is the simple subject?'+ex('During the game, my little brother spilled his popcorn.'),['game','brother','my little brother','popcorn'],1,'Who spilled? Brother. Drop "my little", and ignore "during the game" because it is a prepositional phrase.'),
E('e_subj','What is the simple subject?'+ex('A basket of apples sat on the counter.'),['basket','apples','counter','A basket of apples'],0,'What sat? The basket. "Of apples" is a prepositional phrase.'),
E('e_subj','What is the simple subject?'+ex('Here comes the bus.'),['Here','comes','bus','the bus'],2,'Flip it around: "The bus comes here." The subject is bus. "Here" is never a subject.'),
E('e_subj','What is the simple subject?'+ex('Although it rained, the players finished their match.'),['it','players','the players','match'],1,'The main clause is "the players finished their match". The simple subject is the noun alone, without "the".'),
E('e_subj','What is the simple predicate?'+ex('The old dog slept on the porch all afternoon.'),['dog','old','slept','porch'],2,'The simple predicate is the verb: slept.'),
E('e_subj','Which sentence has a compound predicate?',['Leo washed and dried the dishes.','Leo and Sam washed the dishes.','Leo washed the dishes after dinner.','Leo washed plates and cups.'],0,'One subject, two verbs: washed and dried. "Plates and cups" is a compound object, not a predicate.'),
E('e_subj','Use context clues. What does the underlined word mean?'+ex('The desert was so '+U('arid')+' that no plants grew for miles.'),['Dry','Cold','Crowded','Dark'],0,'No plants for miles points to very dry.'),
E('e_subj','Use context clues. What does the underlined word mean?'+ex('She was '+U('elated')+' when she saw her name on the winners list.'),['Nervous','Thrilled','Confused','Angry'],1,'Seeing your name on a winners list makes you very happy.'),
E('e_subj','Use context clues. What does the underlined word mean?'+ex('The instructions were '+U('concise')+', taking only two sentences.'),['Confusing','Brief','Boring','Lengthy'],1,'"Only two sentences" tells you they were short.'),
E('e_subj','Use context clues. What does the underlined word mean?'+ex('Unlike his talkative sister, Ben was '+U('reserved')+' at parties.'),['Quiet','Rude','Funny','Late'],0,'"Unlike" signals the opposite of talkative.')
].map((q,i)=>Object.assign(q,{id:q.skill+'-x'+i}));
const TYPES={
m_prop:['Select every equation that fits a rate','Equation from a point on a graph','Equation from a rate in words'],
m_pct:['Sale price after a discount','Original price before a markup','Bill with tax','Percent of a number','Whole from a part and a percent'],
m_chg:['Percent increase after several gains','Percent error','Percent decrease'],
m_int:['Simple interest: find the principal','Simple interest: find the rate','Simple interest: find the interest'],
m_like:['Subtract two-variable expressions','Rewrite subtraction as adding the opposite','Add expressions with fraction coefficients'],
m_gcf:['Combine six like terms','Factor out the GCF','Evaluate a factored expression'],
m_intg:['Select every equivalent division','Integer operations','Additive inverse'],
m_sciw:['Small number into scientific notation','Large number into scientific notation','Scientific notation into a decimal'],
m_scio:['Multiply, then renormalize','Add, then divide','Divide with a negative exponent','Divide, then renormalize','Rewrite in correct scientific notation','Find the mistake in a worked product','Multiply with mixed-sign exponents'],
m_exp:['Evaluate with zero and negative exponents','Negative exponent as a fraction','Zero exponent','Product rule for exponents'],
m_root:['x² = a non-square','x² = a perfect square','Cube side from its volume','Estimate a square root','Repeating decimal to a fraction','Unit rate with fractions']};
const NOTES={
m_prop:'On select-all items, look for every equation that matches, not just the first. Practice writing all three forms from one rate: g = kt, the fraction form, and the version solved for t.',
m_pct:'Multiply by (1 − rate) for a discount and divide by (1 + rate) to undo a markup, instead of subtracting the percent from the marked-up price.',
m_chg:'Divide the change by the original (or actual) value, not the new value or the estimate.',
m_int:'Rearranging I = Prt for P and for r. The usual slip is leaving out the number of years.',
m_like:'Distributing a negative sign across every term in the parentheses, not just the first.',
m_gcf:'Three-step items (simplify, factor with the GCF, evaluate). Watch for sign errors when a negative value is substituted.',
m_intg:'Sign rules, and seeing division by n as multiplication by 1/n on select-all items.',
m_sciw:'Counting decimal places one jump at a time. Check for exponents that are off by one.',
m_scio:'Renormalizing after multiplying when the front number is 10 or more (the exponent goes up, even when negative), and subtracting exponents when dividing.',
m_exp:'x⁰ = 1, not 0, and negative exponents as reciprocals rather than negative numbers.',
m_root:'Both roots of x² = k, repeating decimals written over 9, and unit rates when both quantities are fractions.',
e_verb:'Helping vs. linking when a form of "be" or "do" appears, and the same verb acting as linking in one sentence and action in another (tasted, grew, looked).',
e_parts:'Direct object vs. object of a preposition, and predicate nominative (a noun) vs. predicate adjective.',
e_sent:'Imperative sentences that end in a period can look declarative. Also compound vs. complex.',
e_words:'Adverb types, especially manner vs. negation, and comparative vs. superlative.',
e_conj:'Coordinating vs. subordinating conjunctions, and semicolons only between two complete sentences.',
e_fig:'Personification vs. metaphor when a nonliving thing performs a living action.',
e_pov:'Third person limited vs. first person and omniscient, and the order of plot stages.',
e_subj:'Finding the simple subject when a prepositional phrase sits next to it, and compound subject vs. compound predicate.'};

return {SKILLS:SKILLS,G:G,BANK:BANK.concat(BANK2),CARDS:CARDS,pick:pick,shuffle:shuffle,TYPES:TYPES,NOTES:NOTES};
})();
