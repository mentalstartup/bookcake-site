const refs = [
  {k:"Music", ch:8, a:"All night the saxophones wailed the hopeless comment of the ", m:"“Beale Street Blues”", b:" while a hundred pairs of golden and silver slippers shuffled the shining dust.", t:"Beale Street Blues", n:"W. C. Handy’s song about the Memphis street, published in 1917. Open it in Apple Music or Spotify and hear what they were dancing to."},
  {k:"People", ch:3, a:"“It’s a bona-fide piece of printed matter. It fooled me. This fella’s a regular ", m:"Belasco", b:". It’s a triumph.”", t:"David Belasco", n:"A Broadway producer known for hyper-realistic sets. He once put a working restaurant on stage. The guest is saying Gatsby’s library is scenery."},
  {k:"Books", ch:3, a:"He rushed to the bookcases and returned with Volume One of the ", m:"Stoddard Lectures", b:".", t:"John L. Stoddard’s Lectures", n:"Illustrated travel talks sold as a matching set of books. Old enough to be out of copyright, so you can read them free."},
  {k:"Places", ch:4, a:"…sitting up very straight on a straight chair in the tea-garden at the ", m:"Plaza Hotel", b:".", t:"The Plaza Hotel, New York", n:"It opened in 1907 beside Central Park and is still there. The hotel comes back later in the book. Bookcake won’t say how until you get there."},
  {k:"Events", ch:4, a:"“He’s the man who fixed the ", m:"World’s Series back in 1919", b:".”", t:"The Black Sox scandal", n:"Eight Chicago White Sox players were accused of losing to Cincinnati for money, and were banned from baseball for life."},
  {k:"Movements", ch:4, a:"“He’s a ", m:"bootlegger", b:",” said the young ladies, moving somewhere between his cocktails and his flowers.", t:"The temperance movement", n:"Campaigners spent decades trying to ban alcohol. National Prohibition began in 1920, and so did a very good living for bootleggers."},
  {k:"Art and film", ch:9, a:"I see it as a night scene by ", m:"El Greco", b:": a hundred houses, at once conventional and grotesque, crouching under a sullen, overhanging sky.", t:"El Greco", n:"A painter who worked in Toledo, Spain, around 1600. His View of Toledo, now at the Met in New York, has a sky just like it."}
];
// The "Bookcake waitlist" form in Kit. Sign-ups are only sent from bookcake.app; previews show a draft message.
const KIT_FORM_ID = "10372465";
const LIVE = /(^|\.)bookcake\.app$/.test(location.hostname);
// Google Analytics: paste the Bookcake property's Measurement ID (starts with G-). It only runs on bookcake.app.
const GA_ID = "G-M2DD57TZPG";
const track = LIVE && GA_ID ? (()=>{
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments)}
  // Visitors in Europe aren't given cookies, because consent is required there and the page has no banner.
  gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",region:"AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ")});
  gtag("js",new Date());
  gtag("config",GA_ID);
  const s=document.createElement("script");s.async=true;s.src=`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;document.head.append(s);
  return gtag;
})() : ()=>{};
const quote = r => `${r.a}<mark>${r.m}</mark>${r.b}`;
const book = ch => `<div class="bk"><i></i><p><b>The Great Gatsby</b>F. Scott Fitzgerald${ch?`, chapter <span class="ch">${ch}</span>`:""}</p></div>`;
const form = id => `<form class="wl" id="${id}" method="post" action="#"><label for="${id}-email">Email address</label><div class="row"><input id="${id}-email" name="email_address" type="email" autocomplete="email" placeholder="Email address" required><button>Join the waitlist</button></div><p class="msg" role="status" aria-live="polite"></p></form>`;
const acc = (rows,g) => rows.map(([a,b,x,o])=>`<details${g?` name="${g}"`:""}${o?" open":""}><summary><b class="nm">${a}</b><span>${b}</span></summary><div class="x">${x}</div></details>`).join("");
const toc = g => acc(refs.map((r,i)=>[r.k,r.t,`<p class="s">${quote(r)}</p><p>${r.n}</p>`,!i]),g);
const fk = `<path d="M80 20a20 20 0 0 1 40 0l4 540c36 8 59 36 59 74v72H17v-72c0-38 23-66 59-74z"/><path d="M30 690V876M76.700 690V876M123.300 690V876M170 690V876" fill="none" stroke="currentColor" stroke-width="26" stroke-linecap="round"/>`;
const fork = `<svg class="fork" viewBox="0 0 200 892" fill="currentColor" aria-hidden="true">${fk}</svg>`;
const phone = `<div class="ph"><div class="sc"><em></em><h3>The Great Gatsby</h3><p>F. Scott Fitzgerald</p><div class="toc">${toc("phone")}</div></div></div>`;
const li = a => `<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const plan = {
 free:`<div><h3>Free</h3><p class="amt">$0</p><p>For trying it out</p>${li(["20 page scans a month","Unlimited books","Ready-made maps of classic public-domain books"])}</div>`,
 plus:`<div><h3>Plus</h3><p class="amt">$4.99</p><p>A month, or $39 a year</p>${li(["Unlimited page scans","A book’s songs saved as an Apple Music playlist","Notes and citations exported with page numbers"])}</div>`,
 wait:`<div class="wl2"><h3>Early Plus Subscribers</h3><p class="amt">$24</p><p>One payment for lifetime access to Plus. Limited to 200 people from the waitlist.</p></div>`
};
const S = {
 fork:()=>`<section class="fz"><div class="in"><div class="col"><div class="hdg"><h2>Seven layers of<br>The Great Gatsby</h2>${book()}</div><div class="toc">${toc("list")}</div></div><div class="fkw">${fork}</div></div></section>`,
 how:()=>`<section class="how"><div class="in"><h2>How it works</h2><ol><li><div class="pic" aria-hidden="true"><div class="pg">All night the saxophones wailed the hopeless comment of the “Beale Street Blues” while a hundred pairs of golden and silver slippers shuffled the shining dust.</div><div class="br"></div></div><h3>Scan the page</h3><p>Point your iPhone at the printed page you’re reading.</p></li><li><div class="pic" aria-hidden="true"><div class="rows"><div>Music<b>Beale Street Blues</b></div><div>People<b>David Belasco</b></div><div>Places<b>The Plaza Hotel</b></div></div></div><h3>See what’s in it</h3><p>Bookcake lists what the page mentions and explains each one in a sentence or two.</p></li><li><div class="pic" aria-hidden="true"><div class="song"><u><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#d7263d"/><path d="M19 15l15 9-15 9z" fill="#fff8f0"/></svg><span><b>Beale Street Blues</b>W. C. Handy</span></u><hr>Saved to The Great Gatsby</div></div><h3>Follow it, or save it</h3><p>Play the song now, or keep it with the book and stay in the chapter.</p></li></ol></div></section>`,
 app:()=>`<section class="app"><div class="in"><div><h2>Your book gets its own contents page</h2><p class="lead">Everything you scan is kept with the book, sorted by layer. Tap one to open it.</p></div>${phone}</div></section>`,
 offer:()=>`<section class="price"><div class="in"><h2>Planned prices</h2><div class="plans big">${plan.wait}<div class="side">${plan.free}${plan.plus}</div></div></div></section>`,
 faq:()=>`<section class="faq"><div class="in two"><h2>Questions</h2><div class="toc">${acc([["Does it work with any book?","","<p>Any printed page in English, and e-book screenshots too.</p>"],["Will it spoil the ending?","","<p>No. You only see references up to the page you’ve reached, unless you choose otherwise.</p>"],["What happens to my photo?","","<p>We don’t keep it. Bookcake pulls the text and page number from your photo, then deletes the photo automatically.</p>"],["How is it different from Kindle X-Ray?","","<p>X-Ray works in supported Kindle books. Bookcake works on the printed book in your hands.</p>"],["Does it work with Spotify?","","<p>You can open each song in Spotify. Saving a whole playlist works with Apple Music.</p>"],["When can I try it?","","<p>Bookcake is still being designed. People on the waitlist are invited first.</p>"]])}</div></div></section>`,
 end:()=>`<section class="end"><div class="in"><h2>Be first to try it.</h2>${form("join2")}</div></section>`
};
document.querySelectorAll("[data-form]").forEach(e=>e.innerHTML=form("join"));
document.querySelector("main").insertAdjacentHTML("beforeend",document.body.dataset.order.split(" ").map(k=>S[k]()).join(""));
document.body.insertAdjacentHTML("beforeend",`<footer><p>Quotes are from The Great Gatsby by F. Scott Fitzgerald, 1925, in the public domain in the US. The notes and app screens are examples.</p><span>© 2026 Bookcake</span><a href="privacy.html">Privacy policy</a><a href="https://www.instagram.com/bookcakeapp/">Instagram</a></footer>`);
document.querySelectorAll("form.wl").forEach(f=>{
  f.action=`https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;
  f.addEventListener("submit",async e=>{
    e.preventDefault();
    const msg=f.querySelector(".msg"),btn=f.querySelector("button");
    if(!LIVE){msg.textContent="This is a draft, so your email wasn’t saved.";return}
    btn.disabled=true;msg.textContent="";
    try{
      const r=await (await fetch(f.action,{method:"POST",headers:{Accept:"application/json"},body:new FormData(f)})).json();
      if(r.status==="success"){track("event","sign_up",{method:f.id==="join"?"top form":"bottom form"});f.querySelector("input").value="";msg.textContent="You’re almost on the list. Check your email and tap the link to confirm."}
      else msg.textContent="That didn’t work. Check your email address and try again.";
    }catch{f.submit()} // Kit's own page takes over if the request can't be made from here
    btn.disabled=false;
  });
});
