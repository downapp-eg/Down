export const HTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="monetag" content="YOUR_AD_KEY_3">
<meta name="theme-color" content="#0B0B0B"><link rel="manifest" href="/manifest.webmanifest">
<title>Down | تحميل فيديو وصوت من أي رابط، للسعودية والإمارات ومصر وكل الوطن العربي</title>
<meta name="description" content="Down: الصق الرابط وحمّل أي فيديو أو صوت بأعلى جودة وبسرعة. مجاني على أندرويد، لمستخدمي السعودية والإمارات والكويت وقطر والبحرين وعمان ومصر وكل الدول العربية.">
<meta property="og:type" content="website">
<meta property="og:title" content="Down | تحميل فيديو وصوت من أي لينك">
<meta property="og:description" content="الصق الرابط وخلاص. فيديو أو MP3، تختار الجودة. مجاني وبواجهة عربية لكل الدول العربية.">
<meta property="og:image" content="https://getdown.pages.dev/icon.svg">
<meta property="og:locale" content="ar_AR">
<meta name="twitter:card" content="summary">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 108 108'%3E%3Crect width='108' height='108' rx='24' fill='%230B0B0B'/%3E%3Cpath d='M40 32L40 76L80 54Z' fill='%23C6FF3D' stroke='%23C6FF3D' stroke-width='5' stroke-linejoin='round'/%3E%3Cpath d='M52 44L52 56M46 51L52 57L58 51' fill='none' stroke='%230B0B0B' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M45 64L59 64' stroke='%230B0B0B' stroke-width='3.4' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<script>try{if(localStorage.getItem("nz_theme3")!=="light")document.documentElement.setAttribute("data-t","dark")}catch(e){}</script>
<style>
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
/* ---- Down design system v3.14: one token layer, one component layer ---- */
:root{--bg:#F5F5F5;--card:#FFFFFF;--line:#DADDE1;--inp:#ECEEF1;--pill:#E1E4E8;--soft:#ECEEF1;--hov:#ECEEF1;--acc:#C6FF3D;--accT:#4F7A00;--dot:#4F7A00;--txt:#0B0B0B;--mut:#5C5F66;--err:#C62828;--okbg:#F3FADF;--bd2:#6B6B6B;--r1:12px;--r2:16px;--r3:20px}
[data-t=dark]{--bg:#0B0B0B;--card:#141414;--line:#2E2E2E;--inp:#1C1C1C;--pill:#262626;--soft:#262626;--hov:#1C1C1C;--accT:#C6FF3D;--dot:#C6FF3D;--txt:#F5F5F5;--mut:#A3A3A3;--err:#FF6B5E;--okbg:#1C2410}
html,body{height:100%;background:var(--bg)}
body{font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;font-size:15px;line-height:24px;color:var(--txt);display:flex;justify-content:center;overflow:hidden;font-variant-numeric:tabular-nums}
button,input,textarea{font-family:inherit;color:inherit}
button{cursor:pointer;background:none;border:0}
button:active{opacity:.7}
::-webkit-scrollbar{width:0}
#app{width:100%;max-width:480px;height:100%;display:flex;flex-direction:column;position:relative;background:var(--bg)}
.views{flex:1;position:relative;overflow:hidden}
.view{position:absolute;inset:0;padding:0 16px 16px;overflow-y:auto;display:none;flex-direction:column;gap:0}
.view.on{display:flex}
.view>*{flex:none}
h2,.lt{font-size:20px;line-height:30px;font-weight:700}
.lbl,.cs{font-size:13px;line-height:20px;color:var(--mut)}
.ct{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext;text-align:start}
.cs.err{color:var(--err)}
.sec{font-size:13px;line-height:20px;color:var(--mut);margin:24px 4px 8px}
.row{display:flex;gap:12px;align-items:center}
.grow{flex:1;min-width:0}
.empty{text-align:center;color:var(--mut);padding:40px 16px;font-size:13px;line-height:20px}
.foot{text-align:center;color:var(--mut);font-size:13px;line-height:20px;margin-top:auto;padding-top:16px}
.foot a{color:var(--accT);text-decoration:none}
/* header */
.hd{height:56px;margin:0 -16px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;flex:none}
.hd.sub{padding:0 8px;gap:8px;justify-content:flex-start}
.hd.lh{padding:0 16px}
.wmH{display:inline-flex;align-items:flex-end;gap:4px;direction:ltr;font-size:24px;font-weight:700;line-height:34px;color:var(--txt)}
.wmH i{width:8px;height:8px;border-radius:99px;background:var(--dot);margin-bottom:8px}
.hbtn,.bk,.ib{display:grid;place-items:center;border:0;background:none;color:var(--txt);border-radius:12px}
.hbtn{width:40px;height:40px}
.bk{width:48px;height:48px}
.ib{width:40px;height:40px;color:var(--mut)}
.ib.conf{color:var(--err)}
/* buttons */
.go,.btn{display:flex;align-items:center;justify-content:center;height:56px;border-radius:var(--r2);border:1.5px solid var(--acc);background:var(--acc);color:#0B0B0B;font-size:17px;font-weight:700;width:100%;position:relative;overflow:hidden}
.go:disabled{opacity:.55}
.go.busy{background:var(--pill);border-color:var(--pill);color:var(--txt);opacity:1}
.go.busy::before{content:'';position:absolute;right:0;top:0;bottom:0;width:0;background:var(--acc);animation:fillb 3s ease-in-out both}
.go.busy span{position:relative;mix-blend-mode:difference;color:#F5F5F5}
@keyframes fillb{0%{width:0}80%,100%{width:100%}}
.btn{margin-top:12px;font-size:15px}
.btn.s{height:48px;background:transparent;border:1px solid var(--bd2);color:var(--txt)}
.btn.g{height:48px;background:transparent;border-color:transparent;color:var(--mut);font-size:15px;font-weight:600}
.btn.p{background:var(--acc);color:#0B0B0B}
.chip{height:40px;padding:0 16px;border-radius:99px;border:1px solid var(--line);background:var(--inp);color:var(--txt);font-size:13px;font-weight:600;display:inline-flex;align-items:center;justify-content:center}
.chip.on{background:var(--acc);border-color:var(--acc);color:#0B0B0B}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.x{width:40px;height:40px;border:0;background:none;color:var(--mut);font-size:16px}
/* fields */
.fld{width:100%;min-height:56px;padding:16px;background:var(--inp);border:1.5px solid var(--line);border-radius:var(--r2);color:var(--txt);font-size:15px;line-height:24px;outline:none;resize:none;display:block}
.fld:focus{border-color:var(--acc)}
.fl{margin-top:8px;height:56px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;background:var(--inp);border:1.5px solid var(--line);border-radius:var(--r2);color:var(--txt);font-size:15px}
.fl span:first-child{color:var(--mut)}
.fl b{font-weight:600}
/* cards + rows */
.card,.txt,.song,.hit{background:var(--card);border:1px solid var(--line);border-radius:var(--r2)}
.card{padding:12px}
.card.tap:active{background:var(--hov)}
.txt{padding:16px;font-size:15px;line-height:24px;white-space:pre-wrap;word-break:break-word;min-height:120px;user-select:text;-webkit-user-select:text}
.thumb{width:56px;height:56px;border-radius:12px;background:var(--pill) center/cover no-repeat;flex:none;display:flex;align-items:center;justify-content:center;color:var(--mut)}
.bar,.pbar{height:3px;border-radius:99px;background:var(--pill);margin-top:8px;overflow:hidden}
.bar i,.pbar i{display:block;height:100%;width:0;border-radius:99px;background:var(--acc);transition:width .3s}
.bar.ind i{width:35%!important;animation:ind 1.1s ease-in-out infinite}
@keyframes ind{0%{transform:translateX(300%)}100%{transform:translateX(-120%)}}
.sg{background:var(--card);border:1px solid var(--line);border-radius:var(--r2);overflow:hidden}
.sr{min-height:52px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);cursor:pointer;width:100%;text-align:start}
.sr:last-child{border-bottom:0}
.rv{color:var(--mut);display:inline-flex;align-items:center;gap:4px}
.chv{font-size:20px;line-height:1}
.tkg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}.tk{display:flex;flex-direction:column;gap:6px;align-items:flex-start;min-height:112px;padding:14px;border:1px solid var(--line);border-radius:16px;background:var(--card);color:var(--txt);text-align:start}.tk .ti{width:40px;height:40px;border-radius:12px;background:var(--pill);display:grid;place-items:center;color:var(--acc)}:root:not([data-t=dark]) .tk .ti{color:var(--accT)}.tk b{font-weight:600;font-size:15px}.tk small{font-size:12.5px;line-height:18px;color:var(--mut)}
.tl{display:flex;align-items:center;gap:12px;min-height:72px;padding:8px 16px;width:100%;border-bottom:1px solid var(--line);text-align:start;color:var(--txt)}
.tl:last-child{border-bottom:0}
.tl[style*="block"]{display:flex!important}
.tl .ti{width:40px;height:40px;border-radius:12px;background:var(--pill);display:grid;place-items:center;flex:none;color:var(--acc)}
:root:not([data-t=dark]) .tl .ti{color:var(--accT)}
.tl b{display:block;font-weight:600}
.tl small{display:block;font-size:13px;line-height:20px;color:var(--mut)}
.tl .tx{flex:1;min-width:0}
/* sheet + overlay */
.sheetbg{position:absolute;inset:0;background:rgba(0,0,0,.6);opacity:0;pointer-events:none;transition:opacity .2s;z-index:30}
.sheetbg.on{opacity:1;pointer-events:auto}
.sheet{position:absolute;left:0;right:0;bottom:0;background:var(--inp);border:1px solid var(--line);border-bottom:0;border-radius:var(--r3) var(--r3) 0 0;padding:12px 16px max(24px,env(safe-area-inset-bottom));transform:translateY(100%);transition:transform .25s ease;z-index:31;display:flex;flex-direction:column;gap:0;max-height:75%;overflow-y:auto}
.sheet.on{transform:none}
.sheet>*{flex:none}
.sheet::before{content:'';display:block;margin:0 auto 12px;width:32px;height:4px;border-radius:99px;background:var(--bd2)}
.sheet .sht{font-size:17px;line-height:26px;font-weight:700;margin-bottom:8px}
.opt{height:52px;border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--txt);font-size:15px;text-align:start;display:flex;justify-content:space-between;align-items:center;width:100%;padding:0}
.opt:last-child{border-bottom:0}
.opt.on{color:var(--acc);font-weight:600}
:root:not([data-t=dark]) .opt.on{color:var(--accT)}
.ov{position:absolute;inset:0;background:var(--bg);z-index:70;display:none;flex-direction:column;padding:0 16px 16px;gap:12px;overflow-y:auto}
.ov.on{display:flex}
.ov .hd{flex:none}
.ovt{font-size:20px;line-height:30px;font-weight:700}
.pills{display:flex;gap:8px;flex-wrap:wrap}
.pills .chip{background:var(--inp)}
.song .art,.hit .th2{background:var(--pill) center/cover no-repeat}
.song{display:flex;gap:12px;align-items:center;padding:12px}
.song .art{width:64px;height:64px;border-radius:12px;flex:none}
.hit{display:flex;gap:12px;align-items:center;padding:8px;text-align:start;color:var(--txt);width:100%}
.hit .th2{width:72px;height:44px;border-radius:8px;flex:none}
.hit .t2{font-size:13px;line-height:20px;flex:1;min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
/* inline notices */
.note{display:none;padding:12px 16px;border-radius:var(--r2);background:var(--card);border:1px solid var(--line);font-size:13px;line-height:20px;margin-top:12px}
#banner{display:none;margin-top:8px;padding:12px 16px;border-radius:var(--r2);background:var(--okbg);border:1px solid var(--line);color:var(--txt);font-size:13px;line-height:20px;text-align:center}
.clip{display:none;align-items:center;gap:8px;margin-top:8px;padding:8px 8px 8px 16px;background:var(--card);border:1px solid var(--line);border-radius:var(--r2)}
.clip span{flex:1;min-width:0;font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.clip .chip{height:36px}
.sbar{display:none;position:fixed;left:16px;right:16px;bottom:calc(80px + env(safe-area-inset-bottom));z-index:50;background:var(--pill);border:1px solid var(--line);border-radius:var(--r2);padding:8px 8px 8px 16px;align-items:center;justify-content:space-between;gap:12px;font-weight:600}
.sbar .chip{background:var(--acc);border-color:var(--acc);color:#0B0B0B}
/* whatsapp status grid */
.stg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.stc{background:var(--card);border:1px solid var(--line);border-radius:var(--r2);padding:8px;display:flex;flex-direction:column;gap:8px}
.stt{aspect-ratio:3/4;border-radius:12px;background:var(--pill) center/cover no-repeat;position:relative}
.stv{position:absolute;inset:auto 8px 8px auto;background:var(--acc);color:#0B0B0B;border-radius:8px;padding:0 8px;font-size:13px;line-height:24px;font-weight:600}
.stm{font-size:13px;line-height:20px;color:var(--mut);direction:ltr;text-align:right}
.stb{display:flex;gap:8px}
.stb .chip{flex:1;padding:0;height:36px}
.big{height:200px;border-radius:var(--r3);background:var(--card) center/cover no-repeat;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;margin-top:8px;color:var(--mut)}
/* splash */
.splash{position:absolute;inset:0;background:#0B0B0B;z-index:80;display:flex;align-items:center;justify-content:center;transition:opacity .4s;overflow:hidden}
.splash.out{opacity:0;pointer-events:none}
.splash svg.rings{position:absolute;inset:0;width:100%;height:100%}
.splash .lg{position:relative}
.splash .dr{animation:drop 1.8s ease-in-out both}
@keyframes drop{0%{transform:translateY(-34px);opacity:0}35%{opacity:1}65%{transform:translateY(0)}100%{transform:translateY(0);opacity:1}}
.ringp{position:absolute;width:120px;height:120px;border-radius:50%;border:3px solid #C6FF3D;left:50%;top:50%;margin:-60px 0 0 -60px;animation:ringp 1.8s ease-out infinite;pointer-events:none}
@keyframes ringp{0%{transform:scale(.8);opacity:.8}100%{transform:scale(1.7);opacity:0}}
.rg{transform-origin:center;animation:rg 1.2s ease-out both}
@keyframes rg{from{transform:scale(.3);opacity:0}to{transform:none}}
.wmk{font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:700;letter-spacing:-.04em;direction:ltr;color:#F5F5F5;display:inline-flex;align-items:baseline;line-height:1}
.wmk i{display:inline-block;width:.2em;height:.2em;border-radius:50%;background:#C6FF3D;margin-left:.06em}
.splash .wordm{position:absolute;left:0;right:0;top:calc(50% + 92px);text-align:center;font-size:44px;justify-content:center}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}

.inwrap{position:relative;display:flex;flex-direction:column}
.inrow{position:relative}
input#u{width:100%;direction:ltr;outline:none;color:var(--txt)}
.paste{position:absolute;display:inline-flex;align-items:center;justify-content:center}
.pv{display:none;overflow:hidden}
.pv.on{display:block}
.pv .th{width:100%;aspect-ratio:16/9;background:var(--pill) center/cover no-repeat;position:relative}
.pv .th.ld::after{content:'';position:absolute;inset:0;background:rgba(255,255,255,.08);animation:skm 1.1s ease-in-out infinite alternate}
@keyframes skm{from{opacity:.5}to{opacity:1}}
.pv .du{position:absolute;bottom:8px;left:8px;color:#F5F5F5;font-size:13px;display:none}
.pv .tt{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sk{background:var(--pill);animation:skm 1.1s ease-in-out infinite alternate;border-radius:12px}
.ctrl-spacer{display:none}

/* ---- Home redesign v3.14 (design ref: Home.dc) ---- */
#v-home{padding:0 16px 16px;gap:0}
#v-home>*{animation:none!important;flex:none}
.hd{height:56px;margin:0 -8px 0 -16px;padding:0 8px 0 16px;display:flex;align-items:center;justify-content:space-between;flex:none;direction:rtl}
.wmH{display:inline-flex;align-items:flex-end;gap:4px;direction:ltr;font-size:24px;font-weight:700;line-height:34px;color:var(--txt)}
.wmH i{width:8px;height:8px;border-radius:99px;background:var(--dot);margin-bottom:8px}
.hbtn{width:40px;height:40px;display:grid;place-items:center;border:0;background:none;color:var(--txt);border-radius:12px}
#v-home .inwrap{margin-top:8px;gap:0}
#v-home .inrow{height:56px}
#v-home input#u{height:56px;padding:0 88px 0 16px;background:var(--inp);border:1.5px solid var(--line);border-radius:16px;box-shadow:none;font-size:15px;text-align:left;font-family:'IBM Plex Sans Arabic',sans-serif}
#v-home input#u:focus{border-color:var(--acc);box-shadow:none}
#v-home .paste{left:auto;right:8px;top:8px;height:40px;padding:0 16px;border-radius:12px;background:transparent;border:1px solid #6B6B6B;color:var(--txt);font-size:13px;font-weight:600}
#v-home .pv{margin-top:16px;background:none;border:0;box-shadow:none;border-radius:0;overflow:visible}
#v-home .pv .th{border-radius:16px;background-color:var(--pill)}
#v-home .pv .du{left:8px;bottom:8px;height:28px;padding:0 8px;border-radius:8px;background:rgba(11,11,11,.8);font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:600;align-items:center}
#v-home .pv .du[style*="block"]{display:inline-flex!important}
#v-home .pv .tt{padding:12px 0 0;font-size:17px;line-height:26px;font-weight:600}
#v-home .pv .sb{padding:0;font-size:13px;line-height:20px;color:var(--mut);direction:rtl;text-align:start}
.ql{display:none;margin-top:16px;background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.ql.on{display:block}
.qr{width:100%;height:52px;padding:0 16px;display:flex;align-items:center;gap:12px;border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--txt);border-radius:0;text-align:start}
.qr:last-child{border-bottom:0}
.qr.on{background:var(--soft)}
.qr .rd{width:24px;height:24px;border-radius:99px;border:2px solid #6B6B6B;display:grid;place-items:center;flex:none}
.qr.on .rd{border-color:var(--acc);background:var(--acc)}
.qr.on .rd::after{content:'';width:8px;height:8px;border-radius:99px;background:#0B0B0B}
.qr b{flex:1;font-weight:600}
.qr .fm{font-size:11px;font-weight:600;color:var(--mut);border:1px solid #6B6B6B;border-radius:8px;padding:0 8px;line-height:20px}
.qr .sz{font-size:13px;color:var(--mut);direction:ltr}
.moreq{display:none;margin-top:8px;border:0;background:none;color:var(--mut);font-size:13px;font-weight:600;text-decoration:underline;align-self:flex-start}
.seg{margin-top:16px;height:48px;padding:4px;display:flex;gap:4px;background:var(--inp);border-radius:16px;flex:none}
.seg button{flex:1;border:0;border-radius:12px;background:transparent;color:var(--mut);font-weight:600;position:relative;font-size:15px}
.seg button.on{background:var(--pill);color:var(--txt)}
.seg button i{display:none;position:absolute;left:0;right:0;bottom:4px;margin:auto;width:16px;height:3px;border-radius:99px;background:var(--acc)}
.seg button.on i{display:block}
#v-home .go{margin-top:16px;height:56px;border:1.5px solid var(--acc);border-radius:16px;background:var(--acc);color:#0B0B0B;font-size:17px;font-weight:700;flex:none}
#v-home .go.busy{color:#F5F5F5}
.nav{height:64px;padding:0;display:grid;grid-template-columns:repeat(4,1fr);background:var(--bg);border-top:1px solid var(--line);box-shadow:none;flex:none;font-size:11px;line-height:16px}
.nav button{height:64px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;font-weight:600;line-height:16px;color:var(--mut);transform:none!important;background:transparent;border-radius:0}
.nav button .ni{display:grid;place-items:center;height:32px}
.nav button.on{color:var(--acc)}
.nav button::before{display:none!important}
.nav button.on::before{display:block!important;content:'';position:absolute;top:4px;left:50%;right:auto;margin-left:-2px;width:4px;height:4px;border-radius:99px;background:var(--acc);animation:none}
.nav button::after{display:none}
:root:not([data-t=dark]) .nav button.on{color:var(--accT)}

/* ---- Library redesign v3.14 (design ref: Library.dc) ---- */
#v-dl{padding:0;gap:0}
#v-dl>*{animation:none!important;flex:none}
.lh{padding:0 16px;margin:0}
.lt{font-size:20px;line-height:30px;font-weight:700}
.offbar{display:none;height:36px;padding:0 16px;align-items:center;gap:8px;background:var(--soft);font-size:13px;line-height:20px}
.lsrch{margin:12px 16px 0;height:48px;padding:0 16px;display:flex;align-items:center;gap:8px;background:var(--inp);border:1.5px solid var(--line);border-radius:16px;color:#6B6B6B}
.lsrch input{flex:1;min-width:0;height:44px;border:0;background:transparent;color:var(--txt);font-size:15px;outline:none;font-family:inherit}
.lseg{margin:12px 16px 0;height:48px}
.lseg button{font-size:13px}
.lctl{margin:8px 16px 0;gap:8px;flex-wrap:wrap}
.lctl .chip{height:32px;font-size:13px}
.llist{margin-top:8px;display:flex;flex-direction:column;padding-bottom:16px}
.lr{display:grid;grid-template-columns:56px 1fr auto;align-items:center;gap:12px;min-height:72px;padding:8px 16px;border-bottom:1px solid var(--line)}
.lth{width:56px;height:56px;border-radius:12px;background:var(--pill) center/cover no-repeat;display:flex;align-items:center;justify-content:center;color:var(--mut)}
.lr.fail .lth{opacity:.4}
.lm{min-width:0;display:block}
.lt2{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ls{display:flex;align-items:center;gap:8px;font-size:13px;line-height:20px;color:var(--mut)}
.ls.er{color:var(--txt)}
.pb{display:block;margin-top:4px;position:relative;height:3px;border-radius:99px;background:var(--pill);overflow:hidden}
.pb i{position:absolute;top:0;bottom:0;right:0;background:var(--acc);display:block}
.pb.ind i{width:35%!important;animation:ind 1.1s ease-in-out infinite}
.pb.dash{background:none;border:1px dashed #6B6B6B;box-sizing:content-box}
.pb.dash i{width:30%}
.la{display:flex;align-items:center;gap:0}
.ib{width:40px;height:40px;display:grid;place-items:center;border:0;background:none;color:var(--mut);border-radius:12px}
.ib.conf{color:var(--err)}
.rt{height:40px;padding:0 12px;border:1px solid #6B6B6B;border-radius:12px;background:none;color:var(--txt);font-size:13px;font-weight:600}
.tst{position:absolute;left:16px;right:16px;bottom:80px;min-height:48px;padding:12px 16px;display:flex;align-items:center;gap:12px;background:var(--pill);border:1px solid var(--line);border-radius:16px;color:var(--txt);font-size:15px;z-index:95;animation:none}
.tst button{border:0;background:none;color:var(--txt);font-weight:700;text-decoration:underline;text-underline-offset:4px;font-size:15px}

/* ---- Settings / Privacy / Rights v3.14 (design refs) ---- */
#v-set,#v-priv,#v-rights{padding:0;gap:0}
#v-set>*,#v-priv>*,#v-rights>*{animation:none!important;flex:none}
.sm{padding:0 16px 24px;display:block}
.sl{font-size:13px;line-height:20px;color:var(--mut);margin:16px 4px 8px}
.sl:first-child{margin-top:0}
.sg{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.sr{min-height:52px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);cursor:pointer}
.sr:last-child{border-bottom:0}
.rv{color:var(--mut);display:inline-flex;align-items:center;gap:4px}
.chv{font-size:20px;line-height:1}
.sseg{display:flex;gap:4px;padding:4px;height:40px;box-sizing:border-box;background:var(--inp);border-radius:12px;font-size:13px;font-weight:600}
.sseg button{padding:0 16px;border:0;border-radius:8px;background:transparent;color:var(--mut);font-size:13px;font-weight:600}
.sseg button.on{background:var(--pill);color:var(--txt)}
.tg{position:relative;width:52px;height:32px;box-sizing:border-box;border:2px solid #6B6B6B;border-radius:99px;background:var(--pill);flex:none;padding:0}
.tg i{position:absolute;top:4px;right:4px;width:20px;height:20px;border-radius:99px;background:#A3A3A3;transition:right .15s,left .15s}
.tg.on{border-color:var(--acc);background:var(--acc)}
.tg.on i{right:auto;left:4px;background:#0B0B0B}
.pillb{height:32px;padding:0 12px;border:1px solid #6B6B6B;border-radius:99px;background:none;color:var(--txt);font-size:13px;font-weight:600}
.hd.sub{padding:0 8px;margin:0;gap:8px;justify-content:flex-start}
.bk{width:48px;height:48px;display:grid;place-items:center;border:0;background:none;color:var(--txt)}
.doc{padding:8px 16px 32px;display:block}
.doc h3{margin:20px 0 0;font-size:17px;line-height:26px;font-weight:600}
.doc h3:first-child{margin-top:12px}
.doc p{margin:4px 0 0;color:var(--mut);font-size:15px;line-height:24px}
.doc p.dm{margin:0;font-size:13px;line-height:20px}
#app.nonav .nav{display:none}
@media (min-width:760px){
#app{max-width:1180px;flex-direction:row}
#app .nav{order:-1;width:220px;height:auto;display:flex;flex-direction:column;justify-content:flex-start;gap:6px;padding:20px 12px;border-top:0;border-inline-start:1px solid var(--line);font-size:15px;line-height:24px;background:var(--bg)}
#app .nav button{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:12px;height:48px;padding:0 14px;border-radius:12px}
#app .nav button.on{background:var(--pill)}
.views{min-width:0}
.view{padding-inline:max(16px,calc((100% - 760px) / 2))}
}

.vgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.vc{position:relative;aspect-ratio:1/1;padding:0;border:0;border-radius:12px;overflow:hidden;background:var(--inp)}
.vc img{width:100%;height:100%;object-fit:cover;display:block}
.vc .vk{position:absolute;top:6px;inset-inline-start:6px;width:24px;height:24px;border-radius:99px;background:rgba(11,11,11,.75);color:var(--acc);font-size:10px;display:grid;place-items:center}
.vc .vk:empty{display:none}
.vc .vz{position:absolute;bottom:4px;inset-inline-end:6px;font-size:11px;font-weight:600;color:#fff;text-shadow:0 0 3px #000}
</style>
</head>
<body>
<div id="app">
<div class="splash" id="splash">
<svg class="rings" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><g class="rg" style="transform-origin:195px 422px"><circle cx="195" cy="422" r="70" fill="none" stroke="#C6FF3D" stroke-opacity=".9" stroke-width="2"/><circle cx="195" cy="422" r="130" fill="none" stroke="#C6FF3D" stroke-opacity=".6" stroke-width="2"/><circle cx="195" cy="422" r="190" fill="none" stroke="#C6FF3D" stroke-opacity=".4" stroke-width="2"/><circle cx="195" cy="422" r="250" fill="none" stroke="#C6FF3D" stroke-opacity=".25" stroke-width="2"/><circle cx="195" cy="422" r="310" fill="none" stroke="#C6FF3D" stroke-opacity=".15" stroke-width="2"/><circle cx="195" cy="422" r="370" fill="none" stroke="#C6FF3D" stroke-opacity=".08" stroke-width="2"/></g></svg>
<div class="lg"><i class="ringp"></i><svg width="120" height="120" viewBox="0 0 108 108"><rect width="108" height="108" rx="24" fill="#0B0B0B"/><path d="M40 32L40 76L80 54Z" fill="#C6FF3D" stroke="#C6FF3D" stroke-width="5" stroke-linejoin="round"/><path class="dr" d="M52 44L52 56M46 51L52 57L58 51" fill="none" stroke="#0B0B0B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M45 64L59 64" stroke="#0B0B0B" stroke-width="3.4" stroke-linecap="round"/></svg></div>
</div>

<div id="shareBar" class="sbar"><span>عجبك التطبيق؟ شاركه</span><button class="chip" id="shareBarBtn">شارك</button></div>
<div class="views">
<section class="view on" id="v-home">
<header class="hd"><span class="wmH">Down<i></i></span><button class="hbtn" id="histBtn" aria-label="السجل"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg></button></header>
<div id="banner"></div>
<div id="motd" class="note"></div>
<div id="clipChip" class="clip"><span id="clipTx"></span><button class="chip on" id="clipGo">نزّل</button><button class="chip" id="clipX" aria-label="إغلاق">✕</button></div>
<div class="inwrap"><label class="lbl" for="u" style="display:none">رابط الفيديو</label>
<div class="inrow"><input id="u" type="url" placeholder="https://" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><button class="paste" id="paste">لصق</button></div></div>
<div class="pv" id="pv"><div class="th" id="pvTh"><span class="du" id="pvDu"></span></div><div class="tt" id="pvTt"></div><div class="sb" id="pvSb"></div></div>
<div class="chips" style="display:none"><button class="chip" id="cQ">الجودة: 720p</button><button class="chip" id="cF">الصيغة: MP4</button><button class="chip" id="cA">صوت فقط</button></div>
<div class="ql" id="ql"></div>
<button class="moreq" id="moreQ">جودات تانية</button>
<div class="seg" id="seg"><button id="segV" class="on">فيديو<i></i></button><button id="segA">صوت<i></i></button></div>
<button class="go" id="go">تحميل</button>
<div class="sg" id="homeBrCard" style="display:none;margin-top:12px"><button class="tl" id="homeBr"><span class="ti"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"></path></svg></span><span class="tx"><b>المتصفح</b><small>افتح أي موقع ونزّل منه</small></span><span class="rv chv" aria-hidden="true">&#8249;</span></button></div>

<div id="cvSt" class="lbl" style="display:none;text-align:center;margin-top:8px"></div>
<button class="btn s" id="shareHome">شارك التطبيق مع صحابك</button>
<div class="sec" style="display:flex;justify-content:space-between;align-items:center"><span>آخر التحميلات</span><button id="clrRecent" type="button" style="display:none;background:transparent;border:1px solid #333;color:#C6FF3D;border-radius:14px;padding:5px 14px;font:inherit;font-size:13px">مسح الكل</button></div>
<div id="recent"></div>
<div class="foot" id="ftxt">بنسجّل إحصائيات عامة: بلد الجهاز ونوعه ونسخة التطبيق، وعدد التحميلات. عناوين الفيديوهات بتتعد مجمّعة من غير ربطها بحد معيّن. بدون أسماء أو أرقام<br>المؤسس: <a href="/">farloko</a></div>
</section>

<section class="view" id="v-dl">
<header class="hd lh"><span class="lt">المكتبة</span></header>
<div class="offbar" id="offBar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A3A3A3" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M3 3l18 18"></path></svg>لا يوجد اتصال · ملفاتك شغّالة</div>
<div class="cs" id="qBar" style="display:none;color:var(--accT)"></div>
<div class="lsrch"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6"></circle><path d="M20 20l-4-4"></path></svg><input id="libQ" type="search" placeholder="ابحث في مكتبتك" autocomplete="off"></div>
<div class="seg lseg"><button class="on" id="fAll">الكل<i></i></button><button id="fVid">فيديو<i></i></button><button id="fAud">صوت<i></i></button></div>
<div class="chips" style="display:none"><button class="chip" id="fAct"></button><button class="chip" id="fDone"></button></div>
<div id="libCtl" class="lctl" style="display:none"><button class="chip on" id="libPlay">تشغيل الكل</button><button class="chip" id="libShuf">عشوائي</button><button class="chip" id="libSort">الأحدث</button></div>
<div id="list" class="llist"></div>
</section>

<section class="view" id="v-tools">
<header class="hd lh"><span class="lt">الأدوات</span></header>
<div class="lbl" style="margin:0 4px 12px">كل اللي بيتعمل على ملفاتك بيتم لما تختارها إنت بس.</div>
<div class="sg">
<button class="tl" id="ftBtn"><span class="ti"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></span><span class="tx"><b>Fast tools</b><small>منظف الروابط، QR، سرعة النت وأكتر</small></span></button>
<button class="tl" id="stsBtn" style="display:none"><span class="ti"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"></path></svg></span><span class="tx"><b>حالات واتساب</b><small>احفظ الحالات من جهازك</small></span></button>
<button class="tl" id="cvBtn" style="display:none"><span class="ti"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l11-2v12"></path><circle cx="6.5" cy="18" r="2.5"></circle><circle cx="17.5" cy="16" r="2.5"></circle></svg></span><span class="tx"><b>فيديو لـ MP3</b><small>حوّل فيديو من جهازك لصوت</small></span></button>
<button class="tl" id="brBtn" style="display:none"><span class="ti"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"></path></svg></span><span class="tx"><b>المتصفح</b><small>نزّل من أي موقع بتفتحه</small></span></button>
<button class="tl" id="stBtn" style="display:none"><span class="ti"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9"></path></svg></span><span class="tx"><b>استخراج النص</b><small>حوّل الكلام في فيديو أو تسجيل لنص</small></span></button>
<button class="tl" id="trBtn"><span class="ti"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 7 8M12 5c-.5 3-3 6-7 8M14 21l4-9 4 9M15.5 18h5"></path></svg></span><span class="tx"><b>ترجمة</b><small>ترجم نص أو كلام</small></span></button>
</div>
<div id="cvSt2"></div>
</section>

<section class="view" id="v-ft">
<header class="hd sub"><button class="bk" id="ftBack" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button><span class="lt">Fast tools</span></header>
<div class="lbl" style="margin:0 4px 10px">أدوات سريعة بتشتغل على جهازك من غير سيرفر تحميل.</div>
<div class="tkg" id="tkg"></div>
</section>

<section class="view" id="v-tk">
<header class="hd sub"><button class="bk" id="tkBack" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button><span class="lt" id="tkT"></span></header>
<div id="tkB"></div>
</section>

<section class="view" id="v-tr">
<header class="hd sub"><button class="bk" id="trBack" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button><span class="lt">الترجمة</span></header>
<div class="lbl" style="margin:0 4px 12px">اللغة الأصلية بتتعرف لوحدها، وإنت بتختار اللغة المطلوبة كل مرة.</div>
<textarea id="trIn" class="fld" rows="5" placeholder="اكتب أو الصق النص هنا"></textarea>
<button class="fl" id="trSrc"><span>من</span><b>تلقائي</b></button>
<button class="fl" id="trTgt"><span>إلى</span><b>اختار اللغة</b></button>
<button class="go" id="trGo" style="margin-top:16px">ترجم</button>
<div class="txt" id="trOut" style="display:none;margin-top:12px"></div>
<div class="pills" id="trAct" style="display:none;margin-top:12px"><button class="chip" id="trCp">نسخ</button><button class="chip" id="trSh">مشاركة</button></div>
<button class="btn s" id="trFile" style="display:none">استخراج نص من فيديو أو تسجيل ثم ترجمته</button>
</section>

<section class="view" id="v-set">
<header class="hd lh"><span class="lt">الإعدادات</span></header>
<main class="sm">
<div class="sl">المظهر</div>
<div class="sg"><div class="sr" style="height:56px"><span>السمة</span><span class="sseg"><button id="thD">داكن</button><button id="thL">فاتح</button></span></div></div>
<div class="sl">التحميل</div>
<div class="sg">
<div class="sr" id="rQ"><span>الجودة الافتراضية</span><span class="rv"><span id="sQ"></span> <span class="chv">&#8249;</span></span></div>
<div class="sr"><span>صوت فقط (MP3 دايمًا)</span><button class="tg" id="tgA" role="switch" aria-checked="false"><i></i></button></div>
<div class="sr"><span>التحميل عبر الواي فاي فقط</span><button class="tg" id="tgW" role="switch" aria-checked="false"><i></i></button></div>
<div class="sr"><span>مكان الحفظ</span><span class="rv">مجلد التنزيلات</span></div>
</div>
<div class="sl">تحويل الكلام لنص</div>
<div class="sg"><div class="sr" id="rD"><span>اللهجة</span><span class="rv"><span id="dialV"></span> <span class="chv">&#8249;</span></span></div></div>
<div class="sl">الخصوصية والحقوق</div>
<div class="sg">
<div class="sr"><span>إحصائيات مجهولة الهوية</span><button class="tg" id="tgS" role="switch" aria-checked="false"><i></i></button></div>
<div class="sr" id="rPriv"><span>سياسة الخصوصية</span><span class="rv"><span class="chv">&#8249;</span></span></div>
<div class="sr" id="rRts"><span>الحقوق وشروط الاستخدام</span><span class="rv"><span class="chv">&#8249;</span></span></div>
<div class="sr"><span>امسح بياناتي من السيرفر</span><button class="pillb" id="delMe">مسح</button></div>
</div>
<div class="sl">عن التطبيق</div>
<div class="sg">
<div class="sr"><span>الإصدار</span><span class="rv" dir="ltr" id="ver"></span></div>
<div class="sr" id="shareSet"><span>شارك التطبيق مع صحابك</span><span class="rv"><span class="chv">&#8249;</span></span></div>
<a class="sr" id="apk" href="/app.apk" style="text-decoration:none;color:inherit"><span>حمّل تطبيق الأندرويد</span><span class="rv"><span class="chv">&#8249;</span></span></a>
</div>
<div class="foot" style="text-align:center;margin-top:16px">المؤسس: <a href="/">farloko</a></div>
<div style="display:none"><button id="sQb"></button><button id="sA"></button><button id="wfB"></button><button id="dialB"></button><button id="thB"></button><span id="thS"></span></div>
</main>
</section>

<section class="view" id="v-priv">
<header class="hd sub"><button class="bk" data-back="set" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button><span class="lt">سياسة الخصوصية</span></header>
<main class="doc" id="privDoc"></main>
</section>

<section class="view" id="v-rights">
<header class="hd sub"><button class="bk" data-back="set" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button><span class="lt">الحقوق وشروط الاستخدام</span></header>
<main class="doc" id="rtsDoc"></main>
</section>

<section class="view" id="v-st">
<header class="hd sub"><button class="bk" id="stBack" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button><span class="lt">حالات واتساب</span></header>
<div class="lbl" id="stSub"></div>
<div class="chips" style="margin-top:12px"><button class="chip on" id="stPick">اختار مجلد الحالات</button><button class="chip" id="stPickB">WhatsApp Business</button></div>
<div class="lbl" id="stPriv" style="margin-top:12px"></div>
<div class="empty" id="stEmpty" style="display:none"></div>
<div id="stGrid" class="stg"></div>
</section>

<section class="view" id="v-det">
<header class="hd sub"><button class="bk" id="dBack" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button><span class="lt">تم التحميل</span></header>
<div class="big" id="dBig"></div>
<div style="font-size:17px;line-height:26px;font-weight:600;word-break:break-word;margin-top:16px" id="dName"></div>
<div class="lbl" id="dSub">اتحفظ في مكتبتك وجاهز تشغله أوفلاين</div>
<button class="btn p" id="dPlay" style="display:none">تشغيل في التطبيق</button>
<button class="btn s" id="dFloat" style="display:none">تشغيل في نافذة عائمة</button>
<button class="btn s" id="dTx" style="display:none">استخراج النص</button>
<button class="btn s" id="dOpen">فتح</button>
<button class="btn s" id="dShare">مشاركة</button>
<button class="btn g" id="dDel">حذف</button>
</section>
</div>

<div class="nav"><button class="on" data-t="home"><span class="ni"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"></path></svg></span>الرئيسية</button><button data-t="dl"><span class="ni"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M10 9.5v5l4-2.5z"></path></svg></span>المكتبة</button><button data-t="tools"><span class="ni"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5"></rect><rect x="14" y="4" width="6" height="6" rx="1.5"></rect><rect x="4" y="14" width="6" height="6" rx="1.5"></rect><rect x="14" y="14" width="6" height="6" rx="1.5"></rect></svg></span>أدوات</button><button data-t="set"><span class="ni"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"></path><circle cx="16" cy="7" r="2"></circle><circle cx="8" cy="17" r="2"></circle></svg></span>الإعدادات</button></div>
<div class="ov" id="ov"></div>
<div class="sheetbg" id="sbg"></div>
<div class="sheet" id="sheet"></div>
</div>

<script>
const $ = id => document.getElementById(id);
const N = window.NazlhaNative;
const has = f => N && typeof N[f] === 'function';
const APP = has('start');
const APPV = N ? (has('appVersion') ? N.appVersion() : (has('downloadPlaylist') ? '1.3' : '1.1')) : '';
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function ls(k, d){ try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
function lset(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }

let mode = ls('dn_mode', 'video'), quality = ls('dn_q', '720');
let jobs = [];
try { jobs = JSON.parse(ls('dn_jobs', '[]')) || []; } catch (e) { jobs = []; }
jobs.forEach(j => { if (j.state === 'active' || j.state === 'queued') { j.state = 'err'; j.msg = 'اتقطع التحميل'; } });
function save(){ lset('dn_jobs', JSON.stringify(jobs.slice(0, 60))); }

setTimeout(() => $('splash').classList.add('out'), 500);
setTimeout(() => { $('splash').style.display = 'none'; }, 900);

/* ---------- analytics + remote config ---------- */
let IID = ls('dn_iid', '');
if (!IID) { IID = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); lset('dn_iid', IID); }
const ua = navigator.userAgent;
const OS = /android/i.test(ua) ? 'android' : /iphone|ipad/i.test(ua) ? 'ios' : /windows/i.test(ua) ? 'windows' : /mac/i.test(ua) ? 'mac' : /linux/i.test(ua) ? 'linux' : 'other';
let DEVX = {};
try {
  const m = /Android ([0-9.]+); ([^)]*?)(?: Build|[)])/.exec(navigator.userAgent);
  DEVX = { osv: m ? m[1] : '', model: m ? m[2].replace(/^K$/, '') : '', screen: Math.round(screen.width * (devicePixelRatio || 1)) + 'x' + Math.round(screen.height * (devicePixelRatio || 1)), lang: navigator.language || '' };
  if (N && typeof N.deviceInfo === 'function') { const d = JSON.parse(N.deviceInfo()); if (d.model) DEVX.model = d.model; if (d.osv) DEVX.osv = d.osv; if (d.screen) DEVX.screen = d.screen; if (d.lang) DEVX.lang = d.lang; }
} catch (e) {}
function statsOff(){ try { return localStorage.getItem('dn_stats_off') === '1'; } catch (e) { return false; } }
function track(type, extra){
  if (statsOff()) return;
  if (type === 'dl' && extra && extra.title) {
    const tt = extra.title; extra = Object.assign({}, extra); delete extra.title;
    if (extra.ok) { try { fetch('/api/e', { method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify({ type: 'title', host: extra.host || '', title: tt }) }).catch(() => {}); } catch (e) {} }
  }
  try { fetch('/api/e', { method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true,
    body: JSON.stringify(Object.assign({ iid: IID, type, platform: N ? 'app' : 'web', appv: APPV, os: OS }, DEVX, extra || {})) }).catch(() => {}); } catch (e) {}
}
let CFG = {};
function vnum(v){ return String(v||'0').split('.').map(x => parseInt(x,10)||0); }
function vless(a,b){ const x=vnum(a), y=vnum(b); for (let i=0;i<3;i++){ if((x[i]||0)!==(y[i]||0)) return (x[i]||0)<(y[i]||0);} return false; }
const cfgP = fetch('/api/config').then(r => r.json()).then(c => {
  CFG = c || {};
  try { if (has('setFlag')) N.setFlag('br_sheet', c.br_sheet === '1'); } catch (e) {}
  if (c.announcement_on === '1' && c.announcement) { const b = $('banner'); b.textContent = c.announcement; b.style.display = 'block'; }
  if (c.motd_on === '1' && c.motd) { const m = $('motd'); let h = esc(c.motd); if (c.featured_on === '1' && c.featured_url && /^https:[/][/]/.test(c.featured_url)) h += '<br><a href="' + esc(c.featured_url) + '" target="_blank" rel="noopener" style="color:var(--accent-d,#4b7a00);font-weight:600">' + esc(c.featured_text || c.featured_url) + '</a>'; m.innerHTML = h; m.style.display = 'block'; }
  else if (c.featured_on === '1' && c.featured_url && /^https:[/][/]/.test(c.featured_url)) { const m = $('motd'); m.innerHTML = '<a href="' + esc(c.featured_url) + '" target="_blank" rel="noopener" style="color:var(--accent-d,#4b7a00);font-weight:600">' + esc(c.featured_text || c.featured_url) + '</a>'; m.style.display = 'block'; }
  if (has('setOpenAdGap')) { try { N.setOpenAdGap(parseInt(c.open_ad_gap || '10', 10) || 0); } catch (e) {} }
  if (has('setOpenAd')) { try { N.setOpenAd(c.open_ad_on !== '0'); } catch (e) {} }
  if (has('setExo')) { try { N.setExo(c.exo_bar_on !== '0', c.exo_every === '0' ? 0 : (parseInt(c.exo_every || '3', 10) || 3)); } catch (e) {} }
  if (c.footer_text) $('ftxt').innerHTML = esc(c.footer_text) + '<br>المؤسس: <a href="/">farloko</a>';
  if (!ls('dn_mode_set', '') && c.default_mode === 'audio') { mode = 'audio'; refresh(); }
  if (!ls('dn_q_set', '') && c.default_quality) { quality = c.default_quality; refresh(); }
  if (N && c.min_app_version && vless(APPV, c.min_app_version)) {
    const b = $('banner'); b.textContent = c.update_msg || 'فيه نسخة جديدة من التطبيق، حدّثه من الإعدادات'; b.style.display = 'block';
  }
  if (has('setAdsV2')) { try { N.setAdsV2(c.ads_on === '1', c.startio_app_id || '', c.banner_on !== '0', c.ads_test === '1', parseInt(c.interstitial_every || '3', 10) || 3); } catch (e) {} }
  if (has('adStatus') && c.ads_on === '1') { setTimeout(() => { try { track('ad', { err: N.adStatus() }); } catch (e) {} }, 25000); }
}).catch(() => {});
const cfgReady = Promise.race([cfgP, new Promise(r => setTimeout(r, 3000))]);
function showNotice(d){
  ovOpen(d.title, '<div class="txt" style="white-space:pre-wrap">' + esc(d.body) + '</div>' + (d.link ? '<button class="btn p" id="ntGo">' + (d.kind === 'update' ? 'حدّث دلوقتي' : 'فتح') + '</button>' : ''));
  const g = $('ntGo'); if (g) g.onclick = () => { feat('notice_click'); ovClose(); try { if (has('openExternal')) N.openExternal(d.link); else window.open(d.link, '_blank'); } catch (e) {} };
}
function checkNotice(){
  if (!N) return;
  fetch('/api/notice?iid=' + encodeURIComponent(IID) + '&v=' + encodeURIComponent(APPV) + '&after=' + encodeURIComponent(ls('dn_notice', '0')) + '&via=app').then(r => r.json()).then(d => { if (!d || !d.id) return; lset('dn_notice', String(d.id)); showNotice(d); }).catch(() => {});
}
if (N && has('setNoticeCtx')) { try { N.setNoticeCtx(IID); } catch (e) {} }
setTimeout(checkNotice, 3500);
function feat(n){ track('feat', { host: n }); }

track('open');

/* ---------- state + chips ---------- */
function refresh(){
  $('segV').classList.toggle('on', mode !== 'audio'); $('segA').classList.toggle('on', mode === 'audio');
  $('cQ').textContent = 'الجودة: ' + quality + 'p';
  $('cF').textContent = 'الصيغة: ' + (mode === 'audio' ? 'MP3' : 'MP4');
  $('cA').classList.toggle('on', mode === 'audio');
  $('cQ').style.opacity = mode === 'audio' ? .4 : 1;
  try { goLbl(); } catch (e) {}
  $('sQ').textContent = quality + 'p';
  $('sA').textContent = mode === 'audio' ? 'شغّال' : 'إيقاف';
  $('sA').classList.toggle('on', mode === 'audio');
  $('ver').textContent = N ? ('v' + (APPV || '1') + (APP ? '' : ' (حدّث التطبيق)')) : 'المتصفح';
  $('tgA').classList.toggle('on', mode === 'audio'); $('tgA').setAttribute('aria-checked', mode === 'audio' ? 'true' : 'false');
  try { const d = $('dialB').textContent; $('dialV').textContent = d; } catch (e) {}
  $('apk').style.display = N ? 'none' : 'flex';
}
function setMode(m){ $('segV').classList.toggle('on', m !== 'audio'); $('segA').classList.toggle('on', m === 'audio'); mode = m; lset('dn_mode', m); lset('dn_mode_set', '1'); refresh(); }
function setQ(q){ quality = q; lset('dn_q', q); lset('dn_q_set', '1'); refresh(); }
function openSheet(title, opts, cur, cb){
  const sh = $('sheet');
  sh.innerHTML = '<div class="sht">' + esc(title) + '</div>' +
    opts.map(o => '<button class="opt' + (o[0] === cur ? ' on' : '') + '" data-v="' + esc(o[0]) + '"><span>' + esc(o[1]) + '</span><span>' + (o[0] === cur ? '✓' : '') + '</span></button>').join('');
  sh.querySelectorAll('.opt').forEach(b => b.onclick = () => { cb(b.dataset.v); closeSheet(); });
  $('sbg').classList.add('on'); sh.classList.add('on');
}
function closeSheet(){ $('sbg').classList.remove('on'); $('sheet').classList.remove('on'); }
$('sbg').onclick = closeSheet;
const QOPTS = [['2160','2160p (4K)'],['1440','1440p'],['1080','1080p (Full HD)'],['720','720p (HD)'],['480','480p'],['360','360p']];
$('cQ').onclick = () => { if (mode === 'audio') return; openSheet('الجودة', QOPTS, quality, setQ); };
$('sQb').onclick = () => openSheet('الجودة الافتراضية', QOPTS, quality, setQ);
$('cF').onclick = () => openSheet('الصيغة', [['video','MP4 (فيديو)'],['audio','MP3 (صوت فقط)']], mode, setMode);
$('cA').onclick = () => setMode(mode === 'audio' ? 'video' : 'audio');
$('segV').onclick = () => setMode('video');
$('segA').onclick = () => setMode('audio');
$('moreQ').onclick = () => openSheet('الجودة', QOPTS, quality, setQ);
$('histBtn').onclick = () => show('dl');
$('sA').onclick = () => setMode(mode === 'audio' ? 'video' : 'audio');
refresh();


/* ---------- translation ---------- */
const TRL = [['ar','العربية'],['en','English'],['fr','Français'],['es','Español'],['de','Deutsch'],['tr','Türkçe'],['ru','Русский'],['it','Italiano'],['pt','Português'],['hi','हिन्दी'],['ur','اردو'],['fa','فارسی'],['zh','中文'],['ja','日本語'],['ko','한국어'],['id','Indonesia'],['nl','Nederlands'],['pl','Polski'],['uk','Українська'],['bn','বাংলা'],['he','עברית'],['el','Ελληνικά'],['sv','Svenska'],['vi','Tiếng Việt'],['th','ไทย']];
let trSrc = 'auto', trTgt = '', trBusy = false;
function trName(c){ const f = TRL.find(x => x[0] === c); return f ? f[1] : c; }
function trDetect(t){
  const R = { ar: [1536,1791], ru: [1024,1279], hi: [2304,2431], zh: [19968,40959], ja: [12352,12543], ko: [44032,55215], he: [1424,1535], el: [880,1023], th: [3584,3711], bn: [2432,2559] };
  const m = {}; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); for (const k in R) if (c >= R[k][0] && c <= R[k][1]) m[k] = (m[k] || 0) + 1; }
  let best = 'en', n = 0; for (const k in m) if (m[k] > n) { n = m[k]; best = k; }
  return best;
}
function trOpenPick(kind){
  const opts = kind === 'src' ? [['auto','تلقائي']].concat(TRL) : TRL;
  openSheet(kind === 'src' ? 'اللغة الأصلية' : 'ترجم إلى', opts, kind === 'src' ? trSrc : trTgt, v => { if (kind === 'src') trSrc = v; else trTgt = v; trLabels(); });
}
function trLabels(){ $('trSrc').lastChild.textContent = (trSrc === 'auto' ? 'تلقائي' : trName(trSrc)); $('trTgt').lastChild.textContent = (trTgt ? trName(trTgt) : 'اختار اللغة'); }
function trChunks(t){
  const parts = []; let cur = '';
  for (let i = 0; i < t.length; i++) { const c = t[i]; cur += c; if ('.!?؟۔'.indexOf(c) >= 0 || c === String.fromCharCode(10)) { parts.push(cur); cur = ''; } }
  if (cur) parts.push(cur);
  const out = []; let acc = '';
  parts.forEach(s => { if ((acc + s).length > 350 && acc) { out.push(acc); acc = s; } else acc += s; });
  if (acc) out.push(acc);
  const res = []; out.forEach(x => { while (x.length > 450) { res.push(x.slice(0, 450)); x = x.slice(450); } if (x.trim()) res.push(x); });
  return res;
}
async function trRun(){
  if (trBusy) return;
  const text = $('trIn').value.trim();
  if (!text) { toast('اكتب النص الأول'); return; }
  if (!trTgt) { toast('اختار اللغة المطلوبة'); trOpenPick('tgt'); return; }
  const src = trSrc === 'auto' ? trDetect(text) : trSrc;
  if (src === trTgt) { toast('النص بالفعل بنفس اللغة'); return; }
  const parts = trChunks(text).slice(0, 40);
  trBusy = true; const g = $('trGo'); g.disabled = true; g.textContent = 'بنترجم...';
  const outs = [];
  try {
    for (let i = 0; i < parts.length; i++) {
      g.textContent = 'بنترجم ' + (i + 1) + '/' + parts.length;
      const r = await (await fetch('/api/translate', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ text: parts[i], source: src, target: trTgt }) })).json();
      if (!r.ok) throw new Error(r.message || 'فشلت الترجمة');
      outs.push(r.text);
    }
    const res = outs.join(' ');
    $('trOut').style.display = 'block'; $('trOut').textContent = res; $('trAct').style.display = 'flex';
    $('trCp').onclick = () => copyTxt(res);
    $('trSh').onclick = () => { try { if (has('shareText')) N.shareText(res); else copyTxt(res); } catch (e) { copyTxt(res); } };
    feat('translate');
  } catch (e) { toast(String(e.message || 'فشلت الترجمة').slice(0, 80)); }
  trBusy = false; g.disabled = false; g.textContent = 'ترجم';
}
$('trBtn').onclick = () => show('tools_tr');
$('trSrc').onclick = () => trOpenPick('src');
$('trTgt').onclick = () => trOpenPick('tgt');
$('trGo').onclick = trRun;
$('trBack').onclick = () => show('tools');
if (has('pickTranscribe')) { $('trFile').style.display = 'block'; $('trFile').onclick = () => { window.__trAfterTx = true; txStart('pick'); }; }
trLabels();
/* ---------- quick tools (client-side only) ---------- */
(function(){
var TKS=[
{id:'lc',t:'منظف الروابط',s:'شيل كود التتبع من أي لينك',ic:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'},
{id:'th',t:'صورة اليوتيوب',s:'هات غلاف أي فيديو بجودة عالية',ic:'M3 5h18v14H3zM3 15l5-5 4 4 3-3 6 6'},
{id:'qr',t:'مولّد QR',s:'حوّل لينك أو نص لكود QR',ic:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20v1'},
{id:'cp',t:'سجل النسخ',s:'احفظ لينكات ونصوص وارجعلها',ic:'M9 4h6l1 2h3v14H5V6h3zM9 11h6M9 15h6'},
{id:'sp',t:'سرعة النت',s:'قيس سرعة التحميل الحقيقية',ic:'M4 16a8 8 0 1 1 16 0M12 16l4-5'}
];
var CLEAN_EXACT={fbclid:1,gclid:1,dclid:1,msclkid:1,igshid:1,igsh:1,si:1,feature:1,pp:1,ref:1,ref_src:1,ref_url:1,mc_cid:1,mc_eid:1,yclid:1,_ga:1,share_id:1,sharer_id:1,is_from_webapp:1,sender_device:1,web_id:1,xmt:1,trk:1,trkcampaign:1,wt_mc:1,spm:1,vn:1,fb_source:1,mibextid:1};
function cleanLink(raw){
 var s=String(raw||'').trim();var m=s.indexOf('http');if(m<0)return null;s=s.slice(m).split(' ')[0].split(String.fromCharCode(10))[0];
 var u;try{u=new URL(s)}catch(e){return null}
 var del=[];u.searchParams.forEach(function(v,k){var kl=k.toLowerCase();if(kl.indexOf('utm_')===0||kl.indexOf('pk_')===0||CLEAN_EXACT[kl])del.push(k)});
 del.forEach(function(k){u.searchParams.delete(k)});
 var host=u.hostname.replace('www.','');
 if(host==='youtube.com'||host==='m.youtube.com'||host==='youtu.be'){u.searchParams.delete('si');u.searchParams.delete('feature')}
 return {url:u.toString(),removed:del.length}}
function ytId(raw){var s=String(raw||'').trim();var m=s.indexOf('http');if(m>=0)s=s.slice(m).split(' ')[0];var u;try{u=new URL(s)}catch(e){return ''}
 var h=u.hostname.replace('www.','').replace('m.','');var id='';
 if(h==='youtu.be')id=u.pathname.split('/')[1]||'';
 else if(h==='youtube.com'||h==='music.youtube.com'){id=u.searchParams.get('v')||'';if(!id){var p=u.pathname.split('/');if(['shorts','embed','live','v'].indexOf(p[1])>=0)id=p[2]||''}}
 return /^[A-Za-z0-9_-]{11}$/.test(id)?id:''}
function esc2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function copy(t,msg){try{navigator.clipboard.writeText(t).then(function(){toast(msg||'اتنسخ')},function(){toast('النسخ مش متاح هنا')})}catch(e){toast('النسخ مش متاح هنا')}}
function pasteInto(id,cb){try{navigator.clipboard.readText().then(function(t){if(t){$(id).value=t.trim();if(cb)cb()}else toast('الحافظة فاضية')},function(){$(id).focus();toast('الصق بإيدك: التطبيق مش واخد إذن الحافظة')})}catch(e){$(id).focus()}}
var P={};
P.lc=function(b){b.innerHTML='<div class="lbl" style="margin:0 4px 10px">الصق لينك فيه حاجات زي utm و fbclid و igsh و si وهنشيلها. مفيش أي اتصال بالنت.</div><textarea id="lcIn" class="fld" rows="3" placeholder="الصق اللينك هنا" dir="ltr"></textarea><div class="chips" style="margin:10px 0"><button class="chip" id="lcP">لصق</button></div><div id="lcOut"></div>';
 function run(){var r=cleanLink($('lcIn').value);if(!$('lcIn').value.trim()){$('lcOut').innerHTML='';return}
  if(!r){$('lcOut').innerHTML='<div class="lbl">ده مش لينك صالح (لازم يبدأ بـ http)</div>';return}
  $('lcOut').innerHTML='<div class="fld" dir="ltr" style="word-break:break-all;min-height:0">'+esc2(r.url)+'</div><div class="lbl" style="margin:8px 4px">اتشال '+r.removed+' كود تتبع</div><button class="go" id="lcCp"><span>نسخ اللينك النضيف</span></button><button class="chip" id="lcUse" style="margin-top:10px;width:100%">حطه في خانة التحميل</button>';
  $('lcCp').onclick=function(){copy(r.url,'اتنسخ اللينك النضيف')};
  $('lcUse').onclick=function(){show('home');try{$('u').value=r.url;$('u').focus();pvCheck()}catch(e){}}}
 $('lcIn').oninput=run;$('lcP').onclick=function(){pasteInto('lcIn',run)}};
P.th=function(b){b.innerHTML='<div class="lbl" style="margin:0 4px 10px">الصق لينك فيديو يوتيوب، هيطلعلك الغلاف. بيتحمّل من سيرفر يوتيوب مباشرة.</div><textarea id="thIn" class="fld" rows="2" placeholder="لينك يوتيوب" dir="ltr"></textarea><div class="chips" style="margin:10px 0"><button class="chip" id="thP">لصق</button></div><div id="thOut"></div>';
 function run(){var id=ytId($('thIn').value);if(!$('thIn').value.trim()){$('thOut').innerHTML='';return}
  if(!id){$('thOut').innerHTML='<div class="lbl">مش لاقي فيديو يوتيوب في اللينك ده</div>';return}
  var hi='https://i.ytimg.com/vi/'+id+'/maxresdefault.jpg',lo='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
  $('thOut').innerHTML='<img id="thImg" alt="" src="'+hi+'" style="width:100%;border-radius:16px;background:var(--pill);display:block"><div class="lbl" id="thQ" style="margin:8px 4px"></div><button class="go" id="thCp"><span>نسخ لينك الصورة</span></button><a class="chip" id="thOp" target="_blank" rel="noopener" style="margin-top:10px;width:100%;text-decoration:none">فتح الصورة</a>';
  var cur=hi;$('thImg').onload=function(){var w=$('thImg').naturalWidth;if(w<=120&&cur===hi){cur=lo;$('thImg').src=lo;return}$('thQ').textContent=w+'x'+$('thImg').naturalHeight};
  $('thImg').onerror=function(){if(cur===hi){cur=lo;$('thImg').src=lo}else $('thQ').textContent='الصورة ما نزلتش'};
  $('thCp').onclick=function(){copy(cur,'اتنسخ لينك الصورة')};$('thOp').href=hi}
 $('thIn').oninput=run;$('thP').onclick=function(){pasteInto('thIn',run)}};
var QRG=(function(){
var EPB=[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24],NB=[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10];
function rawCw(v){var r=(16*v+128)*v+64;if(v>=2){var n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r>>3}
function gfMul(x,y){var z=0;for(var i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&255}
function rsDiv(deg){var r=[];for(var i=0;i<deg-1;i++)r.push(0);r.push(1);var root=1;for(var i=0;i<deg;i++){for(var j=0;j<r.length;j++){r[j]=gfMul(r[j],root);if(j+1<r.length)r[j]^=r[j+1]}root=gfMul(root,2)}return r}
function rsRem(data,div){var r=div.map(function(){return 0});data.forEach(function(b){var f=b^r.shift();r.push(0);div.forEach(function(c,i){r[i]^=gfMul(c,f)})});return r}
function enc(text){
 var b=[];var u=unescape(encodeURIComponent(text));for(var i=0;i<u.length;i++)b.push(u.charCodeAt(i));
 var v=1;for(;v<=15;v++){var cap=rawCw(v)-EPB[v]*NB[v];var cc=v<10?8:16;if(4+cc+b.length*8<=cap*8)break}
 if(v>15)return null;
 var bits=[];function put(val,len){for(var i=len-1;i>=0;i--)bits.push((val>>>i)&1)}
 put(4,4);put(b.length,v<10?8:16);b.forEach(function(x){put(x,8)});
 var cap8=(rawCw(v)-EPB[v]*NB[v])*8;put(0,Math.min(4,cap8-bits.length));put(0,(8-bits.length%8)%8);
 for(var p=0xEC;bits.length<cap8;p^=0xEC^0x11)put(p,8);
 var data=[];for(var i=0;i<bits.length;i+=8){var x=0;for(var j=0;j<8;j++)x=(x<<1)|bits[i+j];data.push(x)}
 var nb=NB[v],eb=EPB[v],raw=rawCw(v),ns=nb-raw%nb,sl=Math.floor(raw/nb),div=rsDiv(eb),blocks=[],k=0;
 for(var i=0;i<nb;i++){var dl=sl-eb+(i<ns?0:1);var d=data.slice(k,k+dl);k+=dl;var e=rsRem(d,div);if(i<ns)d.push(0);blocks.push(d.concat(e))}
 var res=[];for(var i=0;i<blocks[0].length;i++)blocks.forEach(function(bl,j){if(i!==sl-eb||j>=ns)res.push(bl[i])});
 return {v:v,cw:res}}
function build(text){
 var e=enc(text);if(!e)return null;var v=e.v,s=v*4+17,M=[],F=[];
 for(var i=0;i<s;i++){M.push([]);F.push([]);for(var j=0;j<s;j++){M[i].push(false);F[i].push(false)}}
 function set(x,y,d){M[y][x]=d;F[y][x]=true}
 for(var i=0;i<s;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 function finder(cx,cy){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;if(x>=0&&x<s&&y>=0&&y<s)set(x,y,d!==2&&d!==4)}}
 finder(3,3);finder(s-4,3);finder(3,s-4);
 var n=v===1?0:Math.floor(v/7)+2,pos=[];if(n>0){var st=v===32?26:Math.ceil((v*4+4)/(n*2-2))*2;pos=[6];for(var i=n-2,p=s-7;i>=0;i--,p-=st)pos.splice(1,0,p)}
 for(var a=0;a<pos.length;a++)for(var b=0;b<pos.length;b++){if((a===0&&b===0)||(a===0&&b===pos.length-1)||(a===pos.length-1&&b===0))continue;for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)set(pos[a]+dx,pos[b]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
 function fmt(mask){var d=(0<<3)|mask;var r=d;for(var i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);var bits=((d<<10)|r)^0x5412;
  function g(i){return ((bits>>>i)&1)!==0}
  for(var i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(var i=9;i<15;i++)set(14-i,8,g(i));
  for(var i=0;i<8;i++)set(s-1-i,8,g(i));for(var i=8;i<15;i++)set(8,s-15+i,g(i));set(8,s-8,true)}
 fmt(0);
 if(v>=7){var r=v;for(var i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);var bits=(v<<12)|r;for(var i=0;i<18;i++){var bt=((bits>>>i)&1)!==0,a=s-11+i%3,b=Math.floor(i/3);set(a,b,bt);set(b,a,bt)}}
 var cw=e.cw,i=0;
 for(var right=s-1;right>=1;right-=2){if(right===6)right=5;for(var vert=0;vert<s;vert++)for(var j=0;j<2;j++){var x=right-j,up=((right+1)&2)===0,y=up?s-1-vert:vert;if(!F[y][x]&&i<cw.length*8){M[y][x]=((cw[i>>>3]>>>(7-(i&7)))&1)!==0;i++}}}
 var best=null,bp=1e9;
 for(var mask=0;mask<8;mask++){
  var C=M.map(function(r){return r.slice()});
  for(var y=0;y<s;y++)for(var x=0;x<s;x++){if(F[y][x])continue;var inv;switch(mask){case 0:inv=(x+y)%2===0;break;case 1:inv=y%2===0;break;case 2:inv=x%3===0;break;case 3:inv=(x+y)%3===0;break;case 4:inv=(Math.floor(x/3)+Math.floor(y/2))%2===0;break;case 5:inv=x*y%2+x*y%3===0;break;case 6:inv=(x*y%2+x*y%3)%2===0;break;default:inv=((x+y)%2+x*y%3)%2===0}if(inv)C[y][x]=!C[y][x]}
  var M0=M,F0=F;M=C;fmt(mask);var pen=0;
  for(var y=0;y<s;y++){var run=1;for(var x=1;x<s;x++){if(M[y][x]===M[y][x-1]){run++;if(run===5)pen+=3;else if(run>5)pen++}else run=1}}
  for(var x=0;x<s;x++){var run=1;for(var y=1;y<s;y++){if(M[y][x]===M[y-1][x]){run++;if(run===5)pen+=3;else if(run>5)pen++}else run=1}}
  for(var y=0;y<s-1;y++)for(var x=0;x<s-1;x++){if(M[y][x]===M[y][x+1]&&M[y][x]===M[y+1][x]&&M[y][x]===M[y+1][x+1])pen+=3}
  var dark=0;for(var y=0;y<s;y++)for(var x=0;x<s;x++)if(M[y][x])dark++;pen+=Math.floor(Math.abs(dark*20-s*s*10)/(s*s))*10;
  if(pen<bp){bp=pen;best=M.map(function(r){return r.slice()})}M=M0;
 }
 return best}
return {build:build}})();
P.qr=function(b){b.innerHTML='<div class="lbl" style="margin:0 4px 10px">اكتب لينك أو نص (لحد حوالي 300 حرف). الكود بيتعمل على جهازك بدون نت.</div><textarea id="qrIn" class="fld" rows="3" placeholder="النص أو اللينك" dir="ltr"></textarea><div class="chips" style="margin:10px 0"><button class="chip" id="qrP">لصق</button></div><div id="qrOut" style="text-align:center"></div>';
 function run(){var t=$('qrIn').value.trim();if(!t){$('qrOut').innerHTML='';return}
  var m=QRG.build(t);if(!m){$('qrOut').innerHTML='<div class="lbl">النص طويل أوي. قصّره.</div>';return}
  var n=m.length,sc=Math.max(3,Math.floor(300/(n+8))),sz=(n+8)*sc;
  $('qrOut').innerHTML='<canvas id="qrC" width="'+sz+'" height="'+sz+'" style="width:min(100%,320px);height:auto;border-radius:12px;background:#fff"></canvas><button class="go" id="qrSv" style="margin-top:12px"><span>حفظ / مشاركة الصورة</span></button>';
  var c=$('qrC').getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,sz,sz);c.fillStyle='#000';
  for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(m[y][x])c.fillRect((x+4)*sc,(y+4)*sc,sc,sc);
  $('qrSv').onclick=function(){$('qrC').toBlob(function(bl){if(!bl){toast('فشل عمل الصورة');return}
   var f;try{f=new File([bl],'qr.png',{type:'image/png'})}catch(e){f=null}
   if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){})}
   else{var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='qr.png';document.body.appendChild(a);a.click();a.remove();toast('لو الصورة ما اتحفظتش، اضغط مطوّلاً على الكود')}},'image/png')}}
 $('qrIn').oninput=run;$('qrP').onclick=function(){pasteInto('qrIn',run)}};
P.cp=function(b){
 function ld(){try{return JSON.parse(localStorage.getItem('dn_clips')||'[]')}catch(e){return []}}
 function sv(a){try{localStorage.setItem('dn_clips',JSON.stringify(a.slice(0,40)))}catch(e){}}
 b.innerHTML='<div class="lbl" style="margin:0 4px 10px">بيتحفظ على تليفونك بس، ومبيتبعتش لأي حد. اضغط على أي عنصر ينسخ.</div><textarea id="cpIn" class="fld" rows="2" placeholder="اكتب أو الصق حاجة تحفظها"></textarea><div class="chips" style="margin:10px 0"><button class="chip" id="cpP">لصق</button><button class="chip on" id="cpA">حفظ</button><button class="chip" id="cpX">مسح الكل</button></div><div class="sg" id="cpL"></div>';
 function draw(){var a=ld();$('cpL').innerHTML=a.length?a.map(function(x,i){return '<div class="tl" style="min-height:56px"><button class="tx" data-i="'+i+'" style="text-align:start;color:var(--txt);word-break:break-word;font-size:14px">'+esc2(x.length>140?x.slice(0,140)+'...':x)+'</button><button class="chip" data-d="'+i+'" style="height:32px;padding:0 12px" aria-label="حذف">&#10005;</button></div>'}).join(''):'<div class="lbl" style="padding:16px;text-align:center">لسه مفيش حاجة محفوظة</div>';
  $('cpL').querySelectorAll('[data-i]').forEach(function(e){e.onclick=function(){copy(ld()[+e.dataset.i],'اتنسخ')}});
  $('cpL').querySelectorAll('[data-d]').forEach(function(e){e.onclick=function(){var a=ld();a.splice(+e.dataset.d,1);sv(a);draw()}})}
 $('cpA').onclick=function(){var t=$('cpIn').value.trim();if(!t)return;var a=ld().filter(function(x){return x!==t});a.unshift(t.slice(0,2000));sv(a);$('cpIn').value='';draw()};
 $('cpP').onclick=function(){pasteInto('cpIn')};
 $('cpX').onclick=function(){if(!ld().length)return;sv([]);draw()};draw()};
P.sp=function(b){b.innerHTML='<div class="lbl" style="margin:0 4px 10px">بينزّل ملف تجربة حوالي 8 ميجا من سيرفرات Cloudflare ويحسب السرعة. هيستهلك من الباقة.</div><div class="sg" style="padding:20px;text-align:center"><div id="spN" style="font-size:44px;font-weight:700;color:var(--acc)">--</div><div class="lbl">ميجابت في الثانية (تحميل)</div><div class="lbl" id="spP" style="margin-top:8px"></div></div><button class="go" id="spG" style="margin-top:14px"><span>ابدأ القياس</span></button>';
 var busy=false;
 $('spG').onclick=async function(){if(busy)return;busy=true;$('spG').disabled=true;$('spN').textContent='...';$('spP').textContent='';
  try{var t0=performance.now();await fetch('https://speed.cloudflare.com/__down?bytes=1000&r='+Date.now(),{cache:'no-store'});var png=Math.round(performance.now()-t0);
   var s=performance.now(),got=0,r=await fetch('https://speed.cloudflare.com/__down?bytes=8000000&r='+Date.now(),{cache:'no-store'}),rd=r.body.getReader();
   for(;;){var x=await rd.read();if(x.done)break;got+=x.value.length;var e=(performance.now()-s)/1000;if(e>0.3)$('spN').textContent=(got*8/1e6/e).toFixed(1)}
   var el=(performance.now()-s)/1000;$('spN').textContent=(got*8/1e6/el).toFixed(1);$('spP').textContent='زمن الاستجابة حوالي '+png+' مللي ثانية، نزل '+(got/1e6).toFixed(1)+' ميجا في '+el.toFixed(1)+' ثانية'}
  catch(e){$('spN').textContent='--';$('spP').textContent='القياس فشل. اتأكد من النت وجرب تاني.'}
  busy=false;$('spG').disabled=false;$('spG').firstChild.textContent='قيس تاني'};};
function open_(id){var t=TKS.filter(function(x){return x.id===id})[0];$('tkT').textContent=t.t;var b=$('tkB');b.innerHTML='';P[id](b);show('tools_tk')}
function draw(){var g=$('tkg');if(!g)return;g.innerHTML=TKS.map(function(t){return '<button class="tk" data-id="'+t.id+'"><span class="ti"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+t.ic+'"/></svg></span><b>'+t.t+'</b><small>'+t.s+'</small></button>'}).join('');
 g.querySelectorAll('.tk').forEach(function(b){b.onclick=function(){open_(b.dataset.id)}})}
$('tkBack').onclick=function(){show('tools_ft')};$('ftBack').onclick=function(){show('tools')};$('ftBtn').onclick=function(){show('tools_ft')};draw();
})();

/* ---------- navigation ---------- */
let tab = 'home', filt = 'all', curJob = null;
function show(t){
  tab = t;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('on'));
  $('v-' + (t === 'det' ? 'det' : t === 'tools_tr' ? 'tr' : t === 'tools_tk' ? 'tk' : t === 'tools_ft' ? 'ft' : t)).classList.add('on');
  document.querySelectorAll('.nav button').forEach(b => b.classList.toggle('on', b.dataset.t === (t === 'det' ? 'dl' : t === 'tools_tr' || t === 'tools_tk' || t === 'tools_ft' ? 'tools' : (t === 'priv' || t === 'rights') ? 'set' : t)));
  $('app').classList.toggle('nonav', t === 'priv' || t === 'rights');
  if (t === 'dl') { libLoad(); renderList(); }
  try { feat('tab_' + t); } catch (e) {}
  try { if (has('adSlot')) N.adSlot(CFG.slot2_on !== '0' && (t === 'dl' || t === 'tools' || t === 'tools_tr' || t === 'tools_tk' || t === 'tools_ft')); } catch (e) {}
  if (t === 'home') renderRecent();
}
document.querySelectorAll('.nav button').forEach(b => b.onclick = () => show(b.dataset.t));


const SHARE_URL = 'https://getdown.pages.dev';
function shareText() { const nl = String.fromCharCode(10); return 'حمّل أي فيديو أو صوت من يوتيوب وتيك توك وانستجرام وفيسبوك وأي موقع، مجانًا وبضغطة واحدة 🔥' + nl + 'تطبيق Down، الصق الرابط وخلاص ⬇️' + nl + SHARE_URL; }
function shareApp() {
  const t = shareText();
  try { if (has('shareText')) { N.shareText(t); return; } } catch (e) {}
  try { if (navigator.share) { navigator.share({ text: t }); return; } } catch (e) {}
  try { navigator.clipboard.writeText(t); toast('اتنسخ لينك المشاركة'); } catch (e) {}
  track('share', {});
}
$('shareHome').onclick = shareApp; $('shareSet').onclick = shareApp; $('shareBarBtn').onclick = () => { $('shareBar').style.display = 'none'; shareApp(); };
let shareShown = 0;
function offerShare() { if (shareShown >= 2) return; shareShown++; const b = $('shareBar'); b.style.display = 'flex'; setTimeout(() => { b.style.display = 'none'; }, 9000); }
const FCH = { all: 'fAll', act: 'fAct', done: 'fDone', video: 'fVid', audio: 'fAud' };
function setFilt(f){ filt = f; Object.keys(FCH).forEach(k => $(FCH[k]).classList.toggle('on', k === f)); if (f === 'video' || f === 'audio' || f === 'all') { if (f !== 'all') feat('lib_' + f); libLoad(); } renderList(); }
Object.keys(FCH).forEach(k => { $(FCH[k]).onclick = () => setFilt(k); });
let LIB = [], libSort = 'new', libLoaded = 0;
function libOn(){ return has('libList') && has('playList') && CFG.lib_on !== '0'; }
function libLoad(){ if (!libOn()) return; try { N.libList(); } catch (e) {} }
window.__nzLib = (arr) => { LIB = arr || []; libLoaded = Date.now(); if (tab === 'dl') renderList(); };
window.__nzLibTh = (uri, d) => { document.querySelectorAll('.lrow').forEach(r => { if (r.dataset.u === uri) { const t = r.querySelector('.lth'); t.style.backgroundImage = 'url(' + d + ')'; t.textContent = ''; } }); };
function fmtSize(b){ if (!b) return ''; return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.round(b / 1024) + ' KB'; }
let libView = [];
const IC_SH = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"></path></svg>';
const IC_DEL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"></path></svg>';
const IC_X = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';
const IC_ERR = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6" fill="#F5F5F5"></rect><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#0B0B0B" stroke-width="2.5" stroke-linecap="round"></path></svg>';
function libRowHtml(x, i){
  const th = x.kind === 'video' ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A3A3A3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 9.5v5l4-2.5z"></path></svg>' : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A3A3A3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l11-2v12"></path><circle cx="6.5" cy="18" r="2.5"></circle><circle cx="17.5" cy="16" r="2.5"></circle></svg>';
  const meta = [fmtDur(x.dur), x.size ? iso(fmtSize(x.size)) : '', x.kind === 'video' ? 'فيديو' : 'صوت'].filter(Boolean).join(' · ');
  return '<div class="lr lrow" data-i="' + i + '" data-u="' + esc(x.uri) + '"><span class="lth">' + th + '</span><span class="lm"><span class="lt2">' + esc(bidi(x.name)) + '</span><span class="ls">' + meta + '</span></span><span class="la"><button class="ib lsh" aria-label="مشاركة">' + IC_SH + '</button><button class="ib ldel" aria-label="مسح">' + IC_DEL + '</button></span></div>';
}
function jobRowHtml(j){
  const run = j.state === 'active' || j.state === 'queued', err = j.state === 'err' || j.state === 'cancelled';
  const th = j.thumb ? ' style="background-image:url(' + esc(j.thumb) + ')"' : '';
  let mid = '<span class="lt2">' + esc(bidi(j.title || j.host || 'ملف')) + '</span>';
  if (run) mid += '<span class="pb' + (j.pct > 0 ? '' : ' ind') + '"><i style="width:' + (j.pct || 0) + '%"></i></span><span class="ls">' + esc(statusText(j)) + '</span>';
  else if (err) mid += '<span class="pb dash"><i></i></span><span class="ls er">' + IC_ERR + esc(statusText(j)) + '</span>';
  else mid += '<span class="ls">' + esc(statusText(j)) + '</span>';
  const act = run ? '<button class="ib" data-x="' + j.id + '" aria-label="إلغاء">' + IC_X + '</button>' : (err ? '<button class="rt" data-r="' + j.id + '">إعادة</button>' : '<span style="width:40px"></span>');
  return '<div class="lr' + (err ? ' fail' : '') + (j.state === 'done' ? ' tap' : '') + '" data-id="' + j.id + '"><span class="lth"' + th + '>' + (j.thumb ? '' : (j.mode === 'audio' ? '♪' : '▶')) + '</span><span class="lm">' + mid + '</span><span class="la">' + act + '</span></div>';
}
function bindLib(L, a){
  L.querySelectorAll('.lrow').forEach(r => {
    const i = +r.dataset.i, x = a[i];
    r.onclick = () => libPlayAt(i);
    r.querySelector('.lsh').onclick = (e) => { e.stopPropagation(); try { N.shareFile(x.uri, x.mime); } catch (z) {} };
    r.querySelector('.ldel').onclick = (e) => { e.stopPropagation(); const d = e.currentTarget; if (!d.dataset.c) { d.dataset.c = '1'; d.classList.add('conf'); setTimeout(() => { d.dataset.c = ''; d.classList.remove('conf'); }, 3000); toast('اضغط تاني للمسح'); return; } { let ok = false; try { ok = N.deleteFile(x.uri); } catch (z) {} if (ok) { LIB = LIB.filter(y => y.uri !== x.uri); renderList(); toast('اتمسح'); } else toast('مقدرتش أمسحه'); } };
  });
  L.querySelectorAll('.lr[data-id]').forEach(r => { const j = findJob(r.dataset.id); if (j && j.state === 'done') r.onclick = () => openDetail(j.id); });
  L.querySelectorAll('[data-x]').forEach(b => b.onclick = (e) => { e.stopPropagation(); cancelJob(b.dataset.x); });
  L.querySelectorAll('[data-r]').forEach(b => b.onclick = (e) => { e.stopPropagation(); const j = findJob(b.dataset.r); if (!j || !j.url) return; $('u').value = j.url; mode = j.mode === 'audio' ? 'audio' : 'video'; refresh(); show('home'); pvCheck(); setTimeout(() => $('go').click(), 50); });
}
function renderLib(){ renderList(); }
function renderList(){
  const L = $('list'), q = ($('libQ').value || '').trim().toLowerCase();
  const libs = libOn();
  $('libCtl').style.display = (libs && (filt === 'video' || filt === 'audio') && LIB.length) ? 'flex' : 'none';
  $('offBar').style.display = navigator.onLine === false ? 'flex' : 'none';
  const mj = j => !q || (String(j.title || j.host || '')).toLowerCase().indexOf(q) >= 0;
  let jl = jobs.filter(mj), html = '';
  if (filt === 'video' || filt === 'audio') {
    if (!libs) { L.innerHTML = '<div class="empty">الميزة دي مش متاحة في النسخة دي</div>'; return; }
    let a = LIB.filter(x => x.kind === filt && (!q || (x.name || '').toLowerCase().indexOf(q) >= 0));
    if (libSort === 'name') a.sort((x, y) => (x.name || '').localeCompare(y.name || '')); else if (libSort === 'size') a.sort((x, y) => (y.size || 0) - (x.size || 0)); else a.sort((x, y) => (y.added || 0) - (x.added || 0));
    libView = a; $('libSort').textContent = libSort === 'name' ? 'الاسم' : libSort === 'size' ? 'الحجم' : 'الأحدث';
    if (!a.length) { L.innerHTML = '<div class="empty">' + (libLoaded ? 'مفيش ملفات هنا لسه' : 'بحمّل الملفات...') + '</div>'; return; }
    L.innerHTML = a.map(libRowHtml).join(''); bindLib(L, a); return;
  }
  const act = jl.filter(j => j.state === 'active' || j.state === 'queued' || j.state === 'err');
  html += act.map(jobRowHtml).join('');
  let a = [];
  if (libs) { a = LIB.filter(x => !q || (x.name || '').toLowerCase().indexOf(q) >= 0).sort((x, y) => (y.added || 0) - (x.added || 0)); libView = a; html += a.map(libRowHtml).join(''); }
  else html += jl.filter(j => j.state === 'done').map(jobRowHtml).join('');
  L.innerHTML = html || '<div class="empty">' + (libs && !libLoaded ? 'بحمّل الملفات...' : 'مفيش حاجة هنا لسه') + '</div>';
  bindLib(L, a);
}
function libPlayAt(i){ const c = libView[i]; if (!c) return; const sub = libView.filter(x => x.kind === c.kind); const q = sub.map(x => ({ uri: x.uri, title: x.name })); const idx = sub.indexOf(c); feat('play_' + c.kind); try { N.playList(JSON.stringify(q), idx, c.kind === 'audio'); } catch (e) { try { N.play(c.uri, c.mime, c.name); } catch (z) { toast('تعذّر التشغيل'); } } }
$('libQ').oninput = () => renderLib();
$('libPlay').onclick = () => libPlayAt(0);
$('libShuf').onclick = () => { if (!libView.length) return; const q = libView.slice(); for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; } feat('shuffle'); try { N.playList(JSON.stringify(q.map(x => ({ uri: x.uri, title: x.name }))), 0, filt === 'audio'); } catch (e) {} };
$('libSort').onclick = () => { libSort = libSort === 'new' ? 'name' : libSort === 'name' ? 'size' : 'new'; renderLib(); };
window.nzBack = () => {
  if ($('sheet').classList.contains('on')) { closeSheet(); return true; }
  if (vOpen) { vClose(); return true; }
  if (tab === 'det') { show('dl'); return true; }
  if (tab === 'priv' || tab === 'rights') { show('set'); return true; }
  if (tab !== 'home') { show('home'); return true; }
  return false;
};

/* ---------- secret vault ---------- */
const V = window.NazlhaVault;
let vOpen = false, vQ = [];
function vj(s){ try { return JSON.parse(s); } catch (e) { return {}; } }
function vSize(b){ return b > 1073741824 ? (b / 1073741824).toFixed(1) + ' GB' : b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
const V_NOTE = 'الملفات اللي بتنقلها هنا بتتشاف جوه التطبيق بس. مش بتظهر في المعرض ولا في أي تطبيق تاني ولا في مدير الملفات. هي مخزّنة في مساحة التطبيق الخاصة ومحمية بالرقم السري، مش مشفّرة. لو مسحت التطبيق هتتمسح معاه، فرجّع اللي عايزه للجهاز الأول. ولو نسيت الرقم السري مفيش طريقة نرجّعه.';
function vShell(title, body){ ovOpen(title, body); $('ovX').onclick = vClose; }
function vClose(){ try { V.lock(); V.mode(false); } catch (e) {} vOpen = false; closeSheet(); ovClose(); }
function vaultStart(){
  if (!V) { toast('حدّث التطبيق الأول'); return; }
  if (CFG.vault_on === '0') { toast('الخزنة مقفولة مؤقتًا'); return; }
  vOpen = true; try { V.mode(true); } catch (e) {}
  const st = vj(V.state());
  if (!st.hasPin) vSetup(); else if (st.unlocked) vMain(); else vLock();
}
function vSetup(){
  vShell('الخزنة السرية', '<div class="doc"><p>اختار رقم سري من 4 لـ 8 أرقام. هتحتاجه كل مرة تفتح الخزنة.</p></div>' +
    '<input id="vp1" class="fld" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="الرقم السري">' +
    '<input id="vp2" class="fld" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="اكتبه تاني">' +
    '<div class="lbl" id="vMsg" style="color:var(--err,#FF8A8A);min-height:20px"></div>' +
    '<button class="go" id="vGo">إنشاء الخزنة</button>' +
    '<div class="lbl">' + esc(V_NOTE) + '</div>');
  $('vGo').onclick = () => {
    const a = $('vp1').value, b = $('vp2').value;
    if (!/^[0-9]{4,8}$/.test(a)) { $('vMsg').textContent = 'الرقم لازم يكون من 4 لـ 8 أرقام'; return; }
    if (a !== b) { $('vMsg').textContent = 'الرقمين مش زي بعض'; return; }
    const r = vj(V.setPin(a));
    if (r.ok) vMain(); else $('vMsg').textContent = 'تعذّر إنشاء الخزنة';
  };
}
function vLock(){
  vShell('الخزنة السرية', '<div class="doc"><p>اكتب الرقم السري عشان تفتح الخزنة.</p></div>' +
    '<input id="vp1" class="fld" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="الرقم السري">' +
    '<div class="lbl" id="vMsg" style="color:var(--err,#FF8A8A);min-height:20px"></div>' +
    '<button class="go" id="vGo">فتح</button>');
  const go = () => {
    const r = vj(V.verify($('vp1').value));
    if (r.ok) { vMain(); return; }
    $('vp1').value = '';
    if (r.wait > 0) $('vMsg').textContent = 'محاولات كتير غلط. استنى ' + r.wait + ' ثانية';
    else $('vMsg').textContent = 'الرقم غلط' + (typeof r.left === 'number' ? ' (فاضل ' + r.left + ' محاولات قبل الانتظار)' : '');
  };
  $('vGo').onclick = go;
  $('vp1').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
}
if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('/sw.js'); } catch (e) {} }
window.__vaultLock = () => { if (vOpen) { closeSheet(); vLock(); } };
function vMain(){
  const L = vj(V.list());
  if (!L.ok) { vLock(); return; }
  const items = (L.items || []).slice().sort((a, b) => b.added - a.added);
  let body = '<button class="go" id="vAdd">نقل صور وفيديوهات للخزنة</button>';
  if (!items.length) body += '<div class="lbl" style="text-align:center;margin:24px 0">الخزنة فاضية. اضغط على الزرار فوق واختار اللي عايز تخبّيه.</div>';
  else body += '<div class="lbl">' + items.length + ' ملف، ' + vSize(L.bytes || 0) + '</div><div class="vgrid" id="vGrid">' +
    items.map(x => '<button class="vc" data-id="' + esc(x.id) + '" aria-label="' + esc(x.name) + '"><img alt=""><span class="vk">' + (x.kind === 'video' ? '&#9654;' : '') + '</span><span class="vz">' + vSize(x.size) + '</span></button>').join('') + '</div>';
  body += '<div class="lbl">' + esc(V_NOTE) + '</div>' +
    '<div class="pills" style="display:flex;flex-wrap:wrap;gap:8px"><button class="chip" id="vCh">تغيير الرقم السري</button>' + (items.length ? '<button class="chip" id="vAll">رجّع الكل للجهاز</button>' : '') + '<button class="chip" id="vLk">قفل الخزنة</button></div>';
  vShell('الخزنة', body);
  $('vAdd').onclick = () => { try { V.add(); } catch (e) {} };
  $('vLk').onclick = () => { try { V.lock(); } catch (e) {} vLock(); };
  $('vCh').onclick = vChange;
  if ($('vAll')) $('vAll').onclick = () => vConfirm('هترجّع كل الملفات للجهاز (Pictures/Down و Movies/Down) وتتشال من الخزنة.', 'رجّع الكل', () => { vQ = items.map(x => x.id); vNext(); });
  const imgs = [].slice.call(document.querySelectorAll('#vGrid .vc'));
  imgs.forEach(b => b.onclick = () => vItem(items.find(x => x.id === b.dataset.id)));
  let k = 0;
  (function nxt(){ if (!vOpen || k >= imgs.length) return; const b = imgs[k++]; if (!b.isConnected) return; try { const t = V.thumb(b.dataset.id); if (t) b.querySelector('img').src = t; } catch (e) {} setTimeout(nxt, 20); })();
}
function vSheet(title, opts){
  const sh = $('sheet');
  sh.innerHTML = '<div class="sht">' + esc(title) + '</div>' + opts.map(o => '<button class="opt" data-a="' + o[0] + '"><span>' + esc(o[1]) + '</span></button>').join('');
  sh.querySelectorAll('.opt').forEach(b => b.onclick = () => { const a = b.dataset.a; closeSheet(); const o = opts.find(x => x[0] === a); if (o && o[2]) o[2](); });
  $('sbg').classList.add('on'); sh.classList.add('on');
}
function vConfirm(msg, label, fn){ vSheet(msg, [['y', label, fn], ['n', 'إلغاء']]); }
function vItem(x){
  if (!x) return;
  vSheet(x.name, [
    ['o', 'فتح', () => { try { V.open(x.id); } catch (e) {} }],
    ['r', 'رجّعه للجهاز', () => { vRestore(x.id); }],
    ['d', 'حذف نهائي', () => vConfirm('هيتمسح للأبد ومش هيرجع.', 'احذف', () => { try { V.remove(x.id); } catch (e) {} vMain(); })],
    ['c', 'إلغاء']
  ]);
}
let vWd = 0;
function vRestore(id){
  toast('بنرجّع الملف...');
  if (!V || typeof V.restore !== 'function') { toast('التطبيق ده مفيهوش الترجيع. حدّث التطبيق.'); return false; }
  if (!vj(V.state()).unlocked) { vQ = []; toast('الخزنة اتقفلت. افتحها بالرقم السري وجرّب تاني.'); closeSheet(); vLock(); return false; }
  clearTimeout(vWd); vWd = setTimeout(() => { if (!vj(V.state()).unlocked) { vQ = []; toast('الخزنة اتقفلت. افتحها بالرقم السري وجرّب تاني.'); closeSheet(); vLock(); return; } toast('التطبيق ما ردش على الترجيع. الملف لسه في الخزنة. جرّب تفتحه وتحفظه من جوه.'); }, 12000);
  try { V.restore(id); return true; } catch (e) { clearTimeout(vWd); vQ = []; toast('الترجيع فشل: ' + String((e && e.message) || e).slice(0, 80)); return false; }
}
function vNext(){ const id = vQ.shift(); if (!id) { vMain(); return; } if (!vRestore(id)) { vQ = []; } }
window.__vaultRestored = (id, res) => {
  clearTimeout(vWd);
  const r = vj(res);
  if (r.ok) { if (!vQ.length) toast('رجع الملف في ' + (r.where || 'الجهاز')); }
  else { vQ = []; toast(r.err || 'تعذّر الترجيع. الملف لسه في الخزنة.'); }
  if (vQ.length) vNext(); else if (vOpen) vMain();
};
window.__vaultImported = (added, failed, left, ask, err) => {
  const p = [];
  if (added > 0) p.push('اتنقل ' + added + ' ملف للخزنة');
  if (left > 0) p.push(left + ' ملف الأصل بتاعهم لسه في الجهاز، امسحهم من المعرض بنفسك');
  if (failed > 0) p.push(failed + ' ملف ما اتنقلش' + (err ? ' (' + err + ')' : ''));
  if (ask > 0) p.push('النظام هيطلب تأكيدك عشان يمسح الأصل');
  if (!p.length) p.push('محصلش نقل');
  toast(p.join('. '));
  if (vOpen) vMain();
};
window.__vaultOrigDone = (ok, n) => { toast(ok ? 'اتمسح الأصل من الجهاز' : 'الأصل لسه في المعرض. امسحه بنفسك عشان ميبقاش ظاهر.'); };
function vChange(){
  vShell('تغيير الرقم السري', '<input id="vo" class="fld" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="الرقم الحالي">' +
    '<input id="vn1" class="fld" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="الرقم الجديد">' +
    '<input id="vn2" class="fld" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="الرقم الجديد تاني">' +
    '<div class="lbl" id="vMsg" style="color:var(--err,#FF8A8A);min-height:20px"></div><button class="go" id="vGo">حفظ</button>');
  $('ovX').onclick = vMain;
  $('vGo').onclick = () => {
    const a = $('vn1').value;
    if (!/^[0-9]{4,8}$/.test(a)) { $('vMsg').textContent = 'الرقم لازم يكون من 4 لـ 8 أرقام'; return; }
    if (a !== $('vn2').value) { $('vMsg').textContent = 'الرقمين الجداد مش زي بعض'; return; }
    const r = vj(V.changePin($('vo').value, a));
    if (r.ok) { toast('اتغيّر الرقم السري'); vMain(); } else $('vMsg').textContent = r.err === 'wrong' ? 'الرقم الحالي غلط' : 'تعذّر التغيير';
  };
}
/* vault removed */
if (has('openBrowser')) { $('homeBrCard').style.display = 'block'; $('homeBr').onclick = () => { try { feat('home_browser'); N.openBrowser('https://www.google.com/'); } catch (e) { toast('حدّث التطبيق الأول'); } }; }

/* ---------- jobs ---------- */
function statusText(j){
  if (j.state === 'done') return 'جاهز للتشغيل';
  if (j.state === 'err') return j.msg || 'فشل التحميل';
  if (j.state === 'cancelled') return 'اتلغى';
  if (j.state === 'active') {
    if (j.pct > 0) return 'جاري التحميل ' + j.pct + '%' + (j.speed ? ' · ' + iso(j.speed) : '');
    return j.text || 'بنجهّز الملف...';
  }
  return 'في الانتظار';
}
function jobCard(j, tapDone){
  const th = j.thumb ? ' style="background-image:url(' + esc(j.thumb) + ')"' : '';
  const run = j.state === 'active' || j.state === 'queued';
  return '<div class="card' + (j.state === 'done' ? ' tap' : '') + '" data-id="' + j.id + '"><div class="row"><div class="thumb"' + th + '>' + (j.thumb ? '' : (j.mode === 'audio' ? '♪' : '▶')) + '</div><div class="grow"><div class="ct">' + esc(bidi(j.title || j.host || 'ملف')) + '</div><div class="cs' + (j.state === 'err' ? ' err' : '') + '">' + esc(statusText(j)) + '</div></div>' + (run ? '<button class="x" data-x="' + j.id + '">✕</button>' : '') + '</div>' +
    (run ? '<div class="bar' + (j.pct > 0 ? '' : ' ind') + '"><i style="width:' + (j.pct || 0) + '%"></i></div>' : '') + '</div>';
}
function bindCards(root){
  root.querySelectorAll('.card.tap').forEach(c => c.onclick = () => openDetail(c.dataset.id));
  root.querySelectorAll('[data-x]').forEach(b => b.onclick = (e) => { e.stopPropagation(); cancelJob(b.dataset.x); });
}
function renderRecent(){
  const r = jobs.slice(0, 3);
  $('recent').innerHTML = r.length ? '<div style="display:flex;flex-direction:column;gap:12px">' + r.map(j => jobCard(j)).join('') + '</div>' : '<div class="card"><div class="ct">لسه مفيش تحميلات</div><div class="cs">الصق أول رابط وابدأ</div></div>';
  bindCards($('recent'));
  const cb = $('clrRecent');
  if (cb) {
    cb.style.display = jobs.some(x => x.state !== 'active' && x.state !== 'queued') ? 'inline-block' : 'none';
    cb.onclick = () => { jobs = jobs.filter(x => x.state === 'active' || x.state === 'queued'); save(); renderRecent(); if (tab === 'dl') renderList(); toast('اتمسحت'); };
  }
  $('recent').querySelectorAll('.card[data-id]').forEach(c => {
    const j = jobs.find(x => String(x.id) === c.dataset.id);
    if (!j || j.state === 'active' || j.state === 'queued') return;
    const b = document.createElement('button'); b.type = 'button'; b.textContent = '\u2715'; b.setAttribute('aria-label', 'delete');
    b.setAttribute('style', 'position:absolute;top:8px;left:8px;width:30px;height:30px;border:0;border-radius:15px;background:#222;color:#bbb;font-size:14px');
    b.onclick = (e) => { e.stopPropagation(); jobs = jobs.filter(x => x.id !== j.id); save(); renderRecent(); if (tab === 'dl') renderList(); };
    c.style.position = 'relative'; c.appendChild(b);
  });
}
function patchJob(j){
  save();
  if (tab === 'dl') renderList();
  if (tab === 'home') renderRecent();
}
let lastRender = 0;
function patchProg(j){
  const now = Date.now();
  if (now - lastRender < 250) return;
  lastRender = now;
  patchJob(j);
}
function findJob(id){ return jobs.find(j => j.id === id); }
function cancelJob(id){
  const j = findJob(id); if (!j) return;
  if (has('cancel')) try { N.cancel(id); } catch (e) {}
  j.state = 'cancelled'; patchJob(j);
}
function openDetail(id){
  const j = findJob(id); if (!j) return;
  curJob = j;
  $('dName').textContent = bidi(j.file || j.title || '');
  const big = $('dBig');
  big.style.backgroundImage = j.thumb ? 'url(' + j.thumb + ')' : '';
  big.innerHTML = '<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#C6FF3D"/><path d="M26 20l18 12-18 12z" fill="#0B0B0B"/></svg>';
  $('dOpen').style.display = j.uri && has('openFile') ? 'block' : (j.links ? 'block' : 'none');
  $('dOpen').textContent = j.uri ? 'فتح' : 'تحميل';
  $('dPlay').style.display = j.uri && has('play') ? 'block' : 'none'; $('dFloat').style.display = (has('openFloat') && (j.uri && has('play') ? 'block' : 'none') !== 'none') ? 'block' : 'none';
  $('dTx').style.display = j.uri && has('transcribeUri') ? 'block' : 'none';
  $('dShare').style.display = j.uri && has('shareFile') ? 'block' : 'none';
  show('det');
}
$('dBack').onclick = () => show('dl');
$('dOpen').onclick = () => {
  const j = curJob; if (!j) return;
  if (j.uri && has('openFile')) N.openFile(j.uri, j.mime || '');
  else if (j.links && j.links[0]) { const a = document.createElement('a'); a.href = j.links[0].url; a.download = j.links[0].filename || ''; document.body.appendChild(a); a.click(); a.remove(); }
};
$('dShare').onclick = () => { const j = curJob; if (j && j.uri && has('shareFile')) N.shareFile(j.uri, j.mime || ''); };
$('dDel').onclick = () => {
  const j = curJob; if (!j) return;
  if (j.uri && has('deleteFile')) try { N.deleteFile(j.uri); } catch (e) {}
  jobs = jobs.filter(x => x.id !== j.id); save(); show('dl');
};

/* native events */
window.__nzEv = (id, o) => {
  const j = findJob(id); if (!j) return;
  if (j.state === 'cancelled') return;
  if (o.state === 'info') { j.title = o.title || j.title; j.thumb = o.thumb || j.thumb; patchJob(j); }
  else if (o.state === 'msg') { j.text = o.text; patchProg(j); }
  else if (o.state === 'prog') { j.pct = o.pct; j.speed = o.speed; j.state = 'active'; patchProg(j); }
  else if (o.state === 'done') { j.file = o.file; j.uri = o.uri; j.mime = o.mime; j.partDone = (j.partDone || 0) + 1; j.state = 'done'; j.pct = 100; patchJob(j); setTimeout(offerShare, 800); }
  else if (o.state === 'end') { if (j.state !== 'done') { j.state = 'done'; } j.pct = 100; if (!j.file) j.file = o.saved; patchJob(j); track('dl', { ok: 1, host: j.host, title: j.title || '', mode: j.mode, src: j.src }); finishUi(j); }
  else if (o.state === 'err') {
    if (o.fallback && !j.triedServer) { j.triedServer = true; j.text = 'بنجرّب سيرفر تاني...'; patchJob(j); serverFlow(j); return; }
    j.state = 'err'; j.msg = o.msg || 'حصلت مشكلة'; patchJob(j); track('dl', { ok: 0, host: j.host, title: j.title || '', mode: j.mode, src: j.src, err: j.msg }); finishUi(j);
  }
};
window.__nazlhaProg = (id, t) => {};
window.__nazlhaYt = (id, r) => {};
function finishUi(j){ finishBtn(); try { if (j && j.state === 'done' && tab !== 'dl') toast('اتحفظ في المكتبة', 'عرض', () => show('dl')); } catch (e) {} }

function ytInfo(u){
  try { const x = new URL(u); const h = x.hostname.toLowerCase(); const yt = h === 'youtu.be' || h.endsWith('youtube.com');
    return { yt, playlist: yt && x.pathname === '/playlist' && x.searchParams.has('list') }; } catch (e) { return { yt: false, playlist: false }; }
}
function bidi(s){ return String(s || '').replace(/([.][A-Za-z0-9]{2,5})$/, String.fromCharCode(8206) + '$1'); }
function iso(s){ return String.fromCharCode(8294) + s + String.fromCharCode(8297); }
function hostOf(u){ try { return new URL(u).hostname.replace(/^(www|m|mobile|music)[.]/, ''); } catch (e) { return ''; } }

async function serverFlow(j){
  try {
    const r = await fetch('/api/resolve', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ url: j.url, mode: j.mode, quality: j.q }) });
    const d = await r.json();
    if (!d.ok) { j.state = 'err'; j.msg = d.message || 'حصلت مشكلة، جرب لينك تاني'; patchJob(j); track('dl', { ok: 0, host: j.host, title: j.title || '', mode: j.mode, src: j.src, err: j.msg }); finishUi(j); return; }
    j.links = d.items; j.title = j.title || (d.items[0] && d.items[0].filename) || j.host;
    if (has('fastDownload')) {
      j.state = 'active'; patchJob(j);
      let n = 0;
      for (const it of d.items) {
        const jid = j.id;
        await new Promise((resolve) => {
          const prev = window.__nazlhaYt;
          window.__nazlhaYt = (rid, res) => { if (rid === jid) { window.__nazlhaYt = prev; resolve(res); } };
          j.file = it.filename || 'file';
          N.fastDownload(jid, it.url, it.filename || 'file');
        }).then(res => { if (res && res.ok) n++; });
      }
      if (n === 0) { j.state = 'err'; j.msg = 'فشل التحميل'; patchJob(j); track('dl', { ok: 0, host: j.host, title: j.title || '', mode: j.mode, src: j.src, err: 'fast failed' }); }
      finishUi(j);
    } else {
      j.state = 'done'; j.pct = 100; j.file = (d.items[0] && d.items[0].filename) || 'file'; patchJob(j);
      track('dl', { ok: 1, host: j.host, title: j.title || '', mode: j.mode, src: j.src });
      try { if (window.__dnWebAd) window.__dnWebAd('done'); } catch (e) {}
      const a = document.createElement('a'); a.href = d.items[0].url; a.download = j.file; a.target = '_blank'; document.body.appendChild(a); a.click(); a.remove();
      finishUi(j);
    }
  } catch (e) {
    j.state = 'err'; j.msg = 'النت وقع أو السيرفر مشغول، جرب تاني'; patchJob(j); track('dl', { ok: 0, host: j.host, title: j.title || '', mode: j.mode, src: j.src, err: 'network' }); finishUi(j);
  }
}


let pvTok = 0, pvT = null, pvUrl = '';
function fmtDur(n){ n = Math.round(Number(n) || 0); if (n <= 0) return ''; const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), x = n % 60; const z = v => (v < 10 ? '0' : '') + v; return h ? h + ':' + z(m) + ':' + z(x) : m + ':' + z(x); }
function pvHide(){ pvDur = 0; setTimeout(goLbl, 0); pvTok++; pvUrl = ''; $('pv').classList.remove('on'); }
function pvShow(url){
  const tok = ++pvTok; pvUrl = url;
  $('pv').classList.add('on');
  const th = $('pvTh'); th.style.backgroundImage = ''; th.classList.add('ld'); $('pvDu').style.display = 'none';
  $('pvTt').textContent = 'بنجيب بيانات الفيديو...'; $('pvSb').textContent = hostOf(url);
  if (APP && has('preview')) { window.__nzPrev = (id, o) => { if (id !== 'pv' + tok || tok !== pvTok) return; pvFill(o, url); }; try { N.preview('pv' + tok, url); } catch (e) { pvFill({ ok: false }, url); } }
  else pvFill({ ok: false }, url);
  setTimeout(() => { if (tok === pvTok && $('pvTt').textContent.indexOf('بنجيب') === 0) pvFill({ ok: false }, url); }, 25000);
}
let pvDur = 0;
const KB = { 144: 250, 240: 400, 360: 800, 480: 1200, 720: 2300, 1080: 4200, 1440: 9000, 2160: 16000 };
function estMB(q, aud){ if (!(pvDur > 0)) return 0; const kbps = aud ? 128 : ((KB[Number(q)] || 2300) + 128); return pvDur * kbps / 8 / 1024; }
function fmtMB(mb){ return iso(mb >= 1000 ? (mb / 1024).toFixed(1) + ' GB' : Math.max(1, Math.round(mb)) + ' MB'); }
function renderQL(){
  const ql = $('ql'), on = $('pv').classList.contains('on');
  ql.classList.toggle('on', on); $('moreQ').style.display = (on && mode !== 'audio') ? 'block' : 'none';
  if (!on) { ql.innerHTML = ''; return; }
  let rows;
  if (mode === 'audio') rows = [['audio', 'MP3', 'MP3', estMB(0, true)]];
  else { const qs = ['1080', '720']; if (qs.indexOf(String(quality)) < 0 && String(quality) !== '360') qs.push(String(quality)); qs.sort((x, y) => y - x); qs.push('360'); rows = qs.map(q => [q, q === '360' && String(quality) !== '360' ? 'أقل جودة' : q + 'p', q === '360' && String(quality) !== '360' ? '' : 'MP4', estMB(q, false)]); }
  ql.innerHTML = rows.map(r => '<button class="qr' + ((mode === 'audio' || String(quality) === r[0]) ? ' on' : '') + '" data-q="' + r[0] + '"><span class="rd"></span><b>' + r[1] + '</b>' + (r[2] ? '<span class="fm">' + r[2] + '</span>' : '') + (r[3] > 0 ? '<span class="sz">~' + fmtMB(r[3]) + '</span>' : '') + '</button>').join('');
  ql.querySelectorAll('.qr').forEach(b => b.onclick = () => { if (mode !== 'audio') setQ(b.dataset.q); });
}
function goLbl(){ try { renderQL(); } catch (e) {} const g = $('go'); if (g.classList.contains('busy')) return; let t = 'تحميل'; if (pvDur > 0 && $('pv').classList.contains('on')) t += ' · حوالي ' + fmtMB(estMB(quality, mode === 'audio')); g.textContent = t; }
function pvFill(o, url){
  pvDur = (o && o.ok && Number(o.dur) > 0) ? Number(o.dur) : 0; setTimeout(goLbl, 0);
  const th = $('pvTh'); th.classList.remove('ld');
  if (o && o.ok && o.title) {
    $('pvTt').textContent = o.title;
    if (o.thumb) th.style.backgroundImage = 'url(' + o.thumb + ')';
    const d = fmtDur(o.dur); if (d) { $('pvDu').textContent = d; $('pvDu').style.display = 'block'; }
    $('pvSb').textContent = (o.by ? o.by + ' · ' : '') + hostOf(url);
  } else { $('pvTt').textContent = 'جاهز للتحميل'; $('pvSb').textContent = hostOf(url); }
}
function pvCheck(){
  const v = $('u').value.trim();
  if (!/^https?:[/][/]/i.test(v)) { pvHide(); return; }
  if (v === pvUrl) return;
  pvShow(v);
}
$('u').addEventListener('input', () => { clearTimeout(pvT); pvT = setTimeout(pvCheck, 500); });

$('dFloat').onclick = () => { const j = curJob; if (j && j.uri && has('openFloat')) { try { N.openFloat(j.uri, '', j.mode === 'audio'); } catch (e) { toast('حدّث التطبيق الأول'); } } };
$('dPlay').onclick = () => { const j = curJob; if (j && j.uri && has('play')) { try { N.play(j.uri, j.mime || '', j.title || j.file || ''); } catch (e) { toast('تعذّر التشغيل'); } } };
let cvId = '';
if (has('pickConvert')) $('cvBtn').style.display = 'block';
function cvMsg(t){ const e = $('cvSt'); e.textContent = t || ''; e.style.display = t ? 'block' : 'none'; }
$('cvBtn').onclick = () => { if (cvId) return; cvId = 'c' + Date.now(); cvMsg('اختار الفيديو...'); try { N.pickConvert(cvId); } catch (e) { cvId = ''; cvMsg(''); toast('الميزة دي محتاجة تحديث التطبيق'); } };
window.__nzConv = (id, o) => {
  if (id !== cvId) return;
  if (o.state === 'run') { cvMsg(o.text || 'بنحوّل...'); return; }
  cvId = ''; cvMsg('');
  if (o.state === 'cancel') return;
  if (o.state === 'err') { toast(o.msg || 'التحويل فشل'); return; }
  if (o.state === 'done') {
    const j = { id: 'j' + Date.now(), url: '', host: 'local', mode: 'audio', q: '', state: 'done', pct: 100, title: o.file, file: o.file, uri: o.uri, mime: o.mime, ts: Date.now(), src: 'convert' };
    jobs.unshift(j); save(); renderRecent(); toast('تم التحويل وحفظه في التحميلات');
  }
};


/* ---------- speech to text + song recognition ---------- */
const NL = String.fromCharCode(10);
function ovClose(){ $('ov').classList.remove('on'); $('ov').innerHTML = ''; txId = ''; }
function ovOpen(title, body){
  $('ov').innerHTML = '<header class="hd sub"><button class="bk" id="ovX" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button><span class="ovt">' + esc(title) + '</span></header>' + body;
  $('ov').classList.add('on'); $('ovX').onclick = ovClose;
}
function copyTxt(t){
  try { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); document.body.removeChild(a); toast('اتنسخ'); }
  catch (e) { toast('تعذّر النسخ'); }
}
let txId = '', txLast = '';
function txStart(kind, uri){ try { feat('stt'); } catch (e) {}
  if (txId) return;
  txId = 't' + Date.now();
  ovOpen('استخراج النص', '<div class="ct" style="text-align:center" id="txSt">بنجهّز...</div><div class="pbar"><i id="txBar"></i></div><div class="lbl" style="text-align:center">ممكن ياخد دقيقة أو أكتر حسب طول الفيديو. سيب التطبيق مفتوح.</div>');
  try { if (kind === 'pick') N.pickTranscribe(txId); else N.transcribeUri(txId, uri, 'auto'); }
  catch (e) { ovClose(); toast('الميزة دي محتاجة تحديث التطبيق'); }
}
window.__nzTx = (id, o) => {
  if (id !== txId) return;
  if (o.state === 'run') { const e = $('txSt'); if (e) e.textContent = o.text || 'بنشتغل...'; const b = $('txBar'); if (b && o.pct != null) b.style.width = o.pct + '%'; return; }
  if (o.state === 'cancel') { ovClose(); return; }
  if (o.state === 'err') { ovOpen('استخراج النص', '<div class="empty">' + esc(o.msg || 'فشل استخراج النص') + '</div>'); txId = ''; return; }
  if (o.state === 'done') {
    txId = ''; txLast = o.text || '';
    ovOpen('النص المستخرج', '<div class="txt" id="txOut"></div><div class="lbl">النتيجة تقريبية، راجعها قبل الاعتماد عليها</div><div class="pills"><button class="chip" id="txCp">نسخ</button><button class="chip" id="txSh">مشاركة</button><button class="chip" id="txTr">ترجمة النص</button></div>');
    $('txOut').textContent = txLast;
    $('txCp').onclick = () => copyTxt(txLast);
    $('txTr').onclick = () => { feat('stt_to_translate'); ovClose(); $('trIn').value = txLast; $('trOut').style.display = 'none'; $('trAct').style.display = 'none'; show('tools_tr'); };
    $('txSh').onclick = () => { try { if (has('shareText')) N.shareText(txLast); else copyTxt(txLast); } catch (e) { copyTxt(txLast); } };
  }
};
if (has('pickTranscribe')) $('stBtn').style.display = 'block';
$('stBtn').onclick = () => txStart('pick');
$('dTx').onclick = () => { const j = curJob; if (j && j.uri) txStart('uri', j.uri); };

let hitId = '';
window.__nzSearch = (id, o) => {
  if (id !== hitId) return;
  const box = $('sgHits'); if (!box) return;
  if (!o.ok || !o.items || !o.items.length) { box.innerHTML = '<div class="empty">ملقيتش نتائج على يوتيوب</div>'; return; }
  box.innerHTML = '';
  o.items.slice(0, 4).forEach(it => {
    const b = document.createElement('button'); b.className = 'hit';
    b.innerHTML = '<div class="th2"></div><div class="t2"></div>';
    if (it.thumb) b.firstChild.style.backgroundImage = 'url(' + it.thumb + ')';
    b.lastChild.textContent = it.title + (it.by ? ' · ' + it.by : '');
    b.onclick = () => { ovClose(); $('u').value = it.url; show('home'); pvUrl = ''; pvCheck(); };
    box.appendChild(b);
  });
};

/* ---------- built-in browser + sniffed media ---------- */
if (has('openBrowser')) $('brBtn').style.display = 'block';
$('brBtn').onclick = () => { try { N.openBrowser('https://www.google.com/'); } catch (e) { toast('حدّث التطبيق الأول'); } };

function setTheme(t){ if (t === 'dark') document.documentElement.setAttribute('data-t', 'dark'); else document.documentElement.removeAttribute('data-t'); try { localStorage.setItem('nz_theme3', t); } catch (e) {} const e1 = $('thS'); if (e1) e1.textContent = t === 'dark' ? 'داكن' : 'فاتح'; $('thD').classList.toggle('on', t === 'dark'); $('thL').classList.toggle('on', t !== 'dark'); try { if (has('setTheme')) N.setTheme(t === 'dark'); } catch (e) {} const m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', t === 'dark' ? '#18191A' : '#F0F2F5'); }
$('thB').onclick = () => setTheme(document.documentElement.getAttribute('data-t') === 'dark' ? 'light' : 'dark');
{ let t0 = 'dark'; try { t0 = localStorage.getItem('nz_theme3') || 'dark'; } catch (e) {} setTheme(t0); }
window.nzSniffed = (u, ref, ua, ck, title, md) => {
  const j = { id: 'j' + Date.now() + Math.floor(Math.random() * 99), url: u, host: hostOf(ref || u), mode: md === 'audio' ? 'audio' : 'video', q: '1080', state: 'active', pct: 0, title: title || '', ts: Date.now(), src: 'sniff' };
  jobs.unshift(j); save(); renderRecent(); show('dl');
  try { N.startSniffed(j.id, u, j.mode, ref || '', ua || '', ck || ''); } catch (e) { j.state = 'err'; j.msg = 'حدّث التطبيق'; patchJob(j); }
};
let nextSrc = 'manual';
var Q = [], MAXC = 2, qTimer = 0;
function parseUrls(raw) {
  const out = [];
  String(raw || '').split(/(?=https?:[/][/])/).forEach(x => { const t = x.trim().split(/[ ]+/)[0]; if (/^https?:[/][/][^ ]+/i.test(t) && out.indexOf(t) < 0) out.push(t); });
  return out;
}
function wifiOnlyBlocked() {
  let w = false; try { w = localStorage.getItem('wifiOnly') === '1'; } catch (e) {}
  const c = navigator.connection;
  return w && c && c.type === 'cellular';
}
function qUpdate() {
  const e = $('qBar');
  if (!e) return;
  e.textContent = Q.length ? 'في الطابور: ' + Q.length + ' لينك، بيتحمّلوا واحد ورا التاني' : '';
  e.style.display = Q.length ? 'block' : 'none';
}
function pump() {
  while (Q.length && jobs.filter(x => x.state === 'active').length < MAXC) { launchJob(Q.shift()); }
  qUpdate();
  if (!Q.length && qTimer) { clearInterval(qTimer); qTimer = 0; }
}
async function startDownload(){
  const raw = $('u').value.trim();
  const urls = parseUrls(raw);
  if (!urls.length) { $('u').style.borderColor = '#FF6B6B'; setTimeout(() => { $('u').style.borderColor = ''; }, 1200); toast('الصق رابط صحيح الأول'); return; }
  await cfgReady;
  if (CFG.maintenance_on === '1') { toast(CFG.maintenance_msg || 'الخدمة في صيانة دلوقتي، جرب بعد شوية'); return; }
  if (wifiOnlyBlocked()) { toast('وضع الواي فاي بس شغّال. وصّل واي فاي أو أوقفه من الإعدادات'); return; }
  if (urls.length === 1) { launchJob(urls[0]); return; }
  urls.slice(0, 40).forEach(u => Q.push(u));
  $('u').value = ''; pvHide();
  toast('اتضاف ' + Math.min(urls.length, 40) + ' لينك للطابور');
  pump();
  if (Q.length && !qTimer) qTimer = setInterval(pump, 1500);
  show('dl');
}
function launchJob(url){
  const yi = ytInfo(url);
  const j = { id: 'j' + Date.now() + Math.floor(Math.random() * 999), url: '', host: hostOf(url), mode, q: quality, state: 'active', pct: 0, title: '', ts: Date.now(), src: nextSrc };
  nextSrc = 'manual';
  j.url = url;
  jobs.unshift(j); save();
  if ($('u').value.trim() === url) { $('u').value = ''; pvHide(); }
  goBusy(); setTimeout(finishBtn, 3000);
  renderRecent();
  if (tab === 'dl') renderList();
  if (APP) { try { N.start(j.id, url, mode, quality, !!yi.playlist); } catch (e) { serverFlow(j); } }
  else if (yi.yt && N) { j.state = 'err'; j.msg = 'حدّث التطبيق من الإعدادات الأول'; patchJob(j); finishUi(j); }
  else serverFlow(j);
}
var GOLBL = '';
function goBusy(){ const g = $('go'); if (!g.classList.contains('busy')) GOLBL = g.textContent; g.disabled = true; g.classList.add('busy'); g.innerHTML = '<span>جاري التحميل</span>'; document.body.classList.add('waiting'); }
function finishBtn(){ const g = $('go'); g.disabled = false; g.classList.remove('busy'); if (GOLBL) g.textContent = GOLBL; document.body.classList.remove('waiting'); }
$('go').onclick = startDownload;
$('u').addEventListener('keydown', e => { if (e.key === 'Enter') startDownload(); });
$('paste').onclick = async () => {
  try { const t = await navigator.clipboard.readText(); if (t) { $('u').value = t.trim(); $('u').focus(); pvCheck(); } } catch (e) { $('u').focus(); }
};
function toast(m, act, fn){
  const t = document.createElement('div'); t.className = 'tst';
  const s = document.createElement('span'); s.textContent = m; s.style.flex = '1'; t.appendChild(s);
  if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = () => { t.remove(); try { fn(); } catch (e) {} }; t.appendChild(b); }
  $('app').appendChild(t); setTimeout(() => t.remove(), act ? 4000 : 2400);
}
window.addEventListener('online', () => { if (tab === 'dl') renderList(); });
window.addEventListener('offline', () => { if (tab === 'dl') renderList(); });

window.nzShared = (u) => { $('u').value = u; nextSrc = 'share'; show('home'); pvCheck(); };
const qs = new URLSearchParams(location.search);
const sharedU = qs.get('u');
if (sharedU && /^https?:[/][/]/i.test(sharedU)) {
  $('u').value = sharedU;
  if (qs.get('auto') === '1') { nextSrc = 'share'; setTimeout(pvCheck, 400); } else setTimeout(pvCheck, 400);
}
/* ---------- dialect, clipboard chip, status saver (v3.5) ---------- */
var DIAL = 'eg';
try {
  DIAL = localStorage.getItem('dial') || '';
  if (!DIAL) {
    var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
    var lg = (navigator.language || '').toUpperCase();
    var gulfTz = /Riyadh|Dubai|Kuwait|Qatar|Bahrain|Muscat/.test(tz);
    var gulfLg = /-(SA|AE|KW|QA|BH|OM)$/.test(lg);
    DIAL = (gulfTz || gulfLg) ? 'gulf' : 'eg';
  }
} catch (e) { DIAL = DIAL || 'eg'; }
const D = {
  chip: ['لقينا لينك منسوخ، نزّله؟', 'لقينا رابط منسوخ، تبي ننزّله؟'],
  chipGo: ['نزّل', 'نزّل'],
  h1a: ['الصق الرابط', 'حط الرابط'],
  share: ['شارك التطبيق مع صحابك', 'شارك التطبيق مع ربعك'],
  stSub: ['افتح الحالة في واتساب الأول عشان تظهر هنا، وبعدين احفظها بضغطة.', 'افتح الحالة في الواتساب أول عشان تطلع هنا، وبعدين احفظها بضغطة.'],
  stEmpty: ['مفيش حالات لسه. افتح واتساب وشوف الحالات وارجع.', 'ما فيه حالات للحين. افتح الواتساب وشوف الحالات وارجع.'],
  stPriv: ['التطبيق بيقرأ المجلد اللي إنت تختاره بس، ومفيش حاجة بتتبعت لأي حد.', 'التطبيق يقرأ المجلد اللي تختاره بس، وما يرسل شي لأحد.'],
  saved: ['تم! اتحفظت في التحميلات', 'خلاص تم! انحفظت في التحميلات'],
  failed: ['معرفناش نحفظها، جرّب تاني', 'ما قدرنا نحفظها، جرّب مرة ثانية'],
  dial: ['اللهجة: مصري', 'اللهجة: خليجي']
};
function T(k) { return D[k][DIAL === 'gulf' ? 1 : 0]; }
function lastText(el, s) {
  let n = el.lastChild;
  while (n && n.nodeType !== 3) n = n.previousSibling;
  if (n) n.textContent = s; else el.appendChild(document.createTextNode(s));
}
function applyDial() {
  const h = document.querySelector('#v-home h1');
  if (h && h.firstChild && h.firstChild.nodeType === 3) h.firstChild.textContent = T('h1a');
  $('shareHome').textContent = T('share');
  $('clipTx').textContent = T('chip');
  $('stSub').textContent = T('stSub');
  $('stPriv').textContent = T('stPriv');
  $('dialB').textContent = T('dial');
}
$('dialB').onclick = () => { DIAL = DIAL === 'gulf' ? 'eg' : 'gulf'; try { localStorage.setItem('dial', DIAL); } catch (e) {} applyDial(); };

var lastClip = '';
function clipCheck() {
  if (!has('clipText')) return;
  let t = '';
  try { t = (N.clipText() || '').trim(); } catch (e) { return; }
  const nl = String.fromCharCode(10);
  if (!t || t === lastClip || t === $('u').value || t.length > 600 || t.indexOf(' ') >= 0 || t.indexOf(nl) >= 0 || !/^https?:[/][/]/i.test(t)) { if (!t) $('clipChip').style.display = 'none'; return; }
  $('clipChip').dataset.u = t;
  $('clipChip').style.display = 'flex';
}
$('clipGo').onclick = () => { const t = $('clipChip').dataset.u; if (t) { lastClip = t; $('u').value = t; nextSrc = 'clip'; pvCheck(); } $('clipChip').style.display = 'none'; };
$('clipX').onclick = () => { lastClip = $('clipChip').dataset.u || ''; $('clipChip').style.display = 'none'; };
document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(clipCheck, 300); });
window.addEventListener('focus', () => setTimeout(clipCheck, 300));
setTimeout(clipCheck, 1800);

var stBiz = false, stItems = [];
function stSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.round(b / 1024) + ' KB'; }
function stLoad() {
  if (!has('statusSaved')) return;
  const tree = N.statusSaved();
  $('stGrid').innerHTML = '';
  if (!tree) { $('stEmpty').style.display = 'block'; $('stEmpty').textContent = 'اضغط اختار المجلد وبعدين اسمح بالوصول للمجلد اللي بيظهر.'; return; }
  $('stEmpty').style.display = 'none';
  N.statusList();
}
window.__nzStPicked = () => { stLoad(); };
window.__nzSt = (arr) => {
  stItems = arr || [];
  const g = $('stGrid'); g.innerHTML = '';
  if (!stItems.length) { $('stEmpty').style.display = 'block'; $('stEmpty').textContent = T('stEmpty'); return; }
  $('stEmpty').style.display = 'none';
  stItems.sort((a, b) => (b.mod || 0) - (a.mod || 0));
  stItems.forEach((it, i) => {
    const c = document.createElement('div');
    c.className = 'stc';
    c.dataset.u = it.uri;
    const vid = (it.mime || '').indexOf('video') === 0;
    c.innerHTML = '<div class="stt">' + (vid ? '<span class="stv">▶</span>' : '') + '</div><div class="stm">' + stSize(it.size || 0) + '</div><div class="stb"><button class="chip on">حفظ</button><button class="chip">فتح</button></div>';
    const bs = c.querySelectorAll('button');
    bs[0].onclick = (e) => { e.stopPropagation(); bs[0].textContent = '...'; try { N.statusSave(it.uri, it.name, it.mime); } catch (x) {} };
    const open = () => { try { if (vid && has('play')) N.play(it.uri, it.mime, it.name); else N.openFile(it.uri, it.mime); } catch (x) {} };
    bs[1].onclick = (e) => { e.stopPropagation(); open(); };
    c.querySelector('.stt').onclick = open;
    g.appendChild(c);
  });
};
window.__nzStTh = (uri, d) => {
  document.querySelectorAll('.stc').forEach(c => { if (c.dataset.u === uri) { const t = c.querySelector('.stt'); t.style.backgroundImage = 'url(' + d + ')'; } });
};
window.__nzStSaved = (uri, out, mime) => {
  document.querySelectorAll('.stc').forEach(c => { if (c.dataset.u === uri) { c.querySelector('button').textContent = out ? '✓ اتحفظت' : 'حفظ'; } });
  toast(out ? T('saved') : T('failed'));
};
if (has('statusPick')) $('stsBtn').style.display = 'block';
$('stsBtn').onclick = () => { show('st'); stLoad(); };
$('stPick').onclick = () => { try { N.statusPick(false); } catch (e) { toast('الميزة دي محتاجة تحديث التطبيق'); } };
$('stPickB').onclick = () => { try { N.statusPick(true); } catch (e) { toast('الميزة دي محتاجة تحديث التطبيق'); } };
$('stBack').onclick = () => show('home');
applyDial();

function wfRender(){ let w = false; try { w = localStorage.getItem('wifiOnly') === '1'; } catch (e) {} $('wfB').textContent = w ? 'شغّال' : 'إيقاف'; $('wfB').classList.toggle('on', w); $('tgW').classList.toggle('on', w); $('tgW').setAttribute('aria-checked', w ? 'true' : 'false'); }
$('wfB').onclick = () => { let w = false; try { w = localStorage.getItem('wifiOnly') === '1'; localStorage.setItem('wifiOnly', w ? '0' : '1'); } catch (e) {} wfRender(); };
wfRender();
$('delMe').onclick = () => {
  const b = $('delMe');
  if (!b.dataset.c) { b.dataset.c = '1'; b.textContent = 'تأكيد؟'; setTimeout(() => { b.dataset.c = ''; b.textContent = 'مسح'; }, 3000); return; }
  b.dataset.c = ''; b.textContent = '...';
  fetch('/api/delete-me', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ iid: IID }) }).then(r => r.json()).then(d => {
    if (d && d.ok) { IID = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); lset('dn_iid', IID); toast('اتمسحت بياناتك'); } else toast('فشل المسح');
    b.textContent = 'مسح';
  }).catch(() => { toast('فشل المسح'); b.textContent = 'مسح'; });
};

const PRIV_DOC = [["آخر تحديث: 27 نوفمبر 2026", null], ["اللي بنجمعه", "لكل تثبيت: معرّف عشوائي للتثبيت (مش اسمك ولا رقمك ولا حسابك)، والدولة والمدينة التقريبية من عنوان الـ IP (مش بنطلب GPS ولا إذن موقع)، وموديل الجهاز ونسخة الأندرويد ومقاس الشاشة واللغة ونسخة التطبيق، وأول وآخر مرة فتحت فيها التطبيق، وعدد مرات الفتح والتحميل. بنسجّل كمان إن تحميل نجح أو فشل، من غير الرابط ولا العنوان. مش بنحتفظ بالروابط اللي بتلصقها."], ["عناوين الفيديوهات", "عناوين الفيديوهات وأسماء المواقع بتتعد مجمّعة بس (مثلًا كام واحد نزّل عنوان معيّن النهارده). بتتخزن من غير معرّف التثبيت ولا الدولة ولا المدينة، فمش ممكن تتربط بيك ولا بجهازك."], ["مدة الاحتفاظ", "سجل الأحداث لكل تثبيت بيتمسح بعد 90 يوم. بيانات التثبيت (الجهاز وأول وآخر ظهور والعدّادات) بتتمسح بعد 12 شهر من غير استخدام. عدّاد العناوين وسجلات الإشعارات بتتحفظ سنة."], ["ملفاتك", "التحميلات والمكتبة بتفضل على جهازك، ومش بنرفعها على أي خادم."], ["تحويل الكلام لنص", "بس لما تختار فيديو وتشغّل التحويل، الصوت المستخرج منه بيتبعت لخادمنا ويتعالج بنموذج ذكاء اصطناعي للتعرف على الكلام (Cloudflare Workers AI). مش بنخزّن الصوت ولا النص. مفيش ميكروفون ولا كاميرا بتشتغل."], ["الترجمة", "بس لما تضغط ترجمة، النص اللي كتبته بيتبعت لخادمنا ويتترجم بنموذج ذكاء اصطناعي (Cloudflare Workers AI). مش بنخزّنه."], ["الإعلانات", "بنعرض إعلانات من خلال Start.io وExoClick. الشركات دي ممكن تستخدم معرّف الإعلان وعنوان الـ IP وبيانات الجهاز لعرض الإعلانات وقياسها حسب سياساتها هي. تقدر تعيد ضبط معرّف الإعلان أو تقيّد التتبع من إعدادات أندرويد."], ["الإشعارات", "التطبيق بيسأل خادمنا كل حوالي 15 دقيقة وكمان لما تفتحه، عن إعلانات وتحديثات من المطوّر. الطلب ده بيبعت معرّف التثبيت ونسخة التطبيق. مفيش خدمة إشعارات من جوجل بتتستخدم."], ["اللي مش بنجمعه", "مفيش كاميرا ولا ميكروفون ولا جهات اتصال ولا رسائل ولا ملفاتك ولا موقعك الدقيق. مفيش حساب ولا كلمة سر."], ["خياراتك", "من الإعدادات تقدر توقّف الإحصائيات المجهولة (بيوقف إرسال الأحداث، لكن فحص الإشعارات بيفضل يبعت معرّف التثبيت ونسخة التطبيق)، وتضغط «امسح بياناتي من السيرفر» عشان نمسح كل اللي مربوط بمعرّف تثبيتك. تقدر كمان تبعتلنا إيميل."], ["بنبيع بيانات؟", "لأ، مش بنبيع بيانات شخصية. البيانات بتتستخدم بس لتشغيل التطبيق وتحسينه وعرض الإعلانات."], ["الأطفال", "التطبيق مش موجّه للأطفال تحت 13 سنة."], ["التواصل", "المطوّر: farloko (أسامة محمد). للاستفسار: CONTACT_EMAIL"]];
const RTS_DOC = [["إنت المسؤول عن اللي بتحمّله", "Down أداة بتساعدك تحمّل فيديو أو صوت من رابط إنت بتديهوله. التطبيق مش بيستضيف أي محتوى. إنت المسؤول عن المحتوى اللي بتحمّله وعن طريقة استخدامه."], ["حمّل بس اللي يحق لك", "حمّل المحتوى اللي تملكه، أو المرخّص بالتحميل، أو اللي صاحبه سمح بتنزيله. ممنوع تحميل أو توزيع محتوى محمي بحقوق نشر من غير إذن صاحبه."], ["المحتوى المحمي", "التطبيق مش بيفك حماية DRM، ومش بيتخطى تسجيل الدخول ولا الاشتراكات المدفوعة. المحتوى المحمي مش هيتحمّل."], ["شروط المنصات", "بعض المنصات بتمنع التحميل في شروط استخدامها. التزم بشروط كل منصة بتحمّل منها. التطبيق مش تابع لأي منصة ولا معتمد منها."], ["العلامات التجارية", "أسماء المنصات وشعاراتها ملك لأصحابها."], ["حقوق التطبيق", "Down واسمه وشعاره © farloko. كل الحقوق محفوظة."], ["الإبلاغ عن انتهاك", "لو إنت صاحب حق وشايف إن محتوى بيتحمّل بشكل مخالف، ابعت لـ CONTACT_EMAIL رابط المحتوى وإثبات إنك صاحب الحق واسم الأداة المتأثرة. هنراجع البلاغ ونحجب الرابط في أسرع وقت."], ["إخلاء المسؤولية", "الخدمة بتتقدم كما هي من غير ضمانات، وممكن تتغير أو تقف في أي وقت. نتائج تحويل الكلام لنص والترجمة تقريبية، فراجعها قبل ما تعتمد عليها."]];
function renderDoc(el, arr){ el.innerHTML = arr.map((r, i) => r[1] === null ? '<p class="dm">' + esc(r[0]) + '</p>' : '<h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p>').join(''); }
renderDoc($('privDoc'), PRIV_DOC); renderDoc($('rtsDoc'), RTS_DOC);
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => show(b.dataset.back));
$('rQ').onclick = () => $('sQb').click();
$('rD').onclick = () => $('dialB').click();
$('rPriv').onclick = () => show('priv');
$('rRts').onclick = () => show('rights');
$('tgA').onclick = () => setMode(mode === 'audio' ? 'video' : 'audio');
$('tgW').onclick = () => $('wfB').click();
$('thD').onclick = () => setTheme('dark'); $('thL').onclick = () => setTheme('light');
function statsRender(){ const off = statsOff(); $('tgS').classList.toggle('on', !off); $('tgS').setAttribute('aria-checked', off ? 'false' : 'true'); }
$('tgS').onclick = () => { try { localStorage.setItem('dn_stats_off', statsOff() ? '0' : '1'); } catch (e) {} statsRender(); toast(statsOff() ? 'وقّفنا الإحصائيات' : 'الإحصائيات شغّالة'); };
statsRender(); refresh();
renderRecent();
</script>
<script>
(function(){
try{
if(window.NazlhaNative)return;
var h=location.hostname;if(!(h.slice(-17)==='getdown.pages.dev'||h.slice(-11)==='workers.dev'))return;
if(location.pathname.indexOf('/admin')===0)return;
var SS=window.sessionStorage,n=0,last=0,c={t:0,a:0,f:0,b:0,p:0,pf:0,pb:0},sent=false,on=false,loaded=false,ov=null,NET='adsterra',apL=false,IE=2;
try{n=parseInt(SS.getItem('dn_pop_n')||'0',10)||0}catch(e){}
function fl(){if(sent||(!c.t&&!c.p))return;sent=true;try{navigator.sendBeacon('/api/pc',JSON.stringify(c))}catch(e){}c={t:0,a:0,f:0,b:0,p:0,pf:0,pb:0};setTimeout(function(){sent=false},0)}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')fl()});
window.addEventListener('pagehide',fl);
function close(){if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);ov=null}
function show(){
if(ov)return;c.a++;
var o=document.createElement('div');o.setAttribute('style','position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:#0B0B0B;visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:inherit');
var x=document.createElement('button');x.type='button';x.textContent='\u2715';
x.setAttribute('aria-label','close');
x.setAttribute('style','position:absolute;top:14px;right:14px;width:48px;height:48px;border:0;border-radius:24px;background:#C6FF3D;color:#0B0B0B;font-size:22px;font-weight:700;cursor:pointer');
x.onclick=function(e){e.stopPropagation();close()};
var t=document.createElement('div');t.textContent='\u0625\u0639\u0644\u0627\u0646';
t.setAttribute('style','color:#888;font-size:12px;margin-bottom:10px');
var b=document.createElement('div');b.setAttribute('style','min-width:300px;min-height:250px');
var ins=document.createElement('div');ins.style.display='block';b.appendChild(ins);var fb=NET==='exo';
o.appendChild(x);o.appendChild(t);o.appendChild(b);document.body.appendChild(o);ov=o;
function serveExo(){var e=document.createElement('ins');e.className='eas6a97888e2';e.style.display='block';e.setAttribute('data-zoneid','6111468');ins.appendChild(e);
if(!loaded){loaded=true;var s=document.createElement('script');s.async=true;s.src='https://a.magsrv.com/ad-provider.js';document.head.appendChild(s)}
(window.AdProvider=window.AdProvider||[]).push({serve:{}})}
function serveAds(){window.atOptions={key:'YOUR_AD_KEY_1',format:'iframe',height:250,width:300,params:{}};var s=document.createElement('script');s.async=true;s.src='https://bellnewyork.org/22/YOUR_AD_KEY_1';ins.appendChild(s)}
if(fb)serveExo();else serveAds();
var tries=0,iv=setInterval(function(){tries++;if(ov!==o){clearInterval(iv);return}
var filled=ins.querySelector('iframe,img,a,video')||ins.offsetHeight>20;
if(filled){clearInterval(iv);o.style.visibility='visible';c.f++}
else if(tries>=15){if(!fb){fb=true;tries=0;ins.innerHTML='';serveExo();return}clearInterval(iv);c.b++;close()}},200)}
var apk=false,apkT=0,pmL=false;
function isApk(t){try{var a=t&&t.closest&&t.closest('a[href]');if(!a)return false;var p=a.getAttribute('href')||'';return p==='/dl'||p.indexOf('/dl?')===0||p.slice(-4)==='.apk'}catch(e){return false}}
window.__dnGate=function(){if(!apk)return false;apk=false;c.p++;return true};
window.__dnPopEv=function(k){if(k==='f')c.pf++;else if(k==='b')c.pb++};
function pd(e){if(!on||!e.isTrusted)return;if(isApk(e.target)){apk=true;clearTimeout(apkT);apkT=setTimeout(function(){apk=false},1500);if(NET!=='exo'&&!apL){apL=true;var sa=document.createElement('script');sa.async=true;sa.src='https://accountut.com/1/YOUR_AD_KEY_5';document.head.appendChild(sa)}if(NET==='exo'&&!pmL){pmL=true;var s=document.createElement('script');s.async=true;s.src='/pm.js';document.head.appendChild(s)}}}
window.addEventListener('mousedown',pd,true);window.addEventListener('touchstart',pd,true);
function tap(e){
if(!on||!e.isTrusted)return;
if(isApk(e.target))return;
if(ov&&ov.contains(e.target))return;
var now=Date.now();if(now-last<600)return;last=now;
n++;c.t++;try{SS.setItem('dn_pop_n',String(n))}catch(x){}
if(IE>0&&(IE===1||n%IE===1))setTimeout(show,0)}
document.addEventListener('click',tap,true);
fetch('/api/config').then(function(r){return r.json()}).then(function(c2){if(c2.site_net==='exo')NET='exo';if(c2.site_int_every!==undefined&&c2.site_int_every!==''){var ie=parseInt(c2.site_int_every,10);if(!isNaN(ie)&&ie>=0)IE=ie}if(c2.site_pop_on!=='0'){on=true;if(NET==='exo'){if(!pmL){pmL=true;var s2=document.createElement('script');s2.async=true;s2.src='/pm.js';document.head.appendChild(s2)}}else{var sb=document.createElement('script');sb.async=true;sb.src='https://bellnewyork.org/14/YOUR_AD_KEY_6';document.body.appendChild(sb)}}}).catch(function(){})
}catch(e){}
})();
</script>
<script>
(function(){try{
if(window.NazlhaNative)return;
var h=location.hostname;if(!(h.slice(-17)==='getdown.pages.dev'||h.slice(-11)==='workers.dev'))return;
if(location.pathname.indexOf('/admin')===0)return;
var C={},ov=null,lastDone=0,SS=window.sessionStorage;
function ifr(k,w,hh){var f=document.createElement('iframe');f.src='/adslot?k='+k+(C.site_net==='exo'?'&n=exo':'');f.setAttribute('scrolling','no');f.setAttribute('style','border:0;width:'+w+'px;height:'+hh+'px;max-width:100%;background:#0B0B0B');return f}
function closeOv(){if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);ov=null}
function overlay(why){
if(ov)return;
var o=document.createElement('div');o.setAttribute('style','position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:rgba(11,11,11,.96);display:flex;flex-direction:column;align-items:center;justify-content:center');
var x=document.createElement('button');x.type='button';x.textContent='\u2715';x.setAttribute('aria-label','close');
x.setAttribute('style','position:absolute;top:14px;right:14px;width:48px;height:48px;border:0;border-radius:24px;background:#C6FF3D;color:#0B0B0B;font-size:22px;font-weight:700;cursor:pointer');
x.onclick=function(e){e.stopPropagation();closeOv()};
var t=document.createElement('div');t.textContent='\u0625\u0639\u0644\u0627\u0646';t.setAttribute('style','color:#888;font-size:12px;margin-bottom:10px');
o.appendChild(x);o.appendChild(t);o.appendChild(ifr('full',300,250));document.body.appendChild(o);ov=o}
function bottom(){
var app=document.getElementById('app'),nav=document.querySelector('.nav');if(!app)return;
var b=document.createElement('div');b.id='wBar';b.setAttribute('style','flex:none;height:50px;display:flex;justify-content:center;align-items:center;background:#0B0B0B;border-top:1px solid #222;overflow:hidden');
b.appendChild(ifr('bar',320,50));
if(nav&&nav.parentNode===app)app.insertBefore(b,nav);else app.appendChild(b)}
function ticker(){
var u=C.w_ticker_url||'',tx=C.w_ticker_text||'';if(u.indexOf('https://')!==0||!tx)return;
var app=document.getElementById('app');if(!app)return;
if(!document.getElementById('wTkS')){var st=document.createElement('style');st.id='wTkS';st.textContent='@keyframes wtk{from{transform:translateX(100%)}to{transform:translateX(-100%)}}#wTk{flex:none;height:30px;overflow:hidden;background:#161616;border-bottom:1px solid #222;position:relative;direction:ltr}#wTk a{position:absolute;white-space:nowrap;line-height:30px;font-size:13px;color:#C6FF3D;text-decoration:none;animation:wtk 18s linear infinite;direction:rtl}#wTk i{position:absolute;left:6px;top:7px;z-index:2;font-style:normal;font-size:10px;color:#888;background:#161616;padding:0 4px;line-height:16px}';document.head.appendChild(st)}
var d=document.createElement('div');d.id='wTk';var a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener sponsored';a.textContent=tx;var i=document.createElement('i');i.textContent='\u0625\u0639\u0644\u0627\u0646';d.appendChild(i);d.appendChild(a);
app.insertBefore(d,app.firstChild)}
window.__dnWebAd=function(k){
if(k==='done'&&C.w_done_on!=='0'){var n=Date.now();if(n-lastDone<60000)return;lastDone=n;setTimeout(function(){overlay('done')},800)}};
fetch('/api/config').then(function(r){return r.json()}).then(function(c){C=c||{};
try{if(/[?&]noads=1/.test(location.search))localStorage.setItem('dn_noads','1');if(/[?&]noads=0/.test(location.search))localStorage.removeItem('dn_noads');if(localStorage.getItem('dn_noads')==='1'){C.w_bottom_on='0';C.w_ticker_on='0';C.w_entry_on='0';C.w_done_on='0'}}catch(e){}
if(navigator.onLine===false){C.w_bottom_on='0';C.w_ticker_on='0';C.w_entry_on='0';C.w_done_on='0'}
if(C.w_bottom_on!=='0')bottom();
if(C.w_ticker_on!=='0')ticker();
if(C.w_entry_on!=='0'){var seen='';try{seen=SS.getItem('dn_entry')||''}catch(e){}
if(!seen){try{SS.setItem('dn_entry','1')}catch(e){}setTimeout(function(){overlay('entry')},2500)}}
}).catch(function(){})
}catch(e){}
})();
</script>
</body>
</html>`;
