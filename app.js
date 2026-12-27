
// ===== إعداداتك: املأها لما تكون جاهزة =====
const CONFIG={
  whatsapp:"201133203264",
  instagram:"https://www.instagram.com/tavora_brand/",facebook:"https://www.facebook.com/1503510892853421",tiktok:"https://www.tiktok.com/@tavoraofficial",youtube:"https://www.youtube.com/channel/UCs2GaxAZxyp2T29Wo6RZwOg"   // روابط الصفحات
};
// أسماء الروائح مقترحة فقط ولسه محتاجة اختبار
const MOODS=[
 {c:"#D89A4E",en:["Morning Calm","Vanilla and soft amber"],ar:["هدوء الصبح","فانيليا وعنبر ناعم"]},
 {c:"#8FA37A",en:["Fresh Home","Green tea and lemon"],ar:["بيت منعش","شاي أخضر وليمون"]},
 {c:"#B9798B",en:["Guest Evening","Rose and oud"],ar:["سهرة الضيوف","ورد وعود"]},
 {c:"#8A79A8",en:["Quiet Night","Lavender and musk"],ar:["ليلة هادية","لافندر ومسك"]}];
const T={
en:{btnLang:"العربية",legal:"Our scent names describe moods. They are not meant to refer to any specific brand, person, place or product owned by others.",fName:"Your name",fMsg:"Your message",byWa:"Send on WhatsApp",byMail:"Send by email",fNote:"This opens WhatsApp or your email app with your message ready. Press send there.",phone:"Phone",navMoods:"Scents",navUse:"How to use",navStory:"Our story",explore:"Explore",help:"Help",follow:"Follow us",skip:"Skip to content",accH:"Accessibility",accP:"We want everyone to be able to use this site, with a keyboard, a screen reader or a phone. It supports Arabic and English and reduces motion when your device asks. If something is hard to use, email tavora.official.eg@gmail.com and tell us.",privH:"Privacy",privP:"This site has no accounts or orders and we do not add tracking tools. The contact form saves nothing; it opens WhatsApp or your email app. Your browser remembers your language choice. Fonts load from Google, and the site is hosted on GitHub Pages; both may receive technical data such as your IP address. If you email or message us, we receive what you send.",contactH:"Contact us",contactP:"Questions, ideas or a scent you love? Write to us or follow along.",email:"Email",wa:"WhatsApp",h1:"Scent your moments",sub:"Wax melts made for the moments at home. TAVORA is taking shape in Egypt, and you can help choose its first scents.",cta:"Choose a first scent",hint:"Pick a mood and watch it melt.",picked:"Melting: ",moodsH:"Four moods we are exploring",moodsP:"These are ideas under development. Tap the one you would bring home.",tag2:"In testing",useH:"Three quiet steps",steps:["Place one wax melt in the dish of a warmer made for wax melts.","Switch the warmer on and let the wax melt slowly.","Switch it off when you are done. Let the wax set before moving it."],safeH:"Stay safe",safe:["Never melt wax over a stove or direct flame.","Do not add water to the wax dish.","Never leave a warm warmer unattended.","Keep away from children and pets. Not for eating."],storyH:"A small brand, started carefully",storyP:"TAVORA is a new Egyptian home fragrance brand. We are beginning with wax melts, and we want each scent tested properly before it reaches your home.",faq:[["What is a wax melt?","A piece of scented wax that releases fragrance when gently heated. It has no wick."],["When can I order?","We are still developing and testing. A launch date is not set yet."],["How much will it cost?","Prices will be announced once the product and packaging are final."]],voteH:"Which scent should come first?",voteP:"Pick a mood above, then send us your choice.",send:"Send my choice",copy:"Copy my choice",msg:"Hi TAVORA, I would love to try: ",none:"Choose a mood first.",copied:"Copied. Paste it in a message to us.",manual:"Select the text and copy it.",tag:"Scent Your Moments"},
ar:{btnLang:"English",legal:"أسماء الروائح عندنا بتوصف المود، ومش مقصود بيها أي علامة تجارية أو شخص أو مكان أو منتج مملوك لغيرنا.",fName:"اسمك",fMsg:"رسالتك",byWa:"ابعت على واتساب",byMail:"ابعت بالإيميل",fNote:"هيتفتح واتساب أو تطبيق الإيميل ورسالتك جاهزة، دوس إرسال من هناك.",phone:"التليفون",navMoods:"الروائح",navUse:"طريقة الاستخدام",navStory:"حكايتنا",explore:"اكتشف",help:"المساعدة",follow:"تابعنا",skip:"انتقل للمحتوى",accH:"سهولة الاستخدام",accP:"عايزين الكل يقدر يستخدم الموقع، بالكيبورد أو قارئ الشاشة أو الموبايل. الموقع بالعربي والإنجليزي، وبيقلل الحركة لو جهازك طالب كده. لو فيه حاجة صعبة عليك، ابعتلنا على tavora.official.eg@gmail.com.",privH:"الخصوصية",privP:"الموقع مفيهوش حسابات ولا طلبات، ومش بنضيف أدوات تتبع. نموذج التواصل مش بيحفظ حاجة، بيفتح واتساب أو الإيميل بس. المتصفح بيفتكر اللغة اللي اخترتها. الخطوط بتتحمل من Google، والموقع مستضاف على GitHub Pages، والاتنين ممكن يوصلهم بيانات تقنية زي عنوان IP. لو بعتلنا إيميل أو رسالة، بيوصلنا اللي بتكتبه.",contactH:"تواصل معنا",contactP:"عندك سؤال أو فكرة أو رائحة بتحبها؟ ابعتلنا أو تابعنا.",email:"الإيميل",wa:"واتساب",h1:"عطّر لحظاتك",sub:"قطع شمع معطّرة للحظات البيت. TAVORA بتتكوّن في مصر، وتقدر تساعدنا نختار أول روائحها.",cta:"اختار أول رائحة",hint:"اختار المود وشوفه بيسيح.",picked:"بيسيح دلوقتي: ",moodsH:"أربع مودات بنجرّبها",moodsP:"دي أفكار لسه تحت التطوير. دوس على اللي تحب يدخل بيتك.",tag2:"قيد الاختبار",useH:"ثلاث خطوات بهدوء",steps:["حط قطعة شمع في طبق سخّان مخصص للـ Wax Melts.","شغّل السخّان وسيب الشمع يسيح ببطء.","اطفيه لما تخلص، واستنى الشمع يجمد قبل ما تحركه."],safeH:"خلي بالك",safe:["ممنوع تسيّح الشمع على البوتاجاز أو لهب مباشر.","ما تحطش مية في طبق الشمع.","ما تسيبش السخّان شغال من غير متابعة.","بعيد عن الأطفال والحيوانات، وغير صالح للأكل."],storyH:"براند صغير بيبدأ صح",storyP:"TAVORA براند مصري جديد لمعطرات البيت. بنبدأ بالـ Wax Melts، وعايزين كل رائحة تتجرب كويس قبل ما توصل بيتك.",faq:[["يعني إيه Wax Melt؟","قطعة شمع معطّرة بتطلع ريحتها لما تسخن بهدوء، ومن غير فتيل."],["أقدر أطلب إمتى؟","لسه بنطوّر ونختبر، ومعاد الإطلاق ما اتحددش."],["السعر كام؟","هنعلن الأسعار لما المنتج والتغليف يبقوا نهائيين."]],voteH:"أنهي رائحة تنزل الأول؟",voteP:"اختار مود من فوق وابعتلنا اختيارك.",send:"ابعت اختياري",copy:"انسخ اختياري",msg:"أهلا TAVORA، حابب أجرب: ",none:"اختار مود الأول.",copied:"اتنسخ. الصقه في رسالة لينا.",manual:"حدد النص وانسخه.",tag:"عطّر لحظاتك"}};
const $=id=>document.getElementById(id);
let lang=(navigator.language||"").startsWith("ar")?"ar":"en",sel=null;
try{lang=localStorage.getItem("tavoraLang")||lang}catch(e){}
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function moodButton(m,i,card){const b=el("button",card?"":m[lang][0],card?"mood":"");b.type="button";b.dataset.i=i;
 if(card){const s=el("i");b.style.setProperty("--c",m.c);b.append(s,el("h3",m[lang][0]),el("span",m[lang][1]),el("span",T[lang].tag2,"tag"))}
 b.onclick=()=>{pick(i);if(card)$("stage").scrollIntoView({block:"center"})};return b}
function paint(){const t=T[lang];if(!$("stage"))return;
 $("stage").classList.toggle("on",sel!==null);
 if(sel!==null)$("hero").style.setProperty("--mood",MOODS[sel].c),$("stage").style.setProperty("--mood",MOODS[sel].c);
 $("hint").textContent=sel===null?t.hint:t.picked+MOODS[sel][lang][1];
 document.querySelectorAll("[data-i]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===sel));
 $("msg").hidden=true;$("status").textContent=""}
function pick(i){sel=i;paint()}
function render(){const t=T[lang],h=document.documentElement;h.lang=lang;h.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(n=>n.textContent=t[n.dataset.t]);
 $("lang").textContent=t.btnLang;
 if($("stage")){$("send").textContent=t.send;
 $("chips").replaceChildren(...MOODS.map((m,i)=>moodButton(m,i)));
 $("grid").replaceChildren(...MOODS.map((m,i)=>moodButton(m,i,true)));
 $("steps").replaceChildren(...t.steps.map(s=>el("li",s)));
 $("safe").replaceChildren(...t.safe.map(s=>el("li",s)));
 $("faq").replaceChildren(...t.faq.map(([q,a])=>{const d=el("details");d.append(el("summary",q),el("p",a));return d}));
 }
 if($("links")){
 $("links").replaceChildren(...[
  [t.email,"tavora.official.eg@gmail.com","mailto:tavora.official.eg@gmail.com"],
  CONFIG.whatsapp&&[t.wa,"01133203264","https://wa.me/"+CONFIG.whatsapp],
  ["Instagram","@tavora_brand",CONFIG.instagram],["TikTok","@tavoraofficial",CONFIG.tiktok],
  ["Facebook","TAVORA",CONFIG.facebook],["YouTube","TAVORA",CONFIG.youtube]
 ].filter(x=>x&&x[2]).map(([n,h,u])=>{const a=el("a");a.href=u;if(!u.startsWith("mailto:")){a.target="_blank";a.rel="noopener"}a.append(el("b",n),el("span",h));return a}));
 }
 paint()}
$("lang").onclick=()=>{lang=lang==="ar"?"en":"ar";try{localStorage.setItem("tavoraLang",lang)}catch(e){}render()};
if($("send"))$("send").onclick=async()=>{const t=T[lang];if(sel===null){$("status").textContent=t.none;return}
 const text=t.msg+MOODS[sel][lang][0];
 if(CONFIG.whatsapp){window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(text),"_blank","noopener");return}
 $("msg").value=text;$("msg").hidden=false;
 try{await navigator.clipboard.writeText(text);$("status").textContent=t.copied}catch(e){$("msg").select();$("status").textContent=t.manual}};
document.querySelectorAll("[data-s]").forEach(a=>a.href=a.dataset.s==="whatsapp"?"https://wa.me/"+CONFIG.whatsapp:CONFIG[a.dataset.s]);
if($("form"))$("form").onsubmit=e=>{e.preventDefault();const t=T[lang],body=$("fmsg").value.trim()+"\n\n"+$("fname").value.trim();
 if(e.submitter&&e.submitter.value==="mail")location.href="mailto:tavora.official.eg@gmail.com?subject=TAVORA&body="+encodeURIComponent(body);
 else window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(body),"_blank","noopener")};
render();
const openNote=()=>{const d=$(location.hash.slice(1));if(d&&d.tagName==="DETAILS")d.open=true};
addEventListener("hashchange",openNote);openNote();
