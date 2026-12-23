
/* ---------- Language demo: natural sahoj Bangla toggle ---------- */
const LANG=localStorage.getItem("dekho_lang")||"bn";
const BN={
 "Home":"হোম","Exclusive":"এক্সক্লুসিভ","Live TV":"লাইভ টিভি","You":"আপনি","Saved":"সেভ করা",
 "History":"হিস্টোরি","Liked videos":"লাইক করা ভিডিও","Creator Studio":"ক্রিয়েটর স্টুডিও",
 "Subscriptions":"সাবস্ক্রিপশন","Subscribe korle ekhane asbe":"সাবস্ক্রাইব করলে এখানে আসবে",
 "＋ Create":"＋ তৈরি করুন","Sign in":"সাইন ইন","Sign out":"সাইন আউট","Notifications":"নোটিফিকেশন",
 "🔖 Saved videos":"🔖 সেভ করা ভিডিও","＋ Creator Studio":"＋ ক্রিয়েটর স্টুডিও",
 "Discover":"সব ভিডিও","Aro video dekho":"আরো ভিডিও দেখুন","Up next":"এরপর দেখুন",
 "Subscribe":"সাবস্ক্রাইব","Subscribed":"সাবস্ক্রাইব করা","Comments":"মন্তব্য","Sort by":"সাজান",
 "All":"সব","From the series":"একই সিরিজ থেকে","Search":"খুঁজুন","Add a comment…":"মন্তব্য লিখুন…",
 "Cancel":"বাতিল","Comment":"মন্তব্য করুন","Saved videos":"সেভ করা ভিডিও","Watch history":"দেখা ভিডিও",
 "Khujchi…":"খুঁজছি…","YouTube ar Bilibili theke result anche":"YouTube আর Bilibili থেকে ভিডিও আনা হচ্ছে",
 "Ei search e kichu pelam na":"এই খোঁজে কিছু পাওয়া যায়নি","Onno kichu likhe search kore dekho":"অন্য কিছু লিখে খুঁজে দেখুন",
 "Continue Watching":"আবার দেখুন","For You":"আপনার জন্য","Shorts":"শর্টস","Top 10 in Dekho Today":"আজকের সেরা ১০",
 "Dekho Originals — Exclusive":"Dekho অরিজিনাল — এক্সক্লুসিভ","Trending in Bangladesh":"বাংলাদেশে ট্রেন্ডিং",
 "Bangla Natok":"বাংলা নাটক","Bangla Music":"বাংলা গান","Bangla Podcast":"বাংলা পডকাস্ট",
 "Anime on Bilibili":"Bilibili অ্যানিমে","Settings":"সেটিংস","Data saver":"ডেটা সেভার","Shorts off":"শর্টস বন্ধ","Kids mode":"শিশু মোড",
 "Low quality video, small thumbnails, autoplay off.":"কম মানের ভিডিও, ছোট ছবি, অটোপ্লে বন্ধ।",
 "No short videos anywhere.":"কোথাও ছোট ভিডিও আসবে না।",
 "Only kid-safe videos, comments hidden, autoplay off.":"শুধু শিশুদের জন্য নিরাপদ ভিডিও, মন্তব্য লুকানো, অটোপ্লে বন্ধ।","Profile":"প্রোফাইল","Create":"তৈরি করুন","Live":"লাইভ",
 "Anime":"অ্যানিমে","Cartoon":"কার্টুন","Comedy":"কমেডি","Cricket":"ক্রিকেট","Documentary":"ডকুমেন্টারি",
 "Education":"শিক্ষা","Music":"গান","Natok":"নাটক","Podcast":"পডকাস্ট","Promo":"প্রোমো",
 "Short Film":"শর্ট ফিল্ম","Travel":"ভ্রমণ","Trending":"ট্রেন্ডিং","Video":"ভিডিও","Course":"কোর্স",
 "Upload Exclusive Video":"এক্সক্লুসিভ ভিডিও আপলোড","Add YouTube Video":"YouTube ভিডিও যোগ করুন",
 "Add Bilibili Video":"Bilibili ভিডিও যোগ করুন","Add Exclusive by Link":"লিংক দিয়ে এক্সক্লুসিভ যোগ করুন",
 "Add to Index":"যোগ করুন","Add Exclusive":"যোগ করুন","Upload Video":"ভিডিও আপলোড করুন",
 "Download allow koro":"ডাউনলোডের অনুমতি দিন","Create account":"অ্যাকাউন্ট খুলুন","Account nai?":"অ্যাকাউন্ট নেই?",
 "Language change korle page reload hobe.":"ভাষা বদলালে পেজ আবার লোড হবে।",
 "Nijer video upload koro, ba YouTube/Bilibili link index e add koro.":"নিজের ভিডিও আপলোড করুন, অথবা YouTube/Bilibili লিংক যোগ করুন।",
 "Sudhu licensed channel ar nijer live event ekhane cholbe. Niche demo live stream (HLS) diye player test koro.":"শুধু অনুমতিপ্রাপ্ত চ্যানেল আর নিজের লাইভ অনুষ্ঠান এখানে চলবে। নিচের ডেমো লাইভ স্ট্রিম দিয়ে প্লেয়ার পরীক্ষা করুন।",
 "Video file select koro ba ekhane drop koro":"ভিডিও ফাইল বেছে নিন বা এখানে ছেড়ে দিন",
 "Dekho te continue korte sign in koro":"Dekho ব্যবহার করতে সাইন ইন করুন",
 "Ekhono comment nai. Prothom comment ta tumi koro.":"এখনো কোনো মন্তব্য নেই। প্রথম মন্তব্যটি আপনিই করুন।",
 "Loading…":"লোড হচ্ছে…",
 "Please wait…":"অনুগ্রহ করে অপেক্ষা করুন…","No results for this search":"এই খোঁজে কিছু পাওয়া যায়নি",
 "Try searching something else":"অন্য কিছু লিখে খুঁজে দেখুন","Your saved videos":"আপনার সেভ করা ভিডিও",
 "You have not saved anything yet":"এখনো কিছু সেভ করেননি","Your liked videos":"আপনার লাইক করা ভিডিও",
 "You have not liked anything yet":"এখনো কিছু লাইক করেননি",
 "No more personal videos — upload your own.":"আর ব্যক্তিগত ভিডিও নেই — নিজের ভিডিও আপলোড করুন।",
 "new videos added ✔":"টি নতুন ভিডিও যোগ হয়েছে ✔","No more videos found":"আর নতুন ভিডিও পাওয়া যায়নি",
 "Write something in the search box first.":"আগে খোঁজার বাক্সে কিছু লিখুন।",
 "Backend is not connected, live search will not work now.":"সার্ভার সংযুক্ত হয়নি, লাইভ খোঁজ এখন হবে না।",
 "This video has no subtitles":"এই ভিডিওতে সাবটাইটেল নেই","Miniplayer is not available here":"মিনিপ্লেয়ার এখানে চলবে না",
 "Download is only available for exclusive/personal content.":"ডাউনলোড শুধু এক্সক্লুসিভ/ব্যক্তিগত ভিডিওতে হবে।",
 "Download starting…":"ডাউনলোড শুরু হচ্ছে…",
 "Video opened in a new tab — save it from there.":"ভিডিও নতুন ট্যাবে খুলেছে — সেখান থেকে সেভ করুন।",
 "Removed from Saved.":"সেভ করা থেকে সরানো হয়েছে।",
 "Connect your YouTube account from Profile for a real like.":"আসল লাইকের জন্য প্রোফাইল থেকে YouTube অ্যাকাউন্ট সংযুক্ত করুন।",
 "Create an account first, then connect YouTube from Profile for a real like.":"আসল লাইকের জন্য আগে অ্যাকাউন্ট খুলুন, তারপর প্রোফাইল থেকে YouTube সংযুক্ত করুন।",
 "Saved as guest. Log in to keep it in your account.":"অতিথি হিসেবে সেভ হয়েছে। অ্যাকাউন্টে রাখতে লগইন করুন।",
 "Password set ✔ You can now log in with email + password.":"পাসওয়ার্ড সেট হয়েছে ✔ এখন ইমেইল + পাসওয়ার্ড দিয়ে লগইন হবে।",
 "YouTube disconnected.":"YouTube সংযোগ বিচ্ছিন্ন হয়েছে।",
 "Sign in to continue to Dekho":"Dekho ব্যবহার করতে সাইন ইন করুন",
 "Create a Dekho account to upload and save":"আপলোড ও সেভ করতে Dekho অ্যাকাউন্ট খুলুন",
 "Already have an account?":"আগেই অ্যাকাউন্ট আছে?",
 "Backend is not connected yet. Try again in a bit.":"সার্ভার এখনো সংযুক্ত হয়নি। একটু পরে চেষ্টা করুন।",
 "Please log in first.":"আগে লগইন করুন।",
 "File must not be larger than 100MB.":"ফাইল 100MB-এর বেশি হবে না।",
 "Let the video load first.":"আগে ভিডিও লোড হতে দিন।","Thumbnail captured ✔":"থাম্বনেইল নেওয়া হয়েছে ✔",
 "Select a video file first.":"আগে ভিডিও ফাইল বেছে নিন।",
 "Upload failed. Please try again.":"আপলোড হয়নি। আবার চেষ্টা করুন।",
 "Network error. Please try again.":"নেটওয়ার্ক সমস্যা। আবার চেষ্টা করুন।",
 "Connect YouTube from Profile for a real comment. Your comment stayed on Dekho.":"আসল মন্তব্যের জন্য প্রোফাইল থেকে YouTube সংযুক্ত করুন। মন্তব্যটি Dekho-তেই থাকল।",
 "Create an account first, then connect YouTube for a real comment.":"আসল মন্তব্যের জন্য আগে অ্যাকাউন্ট খুলুন, তারপর YouTube সংযুক্ত করুন।",
 "This channel will go live once licensed.":"এই চ্যানেলের অনুমতি হলেই লাইভ হবে।",
 "Comment posted on YouTube too ✔":"মন্তব্য YouTube-এও পোস্ট হয়েছে ✔",
 "Uploading…":"আপলোড হচ্ছে…","Video published ✔":"ভিডিও প্রকাশ হয়েছে ✔",
 "Enter a title.":"শিরোনাম দিন।",
 "First your Dekho account, then connect YouTube — then likes and comments happen on your real YouTube account.":
 "আগে Dekho অ্যাকাউন্ট, তারপর YouTube অ্যাকাউন্ট সংযুক্ত করুন — তাহলে লাইক আর মন্তব্য আসলেই YouTube-এ হবে।",
 "Bilibili link or BV id (BV…)":"Bilibili লিংক বা BV id (BV…)",
 "Video title":"ভিডিওর শিরোনাম","Category (Podcast / Tech / Music…)":"ক্যাটাগরি (পডকাস্ট / টেক / গান…)",
 "Category (Anime / Tech…)":"ক্যাটাগরি (অ্যানিমে / টেক…)",
 "Category (Natok / Course…)":"ক্যাটাগরি (নাটক / কোর্স…)",
 "Category (Natok / Course / Podcast…)":"ক্যাটাগরি (নাটক / কোর্স / পডকাস্ট…)",
 "MP4 / WebM / HLS (.m3u8) link":"MP4 / WebM / HLS (.m3u8) লিংক",
 "Tomar naam":"আপনার নাম","Email":"ইমেইল","Password":"পাসওয়ার্ড","Notun password":"নতুন পাসওয়ার্ড",
 "Log in or create a Dekho account first to connect YouTube.":"YouTube সংযুক্ত করতে আগে Dekho অ্যাকাউন্টে লগইন করুন বা অ্যাকাউন্ট খুলুন।",
 "Sign in / Create account":"সাইন ইন / অ্যাকাউন্ট খুলুন",
 "Set a password here to log in with email + password.":"ইমেইল + পাসওয়ার্ড দিয়ে লগইন করতে এখানে পাসওয়ার্ড বসান।",
 "Set password":"পাসওয়ার্ড সেট করুন",
 "Likes and comments will now happen from your real YouTube account.":"এখন লাইক ও মন্তব্য আপনার আসল YouTube অ্যাকাউন্ট থেকে হবে।",
 "Connect and your likes and comments will go to your real YouTube account. You will give permission on Google's official page — Dekho never gets your password.":
 "সংযুক্ত করলে লাইক ও মন্তব্য আসল YouTube অ্যাকাউন্টে যাবে। Google-এর অফিসিয়াল পেজে অনুমতি দিতে হবে — পাসওয়ার্ড Dekho পাবে না।",
 "Connect YouTube":"YouTube সংযুক্ত করুন",
 "Bilibili has no official account connect, so it cannot be connected yet. You can watch Bilibili videos; likes and comments stay inside Dekho for now.":
 "Bilibili-এর অফিসিয়াল অ্যাকাউন্ট সংযোগ নেই, তাই এখনো সংযুক্ত করা যায় না। Bilibili ভিডিও দেখা যাবে; লাইক ও মন্তব্য আপাতত Dekho-র ভিতরেই থাকবে।",
 "Connect Bilibili (coming soon)":"Bilibili সংযুক্ত করুন (শীঘ্রই আসছে)",
 "Log in to upload. Sign in first, then you can upload videos.":"আপলোড করতে লগইন লাগবে। আগে সাইন ইন করুন, তারপর ভিডিও আপলোড হবে।",
 "all upload options are here.":"সব আপলোড অপশন এখানে আছে।",
 "upload your own videos.":"নিজের ভিডিও আপলোড করুন।",
 "This is Dekho exclusive content. You can download it with the creator's permission.":
 "এটি Dekho এক্সক্লুসিভ ভিডিও। নির্মাতার অনুমতি থাকায় ডাউনলোড করতে পারবেন।",
 "More videos":"আরো ভিডিও","Normal":"স্বাভাবিক","Speed":"স্পিড","YouTube chooses quality automatically based on your connection.":"আপনার ইন্টারনেট অনুযায়ী YouTube নিজে কোয়ালিটি ঠিক করে।","Off":"বন্ধ","On":"চালু","Captions":"সাবটাইটেল","Auto":"অটো","Quality":"কোয়ালিটি","Playback speed":"প্লেব্যাক স্পিড","Log out from all devices":"সব ডিভাইস থেকে লগ আউট করুন","Reply":"উত্তর দিন","Read more":"আরো পড়ুন","Show less":"কম দেখুন",
 "Comment is too long (max 2000 characters).":"মন্তব্য অনেক বড় (সর্বোচ্চ ২০০০ অক্ষর)।",
 "Write a comment first.":"আগে মন্তব্য লিখুন।",
 "Please log in to comment.":"মন্তব্য করতে আগে লগইন করুন।",
 "Too many links in one comment.":"এক মন্তব্যে অনেক বেশি লিংক দেওয়া হয়েছে।",
 "Please log in to upload.":"আপলোড করতে আগে লগইন করুন।",
 "Upload limit reached (100 videos).":"আপলোডের সীমা শেষ (১০০টি ভিডিও)।",
 "Storage limit reached. Delete old uploads or contact the admin.":"স্টোরেজের সীমা শেষ। পুরোনো আপলোড মুছুন অথবা অ্যাডমিনের সঙ্গে যোগাযোগ করুন।",
 "Admin access required.":"শুধু অ্যাডমিনের জন্য।",
};
const t=x=>LANG==="bn"?(BN[x]||x):x;
function applyBangla(){
  if(LANG!=="bn") return;
  document.documentElement.lang="bn";
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walk.nextNode()) nodes.push(walk.currentNode);
  nodes.forEach(n=>{ const key=n.textContent.trim(); if(BN[key]) n.textContent=n.textContent.replace(key,BN[key]); });
  document.querySelectorAll("[placeholder]").forEach(el=>{
    if(BN[el.placeholder]) el.placeholder=BN[el.placeholder]; });
  const si=$("#searchInput"); if(si) si.placeholder="খুঁজুন";
  const ci=$("#commentInput"); if(ci) ci.placeholder="মন্তব্য লিখুন…";
}
document.addEventListener("DOMContentLoaded",()=>{
  applyBangla();
  const ov=$("#settingsOverlay");
  const open=()=>{ if(ov){ ov.hidden=false;
    ov.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("active",b.dataset.lang===LANG)); } };
  const sb=$("#settingsBtn"); if(sb) sb.onclick=open;
  const sc=$("#settingsClose"); if(sc) sc.onclick=()=>ov.hidden=true;
  if(ov){ ov.addEventListener("click",e=>{ if(e.target===ov) ov.hidden=true; });
    ov.querySelectorAll("[data-pref]").forEach(b=>{
      b.classList.toggle("on",pref(b.dataset.pref));
      b.onclick=()=>{ PREFS[b.dataset.pref]=!PREFS[b.dataset.pref];
        localStorage.setItem("dekho_prefs",JSON.stringify(PREFS));
        b.classList.toggle("on",pref(b.dataset.pref)); render(); }; });
    ov.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{
      localStorage.setItem("dekho_lang",b.dataset.lang); location.reload(); }); }
});
"use strict";
/* Dekho — YouTube-style UI + real backend (Cloudflare D1 + R2)
   Guest mode falls back to local seed + localStorage.
   Logged-in: videos/likes/saves/history/subscriptions sync via /api. */

const SEED = [
  /* ---------- Personal / Exclusive (demo originals) ---------- */
  { id:"p-sintel", source:"personal", title:"Sintel — Exclusive Fantasy Trailer", channel:"Dekho Originals",
    category:"Short Film", duration:"0:52", tags:"sintel fantasy short film exclusive natok animation dragon trailer",
    url:"https://media.w3.org/2010/05/sintel/trailer.mp4", thumb:"https://picsum.photos/seed/dekho-sintel/640/360", downloadable:true, exclusive:true,
    desc:"Ek meye ar tar hariye jawa dragon bondhur golpo. Dekho exclusive — ekhane download o korte parba." },
  { id:"p-bbb", source:"personal", title:"Big Buck Bunny — Exclusive Comedy Trailer", channel:"Dekho Originals",
    category:"Short Film", duration:"0:33", tags:"big buck bunny comedy animation short film exclusive",
    url:"https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b3/Big_Buck_Bunny_Trailer_400p.ogv/Big_Buck_Bunny_Trailer_400p.ogv.240p.vp9.webm", thumb:"https://picsum.photos/seed/dekho-bunny/640/360", downloadable:true, exclusive:true },
  { id:"p-movie300", source:"personal", title:"Exclusive Demo Film — Full Cut", channel:"Dekho Originals",
    category:"Short Film", duration:"5:00", tags:"demo film exclusive short film",
    url:"https://media.w3.org/2010/05/video/movie_300.mp4", thumb:"https://picsum.photos/seed/dekho-film/640/360", downloadable:true, exclusive:true },
  { id:"p-flower", source:"personal", title:"Flower — Exclusive Nature Clip", channel:"Dekho Originals",
    category:"Documentary", duration:"0:05", tags:"flower nature documentary exclusive clip",
    url:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", thumb:"https://picsum.photos/seed/dekho-flower/640/360", downloadable:true, exclusive:true },
  { id:"p-bbb-clip", source:"personal", title:"Big Buck Bunny — Exclusive 1080p Clip", channel:"Dekho Originals",
    category:"Promo", duration:"0:10", tags:"big buck bunny promo exclusive clip 1080p",
    url:"https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_1MB.mp4", thumb:"https://picsum.photos/seed/dekho-clip/640/360", downloadable:true, exclusive:true },
  { id:"p-bbb-teaser", source:"personal", title:"Big Buck Bunny — Exclusive Teaser", channel:"Dekho Originals",
    category:"Promo", duration:"0:10", tags:"teaser promo exclusive bunny",
    url:"https://www.w3schools.com/tags/mov_bbb.mp4", thumb:"https://picsum.photos/seed/dekho-teaser/640/360", downloadable:true, exclusive:true },

  /* ---------- YouTube (official embed, indexed) ---------- */
  { id:"yt-prasen", source:"youtube", ytId:"6E18kCKSEoo", title:"Prasen Interview Podcast | Thek Baajii EP 10",
    channel:"Thek Baajii", category:"Podcast", duration:"", tags:"bangla podcast prasen music interview gaan" },
  { id:"yt-manas", source:"youtube", ytId:"4nJSMXfxJ_E", title:"Manas Ghosh Interview | Adda Station Podcast",
    channel:"Adda Station", category:"Podcast", duration:"", tags:"bangla podcast manas ghosh history interview bangladesh" },
  { id:"yt-lamima", source:"youtube", ytId:"G_o6CpX4nL0", title:"Lamima Lam | SHE Podcast Ep 7 with Rafah Nanjeba Torsa",
    channel:"KAHINI", category:"Podcast", duration:"", tags:"bangla podcast lamima lam actress interview talk show" },
  { id:"yt-rony", source:"youtube", ytId:"DlU9DeEbI2Q", title:"Golam Maula Rony | Coffee With Aich | Next BD",
    channel:"Next BD", category:"Podcast", duration:"", tags:"bangla podcast golam maula rony talk show politics" },
  { id:"yt-payel", source:"youtube", ytId:"oq7HCTt2Dbw", title:"Payel De | Tic Talk Toe Podcast with Sulaya",
    channel:"Tic Talk Toe", category:"Podcast", duration:"", tags:"bangla podcast payel de actress interview cinema" },
  { id:"yt-sohel", source:"youtube", ytId:"VQUgPbsVSeM", title:"Sohel Taj | Agamir Podcast",
    channel:"Agamir Somoy", category:"Podcast", duration:"", tags:"bangla podcast sohel taj interview bangladesh" },

  /* ---------- YouTube Bangladeshi content ---------- */
  { id:"yt-bachelor111", source:"youtube", ytId:"GTUVL4RR-qA", title:"Bachelor Point Season 5 | Episode 111",
    channel:"Boom Films", category:"Natok", duration:"", tags:"bangla natok bachelor point kabila habu comedy bangladeshi" },
  { id:"yt-deareva4", source:"youtube", ytId:"mq6XXeaWXvE", title:"Dear Eva | Kabila x Eva | Episode 4",
    channel:"DTV Entertainment", category:"Natok", duration:"", tags:"bangla natok dear eva kabila romantic bangladeshi" },
  { id:"yt-bachelor-s2", source:"youtube", ytId:"MKwDnFJH41A", title:"Bachelor Point Season 2 | Episode 28",
    channel:"Dhruba TV", category:"Natok", duration:"", tags:"bangla natok bachelor point comedy bangladeshi" },
  { id:"yt-bachelor110", source:"youtube", ytId:"N9gzVHa3jTw", title:"Bachelor Point Season 5 | Episode 110",
    channel:"Boom Films", category:"Natok", duration:"", tags:"bangla natok bachelor point kabila comedy bangladeshi" },
  { id:"yt-mohajadu", source:"youtube", ytId:"UghMf59vDJM", title:"Moha Jadu | Coke Studio Bangla | Habib Wahid",
    channel:"Coke Studio Bangla", category:"Music", duration:"4:14", tags:"bangla song music coke studio habib wahid bangladeshi" },
  { id:"yt-dokhinohawa", source:"youtube", ytId:"G1nWnu89d7M", title:"Dokhino Hawa | Coke Studio Bangla | Tahsan X Madhubanti",
    channel:"Coke Studio Bangla", category:"Music", duration:"", tags:"bangla song music coke studio tahsan bangladeshi" },
  { id:"yt-megh", source:"youtube", ytId:"QlThVkf0fZc", title:"Megh | Coke Studio Bangla | Arnob",
    channel:"Coke Studio Bangla", category:"Music", duration:"", tags:"bangla song music coke studio arnob megh bangladeshi" },
  { id:"yt-shondhatara", source:"youtube", ytId:"1_Hfi1EV0-k", title:"Shondhatara | Coke Studio Bangla | Arnob X Sunidhi",
    channel:"Coke Studio Bangla", category:"Music", duration:"", tags:"bangla song music coke studio arnob bangladeshi" },
  { id:"yt-meena1", source:"youtube", ytId:"OhvcGeaqKYQ", title:"Meena: I am Meena — Part 2 (Bangla Cartoon)",
    channel:"UNICEF Meena", category:"Cartoon", duration:"", tags:"bangla cartoon meena raju kids bangladeshi" },
  { id:"yt-meena2", source:"youtube", ytId:"xa9o59EtSEM", title:"Meena's Three Wishes — Part 2 (Bangla Cartoon)",
    channel:"UNICEF Meena", category:"Cartoon", duration:"", tags:"bangla cartoon meena kids bangladeshi" },
  { id:"yt-meena3", source:"youtube", ytId:"HftHc0NNTtY", title:"Meena: Aar Noy Kannay Prostut Bonnay (Bangla Cartoon)",
    channel:"UNICEF Meena", category:"Cartoon", duration:"", tags:"bangla cartoon meena flood kids bangladeshi" },
  { id:"yt-cox1", source:"youtube", ytId:"m73YMLORvX4", title:"Budget Cox's Bazar Trip with Friends | Marine Drive Vlog",
    channel:"Oritro Hossain", category:"Travel", duration:"", tags:"bangla travel vlog coxs bazar bangladesh tour" },
  { id:"yt-cox2", source:"youtube", ytId:"i_5qjj32ON4", title:"Bondhuder Sathe Cox's Bazar | Travel Vlog",
    channel:"Musa Sikder", category:"Travel", duration:"", tags:"bangla travel vlog coxs bazar bangladesh friends" },
  { id:"yt-cox3", source:"youtube", ytId:"7YEzk2L3HQo", title:"Baywatch Cox's Bazar Resort | Sea View Room Vlog",
    channel:"Silvia Shadman", category:"Travel", duration:"", tags:"bangla travel vlog coxs bazar resort bangladesh" },
  { id:"yt-edu1", source:"youtube", ytId:"x2FJD24p7rg", title:"SSC Bangla 1st Paper | All Prose Final Revision",
    channel:"10 Minute School", category:"Education", duration:"", tags:"bangla education ssc class 10 minute school bangladesh" },
  { id:"yt-edu2", source:"youtube", ytId:"NEcG9T8QFCk", title:"SSC Bangla 1st Paper Pre-test Suggestion | One Class",
    channel:"10 Minute School", category:"Education", duration:"", tags:"bangla education ssc suggestion class bangladesh" },

  { id:"yt-priyotoma", source:"youtube", ytId:"VOturaOS5vI", title:"O Priyotoma | Shakib Khan & Idhika Paul | Balam & Konal",
    channel:"Tiger Media", category:"Music", duration:"3:44", tags:"bangla song viral shakib khan priyotoma movie bangladeshi trending" },
  { id:"yt-bachelor-clip", source:"youtube", ytId:"cslOYsedOlE", title:"Bachelor Point Season 5 | Funny Clip | Kabila, Pasha",
    channel:"Bongo Boom", category:"Natok", duration:"", tags:"bangla natok bachelor point comedy viral bangladeshi" },
  { id:"yt-bachelor65", source:"youtube", ytId:"fTwywYvDYd4", title:"Bachelor Point Season 5 | Episode 65",
    channel:"Boom Films", category:"Natok", duration:"", tags:"bangla natok bachelor point comedy bangladeshi" },
  { id:"yt-barishal", source:"youtube", ytId:"x_hPwwit3Yw", title:"Barishailla Bachelor Point | Saddam Mal | EP 1",
    channel:"Barishal TV Drama", category:"Comedy", duration:"", tags:"bangla natok comedy barishal viral bangladeshi" },
  { id:"yt-meena5", source:"youtube", ytId:"kP6m3ToW7IM", title:"Meena Cartoon Episode 5 (Bangla)",
    channel:"OnlineAware", category:"Cartoon", duration:"", tags:"bangla cartoon meena kids bangladeshi" },
  { id:"yt-meena-mango", source:"youtube", ytId:"ttduslcdto4", title:"Meena Raju Mango Sharing | Bangla Cartoon",
    channel:"UNICEF Bangladesh", category:"Cartoon", duration:"", tags:"bangla cartoon meena raju kids bangladeshi" },
  { id:"yt-cox-carnival", source:"youtube", ytId:"wFLw2-Z5Cu0", title:"Cox's Bazar Tourism Carnival | Ki Dekhben, Ticket o Khoroch",
    channel:"Roaming with Sabbir", category:"Travel", duration:"", tags:"bangla travel vlog coxs bazar bangladesh carnival" },
  { id:"yt-cox-resort", source:"youtube", ytId:"kYWrdwpfJVo", title:"Anchor Eco Resort Cox's Bazar | Sea View Budget Resort Review",
    channel:"Ruhul Canvas", category:"Travel", duration:"", tags:"bangla travel vlog coxs bazar resort bangladesh" },
  { id:"yt-cox-marine", source:"youtube", ytId:"1ptzhbFnKx4", title:"Off Season e Cox's Bazar er Asol Soundorjo | Marine Drive",
    channel:"Dolon Verse", category:"Travel", duration:"", tags:"bangla travel vlog coxs bazar marine drive bangladesh" },
  { id:"yt-cricket1", source:"youtube", ytId:"Pc6ZrgxMHZU", title:"Tamim 104 & Mehedi 12 Wickets | Bangladesh Beat England 2016",
    channel:"Test Cricket Archives", category:"Cricket", duration:"", tags:"bangladesh cricket highlights tamim mehedi viral" },
  { id:"yt-cricket2", source:"youtube", ytId:"FPSLR7zSHek", title:"Mominul 126* & Tamim 95 | NZ vs BAN Epic Test 2013",
    channel:"Test Cricket Archives", category:"Cricket", duration:"", tags:"bangladesh cricket highlights mominul tamim" },
  { id:"yt-bpl-funny", source:"youtube", ytId:"-i-PqpEAi1s", title:"BPL Rong Tamasha | Bangla Funny Video",
    channel:"JoHn The Star", category:"Comedy", duration:"", tags:"bangla comedy funny bpl cricket viral bangladeshi" },

  /* ---------- Bilibili (official embed, indexed) ---------- */
  { id:"bi-anisora-fiction", source:"bilibili", bvId:"BV1KGe1zrE3G", title:"AniSora — Fiction to Anime Video Demo",
    channel:"Bilibili Index", category:"Anime", duration:"", tags:"anime ai video anisora fiction bilibili" },
  { id:"bi-anisora-2d", source:"bilibili", bvId:"BV1uAe1zmEmu", title:"AniSora — 2D Cartoon Adaptation Demo",
    channel:"Bilibili Index", category:"Anime", duration:"", tags:"anime ai video anisora cartoon bilibili" },
  { id:"bi-anisora-3d", source:"bilibili", bvId:"BV18Ne1zjE7X", title:"AniSora — 3D Cartoon Adaptation Demo",
    channel:"Bilibili Index", category:"Anime", duration:"", tags:"anime ai video anisora 3d cartoon bilibili" },
  { id:"bi-anisora-comic", source:"bilibili", bvId:"BV1NGe1zrEHp", title:"AniSora — Comic to Video Demo",
    channel:"Bilibili Index", category:"Anime", duration:"", tags:"anime ai video anisora comic bilibili" },
];

const SOURCE_LABEL = { youtube:"YouTube", bilibili:"Bilibili", personal:"Personal" };
const SOURCE_ORDER = { personal:0, youtube:1, bilibili:2 };
const AVATAR_COLORS = ["#7c3aed","#db2777","#ea580c","#059669","#2563eb","#0891b2","#ca8a04","#dc2626"];

const store = {
  get(k,d){ try{ const v=localStorage.getItem("dekho_"+k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem("dekho_"+k, JSON.stringify(v)); }catch(e){} }
};

let catalog = [];
let user = null;
let backendOk = false;
let saved = new Set(store.get("saved",[]));
let liked = new Set(store.get("liked",[]));
let disliked = new Set(store.get("disliked",[]));
let progress = store.get("progress",{});
let subscriptions = new Set(store.get("subs",[]));
let historyIds = store.get("history",[]);
const PREFS=(()=>{try{return Object.assign({shortsOff:true},JSON.parse(localStorage.getItem("dekho_prefs")||"{}"))}catch(e){return{}}})();
const pref=k=>!!PREFS[k];
const isShort=v=>{const d=typeof durSec==="function"?durSec(v.duration):null;return d!==null&&d<=60};
const KIDS_RE=/cartoon|kids|children|rhyme|nursery|animation|animated|শিশু|কার্টুন/i;
const prefFilter=list=>{let l=list;
  if(pref("shortsOff")||pref("kidsMode"))l=l.filter(v=>!isShort(v));
  if(pref("kidsMode"))l=l.filter(isKidsSafe); return l};
const isKidsSafe=v=>KIDS_RE.test((v.title||"")+" "+(v.category||"")+" "+(v.tags||""));
const state = { view:"discover", source:"all", category:"All", query:"", watchId:null, live:null, searchFilter:"All", filters:{} };

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const avatarColor = name => AVATAR_COLORS[[...String(name)].reduce((a,c)=>a+c.charCodeAt(0),0) % AVATAR_COLORS.length];
const avatarHTML = (name, url) => url
  ? `<img class="channel-avatar-img" src="${esc(imgProxy(url))}" alt="" loading="lazy">`
  : `<span class="channel-avatar" style="background:${avatarColor(name)}">${esc(String(name||"?").trim().charAt(0).toUpperCase())}</span>`;

let toastTimer;
function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.hidden=false;
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.hidden=true,3400);
}

/* ---------------- API ---------------- */
async function api(path, opts={}){
  const res = await fetch("/api/"+path, {
    headers:{ "content-type":"application/json", ...(opts.headers||{}) },
    credentials:"same-origin", ...opts,
  });
  const data = await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(t(data.error || ("Request failed ("+res.status+")")));
  return data;
}
async function loadBackend(){
  try{
    const [me, vids] = await Promise.all([api("me"), api("videos")]);
    backendOk = true;
    const dbVideos = vids.videos || [];
    const ids = new Set(dbVideos.map(v=>v.id));
    catalog = dbVideos.slice();
    if(me.user){
      user = me.user;
      liked = new Set(me.likes); saved = new Set(me.saves);
      disliked = new Set(me.dislikes||[]);
      subscriptions = new Set(me.subscriptions);
      if(me.history?.length) historyIds = me.history;
      persistLocal();
    }
  }catch(e){ backendOk = false; }
  renderAuth(); renderSubs(); render(); renderStudioState();
}
function persistLocal(){
  store.set("saved",[...saved]); store.set("liked",[...liked]);
  store.set("disliked",[...disliked]); store.set("progress",progress);
  store.set("subs",[...subscriptions]); store.set("history",historyIds);
}

/* ---------------- Filtering ---------------- */
function matches(v){
  if(state.category!=="All" && v.category!==state.category) return false;
  if(!state.query) return true;
  const hay=(v.title+" "+v.channel+" "+v.category+" "+(v.tags||"")+" "+SOURCE_LABEL[v.source]).toLowerCase();
  return state.query.toLowerCase().split(/\s+/).every(w=>hay.includes(w));
}
function interestProfile(){
  const cats={},channels={},tags={};
  const add=(v,w)=>{ if(!v) return;
    cats[v.category]=(cats[v.category]||0)+w;
    channels[v.channel]=(channels[v.channel]||0)+w*2;
    String(v.tags||"").split(/\s+/).forEach(tg=>{ if(tg.length>2) tags[tg]=(tags[tg]||0)+w; }); };
  const byId=id=>catalog.find(v=>v.id===id);
  historyIds.slice(0,20).forEach((id,i)=>add(byId(id),Math.max(1,5-i/4)));
  liked.forEach(id=>add(byId(id),6));
  saved.forEach(id=>add(byId(id),4));
  subscriptions.forEach(ch=>{ channels[ch]=(channels[ch]||0)+8; });
  return {cats,channels,tags,has:Object.keys(cats).length>0};
}
function personalScore(v,p){
  if(!p.has) return 0;
  let score=(p.cats[v.category]||0)*9+(p.channels[v.channel]||0)*10;
  String(v.tags||"").split(/\s+/).forEach(tg=>{ score+=(p.tags[tg]||0)*0.6; });
  if(historyIds.includes(v.id)) score-=6;      // already watched: push down
  if(liked.has(v.id)||saved.has(v.id)) score-=3;
  return score;
}
function ranked(list){
  const q=state.query.toLowerCase();
  const p=interestProfile();
  return list.slice().sort((a,b)=>{
    if(q){ const d=(a.title.toLowerCase().includes(q)?0:1)-(b.title.toLowerCase().includes(q)?0:1); if(d) return d; }
    else if(p.has){ const d=personalScore(b,p)-personalScore(a,p); if(Math.abs(d)>0.01) return d; }
    if(state.source==="all"&&!p.has){ const d=SOURCE_ORDER[a.source]-SOURCE_ORDER[b.source]; if(d) return d; }
    return (b.createdAt||0)-(a.createdAt||0);
  });
}
function viewsNum(v){const m=String(v||"").replace(/,/g,"").match(/([\d.]+)\s*([KMB])?/i);if(!m)return 0;return parseFloat(m[1])*({K:1e3,M:1e6,B:1e9}[(m[2]||"").toUpperCase()]||1)}
function durSec(d){const p=String(d||"").split(":").map(Number);return p.some(isNaN)?null:p.reduce((a,b)=>a*60+b,0)}
function ageDays(a){const m=String(a||"").match(/(\d+)\s*(minute|hour|day|week|month|year)/i);if(!m)return 9999;const n=+m[1];return n*({minute:0.001,hour:0.04,day:1,week:7,month:30,year:365}[m[2].toLowerCase()])}
function applySearchFilter(list){
  if(pref("shortsOff")||pref("kidsMode"))list=list.filter(v=>!isShort(v));
  if(pref("kidsMode"))list=list.filter(isKidsSafe);
  if(!state.query)return list;
  if(state.searchFilter==="Shorts")list=list.filter(v=>{const d=durSec(v.duration);return d!==null&&d<=60});
  if(state.searchFilter==="Videos")list=list.filter(v=>{const d=durSec(v.duration);return d===null||d>60});
  if(state.searchFilter==="Unwatched")list=list.filter(v=>!historyIds.includes(v.id));
  if(state.searchFilter==="Live")list=list.filter(v=>/\blive\b/i.test(v.title+" "+(v.age||"")));
  if(state.searchFilter==="Recently uploaded")list=[...list].sort((a,b)=>ageDays(a.age)-ageDays(b.age));
  const f=state.filters||{};
  if(f.type==="Videos")list=list.filter(v=>{const d=durSec(v.duration);return d===null||d>60});
  if(f.type==="Shorts")list=list.filter(v=>{const d=durSec(v.duration);return d!==null&&d<=60});
  if(f.duration==="Under 3 minutes")list=list.filter(v=>{const d=durSec(v.duration);return d!==null&&d<180});
  if(f.duration==="3 - 20 minutes")list=list.filter(v=>{const d=durSec(v.duration);return d!==null&&d>=180&&d<=1200});
  if(f.duration==="Over 20 minutes")list=list.filter(v=>{const d=durSec(v.duration);return d!==null&&d>1200});
  const dateMax={"Today":1,"This week":7,"This month":30,"This year":365}[f.date];
  if(dateMax)list=list.filter(v=>ageDays(v.age)<=dateMax);
  if(f.feature==="Live")list=list.filter(v=>/\blive\b/i.test(v.title+" "+(v.age||"")));
  if(f.sort==="Popular")list=[...list].sort((a,b)=>viewsNum(b.views)-viewsNum(a.views));
  if(f.sort==="Latest")list=[...list].sort((a,b)=>ageDays(a.age)-ageDays(b.age));
  return list;
}
function visibleVideos(){ return applySearchFilter(visibleVideosRaw()); }
function visibleVideosRaw(){
  if(state.live) return state.live.videos;
  if(state.query && state.searchOrder && state.searchQuery===state.query.trim().toLowerCase()){
    const byId=new Map(catalog.map(v=>[v.id,v]));
    const live=state.searchOrder.map(id=>byId.get(id)).filter(Boolean);
    const rest=catalog.filter(v=>matches(v)&&!state.searchOrder.includes(v.id));
    return live.concat(rest);
  }
  let list=catalog.filter(matches);
  if(state.view==="saved") list=list.filter(v=>saved.has(v.id));
  else if(state.view==="liked") list=list.filter(v=>liked.has(v.id));
  else if(state.view==="history"){
    const order=new Map(historyIds.map((id,i)=>[id,i]));
    list=list.filter(v=>order.has(v.id)).sort((a,b)=>order.get(a.id)-order.get(b.id));
    return list;
  }
  else if(state.source!=="all") list=list.filter(v=>v.source===state.source);
  return state.query?list:ranked(list);
}

/* ---------------- Cards ---------------- */
function isNewVideo(v){ return /minute|hour|\b1 day\b|\b2 days\b/i.test(v.age||""); }
const imgProxy=u=>/hdslb\.com/.test(u||"")?"/api/img?u="+encodeURIComponent(u):u;
const ytThumb=v=>/^[\w-]{11}$/.test(v.ytId||"")?`https://i.ytimg.com/vi/${v.ytId}/${pref("dataSaver")?"mqdefault":"hqdefault"}.jpg`:"";
function thumbHTML(v){
  let inner;
  if(v.source==="youtube"&&ytThumb(v))
    inner=`<img loading="lazy" alt="" data-fallback="youtube" src="${ytThumb(v)}">`;
  else if(v.thumb)
    inner=`<img loading="lazy" alt="" data-fallback="${v.source}" src="${esc(imgProxy(v.thumb))}">`;
  else inner=`<div class="thumb-fallback tf-${v.source}">${esc(v.title.trim().charAt(0)||"▶")}</div>`;
  return `<div class="thumb">${inner}
    ${isNewVideo(v)?`<span class="new-badge">New</span>`:""}
    ${v.duration?`<span class="duration">${esc(v.duration)}</span>`:""}</div>`;
}
function actionButtons(v, cls="mini-btn", withDislike=false){
  const dl=(v.source==="personal"&&v.downloadable)
    ? `<button class="${cls}" data-act="download" data-id="${v.id}">⬇ Download</button>`
    : `<button class="${cls}" disabled title="Download sudhu exclusive content e">⬇ Download</button>`;
  return `<button class="${cls} ${liked.has(v.id)?"on":""}" data-act="like" data-id="${v.id}">${liked.has(v.id)?"♥ Liked":"♡ Like"}</button>` +
    (withDislike?`<button class="${cls} ${disliked.has(v.id)?"on":""}" data-act="dislike" data-id="${v.id}" aria-label="Dislike">👎</button>`:"") +
    `<button class="${cls} ${saved.has(v.id)?"on":""}" data-act="save" data-id="${v.id}">${saved.has(v.id)?"🔖 Saved":"🔖 Save"}</button>${dl}`;
}
function cardHTML(v){
  const meta=[v.views?v.views.replace(/ views?$/i," views"):"",v.age||""].filter(Boolean).join(" • ");
  return `<article class="card" data-open="${v.id}" tabindex="0" role="button" aria-label="${esc(v.title)}">
    ${thumbHTML(v)}
    <div class="card-body">${avatarHTML(v.channel, v.channelAvatar)}
      <div class="card-text">
        <div class="card-title-row"><h3 class="card-title yt-title">${esc(v.title)}</h3>
          <button class="card-menu-btn" data-menu="${v.id}" title="More" aria-label="More actions">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.9967 12.5V12M11.9967 6.5V6M11.9967 18.5V18M12.9967 12.5C12.9967 11.9477 12.549 11.5 11.9967 11.5C11.4444 11.5 10.9967 11.9477 10.9967 12.5C10.9967 13.0523 11.4444 13.5 11.9967 13.5C12.549 13.5 12.9967 13.0523 12.9967 12.5ZM12.9967 6.5C12.9967 5.94772 12.549 5.5 11.9967 5.5C11.4444 5.5 10.9967 5.94772 10.9967 6.5C10.9967 7.05228 11.4444 7.5 11.9967 7.5C12.549 7.5 12.9967 7.05228 12.9967 6.5ZM12.9967 18.5C12.9967 17.9477 12.549 17.5 11.9967 17.5C11.4444 17.5 10.9967 17.9477 10.9967 18.5C10.9967 19.0523 11.4444 19.5 11.9967 19.5C12.549 19.5 12.9967 19.0523 12.9967 18.5Z"/></svg>
          </button></div>
        <p class="card-meta yt-meta">${esc(v.channel)} <svg class="verified" viewBox="0 0 24 24" aria-label="Verified"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="#0f0f0f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${meta?`<br>${esc(meta)}`:""}</p>
      </div>
    </div>
    <div class="card-menu" id="menu-${v.id}" hidden>
      <button data-act="save" data-id="${v.id}">${saved.has(v.id)?"🔖 Saved":"🔖 Save to Watch later"}</button>
      <button data-act="like" data-id="${v.id}">${liked.has(v.id)?"♥ Liked":"♡ Like"}</button>
      <button data-act="download" data-id="${v.id}">⬇ Download</button>
      <button data-act="share" data-id="${v.id}">↗ Share</button>
    </div></article>`;
}
document.addEventListener("click",e=>{
  const mb=e.target.closest("[data-menu]");
  $$(".card-menu").forEach(m=>{ if(!mb||m.id!=="menu-"+mb.dataset.menu) m.hidden=true; });
  if(mb){ e.stopPropagation(); e.preventDefault();
    const m=document.getElementById("menu-"+mb.dataset.menu);
    if(m) m.hidden=!m.hidden; }
},true);
function upNextHTML(v){
  const meta=[v.views?("▷ "+v.views.replace(/ views?$/i,"")):"",v.age||""].filter(Boolean).join(" · ");
  return `<button class="upnext-item" data-open="${v.id}">${thumbHTML(v)}
    <span class="card-text"><span class="card-title upnext-title">${esc(v.title)}</span>
    <span class="card-meta" style="display:block">${esc(v.channel)} <svg class="verified" viewBox="0 0 24 24" aria-label="Verified"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="#0f0f0f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>${meta||(SOURCE_LABEL[v.source]+" · "+esc(v.category))}</span></span></button>`;
}

/* ---------------- Render home ---------------- */
function renderCounts(){
  const base=catalog.filter(matches);
  const counts={all:base.length,youtube:0,bilibili:0,personal:0};
  base.forEach(v=>counts[v.source]++);
  $$("[data-count]").forEach(el=>el.textContent=counts[el.dataset.count]);
}
function renderCategories(){
  const fb=$("#filtersBtn"); if(fb) fb.hidden=!state.query;
  if(state.query){
    const filters=["All","Shorts","Unwatched","Videos","Recently uploaded","Live"];
    $("#catChips").innerHTML=filters.map(f=>
      `<button class="chip ${state.searchFilter===f?"active":""}" data-sfilter="${esc(f)}">${esc(t(f))}</button>`).join("");
    return;
  }
  const cats=["All"].concat([...new Set(catalog.map(v=>v.category))].sort());
  $("#catChips").innerHTML=cats.map(c=>
    `<button class="chip ${state.category===c?"active":""}" data-cat="${esc(c)}">${esc(t(c))}</button>`).join("");
}
function render(){
  renderCounts(); renderCategories();
  $$("#sourceTabs .chip[data-source]").forEach(t=>{
    t.classList.toggle("active",t.dataset.source===state.source);
    t.style.display=(state.query||state.live)?"none":"";
  });
  const sep=$("#sourceTabs .chips-sep"); if(sep) sep.style.display=(state.query||state.live)?"none":"";
  const list=visibleVideos();
  $("#videoGrid").innerHTML=list.map(cardHTML).join("");
  $("#videoGrid").classList.toggle("list-mode", !!(state.query||state.live));
  renderShelves(); renderBell();
  $("#videoGrid").hidden=list.length===0;
  $("#loadMoreWrap").hidden=!(state.query&&list.length&&state.view==="discover");
  $("#emptyState").hidden=list.length>0;
  if(list.length===0){ const searching=state.query&&!autoFetched.has(state.query.trim().toLowerCase());
    const et=$("#emptyTitle"),es=$("#emptySub");
    if(et) et.textContent=searching?t("Please wait…"):t("No results for this search");
    if(es) es.textContent=searching?"":t("Try searching something else"); }
  let title=t("Discover"), sub="";
  if(state.live){ title=`${SOURCE_LABEL[state.live.source]} live result: “${state.live.q}”`;
    sub=""; }
  if(state.view==="saved"){ title=t("Saved videos"); sub=saved.size?t("Your saved videos"):t("You have not saved anything yet"); }
  else if(state.view==="liked"){ title=t("Liked videos"); sub=liked.size?t("Your liked videos"):t("You have not liked anything yet"); }
  else if(state.view==="history"){ title=t("Watch history"); sub=historyIds.length?"Age ja dekhecho":"Ekhono kichu dekhoni"; }
  else if(state.query){ title=`“${state.query}”`; sub=""; }
  else if(state.source!=="all"){ title=SOURCE_LABEL[state.source]+(state.source==="personal"?" / Exclusive":"");
    sub=state.source==="personal"?"Nijer exclusive content — download shoho":`Official ${SOURCE_LABEL[state.source]} player e cholbe`; }
  if(state.category!=="All"&&!state.query) sub+=` · ${state.category}`;
  $("#resultsTitle").textContent=title;
  $("#resultsSub").textContent=sub?sub+` · ${list.length} video`:"";
}

/* ---------------- Views ---------------- */
function setView(view){
  if(view==="studio"&&!user?.isAdmin){ toast(t("Creator Studio is for admin only.")); view="discover"; }
  state.view=view;
  if(view==="exclusive"){ state.source="personal"; state.view="discover"; }
  const isWatch=view==="watch", isLive=view==="live", isStudio=view==="studio", isProfile=view==="profile";
  $("#homeView").hidden=isWatch||isLive||isStudio||isProfile;
  $("#profileView").hidden=!isProfile;
  $("#watchView").hidden=!isWatch;
  document.body.classList.toggle("watch-mode",isWatch);
  $("#liveView").hidden=!isLive;
  $("#studioView").hidden=!isStudio;
  if(!isWatch) $("#playerStage").innerHTML="";
  $$("[data-nav]").forEach(b=>{
    const nav=b.dataset.nav;
    b.classList.toggle("active",
      nav===view || (state.view==="discover"&&nav==="discover"&&state.source!=="personal") ||
      (state.view==="discover"&&state.source==="personal"&&nav==="exclusive"));
  });
  if(isLive) initLive();
  if(isStudio) renderStudioState();
  if(isProfile) renderProfile();
  render();
  window.scrollTo({top:0});
}
function goHome(push=true){
  state.live=null; state.query=""; state.source="all"; state.category="All";
  $("#searchInput").value=""; $("#searchClear").hidden=true;
  $("#suggestions").hidden=true;
  if(push) history.pushState(null,"",location.pathname);
  setView("discover");
}
$$("[data-nav]").forEach(b=>b.addEventListener("click",e=>{
  e.preventDefault();
  const nav=b.dataset.nav;
  $("#userMenu").hidden=true;
  if(nav==="discover"){ goHome(); return; }
  state.live=null; state.query=""; state.category="All"; state.source="all";
  $("#searchInput").value=""; $("#searchClear").hidden=true; $("#suggestions").hidden=true;
  history.pushState(null,"","#"+nav);
  setView(nav);
}));
window.addEventListener("popstate",()=>{
  const h=location.hash.replace("#","");
  if(h.startsWith("watch=")){ const id=h.slice(6);
    if(catalog.some(v=>v.id===id)&&state.watchId!==id) openWatch(id,false);
    else if(state.view!=="watch") setView("watch"); return; }
  if(h.startsWith("search=")){ const q=decodeURIComponent(h.slice(7));
    state.live=null; state.query=q; $("#searchInput").value=q;
    $("#searchClear").hidden=!q; setView("discover"); setTimeout(()=>autoLiveFetch(q),300); return; }
  if(h.startsWith("profile")){ state.live=null; setView("profile"); return; }
  if(["live","studio","saved","history","liked","exclusive"].includes(h)){
    state.live=null; setView(h); return; }
  goHome(false);
});
$("#menuBtn").addEventListener("click",()=>{const sb=$("#sidebar");sb.classList.remove("collapsed");document.body.classList.toggle("sidebar-open")});

/* ---------------- Search ---------------- */
let searchTimer;
function doSearch(push=false){
  state.live=null;
  state.query=$("#searchInput").value.trim();
  if(push&&state.query) history.pushState(null,"","#search="+encodeURIComponent(state.query));
  $("#searchClear").hidden=!state.query;
  if(state.view!=="discover") setView("discover");
  else render();
  maybeAutoFetch(push);
}
$("#searchInput").addEventListener("input",()=>{ clearTimeout(searchTimer); searchTimer=setTimeout(doSearch,180); });
$("#searchInput").addEventListener("keydown",e=>{ if(e.key==="Enter") doSearch(true); });
$("#searchBtn").addEventListener("click",()=>doSearch(true));
$("#searchClear").addEventListener("click",()=>{
  $("#searchInput").value=""; state.query=""; state.live=null; $("#searchClear").hidden=true; render(); $("#searchInput").focus();
});
$("#sourceTabs").addEventListener("click",e=>{
  const tab=e.target.closest("[data-source]");
  const sf=e.target.closest("[data-sfilter]");
  if(sf){ state.searchFilter=sf.dataset.sfilter; render(); return; }
  const chip=e.target.closest("[data-cat]");
  if(tab){ state.live=null; state.source=tab.dataset.source; if(state.view!=="discover") state.view="discover"; setView("discover"); }
  else if(chip){ state.live=null; state.category=chip.dataset.cat; render(); }
});




/* Auto live search: index e na thakle/kom thakle YouTube+Bilibili theke auto ano */
const autoFetched=new Set(); let autoToken=0;
async function autoLiveFetch(q){
  q=(q||"").trim(); if(!q||!backendOk) return;
  const key=q.toLowerCase(); if(autoFetched.has(key)) return;
  autoFetched.add(key);
  const token=++autoToken;
  const sources=state.source==="personal"?[]:(state.source==="all"?["youtube","bilibili"]:[state.source]);
  if(!sources.length) return;
  const liveOrder=[];
  const applyLive=videos=>{
    videos.forEach(v=>{
      if(!liveOrder.includes(v.id)) liveOrder.push(v.id);
      const ex=catalog.find(x=>x.id===v.id);
      if(ex) Object.assign(ex,v); else catalog.push(v);
    });
    if(liveOrder.length){ state.searchOrder=[...liveOrder]; state.searchQuery=key; }
    if(state.query.trim().toLowerCase()===key && state.view==="discover"){ state.live=null; render(); enrichYouTubeAvatars(); }
  };
  await Promise.all(sources.map(async source=>{
    try{ const data=await api(`search?source=${source}&q=${encodeURIComponent(q)}`); applyLive(data.videos||[]); }
    catch(e){}
  }));
}
let autoTimer=null;
function maybeAutoFetch(explicit){ if(explicit) autoFetched.delete(state.query.trim().toLowerCase());
  const q=state.query.trim();
  if(!q||state.view!=="discover") return;
  if(explicit){ autoLiveFetch(q); return; }
  clearTimeout(autoTimer);
  autoTimer=setTimeout(()=>{ if(state.query.trim()===q) autoLiveFetch(q); },1000);
}
/* Load more: fetch more from the selected source for this search */
$("#loadMoreBtn").addEventListener("click",async()=>{
  const btn=$("#loadMoreBtn"); const q=state.query.trim(); if(!q) return;
  if(state.source==="personal"){ toast(t("No more personal videos — upload your own.")); return; }
  const sources=state.source==="all"?["youtube","bilibili"]:[state.source];
  btn.disabled=true; btn.textContent=t("Please wait…");
  let added=0;
  for(const source of sources){
    try{
      const data=await api(`search?source=${source}&q=${encodeURIComponent(q)}`);
      (data.videos||[]).forEach(v=>{
        if(!catalog.some(x=>x.id===v.id)){ catalog.push(v); added++; }});
    }catch(e){}
  }
  btn.disabled=false; btn.textContent=t("Aro video dekho");
  state.live=null; render();
  toast(added?added+" "+t("new videos added ✔"):t("No more videos found"));
});
/* ---------------- Live in-app search (no external redirect) ---------------- */
async function liveSearch(source){
  const q=state.query.trim();
  if(!q){ toast(t("Write something in the search box first.")); return; }
  if(!backendOk){ toast(t("Backend is not connected, live search will not work now.")); return; }
  $("#resultsTitle").textContent=t("Please wait…");
  $("#resultsSub").textContent="";
  $("#videoGrid").innerHTML=""; $("#emptyState").hidden=true;
  try{
    const data=await api(`search?source=${source}&q=${encodeURIComponent(q)}`);
    const videos=data.videos||[];
    const known=new Set(catalog.map(v=>v.id));
    catalog=videos.filter(v=>!known.has(v.id)).concat(catalog);
    state.live={source,q,videos};
    state.view="discover";
    render();
    window.scrollTo({top:0});
  }catch(err){
    state.live=null; render();
    toast(err.message);
  }
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-live-search]");
  if(b) liveSearch(b.dataset.liveSearch);
});


/* Max Bangladeshi trending: pull live YouTube results for BD queries into
   the catalog on load (backend caches 6h). Dedup by id. */
let trendingLoaded=false;

async function bilibiliClientSearch(q){
  try{ const d=await api("search?source=bilibili&q="+encodeURIComponent(q)); return d.videos||[]; }
  catch(e){ return []; }
}
async function loadTrendingBD(){
  if(trendingLoaded||!backendOk) return; trendingLoaded=true;
  const queries=[["bangla natok new","Natok"],["bangla song viral","Music"],
    ["bangladesh viral trending","Trending"],["bangla comedy funny","Comedy"],
    ["bangla cartoon meena","Cartoon"],["bangladesh cricket highlights","Cricket"],
    ["bangla podcast","Podcast"],["bangla movie song shakib khan","Music"]];
  const results=await Promise.allSettled(queries.map(([q])=>
    api("search?source=youtube&q="+encodeURIComponent(q))));
  let added=0;
  results.forEach((r,i)=>{ if(r.status!=="fulfilled") return;
    (r.value.videos||[]).forEach(v=>{
      if(catalog.some(x=>x.id===v.id)) return;
      catalog.push({...v,category:queries[i][1],
        tags:((v.tags||"")+" bangladesh bangla trending viral").toLowerCase()});
      added++;
    }); });
  // Bilibili trending: anime/gaming/music/funny into the same catalog.
  const bQueries=[["anime amv","Anime"],["genshin impact","Gaming"],
    ["anime music video","Anime"],["funny cat","Comedy"],
    ["minecraft gameplay","Gaming"],["lofi music","Music"]];
  const bResults=await Promise.allSettled(bQueries.map(async([q])=>{
    try{ return await api("search?source=bilibili&q="+encodeURIComponent(q)); }
    catch(e){ return {videos:await bilibiliClientSearch(q)}; }
  }));
  bResults.forEach((r,i)=>{ if(r.status!=="fulfilled") return;
    (r.value.videos||[]).slice(0,12).forEach(v=>{
      if(catalog.some(x=>x.id===v.id)) return;
      catalog.push({...v,category:bQueries[i][1],
        tags:((v.tags||"")+" bilibili anime trending").toLowerCase()});
      added++;
      api("index-video",{method:"POST",body:JSON.stringify(v)}).catch(()=>{});
    }); });
  if(added&&state.view==="discover") render();
  enrichYouTubeAvatars(); enrichBilibili();
}
/* ---------------- Watch page ---------------- */
function playerEmbed(v){
  window.__ytQualityChoice=null; window.__ytQualities=null; window.__ytTime=0;
  // Custom HTML5 playback is used for owned/authorized direct media URLs.
  // YouTube/Bilibili fall back to their official players when no such URL exists.
  const directUrl = v.mediaUrl || v.directUrl || (v.source === "personal" ? v.url : "");
  if(v.source==="youtube" && !directUrl)
    return `<iframe id="ytEmbed" src="https://www.youtube-nocookie.com/embed/${esc(v.ytId)}?autoplay=1&rel=0&enablejsapi=1${pref("dataSaver")?"&vq=small":""}"
      title="${esc(v.title)}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>`;
  if(v.source==="bilibili" && !directUrl)
    return `<iframe src="https://player.bilibili.com/player.html?bvid=${esc(v.bvId)}&page=1&high_quality=1&autoplay=1&danmaku=0"
      title="${esc(v.title)}" scrolling="no" frameborder="no" allowfullscreen="true"></iframe>`;
  const playUrl=directUrl;
  const isHls=/\.m3u8(\?|$)/i.test(playUrl);
  return `<div class="yt-player" id="ytPlayer">
    <video id="personalVideo" preload="metadata" playsinline controlslist="nodownload" ${v.thumb?`poster="${esc(v.thumb)}"`:""}>
    ${isHls?"":`<source src="${esc(playUrl)}" type="${/\.webm(\?|$)/i.test(playUrl)?"video/webm":"video/mp4"}">`}</video>
    <div class="yt-top">${avatarHTML(v.channel, v.channelAvatar)}
      <div class="yt-top-text"><div class="yt-top-title">${esc(v.title)}</div>
      <div class="yt-top-channel">${esc(v.channel)}</div></div></div>
    <div class="yt-flash" id="ytFlash"></div>
    <div class="yt-controls" id="ytControls">
      <div class="yt-progress" id="ytProgress"><div class="yt-buffered" id="ytBuffered"></div>
        <div class="yt-played" id="ytPlayed"><span class="yt-scrubber"></span></div></div>
      <div class="yt-bar">
        <div class="yt-left">
          <button class="yt-btn" id="ytPlay" title="Play/Pause (k)"></button>
          <button class="yt-btn" id="ytNext" title="Next video"></button>
          <div class="yt-volume"><button class="yt-btn" id="ytMute" title="Mute (m)"></button>
            <input type="range" id="ytVol" min="0" max="1" step="0.05" value="1"></div>
          <span class="yt-time" id="ytTime">0:00 / 0:00</span>
        </div>
        <div class="yt-right">
          <button class="yt-autoplay on" id="ytAutoplay" title="Autoplay is on"><span></span></button>
          <button class="yt-btn yt-cc" id="ytCC" title="Subtitles">CC</button>
          <button class="yt-btn" id="ytSettings" title="Settings"></button>
          <button class="yt-btn" id="ytMini" title="Miniplayer (i)"></button>
          <button class="yt-btn" id="ytFull" title="Full screen (f)"></button>
        </div>
      </div>
      <div class="yt-menu" id="ytMenu" hidden>
        <p>Playback speed</p>
        ${[0.25,0.5,0.75,1,1.25,1.5,1.75,2].map(r=>`<button data-speed="${r}" class="${r===1?"on":""}">${r===1?"Normal":r}</button>`).join("")}
      </div>
    </div>
  </div>`;
}

/* YouTube-style player controls for Dekho exclusive/personal videos.
   YouTube/Bilibili keep their official players untouched. */
const YT_ICON={
  play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
  next:'<svg viewBox="0 0 24 24"><path d="M6 6l8.5 6L6 18V6zm9.5 0H18v12h-2.5z"/></svg>',
  vol:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  mute:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4z"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L14.9 3h-4l-.4 2.6a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.4 11a7.5 7.5 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"/></svg>',
  mini:'<svg viewBox="0 0 24 24"><path d="M19 7h-8v6h8V7zm2-2H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 12H3V7h6v8h10v2z"/></svg>',
  full:'<svg viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>'
};
function fmtTime(t){ if(!isFinite(t)||t<0)t=0; t=Math.floor(t);
  const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;
  return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(s).padStart(2,"0"); }
let ytAutoplay=true;
function initYtPlayer(vid,v){
  const wrap=$("#ytPlayer"); if(!wrap||!vid) return;
  const play=$("#ytPlay"),next=$("#ytNext"),mute=$("#ytMute"),vol=$("#ytVol"),
    time=$("#ytTime"),prog=$("#ytProgress"),played=$("#ytPlayed"),buffered=$("#ytBuffered"),
    flash=$("#ytFlash"),menu=$("#ytMenu"),auto=$("#ytAutoplay");
  play.innerHTML=YT_ICON.pause; next.innerHTML=YT_ICON.next;
  mute.innerHTML=YT_ICON.vol; $("#ytSettings").innerHTML=YT_ICON.gear;
  $("#ytMini").innerHTML=YT_ICON.mini; $("#ytFull").innerHTML=YT_ICON.full;
  auto.classList.toggle("on",ytAutoplay);
  auto.title="Autoplay is "+(ytAutoplay?"on":"off");
  const showFlash=icon=>{ flash.innerHTML=icon; flash.classList.remove("show");
    void flash.offsetWidth; flash.classList.add("show"); };
  const toggle=()=>{ if(vid.paused){vid.play();showFlash(YT_ICON.play);}
    else{vid.pause();showFlash(YT_ICON.pause);} };
  play.onclick=toggle;
  vid.addEventListener("click",toggle);
  vid.addEventListener("play",()=>play.innerHTML=YT_ICON.pause);
  vid.addEventListener("pause",()=>play.innerHTML=YT_ICON.play);
  const goNext=()=>playNext(v.id);
  next.onclick=goNext;
  vid.addEventListener("ended",()=>{ if(ytAutoplay) goNext(); });
  auto.onclick=()=>{ ytAutoplay=!ytAutoplay; auto.classList.toggle("on",ytAutoplay);
    auto.title="Autoplay is "+(ytAutoplay?"on":"off");
    toast("Autoplay "+(ytAutoplay?"on":"off")); };
  mute.onclick=()=>{ vid.muted=!vid.muted; };
  vol.oninput=()=>{ vid.volume=+vol.value; vid.muted=+vol.value===0; };
  vid.addEventListener("volumechange",()=>{
    mute.innerHTML=(vid.muted||vid.volume===0)?YT_ICON.mute:YT_ICON.vol;
    if(!vid.muted) vol.value=vid.volume; });
  const paint=()=>{ const d=vid.duration||0;
    played.style.width=(d?vid.currentTime/d*100:0)+"%";
    try{ if(vid.buffered.length&&d)
      buffered.style.width=(vid.buffered.end(vid.buffered.length-1)/d*100)+"%"; }catch(e){}
    time.textContent=fmtTime(vid.currentTime)+" / "+fmtTime(d); };
  vid.addEventListener("timeupdate",paint);
  vid.addEventListener("loadedmetadata",paint);
  vid.addEventListener("progress",paint);
  let scrubbing=false;
  const seek=e=>{ const r=prog.getBoundingClientRect();
    const ratio=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));
    if(vid.duration) vid.currentTime=ratio*vid.duration; paint(); };
  prog.addEventListener("pointerdown",e=>{ scrubbing=true; prog.setPointerCapture(e.pointerId); seek(e); });
  prog.addEventListener("pointermove",e=>{ if(scrubbing) seek(e); });
  prog.addEventListener("pointerup",()=>scrubbing=false);
  $("#ytCC").onclick=()=>toast(t("This video has no subtitles"));
  $("#ytSettings").onclick=e=>{ e.stopPropagation(); menu.hidden=!menu.hidden; };
  menu.addEventListener("click",e=>{ const b=e.target.closest("[data-speed]"); if(!b) return;
    vid.playbackRate=+b.dataset.speed;
    $$("#ytMenu [data-speed]").forEach(x=>x.classList.toggle("on",x===b));
    menu.hidden=true; });
  wrap.addEventListener("click",e=>{ if(!e.target.closest("#ytMenu,#ytSettings")) menu.hidden=true; });
  $("#ytMini").onclick=()=>{ if(document.pictureInPictureElement) document.exitPictureInPicture();
    else vid.requestPictureInPicture?.().catch(()=>toast(t("Miniplayer is not available here"))); };
  $("#ytFull").onclick=()=>{ if(document.fullscreenElement) document.exitFullscreen();
    else wrap.requestFullscreen?.(); };
  vid.addEventListener("dblclick",e=>{ const r=vid.getBoundingClientRect();
    if(e.clientX<r.left+r.width/3){ vid.currentTime=Math.max(0,vid.currentTime-10); showFlash(YT_ICON.play); }
    else if(e.clientX>r.left+r.width*2/3){ vid.currentTime=Math.min(vid.duration||0,vid.currentTime+10); showFlash(YT_ICON.play); }
    else $("#ytFull").click(); });
  let hideTimer;
  const poke=()=>{ wrap.classList.remove("hide-ui"); clearTimeout(hideTimer);
    hideTimer=setTimeout(()=>{ if(!vid.paused) wrap.classList.add("hide-ui"); },2600); };
  wrap.addEventListener("pointermove",poke); wrap.addEventListener("pointerleave",poke);
  vid.addEventListener("pause",()=>wrap.classList.remove("hide-ui"));
  poke();
}
document.addEventListener("keydown",e=>{
  const vid=$("#personalVideo");
  if(!vid||state.view!=="watch"||/INPUT|TEXTAREA/.test(document.activeElement?.tagName||"")) return;
  const k=e.key.toLowerCase();
  if(k===" "||k==="k"){ e.preventDefault(); vid.paused?vid.play():vid.pause(); }
  else if(k==="f") $("#ytFull")?.click();
  else if(k==="m") vid.muted=!vid.muted;
  else if(k==="arrowright") vid.currentTime=Math.min(vid.duration||0,vid.currentTime+5);
  else if(k==="arrowleft") vid.currentTime=Math.max(0,vid.currentTime-5);
  else if(k==="arrowup"){ e.preventDefault(); vid.volume=Math.min(1,vid.volume+0.1); }
  else if(k==="arrowdown"){ e.preventDefault(); vid.volume=Math.max(0,vid.volume-0.1); }
});
const ICON={"like": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12.5V18.5C2 18.9647 2 19.197 2.03843 19.3902C2.19624 20.1836 2.81644 20.8038 3.60982 20.9616C3.80302 21 4.03534 21 4.5 21C4.96466 21 5.19698 21 5.39018 20.9616C6.18356 20.8038 6.80376 20.1836 6.96157 19.3902C7 19.197 7 18.9647 7 18.5V12.5C7 12.0353 7 11.803 6.96157 11.6098C6.80376 10.8164 6.18356 10.1962 5.39018 10.0384C5.19698 10 4.96466 10 4.5 10C4.03534 10 3.80302 10 3.60982 10.0384C2.81644 10.1962 2.19624 10.8164 2.03843 11.6098C2 11.803 2 12.0353 2 12.5Z\"/><path d=\"M14 10H19.5107C20.8855 10 22 11.1145 22 12.4893C22 13.4915 21.8603 14.4889 21.585 15.4526L20.9325 17.7362C20.3805 19.6681 18.6148 21 16.6056 21H13.5C10.7 21 7.83333 19.8333 7 19V12C7 11 8.23223 9.26777 10 7.5C11.3849 6.1151 11.7309 4.89002 11.8681 3.99079C11.9558 3.41598 12.4185 3 13 3C14 3 15.5 4 15.5 6C15.5 8 14.5 9 14 10Z\"/></svg>", "dislike": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 11.5V5.5C22 5.03535 22 4.80302 21.9616 4.60982C21.8038 3.81644 21.1836 3.19624 20.3902 3.03843C20.197 3 19.9647 3 19.5 3C19.0353 3 18.803 3 18.6098 3.03843C17.8164 3.19624 17.1962 3.81644 17.0384 4.60982C17 4.80302 17 5.03535 17 5.5V11.5C17 11.9647 17 12.197 17.0384 12.3902C17.1962 13.1836 17.8164 13.8038 18.6098 13.9616C18.803 14 19.0353 14 19.5 14C19.9647 14 20.197 14 20.3902 13.9616C21.1836 13.8038 21.8038 13.1836 21.9616 12.3902C22 12.197 22 11.9647 22 11.5Z\"/><path d=\"M10 14H4.48926C3.11448 14 2 12.8855 2 11.5107C2 10.5085 2.13969 9.51109 2.41503 8.54738L3.0675 6.26375C3.61946 4.3319 5.38519 3 7.39436 3H10.5C13.3 3 16.1667 4.16667 17 5V12C17 13 15.7678 14.7322 14 16.5C12.6151 17.8849 12.2691 19.11 12.1319 20.0092C12.0442 20.584 11.5815 21 11 21C10 21 8.5 20 8.5 18C8.5 16 9.5 15 10 14Z\"/></svg>", "share": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9.39584 4.5H8.35417C5.40789 4.5 3.93475 4.5 3.01946 5.37868C2.10417 6.25736 2.10417 7.67157 2.10417 10.5V14.5C2.10417 17.3284 2.10417 18.7426 3.01946 19.6213C3.93475 20.5 5.40789 20.5 8.35417 20.5H12.5608C15.5071 20.5 16.9802 20.5 17.8955 19.6213C18.4885 19.052 18.6973 18.2579 18.7708 17\"/><path d=\"M16.1667 7V3.85355C16.1667 3.65829 16.3316 3.5 16.535 3.5C16.6326 3.5 16.7263 3.53725 16.7954 3.60355L21.5275 8.14645C21.7634 8.37282 21.8958 8.67986 21.8958 9C21.8958 9.32014 21.7634 9.62718 21.5275 9.85355L16.7954 14.3964C16.7263 14.4628 16.6326 14.5 16.535 14.5C16.3316 14.5 16.1667 14.3417 16.1667 14.1464V11H13.1157C8.875 11 7.3125 14.5 7.3125 14.5V12C7.3125 9.23858 9.64435 7 12.5208 7H16.1667Z\"/></svg>", "download": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.99969 17.0002C2.99969 17.9302 2.99969 18.3952 3.10192 18.7767C3.37932 19.8119 4.18796 20.6206 5.22324 20.898C5.60474 21.0002 6.06972 21.0002 6.99969 21.0002L16.9997 21.0002C17.9297 21.0002 18.3947 21.0002 18.7762 20.898C19.8114 20.6206 20.6201 19.8119 20.8975 18.7767C20.9997 18.3952 20.9997 17.9302 20.9997 17.0002\"/><path d=\"M16.4998 11.5002C16.4998 11.5002 13.1856 16.0002 11.9997 16.0002C10.8139 16.0002 7.49976 11.5002 7.49976 11.5002M11.9997 15.0002V3.00016\"/></svg>", "save": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 18.212V8.23515C4.5 5.53157 4.5 4.17979 5.32376 3.33989C6.14752 2.5 7.47335 2.5 10.125 2.5H13.875C16.5267 2.5 17.8525 2.5 18.6762 3.33989C19.5 4.17979 19.5 5.53158 19.5 8.23515V18.212C19.5 20.1274 19.5 21.0852 18.8987 21.4076C18.2975 21.7301 17.5234 21.1875 15.9753 20.1024L14.1245 18.805C13.0964 18.0843 12.5824 17.724 12 17.724C11.4176 17.724 10.9036 18.0843 9.87552 18.805L8.02469 20.1024C6.47657 21.1875 5.70252 21.7301 5.10126 21.4076C4.5 21.0852 4.5 20.1274 4.5 18.212Z\"/></svg>"};
let watchMeta=null, downloadClicks=0;
function watchActionsHTML(v){
  const likes=watchMeta?.likes||"";
  return `<span class="segmented">
      <button class="seg-btn ${liked.has(v.id)?"on":""}" data-act="like" data-id="${v.id}" title="Like">${ICON.like}<span class="like-count">${esc(likes)}</span></button>
      <span class="seg-div"></span>
      <button class="seg-btn ${disliked.has(v.id)?"on":""}" data-act="dislike" data-id="${v.id}" title="Dislike">${ICON.dislike}<span class="dislike-count" id="dislikeCount"></span></button>
    </span>
    <button class="circle-btn" data-act="share" data-id="${v.id}" title="Share">${ICON.share}</button>
    <button class="circle-btn dl-btn" data-act="download" data-id="${v.id}" title="Download">${ICON.download}<span class="dl-count" id="dlCount">${downloadClicks||""}</span></button>
    <button class="circle-btn ${saved.has(v.id)?"on":""}" data-act="save" data-id="${v.id}" title="${saved.has(v.id)?"Saved":"Save"}">${ICON.save}</button>`;
}
function renderDesc(v){
  const m=watchMeta;
  const head=m?[m.views,m.age].filter(Boolean).join("  "):[v.views,v.age].filter(Boolean).join("  ");
  const body=(m?.description)||v.desc||
    (v.source==="youtube"?"Ei video official YouTube player e cholche, source shoho."
    :v.source==="bilibili"?t("This video plays in the official Bilibili player. Some videos may have region or quality limits without login.")
    :t("This is Dekho exclusive content. You can download it with the creator's permission."));
  $("#watchDesc").innerHTML=
    (head?`<p class="desc-head">${esc(head)}</p>`:"")+
    `<p class="desc-body clamped" id="descBody">${esc(body)}</p>
     <button class="desc-more" id="descMore">...more</button>`;
  const btn=$("#descMore"),bd=$("#descBody");
  btn.onclick=()=>{ const c=bd.classList.toggle("clamped"); btn.textContent=c?"...more":"Show less"; };
}
async function loadWatchMeta(v){
  watchMeta=null; downloadClicks=0;
  if(backendOk){
    api("reactions?id="+encodeURIComponent(v.id)).then(d=>{
      const el=$("#dislikeCount"); if(el&&state.watchId===v.id) el.textContent=d.dislikes||""; }).catch(()=>{});
    api("download-click?id="+encodeURIComponent(v.id)).then(d=>{
      downloadClicks=d.clicks||0;
      const el=$("#dlCount"); if(el&&state.watchId===v.id) el.textContent=downloadClicks||"";
    }).catch(()=>{});
  }
  if(v.source!=="youtube"||!v.ytId||!backendOk){ renderDesc(v); return null; }
  try{
    const d=await api("ytmeta?id="+encodeURIComponent(v.ytId));
    if(state.watchId!==v.id) return null;
    if(d.ok&&d.meta){
      watchMeta=d.meta;
      if(d.meta.subs) $("#watchSource").textContent=d.meta.subs;
      if(d.meta.channelAvatar){
        const av=$("#watchAvatar");
        if(av) av.outerHTML=`<img class="channel-avatar-img" id="watchAvatar" src="${esc(d.meta.channelAvatar)}" alt="">`;
      }
      $("#watchActions").innerHTML=watchActionsHTML(v);
      renderDesc(v);
      return d;
    }
  }catch(e){}
  renderDesc(v);
  return null;
}

/* Autoplay next: YouTube embed ended -> open next Up Next video */
let autoplayNext=!(pref("dataSaver")||pref("kidsMode"));
function nextVideoId(currentId){
  const cur=catalog.find(v=>v.id===currentId);
  const rel=catalog.filter(v=>v.id!==currentId);
  const p=interestProfile();
  rel.sort((a,b)=>{
    const relScore=v=>(cur&&v.category===cur.category?10:0)+(cur&&v.channel===cur.channel?12:0)+personalScore(v,p);
    return relScore(b)-relScore(a);
  });
  return rel[0]?.id;
}
function playNext(currentId){
  const nid=nextVideoId(currentId);
  if(nid){ toast(t("Please wait…")); openWatch(nid); }
}
window.addEventListener("message",e=>{
  if(!String(e.origin).includes("youtube")) return;
  let d=e.data; try{ if(typeof d==="string") d=JSON.parse(d); }catch(err){ return; }
  if(d?.event==="infoDelivery"&&d?.info){
    if(Array.isArray(d.info.availableQualityLevels))
      window.__ytQualities=d.info.availableQualityLevels;
    if(d.info.playbackQuality) window.__ytQuality=d.info.playbackQuality;
    if(typeof d.info.currentTime==="number") window.__ytTime=d.info.currentTime;
  }
  if(d?.event==="onStateChange"){
    const stage=$("#playerStage");
    if(stage) stage.classList.toggle("yt-playing", d.info===1);
  }
  if(d?.event==="onStateChange"&&d?.info===0&&autoplayNext&&state.view==="watch"){
    const cur=catalog.find(v=>v.id===state.watchId);
    if(cur?.source==="youtube") playNext(cur.id);
  }
});
function armYouTubeAutoplay(){
  const f=$("#ytEmbed"); if(!f) return;
  f.addEventListener("load",()=>{
    try{ f.contentWindow.postMessage(JSON.stringify(
      {event:"listening",id:"dekho",channel:"widget"}),"*"); }catch(e){}
  });
}

document.addEventListener("error",e=>{
  const img=e.target;
  if(img?.tagName==="IMG"&&img.dataset?.fallback)
    img.outerHTML=`<div class="thumb-fallback tf-${img.dataset.fallback}">▶</div>`;
},true);
const indexedIds=new Set();
function openWatch(id,push=true){
  const v=catalog.find(x=>x.id===id); if(!v) return;
  if(backendOk&&(v.source==="youtube"||v.source==="bilibili")&&!indexedIds.has(v.id)){
    indexedIds.add(v.id);
    api("index-video",{method:"POST",body:JSON.stringify(v)}).catch(()=>{});
  }
  state.watchId=id;
  if(push) history.pushState(null,"","#watch="+id);
  historyIds=[id,...historyIds.filter(h=>h!==id)].slice(0,30);
  persistLocal();
  if(user&&backendOk) api("history",{method:"POST",body:JSON.stringify({videoId:id})}).catch(()=>{});

  setView("watch");
  const officialYoutubePlayer=v.source==="youtube"&&!v.mediaUrl&&!v.directUrl;
  $("#playerStage").innerHTML=playerEmbed(v)+
    (officialYoutubePlayer?`<div class="yt-cover yt-cover-left"></div>
     <div class="yt-cover yt-cover-right"></div>
     <button class="more-videos-btn" id="moreVideosBtn">${t("More videos")}</button>
     <div class="more-videos-panel" id="moreVideosPanel" hidden></div>
     <div class="yt-title-block" id="ytTitleBlock"></div>
`:"");
  if(officialYoutubePlayer){ armYouTubeAutoplay();
    document.querySelectorAll(".yt-cover").forEach(c=>
      c.onclick=()=>$("#moreVideosBtn").click());
    const ytCmd=(func,args=[])=>{ const f=$("#ytEmbed");
      try{ f.contentWindow.postMessage(JSON.stringify(
        {event:"command",func,args}),"*"); }catch(e){} };
    $("#ytTitleBlock").onclick=()=>{
      const stage=$("#playerStage");
      if(stage.classList.contains("yt-playing")) ytCmd("pauseVideo");
      else ytCmd("playVideo"); };
    $("#moreVideosPanel").addEventListener("click",e=>e.stopPropagation());
    document.addEventListener("click",e=>{
      const panel=$("#moreVideosPanel");
      if(panel&&!panel.hidden&&!panel.contains(e.target)&&
         !e.target.classList?.contains("yt-cover")) panel.hidden=true;
    });
    $("#moreVideosBtn").onclick=async()=>{
      const panel=$("#moreVideosPanel");
      if(!panel.hidden){ panel.hidden=true; return; }
      panel.innerHTML=`<div class="mv-head"><strong>${t("More videos")}</strong></div>
        <p class="muted" style="color:#ccc">${t("Please wait…")}</p>`;
      panel.hidden=false;
      // Same list YouTube shows in its More videos, indexed into our backend.
      let rel=[];
      try{
        const data=await api("related?id="+encodeURIComponent(v.ytId));
        rel=(data.videos||[]).map(x=>({ ...x, source:"youtube" }));
        rel.forEach(x=>{ if(!catalog.some(c=>c.id===x.id)) catalog.push(x); });
      }catch(e){ /* fallback below */ }
      if(!rel.length){
        const p=interestProfile();
        rel=catalog.filter(x=>x.id!==v.id).sort((a,b)=>{
          const sc=x=>(x.category===v.category?10:0)+(x.channel===v.channel?12:0)+personalScore(x,p);
          return sc(b)-sc(a); }).slice(0,12);
      }
      panel.innerHTML=`<div class="mv-head"><strong>${t("More videos")}</strong>
        <button class="mv-close" id="mvClose">✕</button></div>
        <div class="mv-row">${rel.map(x=>`
          <button class="mv-card" data-open="${x.id}">
            <span class="mv-thumb">${(x.source==="youtube"?ytThumb(x):x.thumb)?`<img src="${esc(x.source==="youtube"?ytThumb(x):x.thumb)}" alt="">`:`<div class="thumb-fallback">▶</div>`}
            ${x.duration?`<span class="mv-dur">${esc(x.duration)}</span>`:""}</span>
            <span class="mv-title">${esc(x.title)}</span>
            <span class="mv-meta">${esc(x.age||x.channel)}</span>
          </button>`).join("")}</div>`;
      panel.hidden=false;
      $("#mvClose").onclick=()=>panel.hidden=true;
      panel.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openWatch(b.dataset.open));
    };
  }
  if(v.source==="personal" || v.mediaUrl || v.directUrl){
    const vid=$("#personalVideo");
    initYtPlayer(vid,v);
    const mediaUrl=v.mediaUrl||v.directUrl||v.url;
    if(/\.m3u8(\?|$)/i.test(mediaUrl)) attachHls(vid,mediaUrl);
    else vid?.play().catch(()=>{});
  }
  $("#watchTitle").textContent=v.title;
  const amb=$("#playerAmbient"); if(amb){ const t=v.source==="youtube"&&ytThumb(v)?ytThumb(v):imgProxy(v.thumb||""); amb.style.backgroundImage=t?`url("${t}")`:"none"; }
  $("#watchAvatar").outerHTML=avatarHTML(v.channel,v.channelAvatar).replace('class="channel-avatar"','class="channel-avatar" id="watchAvatar"').replace('class="channel-avatar-img"','class="channel-avatar-img" id="watchAvatar"');
  $("#watchChannel").innerHTML=esc(v.channel)+' <svg class="verified" viewBox="0 0 24 24" aria-label="Verified"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="#0f0f0f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  $("#watchSource").textContent=SOURCE_LABEL[v.source]+" · "+v.category;
  updateSubscribeBtn(v);
  $("#watchActions").innerHTML=watchActionsHTML(v);
  watchMeta=null; downloadClicks=0; renderDesc(v);
  $$("#relatedChips .chip")[1].textContent="From "+v.channel;
  $$("#relatedChips .chip")[2].textContent="Related";
  renderUpNext(v,"all");
  $$("#relatedChips .chip").forEach(c=>c.classList.toggle("active",c.dataset.related==="all"));
  loadComments(v);
  const pv=$("#personalVideo");
  if(pv){
    if(progress[id]>5 && !/\.m3u8/i.test(v.url))
      pv.addEventListener("loadedmetadata",()=>{ try{pv.currentTime=progress[id];}catch(e){} },{once:true});
    pv.addEventListener("timeupdate",()=>{
      if(pv.duration) progress[id]=Math.floor(pv.currentTime);
      if(Math.floor(pv.currentTime)%5===0) persistLocal();
    });
  }
}
function updateSubscribeBtn(v){
  const btn=$("#subscribeBtn");
  const subbed=subscriptions.has(v.channel);
  btn.textContent=subbed?t("Subscribed"):t("Subscribe");
  btn.classList.toggle("subbed",subbed);
  btn.onclick=async()=>{
    if(subbed) subscriptions.delete(v.channel); else subscriptions.add(v.channel);
    persistLocal(); updateSubscribeBtn(v); renderSubs();
    toast(subbed?`${v.channel} — ${t("Subscribed")}`:`${v.channel} ✔`);
    if(user&&backendOk) api("subscribe",{method:"POST",body:JSON.stringify({channel:v.channel})}).catch(()=>{});
  };
}
function renderSubs(){
  const list=[...subscriptions];
  $("#subsList").innerHTML=list.length
    ? list.map(c=>`<button class="sub-item" data-sub="${esc(c)}">${avatarHTML(c)}${esc(c)}</button>`).join("")
    : `<p class="side-empty">${t("Subscribe korle ekhane asbe")}</p>`;
}
$("#subsList").addEventListener("click",e=>{
  const b=e.target.closest("[data-sub]"); if(!b) return;
  $("#searchInput").value=b.dataset.sub; state.query=b.dataset.sub; setView("discover");
});

/* ---------------- Like / Save / Download (in place, no restart) ---------------- */
let activeDownloadVideo=null, activeDownloadJob=null, downloadPollTimer=null;
function closeDownloadModal(){
  if(downloadPollTimer) clearTimeout(downloadPollTimer);
  downloadPollTimer=null;
  const modal=$("#downloadModal"); if(modal) modal.hidden=true;
}
function setDownloadProgress(percent, detail, status){
  const bar=$("#downloadProgressFill"), pct=$("#downloadPercent"), msg=$("#downloadStatus"), info=$("#downloadBytes");
  if(bar) bar.style.width=Math.max(0,Math.min(100,percent||0))+"%";
  if(pct) pct.textContent=Math.round(percent||0)+"%";
  if(msg) msg.textContent=status||"Preparing download…";
  if(info) info.textContent=detail||"";
}
async function readDownloadStream(response, filename){
  const total=Number(response.headers.get("content-length"))||0;
  const reader=response.body?.getReader();
  if(!reader) throw new Error("Your browser does not support streamed downloads.");
  let fileWriter=null, chunks=[], received=0;
  if(window.showSaveFilePicker){
    try{
      const handle=await window.showSaveFilePicker({suggestedName:filename,
        types:[{description:"MP4 video",accept:{"video/mp4":[".mp4"]}}]});
      fileWriter=await handle.createWritable();
    }catch(e){ if(e.name==="AbortError") throw e; /* use Blob fallback */ }
  }
  try{
    while(true){
      const {done,value}=await reader.read(); if(done) break;
      if(fileWriter) await fileWriter.write(value); else chunks.push(value);
      received+=value.byteLength;
      const pct=total?received/total*100:0;
      setDownloadProgress(pct,`${(received/1048576).toFixed(1)} MB${total?` / ${(total/1048576).toFixed(1)} MB`:" downloaded"}`,"Downloading MP4…");
    }
    if(fileWriter) await fileWriter.close();
    else {
      const blob=new Blob(chunks,{type:"video/mp4"});
      const objectUrl=URL.createObjectURL(blob), a=document.createElement("a");
      a.href=objectUrl; a.download=filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(objectUrl),60000);
    }
  }catch(e){
    try{await reader.cancel();}catch{}
    try{await fileWriter?.abort();}catch{}
    throw e;
  }
}
async function pollDownloadJob(jobId, filename){
  try{
    const d=await api(`media-download/status?id=${encodeURIComponent(jobId)}`);
    if(d.status==="failed") throw new Error(d.error||"FFmpeg processing failed.");
    if(d.status!=="completed"){
      const p=Number(d.progress)||0;
      setDownloadProgress(p, d.stage==="processing"?"Combining video and audio into MP4…":"Waiting for processing worker…",
        d.stage==="processing"?"Preparing MP4…":"Download queued…");
      downloadPollTimer=setTimeout(()=>pollDownloadJob(jobId,filename),1300); return;
    }
    setDownloadProgress(100,"MP4 ready. Starting browser download…","Download ready");
    const response=await fetch(`/api/media-download/file?id=${encodeURIComponent(jobId)}`);
    if(!response.ok) throw new Error((await response.json().catch(()=>({}))).error||"Could not download the MP4.");
    await readDownloadStream(response,filename);
    setDownloadProgress(100,"Download saved to your device.","Download Complete");
    $("#downloadComplete").hidden=false; $("#downloadRetry").hidden=false;
  }catch(e){
    setDownloadProgress(0,"",e.message||"Download failed.");
    $("#downloadError").hidden=false; $("#downloadError").textContent=e.message||"Download failed.";
    $("#downloadRetry").hidden=false;
  }
}
async function chooseDownloadQuality(v){
  activeDownloadVideo=v;
  const modal=$("#downloadModal"), choices=$("#downloadQualities");
  choices.hidden=false;
  $("#downloadComplete").hidden=true; $("#downloadError").hidden=true; $("#downloadRetry").hidden=true;
  $("#downloadProgressArea").hidden=true; choices.innerHTML=`<p class="muted">Available quality check kora hocche…</p>`;
  modal.hidden=false;
  try{
    const data=await api(`media/qualities?id=${encodeURIComponent(v.id)}`);
    if(!data.qualities?.length) throw new Error(data.error||"No compatible download quality found.");
    choices.innerHTML=data.qualities.map(q=>`<button class="download-quality" data-quality="${esc(String(q.value))}">
      <span><strong>${esc(q.label)}</strong><small>${q.width?`${q.width} × ${q.height}`:"Original quality"}</small></span><span>⬇</span></button>`).join("");
    choices.querySelectorAll("[data-quality]").forEach(btn=>btn.addEventListener("click",()=>startQualityDownload(v,btn.dataset.quality)));
  }catch(e){ choices.innerHTML=`<p class="download-error">${esc(e.message||"Could not load qualities.")}</p>`; }
}
async function startQualityDownload(v,quality){
  if(downloadPollTimer) clearTimeout(downloadPollTimer);
  $("#downloadQualities").hidden=true; $("#downloadProgressArea").hidden=false;
  $("#downloadComplete").hidden=true; $("#downloadError").hidden=true; $("#downloadRetry").hidden=true;
  setDownloadProgress(0,"","Starting FFmpeg job…");
  try{
    const created=await api("media-download",{method:"POST",body:JSON.stringify({videoId:v.id,quality})});
    activeDownloadJob=created.jobId;
    const filename=(v.title||"dekho-video").replace(/[^\w\- ]+/g,"").trim().replace(/\s+/g,"-")||"dekho-video";
    pollDownloadJob(created.jobId,filename+"-"+(quality==="best"?"best":quality+"p")+".mp4");
  }catch(e){
    setDownloadProgress(0,"",e.message||"Could not start download.");
    $("#downloadError").hidden=false; $("#downloadError").textContent=e.message||"Could not start download.";
    $("#downloadRetry").hidden=false;
  }
}
async function downloadVideo(v){
  if(!v||v.source!=="personal"||!v.downloadable){ toast(t("Download is only available for exclusive/personal content.")); return; }
  chooseDownloadQuality(v);
}

$("#downloadModalClose")?.addEventListener("click",closeDownloadModal);
$("#downloadModal")?.addEventListener("click",e=>{ if(e.target.id==="downloadModal") closeDownloadModal(); });
$("#downloadRetry")?.addEventListener("click",()=>{ if(activeDownloadVideo) chooseDownloadQuality(activeDownloadVideo); });

function refreshActionButtons(id){
  /* Update every Like/Save button for this video WITHOUT touching the player,
     so playback never restarts. */
  $$(`[data-act="like"][data-id="${CSS.escape(id)}"]`).forEach(b=>{
    b.classList.toggle("on",liked.has(id));
    if(b.classList.contains("action-pill")) b.textContent=liked.has(id)?"♥ Liked":"♡ Like";
  });
  $$(`[data-act="dislike"][data-id="${CSS.escape(id)}"]`).forEach(b=>{
    b.classList.toggle("on",disliked.has(id));
  });
  $$(`[data-act="save"][data-id="${CSS.escape(id)}"]`).forEach(b=>{
    b.classList.toggle("on",saved.has(id));
    if(b.classList.contains("action-pill")) b.textContent=saved.has(id)?"🔖 Saved":"🔖 Save";
  });
}
document.addEventListener("click",async e=>{
  const actBtn=e.target.closest("[data-act]");
  if(actBtn){
    e.stopPropagation();
    const v=catalog.find(x=>x.id===actBtn.dataset.id); if(!v) return;
    const act=actBtn.dataset.act;
    if(act==="download"){
      if(backendOk) api("download-click",{method:"POST",body:JSON.stringify({videoId:v.id})})
        .then(d=>{ downloadClicks=d.clicks||downloadClicks+1;
          const el=$("#dlCount"); if(el&&state.watchId===v.id) el.textContent=downloadClicks; })
        .catch(()=>{});
      return downloadVideo(v);
    }
    if(act==="share"){
      const link=location.origin+location.pathname+"#watch="+v.id;
      try{ await navigator.clipboard.writeText(link); toast("Link copy hoye geche ✔"); }
      catch(err){ toast(link); }
      return;
    }
    if(act==="like"||act==="save"||act==="dislike"){
      const set=act==="like"?liked:act==="save"?saved:disliked;
      const turningOn=!set.has(v.id);
      turningOn?set.add(v.id):set.delete(v.id);
      if(act==="like"&&turningOn) disliked.delete(v.id);
      if(act==="dislike"&&turningOn) liked.delete(v.id);
      persistLocal(); refreshActionButtons(v.id);
      if(act==="save") toast(turningOn?"Saved ✔":t("Removed from Saved."));
      if((act==="like"||act==="dislike")&&v.source==="youtube"&&v.ytId&&backendOk){
        if(user&&ytConnected()){
          api("yt-like",{method:"POST",body:JSON.stringify({ytId:v.ytId,
            rating:turningOn?act:"none"})})
            .then(()=>{})
            .catch(e=>toast(e.message));
        } else if(turningOn){
        }
      }
      if(user&&backendOk){
        try{ await api(act,{method:"POST",body:JSON.stringify({videoId:v.id})}); }
        catch(err){ /* local state thakbe, pore sync hobe */ }
      } else if(backendOk && !user){
        toast(t("Saved as guest. Log in to keep it in your account."));
      }
      if(["saved","liked"].includes(state.view)) render();
      return;
    }
  }
  const card=e.target.closest("[data-open]");
  if(card) openWatch(card.dataset.open);
});
document.addEventListener("keydown",e=>{
  if(e.key==="Enter"&&e.target.matches?.("[data-open]")) openWatch(e.target.dataset.open);
});


/* ---------------- Profile / connected accounts ---------------- */
let connections=[], youtubeConfigured=false;
async function loadConnections(){
  if(!backendOk) return;
  try{ const d=await api("connections"); connections=d.connections||[];
    youtubeConfigured=!!d.youtubeConfigured; }catch(e){}
}
const ytConnected=()=>connections.some(c=>c.provider==="youtube");
function renderProfile(){
  const body=$("#profileBody"); if(!body) return;
  if(!user){
    body.innerHTML=`<div class="studio-card profile-card">
      <h3>1. Dekho account</h3>
      <p class="muted">${t("Log in or create a Dekho account first to connect YouTube.")}</p>
      <button class="btn btn-primary" id="profileSignIn">${t("Sign in / Create account")}</button></div>`;
    $("#profileSignIn").onclick=()=>requireLogin("Profile");
    return;
  }
  const yt=connections.find(c=>c.provider==="youtube");
  body.innerHTML=`
    <div class="studio-card profile-card">
      <h3>1. Dekho account ✔</h3>
      <p class="muted">${esc(user.name)} · ${esc(user.email)}</p>
    </div>
    <div class="studio-card profile-card">
      <h3>Password set / change</h3>
      <p class="muted">${t("Set a password here to log in with email + password.")}</p>
      <form id="setPasswordForm" class="inline-form">
        <input type="password" id="newPassword" placeholder="Notun password" minlength="6" required>
        <button class="btn btn-soft" type="submit">${t("Set password")}</button>
      </form>
      <button class="btn btn-soft" id="logoutAllBtn" style="margin-top:10px">${t("Log out from all devices")}</button>
    </div>
    <div class="studio-card profile-card">
      <h3><span class="dot dot-yt"></span> 2. YouTube account</h3>
      ${yt?`<p class="muted">Connected: <strong>${esc(yt.channelTitle)}</strong> ✔<br>
        ${t("Likes and comments will now happen from your real YouTube account.")}</p>
        <button class="btn btn-soft" id="ytDisconnect">Disconnect</button>`
      :`<p class="muted">${t("Connect and your likes and comments will go to your real YouTube account. You will give permission on Google's official page — Dekho never gets your password.")}</p>
        ${youtubeConfigured
          ?`<a class="btn btn-primary" href="/api/connect/youtube/start">${t("Connect YouTube")}</a>`
          :`<p class="form-msg err">YouTube connect setup baki ache (Google OAuth client bosano hoyni).</p>
            <button class="btn btn-primary" disabled>${t("Connect YouTube")}</button>`}`}
    </div>
    <div class="studio-card profile-card">
      <h3><span class="dot dot-bili"></span> 3. Bilibili account</h3>
      <p class="muted">${t("Bilibili has no official account connect, so it cannot be connected yet. You can watch Bilibili videos; likes and comments stay inside Dekho for now.")}</p>
      <button class="btn btn-soft" disabled>${t("Connect Bilibili (coming soon)")}</button>
    </div>`;
  const sp=$("#setPasswordForm");
  if(sp) sp.onsubmit=async e=>{ e.preventDefault();
    try{ await api("auth/set-password",{method:"POST",
      body:JSON.stringify({password:$("#newPassword").value})});
      $("#newPassword").value=""; toast(t("Password set ✔ You can now log in with email + password."));
    }catch(err){ toast(err.message); } };
  const la=$("#logoutAllBtn");
  if(la) la.onclick=async()=>{ try{ await api("auth/logout-all",{method:"POST"});
    location.reload(); }catch(e){ toast(e.message); } };
  const dc=$("#ytDisconnect");
  if(dc) dc.onclick=async()=>{ await api("connect/youtube/disconnect",{method:"POST",body:"{}"}).catch(()=>{});
    await loadConnections(); renderProfile(); toast(t("YouTube disconnected.")); };
}

/* ---------------- Auth ---------------- */
let authMode="login";
function renderAuth(){ loadConnections();
  $("#signInBtn").hidden=!!user;
  $("#userChip").hidden=!user;
  if(user){
    $("#avatarBtn").textContent=user.name.trim().charAt(0).toUpperCase();
    $("#menuAvatar").textContent=(user.name||user.email||"A").trim().charAt(0).toUpperCase(); $("#menuUserName").textContent=user.name;
    $("#menuUserEmail").textContent=user.email;
  }
}
function openAuth(mode="login"){
  authMode=mode;
  $("#authTitle").textContent=mode==="login"?"Sign in":"Create account";
  $("#authSub").textContent=mode==="login"?t("Sign in to continue to Dekho"):t("Create a Dekho account to upload and save");
  $("#authName").hidden=mode==="login";
  $("#authName").required=mode!=="login";
  $("#authSubmit").textContent=mode==="login"?"Sign in":"Create account";
  $("#authSwitchText").textContent=mode==="login"?t("Account nai?"):t("Already have an account?");
  $("#authSwitch").textContent=mode==="login"?"Create account":"Sign in";
  $("#authMsg").textContent=""; $("#authMsg").className="form-msg";
  $("#authOverlay").hidden=false;
}
$("#signInBtn").addEventListener("click",()=>openAuth("login"));
$("#authClose").addEventListener("click",()=>$("#authOverlay").hidden=true);
$("#authOverlay").addEventListener("click",e=>{ if(e.target.id==="authOverlay") $("#authOverlay").hidden=true; });
$("#authSwitch").addEventListener("click",()=>openAuth(authMode==="login"?"register":"login"));
$("#avatarBtn").addEventListener("click",e=>{ e.stopPropagation(); $("#userMenu").hidden=!$("#userMenu").hidden; });
document.addEventListener("click",e=>{ if(!e.target.closest(".user-chip")) $("#userMenu").hidden=true; });
$("#logoutBtn").addEventListener("click",async()=>{
  try{ await api("auth/logout",{method:"POST",body:"{}"}); }catch(e){}
  user=null; renderAuth(); $("#userMenu").hidden=true; toast("Sign out hoye geche.");
});
$("#authForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const fd=new FormData(e.target);
  const msg=$("#authMsg");
  if(!backendOk){ msg.textContent=t("Backend is not connected yet. Try again in a bit."); msg.className="form-msg err"; return; }
  try{
    const data=await api("auth/"+authMode,{method:"POST",body:JSON.stringify({
      name:fd.get("name")||"", email:fd.get("email"), password:fd.get("password") })});
    user=data.user;
    $("#authOverlay").hidden=true; e.target.reset();
    toast(`Welcome, ${user.name} ✔`);
    await loadBackend();
    if(state.view==="studio") renderStudioState();
  }catch(err){ msg.textContent=err.message; msg.className="form-msg err"; }
});
function requireLogin(action){
  if(user) return true;
  toast(t("Please log in first."));
  openAuth("login");
  return false;
}

/* ---------------- Studio / Upload ---------------- */
function renderStudioState(){
  const admin=!!user?.isAdmin;
  $("#adminStudio").hidden=!admin;
  $("#userStudio").hidden=true;
  document.querySelectorAll('[data-nav="studio"]').forEach(b=>b.style.display=admin?"":"none");
  $("#studioSub").textContent=!user
    ? t("Log in to upload. Sign in first, then you can upload videos.")
    : admin
    ? `${user.name} (Admin) — ${t("all upload options are here.")}`
    : `${user.name} — ${t("upload your own videos.")}`;
}

/* ---- Regular user upload flow (YouTube style) ---- */
let upFile=null, upStep=0, upThumbData="";
function upShow(step){
  upStep=step;
  for(let i=0;i<=4;i++) $("#upage"+i).hidden=i!==step;
  $("#uploadSteps").hidden=step===0;
  $("#uploadFoot").hidden=step===0;
  $("#uploadSaved").hidden=step===0;
  $$("#uploadSteps .ustep").forEach(el=>{
    const n=+el.dataset.step;
    el.classList.toggle("active",n===step);
    el.classList.toggle("done",n<step);
  });
  $("#uploadBack").hidden=step<=1;
  $("#uploadNext").textContent=step===4?"প্রকাশ করুন":"পরের";
  $("#uploadHeadTitle").textContent=step===0?"ভিডিও আপলোড":($("#upTitle").value||"ভিডিও আপলোড");
}
function upOpen(){
  if(!requireLogin("Upload")) return;
  upFile=null; upThumbData="";
  $("#upTitle").value=""; $("#upDesc").value=""; $("#upCategory").value="";
  $("#upThumbPreview").hidden=true; $("#uploadStatus").textContent="";
  $("#uploadOverlay").hidden=false; upShow(0);
}
function upClose(){ $("#uploadOverlay").hidden=true;
  const v=$("#upPreviewVideo"); v.pause(); v.removeAttribute("src"); v.load(); }
function upPickFile(f){
  if(!f) return;
  if(f.size>100*1024*1024){ toast(t("File must not be larger than 100MB.")); return; }
  upFile=f;
  $("#upTitle").value=f.name.replace(/\.[^.]+$/,"");
  $("#upFileName").textContent=`${f.name} (${(f.size/1024/1024).toFixed(1)} MB)`;
  const v=$("#upPreviewVideo"); v.src=URL.createObjectURL(f);
  upShow(1);
}
document.addEventListener("DOMContentLoaded",()=>{
  const ob=$("#openUploadBtn"); if(ob) ob.onclick=upOpen;
  $("#uploadClose").onclick=upClose;
  $("#selectFilesBtn").onclick=()=>$("#userUploadFile").click();
  $("#userUploadFile").addEventListener("change",e=>upPickFile(e.target.files[0]));
  const drop=$("#uploadDrop");
  ["dragover","dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{
    e.preventDefault(); drop.classList.toggle("drag",ev==="dragover");
    if(ev==="drop") upPickFile(e.dataTransfer.files[0]);
  }));
  $("#upThumbFile").addEventListener("change",e=>{
    const f=e.target.files[0]; if(!f) return;
    const img=new Image(); img.onload=()=>{
      const c=document.createElement("canvas"); c.width=640; c.height=360;
      c.getContext("2d").drawImage(img,0,0,640,360);
      upThumbData=c.toDataURL("image/jpeg",0.8);
      const p=$("#upThumbPreview"); p.src=upThumbData; p.hidden=false;
    }; img.src=URL.createObjectURL(f);
  });
  $("#upThumbFrame").onclick=()=>{
    const v=$("#upPreviewVideo"); if(!v.videoWidth){ toast(t("Let the video load first.")); return; }
    const c=document.createElement("canvas"); c.width=640; c.height=360;
    c.getContext("2d").drawImage(v,0,0,640,360);
    upThumbData=c.toDataURL("image/jpeg",0.8);
    const p=$("#upThumbPreview"); p.src=upThumbData; p.hidden=false;
    toast(t("Thumbnail captured ✔"));
  };
  $("#uploadBack").onclick=()=>upShow(Math.max(1,upStep-1));
  $("#uploadNext").onclick=()=>{
    if(upStep===1&&!$("#upTitle").value.trim()){ toast(t("Enter a title.")); return; }
    if(upStep<4){ upShow(upStep+1); return; }
    // publish
    const fd=new FormData();
    fd.append("file",upFile);
    fd.append("title",$("#upTitle").value.trim());
    fd.append("description",$("#upDesc").value.trim());
    fd.append("category",$("#upCategory").value.trim()||"Video");
    fd.append("downloadable","1");
    fd.append("visibility",document.querySelector('input[name="upVis"]:checked').value);
    if(upThumbData) fd.append("thumb",upThumbData);
    const xhr=new XMLHttpRequest(); xhr.open("POST","/api/upload");
    $("#uploadNext").disabled=true;
    xhr.upload.onprogress=ev=>{ if(ev.lengthComputable)
      $("#uploadStatus").textContent="আপলোড হচ্ছে "+Math.round(ev.loaded/ev.total*100)+"%"; };
    xhr.onload=async()=>{
      $("#uploadNext").disabled=false;
      let data={}; try{ data=JSON.parse(xhr.responseText); }catch(e){}
      if(xhr.status>=200&&xhr.status<300&&data.video){
        toast("ভিডিও প্রকাশ হয়েছে ✔"); upClose(); await loadBackend(); setView("discover");
      } else $("#uploadStatus").textContent=data.error||"আপলোড হয়নি, আবার চেষ্টা করুন।";
    };
    xhr.onerror=()=>{ $("#uploadNext").disabled=false;
      $("#uploadStatus").textContent="আপলোড হয়নি, আবার চেষ্টা করুন।"; };
    xhr.send(fd);
  };
});

const dropzone=$("#dropzone"), fileInput=$("#uploadFile");
dropzone.addEventListener("click",()=>fileInput.click());
["dragover","dragleave","drop"].forEach(ev=>dropzone.addEventListener(ev,e=>{
  e.preventDefault();
  dropzone.classList.toggle("drag",ev==="dragover");
  if(ev==="drop"&&e.dataTransfer.files[0]){
    fileInput.files=e.dataTransfer.files; showFileName();
  }
}));
fileInput.addEventListener("change",showFileName);
function showFileName(){
  const f=fileInput.files[0];
  if(f) $("#dzText").textContent=`${f.name} (${(f.size/1024/1024).toFixed(1)} MB)`;
}
$("#uploadForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.target, msg=form.querySelector("[data-msg]");
  if(!requireLogin("Upload")) return;
  const file=fileInput.files[0];
  if(!file){ msg.textContent=t("Select a video file first."); msg.className="form-msg err"; return; }
  if(file.size>100*1024*1024){ msg.textContent="File ta onek boro."; msg.className="form-msg err"; return; }
  const fd=new FormData();
  fd.append("file",file);
  fd.append("title",form.title.value.trim());
  fd.append("category",form.category.value.trim()||"Exclusive");
  fd.append("downloadable",form.downloadable.checked?"1":"0");
  const thumbUrl=form.thumbUrl?.value.trim();
  if(thumbUrl) fd.append("thumb",thumbUrl);
  else if(form.thumbFile?.files[0]){ const tf=form.thumbFile.files[0];
    fd.append("thumb",await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(tf);})); }
  const xhr=new XMLHttpRequest();
  xhr.open("POST","/api/upload");
  $("#uploadProgress").hidden=false; $("#uploadBtn").disabled=true;
  msg.textContent="Upload hocche…"; msg.className="form-msg";
  xhr.upload.onprogress=ev=>{
    if(ev.lengthComputable) $("#uploadBar").style.width=Math.round(ev.loaded/ev.total*100)+"%";
  };
  xhr.onload=async()=>{
    $("#uploadBtn").disabled=false;
    let data={}; try{ data=JSON.parse(xhr.responseText); }catch(err){}
    if(xhr.status>=200&&xhr.status<300&&data.video){
      msg.textContent="✔ Upload hoye geche. Discover e chole geche."; msg.className="form-msg ok";
      form.reset(); $("#dzText").textContent=t("Video file select koro ba ekhane drop koro");
      $("#uploadProgress").hidden=true; $("#uploadBar").style.width="0";
      await loadBackend();
      state.source="personal"; setView("discover");
      toast("Video upload hoye geche ✔");
    }else{
      msg.textContent=data.error||t("Upload failed. Please try again."); msg.className="form-msg err";
      $("#uploadProgress").hidden=true;
    }
  };
  xhr.onerror=()=>{ $("#uploadBtn").disabled=false; $("#uploadProgress").hidden=true;
    msg.textContent=t("Network error. Please try again."); msg.className="form-msg err"; };
  xhr.send(fd);
});
async function addVideoRemote(v,form){
  const msg=form.querySelector("[data-msg]");
  if(!requireLogin("Video add")) return;
  try{
    const data=await api("videos",{method:"POST",body:JSON.stringify(v)});
    catalog.unshift(data.video);
    msg.textContent="✔ Database e add hoye geche."; msg.className="form-msg ok";
    form.reset(); render(); toast("Video add hoye geche ✔");
  }catch(err){ msg.textContent=err.message; msg.className="form-msg err"; }
}
function formError(form,text){
  const msg=form.querySelector("[data-msg]"); msg.textContent=text; msg.className="form-msg err";
}
$("#addYoutubeForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.target, fd=new FormData(form);
  const m=String(fd.get("url")).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if(!m) return formError(form,"Thik YouTube link dao (watch?v=… shoho).");
  if(catalog.some(v=>v.ytId===m[1])) return formError(form,"Ei video age thekei index e ache.");
  let title="YouTube Video", channel="YouTube";
  try{
    const r=await fetch("https://www.youtube.com/oembed?url="+
      encodeURIComponent("https://www.youtube.com/watch?v="+m[1])+"&format=json");
    if(r.ok){ const j=await r.json(); title=j.title||title; channel=j.author_name||channel; }
  }catch(err){}
  addVideoRemote({source:"youtube",ytId:m[1],title,channel,
    category:String(fd.get("category")||"").trim()||"Video",
    tags:(title+" "+channel).toLowerCase(),thumb:String(fd.get("thumbUrl")||"").trim(),
    mediaUrl:String(fd.get("mediaUrl")||"").trim()},form);
});
$("#addBilibiliForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.target, fd=new FormData(form);
  const m=String(fd.get("url")).match(/BV[\w]{10}/);
  if(!m) return formError(form,"Thik Bilibili link ba BV id dao.");
  let title=String(fd.get("title")).trim(), channel="Bilibili", thumb=String(fd.get("thumbUrl")||"").trim(), channelAvatar="";
  try{ const d=await api("bilimeta?bv="+m[0]);
    title=title||d.title||"Bilibili Video"; channel=d.channel||channel;
    thumb=thumb||d.thumb||""; channelAvatar=d.channelAvatar||""; }catch(err){}
  if(!title) return formError(form,"Video title dao.");
  addVideoRemote({source:"bilibili",bvId:m[0],title,channel,thumb,channelAvatar,
    category:String(fd.get("category")||"").trim()||"Anime",
    tags:(title+" bilibili").toLowerCase(),mediaUrl:String(fd.get("mediaUrl")||"").trim()},form);
});
const avatarAttempts=new Map();
async function enrichYouTubeAvatars(){
  if(!backendOk) return;
  // One lookup per channel (not per video), retry a failed/empty lookup
  // once later instead of giving up for the whole session.
  const byChannel=new Map();
  catalog.forEach(v=>{ if(v.source==="youtube"&&v.ytId&&!v.channelAvatar
      &&(avatarAttempts.get(v.channel)||0)<2&&!byChannel.has(v.channel)) byChannel.set(v.channel,v); });
  const missing=[...byChannel.values()].slice(0,12);
  if(!missing.length) return;
  let changed=false;
  await Promise.all(missing.map(async v=>{
    avatarAttempts.set(v.channel,(avatarAttempts.get(v.channel)||0)+1);
    try{
      const d=await api("ytmeta?id="+v.ytId);
      if(d.meta?.channelAvatar){ changed=true;
        catalog.forEach(x=>{ if(x.channel===v.channel&&!x.channelAvatar) x.channelAvatar=d.meta.channelAvatar; });
        api("index-video",{method:"POST",body:JSON.stringify({...v,channelAvatar:d.meta.channelAvatar})}).catch(()=>{}); }
    }catch(e){}
  }));
  if(changed) render();
  if(catalog.some(v=>v.source==="youtube"&&v.ytId&&!v.channelAvatar&&(avatarAttempts.get(v.channel)||0)<2))
    setTimeout(enrichYouTubeAvatars,800);
}
const biliTried=new Set();
async function enrichBilibili(){
  // Keep going batch by batch; previously only the first 12 were ever tried.
  const missing=catalog.filter(v=>v.source==="bilibili"&&v.bvId&&(!v.thumb||!v.channelAvatar)&&!biliTried.has(v.id)).slice(0,12);
  if(!missing.length) return;
  let changed=false;
  for(const v of missing){ biliTried.add(v.id); try{
    const d=await api("bilimeta?bv="+v.bvId); if(!d.thumb&&!d.channelAvatar) continue;
    v.thumb=v.thumb||d.thumb||""; v.channelAvatar=v.channelAvatar||d.channelAvatar||"";
    if(v.channel==="Bilibili"&&d.channel) v.channel=d.channel;
    changed=true; api("index-video",{method:"POST",body:JSON.stringify(v)}).catch(()=>{});
  }catch(e){} }
  if(changed) render();
  if(catalog.some(v=>v.source==="bilibili"&&v.bvId&&(!v.thumb||!v.channelAvatar)&&!biliTried.has(v.id)))
    setTimeout(enrichBilibili,800);
}
$("#addPersonalForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.target, fd=new FormData(form);
  const url=String(fd.get("url")).trim(), title=String(fd.get("title")).trim();
  if(!/\.(mp4|webm|m3u8)(\?|$)/i.test(url)) return formError(form,"MP4, WebM ba .m3u8 link dao.");
  addVideoRemote({source:"personal",url,title,channel:user?user.name:"Dekho Originals",
    category:String(fd.get("category")||"").trim()||"Exclusive",
    tags:(title+" exclusive personal").toLowerCase(),thumb:String(fd.get("thumbUrl")||"").trim(),
    downloadable:!!fd.get("downloadable")},form);
});


/* ---------------- Netflix-inspired shelves ---------------- */
function shelfHTML(title, items, rowCls="", itemFn=cardHTML){ title=t(title);
  if(!items.length) return "";
  return `<section class="shelf"><h2>${esc(title)}</h2>
    <div class="shelf-row ${rowCls}">${items.map(itemFn).join("")}</div></section>`;
}
function renderShelves(){
  const box=$("#shelves"); if(!box) return;
  const show = state.view==="discover" && !state.query && !state.live && state.source==="all" && state.category==="All";
  if(!show){ box.innerHTML=""; return; }
  const byId=id=>catalog.find(v=>v.id===id);
  const cont=prefFilter(historyIds.map(byId).filter(Boolean)).slice(0,10);
  const shorts=(pref("shortsOff")||pref("kidsMode"))?[]:catalog.filter(v=>["Promo"].includes(v.category)||/^0:/.test(v.duration||"")).slice(0,10);
  const top10=prefFilter(ranked(catalog)).slice(0,10);
  const exclusive=prefFilter(catalog.filter(v=>v.source==="personal"));
  const podcasts=prefFilter(catalog.filter(v=>v.category==="Podcast"));
  const anime=prefFilter(catalog.filter(v=>v.category==="Anime"));
  const p=interestProfile();
  const forYou=p.has?prefFilter(catalog).filter(v=>!historyIds.includes(v.id))
    .sort((a,b)=>personalScore(b,p)-personalScore(a,p)).slice(0,12):[];
  box.innerHTML =
    shelfHTML("For You", forYou) +
    shelfHTML("Continue Watching", cont, "", v=>cardHTML(v).replace("</div>\n    <div class=\"card-body\">",
      `<div class="continue-progress"><i style="width:${progress[v.id]?55:18}%"></i></div></div>\n    <div class="card-body">`)) +
    shelfHTML("Shorts", shorts, "shorts-row", v=>`
      <article class="short-card" data-open="${v.id}" tabindex="0">
        <div class="short-thumb">${v.thumb?`<img loading="lazy" alt="" src="${esc(imgProxy(v.thumb))}">`:
          ytThumb(v)?`<img loading="lazy" alt="" src="${ytThumb(v)}">`:
          `<div class="thumb-fallback tf-${v.source}">▶</div>`}${SOURCE_LABEL[v.source]}</span></div>
        <h3>${esc(v.title)}</h3><p>${esc(v.channel)}</p></article>`) +
    shelfHTML("Top 10 in Dekho Today", top10, "top10-row", (v,i)=>`
      <article class="top10-item" data-open="${v.id}" tabindex="0">
        <span class="top10-num">${i+1}</span>${thumbHTML(v)}</article>`) +
    shelfHTML("Dekho Originals — Exclusive", exclusive) +
    shelfHTML("Trending in Bangladesh", prefFilter(catalog.filter(v=>v.category==="Trending"))) +
    shelfHTML("Bangla Natok", prefFilter(catalog.filter(v=>v.category==="Natok"))) +
    shelfHTML("Bangla Music", prefFilter(catalog.filter(v=>v.category==="Music"))) +
    shelfHTML("Bangla Podcast", podcasts) +
    shelfHTML("Anime on Bilibili", anime);
}

/* ---------------- Search suggestions (YouTube style) ---------------- */
const suggBox=$("#suggestions");
function renderSuggestions(){
  const q=$("#searchInput").value.trim().toLowerCase();
  if(!q){ suggBox.hidden=true; return; }
  const seen=new Set(), items=[];
  for(const v of catalog){
    for(const cand of [v.title, v.channel, v.category]){
      const c=String(cand||"");
      if(c.toLowerCase().includes(q) && !seen.has(c.toLowerCase())){
        seen.add(c.toLowerCase()); items.push(c);
      }
    }
    if(items.length>=8) break;
  }
  if(!items.length){ suggBox.hidden=true; return; }
  suggBox.innerHTML=items.map(t=>
    `<button class="suggestion" data-sugg="${esc(t)}"><span>⌕</span>${esc(t)}</button>`).join("");
  suggBox.hidden=false;
}
$("#searchInput").addEventListener("input",renderSuggestions);
$("#searchInput").addEventListener("focus",renderSuggestions);
suggBox.addEventListener("click",e=>{
  const b=e.target.closest("[data-sugg]"); if(!b) return;
  $("#searchInput").value=b.dataset.sugg; suggBox.hidden=true; doSearch();
});
document.addEventListener("click",e=>{
  if(!e.target.closest(".search-wrap")) suggBox.hidden=true;
  if(!e.target.closest(".bell-wrap")) $("#bellPanel").hidden=true;
});

/* ---------------- Notifications bell ---------------- */
function renderBell(){
  const fresh=catalog.filter(v=>v.ownerId).slice(0,6);
  const items=fresh.length?fresh:catalog.filter(v=>v.exclusive).slice(0,4);
  $("#bellDot").hidden=!items.length;
  $("#bellList").innerHTML=items.length?items.map(v=>`
    <button class="bell-item" data-open="${v.id}">
      ${(v.thumb||ytThumb(v))?`<img alt="" src="${esc(v.thumb||ytThumb(v))}">`:`<div class="thumb-fallback">▶</div>`}
      <span><strong>${esc(v.title)}</strong><small>${esc(v.channel)} · ${SOURCE_LABEL[v.source]}</small></span>
    </button>`).join(""):`<p class="muted">Notun kichu nai.</p>`;
}
$("#bellBtn").addEventListener("click",e=>{
  e.stopPropagation();
  $("#bellPanel").hidden=!$("#bellPanel").hidden;
  $("#bellDot").hidden=true;
});

/* ---------------- Up next related chips ---------------- */
function renderUpNext(v, mode){
  let related=catalog.filter(x=>x.id!==v.id);
  if(mode==="source") related=related.filter(x=>x.category===v.category);
  if(mode==="channel") related=related.filter(x=>x.channel===v.channel);
  related=ranked(related);
  const np=$("#nextPanel");
  if(np&&related.length&&(!mode||mode==="all")) np.innerHTML=`<button class="next-panel-btn" data-open="${related[0].id}"><span class="next-label">Next: ${esc(related[0].title)}</span><span class="next-sub">${esc(related[0].channel)}${related[0].views?" • "+esc(related[0].views):""}</span><span class="next-chev">⌄</span></button>`;
  $("#upNextList").innerHTML=related.length
    ? prefFilter(related).slice(0,14).map(upNextHTML).join("")
    : `<p class="muted" style="padding:8px">Ei filter e ar video nai.</p>`;
}
$("#relatedChips").addEventListener("click",e=>{
  const chip=e.target.closest("[data-related]"); if(!chip) return;
  $$("#relatedChips .chip").forEach(c=>c.classList.toggle("active",c===chip));
  const v=catalog.find(x=>x.id===state.watchId);
  if(v) renderUpNext(v,chip.dataset.related);
});

/* ---------------- Comments ---------------- */
let localComments=store.get("comments",{});
function commentHTML(c){
  const when=c.createdAt?new Date(c.createdAt*1000).toLocaleDateString():"";
  return `<div class="comment">${avatarHTML(c.name)}
    <div class="comment-body"><strong>@${esc(c.name.replace(/\s+/g,""))}</strong><span>${when}</span>
    <p>${esc(c.body)}</p>
    <div class="comment-actions"><span class="c-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12.5V18.5C2 18.9647 2 19.197 2.03843 19.3902C2.19624 20.1836 2.81644 20.8038 3.60982 20.9616C3.80302 21 4.03534 21 4.5 21C4.96466 21 5.19698 21 5.39018 20.9616C6.18356 20.8038 6.80376 20.1836 6.96157 19.3902C7 19.197 7 18.9647 7 18.5V12.5C7 12.0353 7 11.803 6.96157 11.6098C6.80376 10.8164 6.18356 10.1962 5.39018 10.0384C5.19698 10 4.96466 10 4.5 10C4.03534 10 3.80302 10 3.60982 10.0384C2.81644 10.1962 2.19624 10.8164 2.03843 11.6098C2 11.803 2 12.0353 2 12.5Z"/><path d="M14 10H19.5107C20.8855 10 22 11.1145 22 12.4893C22 13.4915 21.8603 14.4889 21.585 15.4526L20.9325 17.7362C20.3805 19.6681 18.6148 21 16.6056 21H13.5C10.7 21 7.83333 19.8333 7 19V12C7 11 8.23223 9.26777 10 7.5C11.3849 6.1151 11.7309 4.89002 11.8681 3.99079C11.9558 3.41598 12.4185 3 13 3C14 3 15.5 4 15.5 6C15.5 8 14.5 9 14 10Z"/></svg></span><span class="c-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.5V5.5C22 5.03535 22 4.80302 21.9616 4.60982C21.8038 3.81644 21.1836 3.19624 20.3902 3.03843C20.197 3 19.9647 3 19.5 3C19.0353 3 18.803 3 18.6098 3.03843C17.8164 3.19624 17.1962 3.81644 17.0384 4.60982C17 4.80302 17 5.03535 17 5.5V11.5C17 11.9647 17 12.197 17.0384 12.3902C17.1962 13.1836 17.8164 13.8038 18.6098 13.9616C18.803 14 19.0353 14 19.5 14C19.9647 14 20.197 14 20.3902 13.9616C21.1836 13.8038 21.8038 13.1836 21.9616 12.3902C22 12.197 22 11.9647 22 11.5Z"/><path d="M10 14H4.48926C3.11448 14 2 12.8855 2 11.5107C2 10.5085 2.13969 9.51109 2.41503 8.54738L3.0675 6.26375C3.61946 4.3319 5.38519 3 7.39436 3H10.5C13.3 3 16.1667 4.16667 17 5V12C17 13 15.7678 14.7322 14 16.5C12.6151 17.8849 12.2691 19.11 12.1319 20.0092C12.0442 20.584 11.5815 21 11 21C10 21 8.5 20 8.5 18C8.5 16 9.5 15 10 14Z"/></svg></span><button class="reply-btn">Reply</button></div>
    </div></div>`;
}
function ytCommentHTML(c){
  const av=c.avatar?`<img class="comment-avatar-img" src="${esc(c.avatar)}" alt="" loading="lazy">`:avatarHTML(c.author.replace(/^@/,""));
  const long=c.text.length>280;
  return `<div class="comment">${av}
    <div class="comment-body"><strong>${esc(c.author)}</strong>${c.verified?'<span class="verified"> ✔</span>':""}<span>${esc(c.time)}</span>
    <p class="${long?"clamped":""}">${esc(c.text)}</p>
    ${long?'<button class="read-more">Read more</button>':""}
    <div class="comment-actions"><span class="c-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12.5V18.5C2 18.9647 2 19.197 2.03843 19.3902C2.19624 20.1836 2.81644 20.8038 3.60982 20.9616C3.80302 21 4.03534 21 4.5 21C4.96466 21 5.19698 21 5.39018 20.9616C6.18356 20.8038 6.80376 20.1836 6.96157 19.3902C7 19.197 7 18.9647 7 18.5V12.5C7 12.0353 7 11.803 6.96157 11.6098C6.80376 10.8164 6.18356 10.1962 5.39018 10.0384C5.19698 10 4.96466 10 4.5 10C4.03534 10 3.80302 10 3.60982 10.0384C2.81644 10.1962 2.19624 10.8164 2.03843 11.6098C2 11.803 2 12.0353 2 12.5Z"/><path d="M14 10H19.5107C20.8855 10 22 11.1145 22 12.4893C22 13.4915 21.8603 14.4889 21.585 15.4526L20.9325 17.7362C20.3805 19.6681 18.6148 21 16.6056 21H13.5C10.7 21 7.83333 19.8333 7 19V12C7 11 8.23223 9.26777 10 7.5C11.3849 6.1151 11.7309 4.89002 11.8681 3.99079C11.9558 3.41598 12.4185 3 13 3C14 3 15.5 4 15.5 6C15.5 8 14.5 9 14 10Z"/></svg> ${esc(c.likes!=="0"?c.likes:"")}</span><span class="c-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.5V5.5C22 5.03535 22 4.80302 21.9616 4.60982C21.8038 3.81644 21.1836 3.19624 20.3902 3.03843C20.197 3 19.9647 3 19.5 3C19.0353 3 18.803 3 18.6098 3.03843C17.8164 3.19624 17.1962 3.81644 17.0384 4.60982C17 4.80302 17 5.03535 17 5.5V11.5C17 11.9647 17 12.197 17.0384 12.3902C17.1962 13.1836 17.8164 13.8038 18.6098 13.9616C18.803 14 19.0353 14 19.5 14C19.9647 14 20.197 14 20.3902 13.9616C21.1836 13.8038 21.8038 13.1836 21.9616 12.3902C22 12.197 22 11.9647 22 11.5Z"/><path d="M10 14H4.48926C3.11448 14 2 12.8855 2 11.5107C2 10.5085 2.13969 9.51109 2.41503 8.54738L3.0675 6.26375C3.61946 4.3319 5.38519 3 7.39436 3H10.5C13.3 3 16.1667 4.16667 17 5V12C17 13 15.7678 14.7322 14 16.5C12.6151 17.8849 12.2691 19.11 12.1319 20.0092C12.0442 20.584 11.5815 21 11 21C10 21 8.5 20 8.5 18C8.5 16 9.5 15 10 14Z"/></svg></span><button class="reply-btn">Reply</button></div>
    ${c.replies&&c.replies!=="0"?`<button class="replies-btn">▾ ${esc(c.replies)} ${c.replies==="1"?"reply":"replies"}</button>`:""}
    </div></div>`;
}
async function loadComments(v){
  const hideC=pref("kidsMode");
  ["#commentsTitle","#commentForm","#commentsList"].forEach(sel=>{const el=$(sel); if(el)el.style.display=hideC?"none":"";});
  if(hideC) return;
  $("#commentAvatar").innerHTML=avatarHTML(user?user.name:"Guest");
  $("#commentsTitle").innerHTML=t("Comments");
  const list=$("#commentsList");
  list.innerHTML=`<p class="comments-empty">Loading…</p>`;
  list.dataset.videoId=v.id;
  let comments=[];
  if(backendOk){
    try{ comments=(await api("comments?videoId="+encodeURIComponent(v.id))).comments||[]; }
    catch(e){ comments=localComments[v.id]||[]; }
  } else comments=localComments[v.id]||[];
  const yt=await loadWatchMeta(v);
  if(state.watchId!==v.id) return;
  const SPAM_RE=/whatsapp|telegram|earn money|make money|crypto|bitcoin|free follower|check my channel|visit my profile|subscribe to my/i;
  const real=(yt?.comments||[]).filter(c=>!SPAM_RE.test(c.text||"")&&!/\+?\d[\d\s-]{8,}\d/.test(c.text||""));
  const total=watchMeta?.commentCount||(comments.length+real.length);
  $("#commentsTitle").innerHTML=`${esc(String(total))} ${t("Comments")} <span class="sort-by">☰ ${t("Sort by")}</span>`;
  const html=comments.map(commentHTML).join("")+real.map(ytCommentHTML).join("");
  list.innerHTML=html||`<p class="comments-empty">${t("Ekhono comment nai. Prothom comment ta tumi koro.")}</p>`;
  list.querySelectorAll(".read-more").forEach(b=>b.onclick=()=>{
    const p=b.previousElementSibling; const c=p.classList.toggle("clamped");
    b.textContent=c?"Read more":"Show less";
  });
}
function updateCommentCount(){
  const el=$("#commentCount"); if(el) el.textContent=$("#commentInput").value.length+"/2000";
}
function resetCommentInput(){
  $("#commentInput").value=""; $("#commentActions").hidden=true; updateCommentCount();
}
$("#commentInput").addEventListener("focus",()=>$("#commentActions").hidden=false);
$("#commentInput").addEventListener("input",updateCommentCount);
$("#commentCancel").addEventListener("click",resetCommentInput);
$("#commentForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const body=$("#commentInput").value.trim();
  const videoId=$("#commentsList").dataset.videoId;
  if(!body||!videoId) return;
  if(backendOk&&!user){ requireLogin("Comment"); return; }
  const watchV=catalog.find(x=>x.id===videoId);
  if(backendOk&&user&&watchV?.source==="youtube"&&watchV.ytId&&ytConnected()){
    try{
      await api("yt-comment",{method:"POST",body:JSON.stringify({ytId:watchV.ytId,text:body})});
      resetCommentInput();
      setTimeout(()=>loadComments(watchV),1500); return;
    }catch(err){ toast(err.message); return; }
  }
  if(backendOk&&watchV?.source==="youtube"&&!ytConnected())
  if(backendOk&&user){
    try{
      const data=await api("comments",{method:"POST",body:JSON.stringify({videoId,body})});
      resetCommentInput();
      const v=catalog.find(x=>x.id===videoId); if(v) loadComments(v);
      toast("Comment post hoye geche ✔"); return;
    }catch(err){ toast(err.message); return; }
  }
  const c={id:"lc"+Date.now(),name:user?user.name:"Guest",body,createdAt:Math.floor(Date.now()/1000)};
  localComments[videoId]=[c,...(localComments[videoId]||[])];
  store.set("comments",localComments);
  resetCommentInput();
  const v=catalog.find(x=>x.id===videoId); if(v) loadComments(v);
});

/* ---------------- Live TV ---------------- */
const CHANNELS=[
  {name:"Somoy TV Live",desc:"Official YouTube live",color:"#c00",letter:"S",ytChannel:"UCxHoBXkY88Tb8z1Ssj6CWsQ",live:true},
  {name:"Jamuna TV Live",desc:"Official YouTube live",color:"#2563eb",letter:"J",ytChannel:"UCN6sm8iHiPd0cnoUardDAnw",live:true},
  {name:"Independent TV Live",desc:"Official YouTube live",color:"#059669",letter:"I",ytChannel:"UCATUkaOHwO9EP_W87zCiPbA",live:true},
  {name:"ATN News Live",desc:"Official YouTube live",color:"#9333ea",letter:"A",ytChannel:"UCKlhfq1ILoAFav7iw5iCnfA",live:true},
  {name:"Channel 24 Live",desc:"Official YouTube live",color:"#ea580c",letter:"C",ytChannel:"UCHLqIOMPk20w-6cFgkA90jw",live:true},
  {name:"DBC News Live",desc:"Official YouTube live",color:"#0891b2",letter:"D",ytChannel:"UCUvXoiDEKI8VZJrr58g4VAw",live:true},
];
let liveInited=false, liveHls=null;
function attachHls(video,url){
  if(window.Hls&&Hls.isSupported()){ const h=new Hls(); h.loadSource(url); h.attachMedia(video); return h; }
  video.src=url; return null;
}
function playLiveChannel(c){
  const box=$("#livePlayerBox"); if(!box) return;
  box.innerHTML=`<iframe src="https://www.youtube.com/embed/live_stream?channel=${c.ytChannel}&autoplay=1&mute=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" style="width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:#000"></iframe>
  <div class="live-meta"><span class="live-badge">● LIVE</span><strong>${esc(c.name)}</strong><span class="muted">${esc(c.desc)}</span></div>`;
}
function initLive(){
  $("#channelList").innerHTML=CHANNELS.map((c,i)=>`
    <button class="channel ${i===0?"active":""}" data-channel="${i}" >
      <span class="channel-logo" style="background:${c.color}">${c.letter}</span>
      <span><strong>${esc(c.name)}</strong><small>${esc(c.desc)}</small></span>
      ${c.live?`<span class="live-dot">● LIVE</span>`:`<span class="live-dot" style="color:var(--muted)">SOON</span>`}
    </button>`).join("");
  if(!liveInited){
    liveInited=true;
playLiveChannel(CHANNELS[0]);
  }
}
$("#channelList").addEventListener("click",e=>{
  const btn=e.target.closest("[data-channel]"); if(!btn) return;
  const c=CHANNELS[Number(btn.dataset.channel)];
  $$(".channel").forEach(x=>x.classList.remove("active")); btn.classList.add("active");
  playLiveChannel(c);
});

/* ---------------- Init ---------------- */
renderAuth(); renderSubs(); render();
loadBackend().then(()=>{ if(location.hash.startsWith("#profile")) setView("profile"); loadTrendingBD(); enrichBilibili(); enrichYouTubeAvatars();
  const m=location.hash.match(/watch=([\w-]+)/);
  if(m) openWatch(m[1]);
  const sm=location.hash.match(/search=([^&]+)/);
  if(sm){ const q=decodeURIComponent(sm[1]); state.query=q; $("#searchInput").value=q; $("#searchClear").hidden=false; setView("discover"); autoLiveFetch(q); }
});

/* Search filters modal */
const FILTER_COLS=[["SORT BY","sort",["Latest","Popular"]],
["DURATION","duration",["Under 3 minutes","3 - 20 minutes","Over 20 minutes"]],
["UPLOAD DATE","date",["Today","This week","This month","This year"]]];
function renderFilters(){
  $("#filtersCols").innerHTML=FILTER_COLS.map(([h,key,opts])=>
    `<div class="filters-col"><h3>${h}</h3>`+opts.map(o=>{
      const dis=false;
      const act=state.filters[key]===o;
      return `<button class="filter-opt ${act?"active":""}" data-fkey="${key}" data-fopt="${esc(o)}" ${dis?"disabled":""}>${esc(o)}</button>`;
    }).join("")+"</div>").join("");
}
document.addEventListener("click",e=>{
  if(e.target.closest("#filtersBtn")){ renderFilters(); $("#filtersModal").hidden=false; }
  if(e.target.closest("#filtersClose")||e.target.id==="filtersModal") $("#filtersModal").hidden=true;
  const fo=e.target.closest("[data-fopt]");
  if(fo){ const k=fo.dataset.fkey,o=fo.dataset.fopt;
    state.filters[k]=state.filters[k]===o?"":o; renderFilters(); render(); }
});

document.addEventListener("click",e=>{ if(e.target.closest("#shortsNav")){ state.query="shorts"; $("#searchInput").value="shorts"; state.searchFilter="Shorts"; setView("discover"); autoLiveFetch("shorts"); }});
