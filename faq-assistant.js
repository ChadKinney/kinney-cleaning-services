
window.FAQ_CFG={
button:'Chat with us',title:'Kinney Cleaning Assistant',
greeting:'Hi, thanks for visiting Kinney Cleaning Services. Ask me about our services, service areas, hours, or getting a free quote. For a fast quote, call or text <a href="tel:+12517670754">251 767 0754</a>.',
chips:['What services do you offer?','What areas do you serve?','How do I get a free quote?','What is the Easy Pro Plan?','What are your hours?'],
fallback:'Good question. I do not have that answer here, but Chad can help fast. Call or text <a href="tel:+12517670754">251 767 0754</a>, or use the quote form on our <a href="/">homepage</a>.',
faqs:[
{k:['course','university','training','learn the business','start a cleaning business','safety course','chemical handling','ladder safety'],a:'Kinney Cleaning Services Pro Courses course information is available through the information form on our <a href="/course.html">course page</a>. Enter your information there to see the current course options.'},
{k:['field guide','exterior cleaning illustrated','illustrated guide','guidebook'],a:'Yes. Exterior Cleaning Illustrated is the field guide and the starting point for Kinney Cleaning Services Pro Courses. It covers pressure washing and soft washing one topic per page, with a big drawing, the numbers and steps, the costly mistake each page prevents, and one line to remember. It ends with pages on pricing, quotes, follow up, and recurring work. You can see it through the information form on our <a href="/course.html">course page</a>.'},
{k:['service','offer','do you do','clean'],a:'We offer house soft washing, pressure washing for driveways and concrete, roof washing, window cleaning, gutter cleaning, tile and grout cleaning, move in and move out cleaning, Airbnb turnover cleaning, post construction cleanup, and more. Tell us what you need on the quote form on our <a href="/">homepage</a>.'},
{k:['area','serve','location','where','saraland','satsuma','midtown','west mobile'],a:'We serve Mobile, West Mobile, Midtown Mobile, Saraland, Satsuma, and nearby areas. Not sure if we cover your street? Call or text <a href="tel:+12517670754">251 767 0754</a> and ask.'},
{k:['quote','estimate','price','cost','how much','charge'],a:'Quotes are free. Call or text photos to <a href="tel:+12517670754">251 767 0754</a> for a fast quote, or fill out the quote form on our <a href="/">homepage</a> and we will get back to you with your price.'},
{k:['easy plan','plan','monthly','membership','maintenance'],a:'The Easy Pro Plan is our maintenance plan that keeps your home clean all year with a one time Start Clean and scheduled upkeep visits. You can use Klarna or Afterpay for the Start Clean at checkout, subject to their approval. Afterpay typically splits it into 4 payments every two weeks. Klarna terms vary by approval. Your monthly Easy Pro Plan payment is separate and still drafts monthly from a card on file, so for the first weeks you may have both the installment payment and the monthly payment, then only the monthly. Buy now pay later does not replace the monthly payment and cannot be used for the recurring monthly charge. Kinney Cleaning is paid up front, and you pay Klarna or Afterpay directly. See how it works and enroll on the <a href="/plan.html">Easy Pro Plan page</a>.'},
{k:['hour','open','sunday','when'],a:'Our hours are Monday through Saturday, 9 a.m. to 5 p.m. We are closed on Sundays. You can call or text <a href="tel:+12517670754">251 767 0754</a> any time and we will reply during business hours.'},
{k:['veteran','owner','who','since','review','rating','star'],a:'Kinney Cleaning Services is veteran owned and operated, serving Mobile since 2019. We are proud of our Five Star Google Reviews from local customers.'},
{k:['pay','payment','card','klarna','affirm','afterpay','paypal','cash','installment','over time'],a:'You can pay online through our secure <a href="/pay.html">pay page</a> by card or wallet. Klarna and Afterpay are also available at checkout for one time payments, subject to their approval. On the Easy Pro Plan, Klarna or Afterpay can cover the one time Start Clean. Afterpay typically splits it into 4 payments every two weeks. Klarna terms vary by approval. The monthly Easy Pro Plan payment is separate and still drafts monthly from a card on file, so for the first weeks you may have both payments, then only the monthly. Buy now pay later cannot be used for the recurring monthly charge. Kinney Cleaning is paid up front, and you pay Klarna or Afterpay directly. Questions about paying? Call or text <a href="tel:+12517670754">251 767 0754</a>.'},
{k:['book','schedule','appointment','how soon','lead time','available'],a:'Booking is easy. Call or text <a href="tel:+12517670754">251 767 0754</a> or send the quote form on our <a href="/">homepage</a>, and we will confirm the soonest opening for your job.'},
{k:['soft wash','pressure','power wash','difference','siding','vinyl'],a:'Soft washing uses low pressure and cleaning solution, which is safer for siding, roofs, and painted surfaces. Pressure washing uses higher pressure for concrete, driveways, and sidewalks. We pick the right method for each surface so nothing gets damaged.'},
{k:['window'],a:'Yes, we clean windows inside and out, including screens and tracks on request. Add windows to your quote on the <a href="/">homepage</a> or text photos to <a href="tel:+12517670754">251 767 0754</a>.'},
{k:['gutter'],a:'Yes, we clean out gutters and can wash the outside of gutters too. Ask for gutter cleaning on the quote form on our <a href="/">homepage</a>.'},
{k:['tile','grout'],a:'Yes, we clean tile and grout and can bring dull floors back to life. Send a photo by text to <a href="tel:+12517670754">251 767 0754</a> for a fast quote.'},
{k:['roof'],a:'Yes, we soft wash roofs to remove algae and dark streaks without high pressure damage. Get a free quote on our <a href="/">homepage</a>.'},
{k:['driveway','concrete','sidewalk','patio'],a:'Yes, driveway, sidewalk, and patio pressure washing is one of our most popular services. Text a photo to <a href="tel:+12517670754">251 767 0754</a> for a fast quote.'},
{k:['shop','supplies','products','buy'],a:'You can shop cleaning gear and supplies we recommend on our <a href="/shop.html">shop page</a>.'},
{k:['hello','hi','hey'],a:'Hello, thanks for stopping by. Ask me about services, areas, hours, or a free quote. You can also call or text <a href="tel:+12517670754">251 767 0754</a>.'}
]};

(function(){
var cfg = window.FAQ_CFG;
var style=document.createElement('style');
style.textContent='#faqBtn{position:fixed;right:16px;bottom:16px;z-index:9999;background:#0a2a4a;color:#fff;border:none;border-radius:999px;padding:14px 20px;font-size:16px;font-weight:700;box-shadow:0 4px 16px rgba(0,0,0,.3);cursor:pointer}#faqBox{position:fixed;right:16px;bottom:76px;z-index:9999;width:min(360px,calc(100vw - 32px));max-height:70vh;display:none;flex-direction:column;background:#fff;color:#123;border-radius:16px;box-shadow:0 8px 32px rgba(0,0,0,.35);overflow:hidden;font-family:system-ui,sans-serif}#faqHead{background:#0a2a4a;color:#fff;padding:14px 16px;font-weight:700;display:flex;justify-content:space-between;align-items:center}#faqClose{background:none;border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1}#faqMsgs{padding:14px;overflow-y:auto;font-size:15px;line-height:1.45}.faqM{margin:0 0 10px;padding:10px 12px;border-radius:12px}.faqBot{background:#eef3f8}.faqUser{background:#0a2a4a;color:#fff;margin-left:40px}.faqChips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}.faqChip{border:1px solid #0a2a4a;background:#fff;color:#0a2a4a;border-radius:999px;padding:6px 10px;font-size:13px;cursor:pointer}#faqForm{display:flex;border-top:1px solid #ddd}#faqInput{flex:1;border:none;padding:14px;font-size:16px;outline:none}#faqSend{background:#0a2a4a;color:#fff;border:none;padding:0 18px;font-weight:700;cursor:pointer}';
document.head.appendChild(style);
var btn=document.createElement('button');btn.id='faqBtn';btn.textContent=cfg.button;btn.setAttribute('aria-label','Open chat assistant');
var box=document.createElement('div');box.id='faqBox';box.setAttribute('role','dialog');box.setAttribute('aria-label',cfg.title);
box.innerHTML='<div id="faqHead"><span>'+cfg.title+'</span><button id="faqClose" aria-label="Close chat">&times;</button></div><div id="faqMsgs"></div><div class="faqChips"></div><form id="faqForm"><input id="faqInput" placeholder="Type your question" aria-label="Type your question" autocomplete="off"><button id="faqSend" type="submit">Send</button></form>';
document.body.appendChild(btn);document.body.appendChild(box);
var msgs=box.querySelector('#faqMsgs'),chips=box.querySelector('.faqChips'),input=box.querySelector('#faqInput'),greeted=false;
function add(text,cls){var d=document.createElement('div');d.className='faqM '+cls;d.innerHTML=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function answer(q){
 q=q.toLowerCase();
 for(var i=0;i<cfg.faqs.length;i++){var f=cfg.faqs[i];
  for(var j=0;j<f.k.length;j++){if(q.indexOf(f.k[j])>-1)return f.a;}}
 return cfg.fallback;
}
function ask(q){add(q.replace(/</g,'&lt;'),'faqUser');setTimeout(function(){add(answer(q),'faqBot');},250);}
cfg.chips.forEach(function(c){var b=document.createElement('button');b.className='faqChip';b.type='button';b.textContent=c;b.onclick=function(){ask(c);};chips.appendChild(b);});
btn.onclick=function(){var open=box.style.display==='flex';box.style.display=open?'none':'flex';if(!open&&!greeted){greeted=true;add(cfg.greeting,'faqBot');}if(!open)input.focus();};
box.querySelector('#faqClose').onclick=function(){box.style.display='none';btn.focus();};
box.querySelector('#faqForm').onsubmit=function(e){e.preventDefault();var v=input.value.trim();if(!v)return;input.value='';ask(v);};
})();
