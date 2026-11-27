import { LANDING } from "./landing.js";

const SITE = "https://getdown.pages.dev";
const DATE = "2026-11-27";

function cut(s, a, b) { const i = s.indexOf(a); if (i < 0) return ""; const j = s.indexOf(b, i); return j < 0 ? s.slice(i) : s.slice(i, j + b.length); }
const HEAD = LANDING.slice(0, LANDING.indexOf("<!-- NAV -->"));
const TOOL = cut(LANDING, '<section id="tool"', "</section>");
const FOOT = cut(LANDING, "<footer", "</footer>");
const SCRIPTS = LANDING.slice(LANDING.indexOf("<script>\n(function(){\nvar $=")).replace(/<\/body><\/html>\s*$/, "") ;

export const PLATFORMS = ["facebook", "instagram", "tiktok", "youtube", "twitter", "mp3"];

const AR = {
  facebook: {
    nav: "فيسبوك",
    title: "تحميل فيديو من فيسبوك بالرابط | Down",
    desc: "حمّل فيديو فيسبوك العام على موبايلك بالرابط. الصق اللينك، اختار الجودة، والتحميل يبدأ. من غير تسجيل دخول.",
    h1: "تحميل فيديو من فيسبوك بالرابط",
    intro: "الصق رابط فيديو فيسبوك العام في الخانة تحت، اختار فيديو أو صوت، واضغط جهّز التحميل. الأداة بتشتغل من المتصفح من غير ما تسجل دخول ولا تثبت حاجة.",
    steps: ["افتح الفيديو في تطبيق فيسبوك أو في المتصفح واضغط على زر المشاركة.", "اختار نسخ الرابط (Copy link).", "ارجع هنا، الصق الرابط في الخانة، واضغط جهّز التحميل. لما يظهر زر التحميل اضغط عليه."],
    tips: ["الفيديوهات العامة بس بتشتغل. الفيديو الخاص أو بتاع جروب مقفول محتاج تسجيل دخول وإحنا مش بندعمه.", "لو الفيديو فيه أكتر من جودة، جرّب تغيّر الجودة من القايمة قبل ما تضغط جهّز التحميل."],
    faq: [["أحمّل فيديو من صفحة أو جروب؟", "لو الفيديو عام ومتاح من غير تسجيل دخول، أيوه. لو الجروب خاص أو الفيديو مقيّد، مش هيشتغل."], ["ليه الرابط ما اشتغلش؟", "ممكن الفيديو خاص أو اتمسح، أو السيرفر مشغول لحظتها. جرّب تاني بعد شوية أو استخدم التطبيق، لأنه بيجرب أكتر من سيرفر."], ["أقدر أحمّل الصوت بس؟", "أيوه، اختار صوت MP3 بدل فيديو قبل ما تضغط الزر."]]
  },
  instagram: {
    nav: "إنستجرام",
    title: "تحميل ريلز وفيديو من إنستجرام بالرابط | Down",
    desc: "حمّل ريلز أو فيديو إنستجرام عام بالرابط. الصق اللينك واضغط جهّز التحميل. من غير تسجيل دخول.",
    h1: "تحميل ريلز وفيديو من إنستجرام",
    intro: "الصق رابط الريل أو الفيديو العام من إنستجرام وجهّز التحميل من هنا. مفيش تسجيل دخول، ومفيش تطبيق مطلوب.",
    steps: ["افتح الريل أو البوست في إنستجرام واضغط على أيقونة المشاركة (الطيارة الورق).", "اختار نسخ الرابط.", "الصق الرابط في الخانة تحت واضغط جهّز التحميل، وبعدها اضغط على زر التحميل اللي بيظهر."],
    tips: ["الحسابات الخاصة ما بتتحمّلش. لازم الحساب يكون عام.", "الستوري بتختفي بعد 24 ساعة وغالبًا محتاجة تسجيل دخول، فالأداة مش مصممة ليها.", "لو الرابط فيه علامات زي ?igsh=، سيبه زي ما هو، مش هيأثر."],
    faq: [["أحمّل الريلز من حساب خاص؟", "لأ. الأداة بتدعم المحتوى العام بس ومش بتتخطى تسجيل الدخول."], ["هل بيحتاج مني حساب إنستجرام؟", "لأ، بس لازم الفيديو يكون عام."], ["ليه ظهرت رسالة إن مفيش وصول للينك؟", "ممكن المحتوى خاص أو اتمسح أو إنستجرام قفل الوصول لحظتها. جرّب لينك تاني أو التطبيق."]]
  },
  tiktok: {
    nav: "تيك توك",
    title: "تحميل فيديو تيك توك بالرابط | Down",
    desc: "حمّل فيديو تيك توك العام بالرابط على موبايلك. الصق اللينك، جهّز التحميل، واحفظ الفيديو أو الصوت.",
    h1: "تحميل فيديو تيك توك بالرابط",
    intro: "الصق رابط فيديو تيك توك العام، اختار فيديو أو صوت، وجهّز التحميل. لو سيرفر مش متاح لحظتها هتشوف رسالة وتقدر تجرّب تاني أو تستخدم التطبيق.",
    steps: ["افتح الفيديو في تيك توك واضغط على مشاركة.", "اختار نسخ الرابط.", "الصق الرابط هنا واضغط جهّز التحميل."],
    tips: ["تيك توك بيغيّر طريقته كتير، فساعات التحميل بيفشل لحظيًا وبينجح بعد دقايق.", "الروابط القصيرة زي vt.tiktok.com وvm.tiktok.com مقبولة.", "تقدر تاخد الصوت بس لو اخترت صوت MP3."],
    faq: [["ليه ساعات بيطلع إن السيرفر مش متاح؟", "الأداة بتجرب أكتر من سيرفر، وساعات كلهم بيبقوا مشغولين أو تيك توك بيقفل الوصول مؤقتًا. جرّب بعد شوية."], ["أحمّل من حساب خاص؟", "لأ، الفيديوهات العامة بس."], ["في فرق بين الموقع والتطبيق؟", "نفس الفكرة، بس التطبيق بيحفظ في مكتبة منظمة وبيجرب سيرفرات أكتر."]]
  },
  youtube: {
    nav: "يوتيوب",
    title: "تحميل فيديو من يوتيوب بالرابط | Down",
    desc: "حمّل فيديو يوتيوب العام بالرابط واختار الجودة. أو حمّل الصوت MP3. من الموقع أو من تطبيق Down.",
    h1: "تحميل فيديو من يوتيوب بالرابط",
    intro: "الصق رابط فيديو يوتيوب العام، اختار الجودة (من 360p لحد 1080p لو متاحة)، وجهّز التحميل. تقدر كمان تاخد الصوت بس.",
    steps: ["افتح الفيديو في يوتيوب واضغط مشاركة ثم نسخ الرابط.", "الصق الرابط في الخانة تحت واختار فيديو أو صوت MP3 والجودة.", "اضغط جهّز التحميل، وبعدها اضغط على زر التحميل."],
    tips: ["الجودة العالية مش دايمًا متاحة لكل فيديو. لو اخترت 1080p ومتاحش، هتاخد أقرب جودة.", "المحتوى المحمي أو المدفوع مش مدعوم.", "التطبيق غالبًا أحسن من الموقع مع يوتيوب."],
    faq: [["أحمّل قايمة تشغيل كاملة؟", "الأداة بتحمّل الفيديو اللي رابطه حطيته، مش القايمة كلها."], ["أحمّل الأغنية صوت بس؟", "أيوه، اختار صوت MP3."], ["يوتيوب مش شغال معايا من الموقع؟", "جرّب التطبيق. هو أنسب مع يوتيوب لأنه بيجرب مصادر أكتر."]]
  },
  twitter: {
    nav: "تويتر X",
    title: "تحميل فيديو من تويتر (X) بالرابط | Down",
    desc: "حمّل فيديو أو GIF من تويتر (X) العام بالرابط. الصق لينك التغريدة واضغط جهّز التحميل.",
    h1: "تحميل فيديو من تويتر (X) بالرابط",
    intro: "الصق رابط تغريدة فيها فيديو، وجهّز التحميل من هنا. الأداة بتشتغل مع التغريدات العامة.",
    steps: ["افتح التغريدة اللي فيها الفيديو واضغط على أيقونة المشاركة.", "اختار نسخ الرابط (Copy link).", "الصق الرابط في الخانة واضغط جهّز التحميل."],
    tips: ["لازم الرابط يكون لتغريدة فيها فيديو، مش لحساب أو صفحة.", "الحسابات المحمية ما بتتحمّلش.", "روابط x.com وtwitter.com الاتنين مقبولين."],
    faq: [["أحمّل GIF؟", "التغريدات اللي فيها GIF بتتحوّل فعليًا لفيديو قصير، فممكن تشتغل بنفس الطريقة."], ["بيطلب مني تسجيل دخول؟", "لأ. وده معناه إن المحتوى المحمي مش هيشتغل."], ["ليه ما اشتغلش؟", "ممكن التغريدة اتمسحت أو الحساب خاص. جرّب لينك تاني."]]
  },
  mp3: {
    nav: "صوت MP3",
    title: "تحميل صوت MP3 من أي فيديو بالرابط | Down",
    desc: "خد الصوت بس من فيديو بالرابط واحفظه MP3. حمّل من الموقع أو من تطبيق Down مع مكتبة صوت منظمة.",
    h1: "تحميل صوت MP3 من فيديو بالرابط",
    intro: "لو عايز الصوت بس، الصق رابط الفيديو، اختار صوت MP3 بدل فيديو، واضغط جهّز التحميل. بتوفر مساحة ووقت.",
    steps: ["انسخ رابط الفيديو من المنصة اللي هو عليها.", "الصق الرابط في الخانة تحت واضغط على زر صوت MP3.", "اضغط جهّز التحميل وبعدها اضغط على زر التحميل."],
    tips: ["المصدر لازم يكون محتوى مسموح لك تنزّله.", "الصوت بيتحمّل بنفس جودة المصدر، مش بيتحسن.", "لو عايز تسمع من غير إنترنت، التطبيق بيحفظ الصوت في مكتبة ويشغّله من جواه."],
    faq: [["الصيغة إيه؟", "اختار صوت MP3 وهتاخد ملف صوت، حسب اللي المصدر بيدّيه."], ["أقدر أحوّل ملف فيديو عندي لـ MP3؟", "التطبيق فيه أداة تحويل فيديو لصوت للملفات اللي على موبايلك."], ["التحميل مجاني؟", "أيوه، والموقع والتطبيق فيهم إعلانات."]]
  }
};

const EN = {
  facebook: {
    nav: "Facebook",
    title: "Download Facebook Videos by Link | Down",
    desc: "Download a public Facebook video from its link. Paste the URL, pick a quality, and save it. No sign-in needed.",
    h1: "Download Facebook videos by link",
    intro: "Paste the link of a public Facebook video below, choose video or audio, then press Prepare download. It runs in your browser with no sign-in and nothing to install.",
    steps: ["Open the video in Facebook and tap Share.", "Choose Copy link.", "Paste the link in the box below and press Prepare download. When the download button appears, tap it."],
    tips: ["Only public videos work. Private videos and closed groups need a login, which Down does not support.", "If the video has several qualities, change the quality before you press the button."],
    faq: [["Can I download from a page or group?", "If the video is public and visible without logging in, yes. Private groups and restricted videos will not work."], ["Why did my link fail?", "The video may be private or deleted, or the servers were busy. Try again shortly, or use the Android app, which tries more servers."], ["Can I save only the audio?", "Yes. Select MP3 audio instead of video before pressing the button."]]
  },
  instagram: {
    nav: "Instagram",
    title: "Download Instagram Reels and Videos by Link | Down",
    desc: "Download a public Instagram reel or video by its link. Paste the URL and press Prepare download. No sign-in.",
    h1: "Download Instagram reels and videos",
    intro: "Paste the link of a public Instagram reel or video and prepare the download here. No login and no app required.",
    steps: ["Open the reel or post in Instagram and tap the share icon.", "Choose Copy link.", "Paste it in the box below, press Prepare download, then tap the download button."],
    tips: ["Private accounts cannot be downloaded. The account must be public.", "Stories expire after 24 hours and usually need a login, so this tool is not built for them.", "Leave tracking parameters like ?igsh= in the link. They do no harm."],
    faq: [["Can I download reels from a private account?", "No. Down supports public content only and does not bypass logins."], ["Do I need an Instagram account?", "No, but the video must be public."], ["Why did I get a message that the link could not be reached?", "The content may be private or deleted, or Instagram blocked access for a moment. Try another link or the app."]]
  },
  tiktok: {
    nav: "TikTok",
    title: "Download TikTok Videos by Link | Down",
    desc: "Download a public TikTok video from its link. Paste the URL, prepare the download, and save the video or audio.",
    h1: "Download TikTok videos by link",
    intro: "Paste the link of a public TikTok video, choose video or audio, and prepare the download. If a server is unavailable you will see a message, and you can retry or use the app.",
    steps: ["Open the video in TikTok and tap Share.", "Choose Copy link.", "Paste it here and press Prepare download."],
    tips: ["TikTok changes often, so a download may fail for a few minutes and then work.", "Short links like vt.tiktok.com and vm.tiktok.com are accepted.", "Choose MP3 audio if you only want the sound."],
    faq: [["Why does it sometimes say the server is unavailable?", "Down tries more than one server. Sometimes all are busy or TikTok blocks access for a while. Try again later."], ["Can I download from a private account?", "No, public videos only."], ["Is the website different from the app?", "Same idea. The app saves into an organized library and tries more servers."]]
  },
  youtube: {
    nav: "YouTube",
    title: "Download YouTube Videos by Link | Down",
    desc: "Download a public YouTube video by link and choose a quality, or save the audio as MP3. From the website or the Down app.",
    h1: "Download YouTube videos by link",
    intro: "Paste the link of a public YouTube video, choose a quality (360p up to 1080p when available), and prepare the download. You can also save only the audio.",
    steps: ["Open the video in YouTube, tap Share, then Copy link.", "Paste the link below and choose video or MP3 audio and a quality.", "Press Prepare download, then tap the download button."],
    tips: ["Higher qualities are not always available. If 1080p is missing you get the closest one.", "Protected or paid content is not supported.", "The Android app usually works better than the website for YouTube."],
    faq: [["Can I download a whole playlist?", "Down downloads the single video whose link you paste, not the whole playlist."], ["Can I save a song as audio only?", "Yes, choose MP3 audio."], ["YouTube does not work from the website for me.", "Try the app. It tries more sources."]]
  },
  twitter: {
    nav: "Twitter / X",
    title: "Download Twitter (X) Videos by Link | Down",
    desc: "Download a video or GIF from a public Twitter (X) post by link. Paste the post URL and press Prepare download.",
    h1: "Download Twitter (X) videos by link",
    intro: "Paste the link of a post that contains a video and prepare the download here. It works with public posts.",
    steps: ["Open the post with the video and tap the share icon.", "Choose Copy link.", "Paste it in the box and press Prepare download."],
    tips: ["The link must be a post that contains a video, not a profile or a page.", "Protected accounts cannot be downloaded.", "Both x.com and twitter.com links are accepted."],
    faq: [["Can I download a GIF?", "GIFs on the platform are short videos, so the same steps may work."], ["Does it ask me to log in?", "No. That also means protected content will not work."], ["Why did it fail?", "The post may be deleted or the account protected. Try another link."]]
  },
  mp3: {
    nav: "MP3 audio",
    title: "Save MP3 Audio from a Video Link | Down",
    desc: "Get only the audio from a video link and save it as MP3. Use the website or the Down app with an audio library.",
    h1: "Save MP3 audio from a video link",
    intro: "If you only want the sound, paste the video link, choose MP3 audio instead of video, and press Prepare download. It saves space and time.",
    steps: ["Copy the video link from the platform it is on.", "Paste it in the box below and tap MP3 audio.", "Press Prepare download, then tap the download button."],
    tips: ["Only download content you are allowed to download.", "The audio keeps the quality of the source. It is not improved.", "For offline listening, the app saves audio in a library and plays it inside the app."],
    faq: [["What format do I get?", "Choose MP3 audio and you get an audio file, depending on what the source provides."], ["Can I convert a video file I already have to MP3?", "The Android app has a video to audio tool for files on your phone."], ["Is it free?", "Yes. The website and the app show ads."]]
  }
};

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function toolFor(lang) {
  if (lang === "ar") return TOOL;
  let t = TOOL;
  const rep = [
    ["حمّل من الموقع من غير تطبيق", "Download from the website, no app"],
    ["الصق رابط الفيديو، اختار فيديو أو صوت، والتحميل بيبدأ مباشرة من المصدر لموبايلك أو جهازك. بعض المواقع ممكن ما تشتغلش من هنا (يوتيوب غالبًا بيشتغل أحسن من التطبيق).", "Paste the video link, choose video or audio, and the download starts directly from the source to your phone or computer. Some sites may not work from here (YouTube usually works better in the app)."],
    ["جهّز التحميل", "Prepare download"],
    [">فيديو<", ">Video<"],
    ["صوت MP3", "MP3 audio"],
    ["حمّل بس اللي مسموح لك بتنزيله. مفيش دعم للمحتوى الخاص أو المحمي أو اللي محتاج تسجيل دخول.", "Download only what you are allowed to download. Private, protected, or login-only content is not supported."]
  ];
  rep.forEach(([a, b]) => { t = t.split(a).join(b); });
  return t;
}
function scriptsFor(lang) {
  if (lang === "ar") return SCRIPTS;
  let s = SCRIPTS;
  const rep = [
    ["الصق لينك صحيح الأول", "Paste a valid link first"],
    ["ثواني...", "One moment..."],
    ["بنجهّز الملف...", "Preparing the file..."],
    ["مقدرناش نجهّز اللينك ده. جرّب لينك تاني أو استخدم التطبيق.", "We could not prepare this link. Try another link or use the app."],
    ["'تحميل '", "'Download '"],
    ["'الملف'", "'the file'"],
    ["النت وقع أو السيرفر مشغول، جرّب تاني", "Network error or the server is busy. Try again."],
    ["'جهّز التحميل'", "'Prepare download'"]
  ];
  rep.forEach(([a, b]) => { s = s.split(a).join(b); });
  return s;
}

const UI = {
  ar: { dir: "rtl", lang: "ar", app: "حمّل التطبيق (APK)", tool: "حمّل من اللينك هنا", how: "إزاي تحمّل", tipsH: "ملاحظات مهمة", faqH: "أسئلة شائعة", more: "حمّل من منصات تانية", appH: "تطبيق Down على أندرويد", appP: "التطبيق بيحفظ كل اللي تنزّله في مكتبة واحدة، وبيشغّله من جواه حتى من غير إنترنت، وبيجرب أكتر من سيرفر.", home: "الرئيسية", prefix: "/download/", other: "English", disc: "Down أداة لتحميل المحتوى المسموح لك بتنزيله. التزم بحقوق الملكية وشروط استخدام كل منصة. مش تابعين لأي منصة مذكورة." },
  en: { dir: "ltr", lang: "en", app: "Download the app (APK)", tool: "Download from a link here", how: "How to download", tipsH: "Good to know", faqH: "FAQ", more: "Other platforms", appH: "The Down app for Android", appP: "The app saves everything you download in one library, plays it inside the app even offline, and tries more than one server.", home: "Home", prefix: "/en/download/", other: "العربية", disc: "Down is a tool for downloading content you are allowed to download. Respect copyright and each platform's terms. Not affiliated with any platform mentioned." }
};

function url(lang, slug) { return SITE + UI[lang].prefix + slug; }

export function pageFor(lang, slug) {
  const D = (lang === "ar" ? AR : EN)[slug];
  if (!D) return null;
  const U = UI[lang];
  const other = lang === "ar" ? "en" : "ar";
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: D.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const howLd = { "@context": "https://schema.org", "@type": "HowTo", name: D.h1, step: D.steps.map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) };
  let head = HEAD
    .replace('<html lang="ar" dir="rtl">', '<html lang="' + U.lang + '" dir="' + U.dir + '">')
    .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(D.title) + "</title>")
    .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(D.desc) + '">')
    .replace('<div dir="rtl"', '<div dir="' + U.dir + '"');
  const meta = '<link rel="canonical" href="' + url(lang, slug) + '">' +
    '<link rel="alternate" hreflang="' + U.lang + '" href="' + url(lang, slug) + '">' +
    '<link rel="alternate" hreflang="' + other + '" href="' + url(other, slug) + '">' +
    '<meta property="og:type" content="website"><meta property="og:title" content="' + esc(D.title) + '"><meta property="og:description" content="' + esc(D.desc) + '"><meta property="og:url" content="' + url(lang, slug) + '"><meta property="og:image" content="' + SITE + '/icon.svg">' +
    '<script type="application/ld+json">' + JSON.stringify(faqLd) + "</script>" +
    '<script type="application/ld+json">' + JSON.stringify(howLd) + "</script>";
  head = head.replace("</head>", meta + "</head>");
  const sec = 'style="max-width:760px;margin:0 auto;padding:48px 24px 0"';
  const h2 = 'style="margin:0 0 16px;font-size:clamp(24px,4vw,32px);line-height:1.3;font-weight:700"';
  const pst = 'style="margin:0 0 12px;color:#A3A3A3;font-size:16px"';
  const header = '<header style="max-width:1120px;margin:0 auto;padding:16px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px"><a href="/" style="display:inline-flex;align-items:flex-end;gap:4px;direction:ltr;font-size:28px;font-weight:700;line-height:1.2">Down<span style="width:8px;height:8px;border-radius:999px;background:#C6FF3D;margin-bottom:8px"></span></a><nav style="display:flex;gap:20px;font-size:15px;color:#A3A3A3;flex-wrap:wrap"><a href="/">' + U.home + '</a><a href="' + (lang === "ar" ? "/download" : "/en/download") + '">' + U.more + '</a><a href="' + url(other, slug).replace(SITE, "") + '" hreflang="' + other + '">' + UI[other].other + '</a></nav></header>';
  const hero = '<section style="max-width:760px;margin:0 auto;padding:32px 24px 8px"><h1 style="margin:0 0 16px;font-size:clamp(30px,5vw,48px);line-height:1.25;font-weight:700">' + esc(D.h1) + '</h1><p style="margin:0 0 24px;color:#A3A3A3">' + esc(D.intro) + '</p><a href="/dl" style="display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:16px;background:#C6FF3D;color:#0B0B0B;font-weight:700;font-size:17px">' + U.app + '</a></section>';
  const how = '<section ' + sec + '><h2 ' + h2 + '>' + U.how + '</h2><ol style="margin:0;padding-inline-start:22px;color:#F5F5F5">' + D.steps.map((s) => '<li style="margin:0 0 10px">' + esc(s) + "</li>").join("") + "</ol></section>";
  const tips = '<section ' + sec + '><h2 ' + h2 + '>' + U.tipsH + '</h2><ul style="margin:0;padding-inline-start:22px;color:#A3A3A3">' + D.tips.map((s) => '<li style="margin:0 0 10px">' + esc(s) + "</li>").join("") + "</ul></section>";
  const faq = '<section ' + sec + '><h2 ' + h2 + '>' + U.faqH + '</h2>' + D.faq.map(([q, a]) => '<div style="border-top:1px solid #2E2E2E;padding:18px 0"><h3 style="margin:0 0 6px;font-size:18px;font-weight:700;line-height:1.5">' + esc(q) + '</h3><p style="margin:0;font-size:15px;color:#A3A3A3">' + esc(a) + "</p></div>").join("") + "</section>";
  const appS = '<section ' + sec + '><h2 ' + h2 + '>' + U.appH + '</h2><p ' + pst + '>' + U.appP + '</p><a href="/dl" style="color:#C6FF3D;font-weight:600">' + U.app + "</a></section>";
  const rel = '<section ' + sec + '><h2 ' + h2 + '>' + U.more + '</h2><div style="display:flex;flex-wrap:wrap;gap:10px">' + PLATFORMS.filter((p) => p !== slug).map((p) => '<a href="' + U.prefix + p + '" style="padding:10px 16px;border:1px solid #2E2E2E;border-radius:999px;font-size:15px">' + esc((lang === "ar" ? AR : EN)[p].nav) + "</a>").join("") + "</div></section>";
  const foot = '<div style="max-width:1120px;margin:0 auto;padding:0 24px"><div class="adslot" data-i="2" style="min-height:250px;display:flex;justify-content:center;align-items:center;margin:32px auto"></div></div><footer style="border-top:1px solid #2E2E2E;margin-top:32px"><div style="max-width:1120px;margin:0 auto;padding:32px 24px;font-size:13px;color:#A3A3A3"><p style="margin:0;max-width:560px">' + U.disc + '</p></div></footer></div>';
  return head + header + hero + toolFor(lang) + how + tips + faq + appS + rel + foot + scriptsFor(lang) + "</body></html>";
}

export function hubFor(lang) {
  const U = UI[lang];
  const D = lang === "ar" ? AR : EN;
  const other = lang === "ar" ? "en" : "ar";
  const title = lang === "ar" ? "تحميل فيديو وصوت من أي منصة بالرابط | Down" : "Download Video and Audio by Link | Down";
  const desc = lang === "ar" ? "اختار المنصة: فيسبوك، إنستجرام، تيك توك، يوتيوب، تويتر، أو صوت MP3. الصق الرابط وحمّل المحتوى العام." : "Pick a platform: Facebook, Instagram, TikTok, YouTube, Twitter, or MP3 audio. Paste a link and download public content.";
  const h1 = lang === "ar" ? "حمّل فيديو أو صوت بالرابط" : "Download video or audio by link";
  const path = lang === "ar" ? "/download" : "/en/download";
  let head = HEAD
    .replace('<html lang="ar" dir="rtl">', '<html lang="' + U.lang + '" dir="' + U.dir + '">')
    .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
    .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(desc) + '">')
    .replace('<div dir="rtl"', '<div dir="' + U.dir + '"');
  head = head.replace("</head>", '<link rel="canonical" href="' + SITE + path + '"><link rel="alternate" hreflang="' + U.lang + '" href="' + SITE + path + '"><link rel="alternate" hreflang="' + other + '" href="' + SITE + (lang === "ar" ? "/en/download" : "/download") + '"></head>');
  const cards = PLATFORMS.map((p) => '<a href="' + U.prefix + p + '" style="display:block;padding:20px;border:1px solid #2E2E2E;border-radius:16px;background:#141414"><b style="font-size:19px">' + esc(D[p].nav) + '</b><p style="margin:6px 0 0;font-size:14px;color:#A3A3A3">' + esc(D[p].h1) + "</p></a>").join("");
  return head + '<header style="max-width:1120px;margin:0 auto;padding:16px 24px;display:flex;justify-content:space-between"><a href="/" style="font-size:28px;font-weight:700;direction:ltr">Down</a><a href="' + (lang === "ar" ? "/en/download" : "/download") + '" hreflang="' + other + '" style="color:#A3A3A3;font-size:15px">' + UI[other].other + '</a></header><section style="max-width:760px;margin:0 auto;padding:32px 24px"><h1 style="margin:0 0 16px;font-size:clamp(30px,5vw,48px);line-height:1.25;font-weight:700">' + esc(h1) + '</h1><p style="margin:0 0 24px;color:#A3A3A3">' + esc(desc) + '</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px">' + cards + '</div><p style="margin:32px 0 0"><a href="/dl" style="display:inline-flex;align-items:center;min-height:52px;padding:0 28px;border-radius:16px;background:#C6FF3D;color:#0B0B0B;font-weight:700">' + U.app + '</a></p></section><footer style="border-top:1px solid #2E2E2E"><div style="max-width:1120px;margin:0 auto;padding:32px 24px;font-size:13px;color:#A3A3A3"><p style="margin:0">' + U.disc + "</p></div></footer></div></body></html>";
}

export function linksBlock() {
  return '<section style="max-width:1120px;margin:0 auto;padding:32px 24px"><h2 style="margin:0 0 16px;font-size:22px;font-weight:700">حمّل من المنصة اللي عايزها</h2><div style="display:flex;flex-wrap:wrap;gap:10px">' + PLATFORMS.map((p) => '<a href="/download/' + p + '" style="padding:10px 16px;border:1px solid #2E2E2E;border-radius:999px;font-size:15px">' + esc(AR[p].nav) + "</a>").join("") + '<a href="/en/download" style="padding:10px 16px;border:1px solid #2E2E2E;border-radius:999px;font-size:15px">English</a></div></section>';
}

export function sitemap() {
  const urls = ["/", "/download", "/en/download"];
  PLATFORMS.forEach((p) => { urls.push("/download/" + p); urls.push("/en/download/" + p); });
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemap.org/schemas/sitemap/0.9">'.replace("sitemap.org", "sitemaps.org") + "\n" + urls.map((u) => "<url><loc>" + SITE + u + "</loc><lastmod>" + DATE + "</lastmod></url>").join("\n") + "\n</urlset>\n";
}
export function robots() {
  return "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: " + SITE + "/sitemap.xml\n";
}
