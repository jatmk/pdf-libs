(function(){
'use strict';
const STANDALONE=false;
const mount=document.getElementById('tora-cam-app');
if(!mount || mount.hasAttribute('data-mounted'))return;
mount.setAttribute('data-mounted','4.6');
// Only packaged static markup is used here. No URL or viewer data.
mount.innerHTML="<style>\n#tc{--paper:var(--ct-card,#fff);--ink:var(--ct-text,#192635);--soft:var(--ct-input-bg,#f3f2ed);--edge:var(--ct-border,#dedfdc);--sub:var(--ct-text-dim,#586675);--accent:#ffac43;max-width:900px;margin:auto;color:var(--ink);font:15px/1.5 system-ui,sans-serif;text-align:left;letter-spacing:normal;overflow-wrap:anywhere}\n@media(prefers-color-scheme:dark){#tc{--paper:var(--ct-card,#1d232b);--ink:var(--ct-text,#f0f4f6);--soft:var(--ct-input-bg,#12171c);--edge:var(--ct-border,#37404a);--sub:var(--ct-text-dim,#b3bdca)}}\n#tc *,#tc *:before,#tc *:after{box-sizing:border-box}\n#tc [hidden]{display:none!important}\n#tc .panel{border:1px solid var(--edge);border-radius:20px;background:var(--paper);padding:clamp(12px,3vw,22px);margin-bottom:14px;box-shadow:0 5px 16px #17233508}\n#tc h2,#tc h3,#tc p{margin:0;color:inherit;text-transform:none;letter-spacing:normal}\n#tc h2{font:750 23px/1.2 system-ui;letter-spacing:-1px}\n#tc h3{font:700 17px/1.4 system-ui}\n#tc .row,#tc .between,#tc .tabs{display:flex;align-items:center;gap:9px;flex-wrap:wrap}\n#tc .between{justify-content:space-between}\n#tc .space{margin-top:14px}\n#tc .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:12px}\n#tc .sub,#tc small{font-size:13px;color:var(--sub)}\n#tc button,#tc input:not([type=checkbox]),#tc select,#tc a.download{font:600 14px system-ui;color:var(--ink);background:var(--soft);border:1px solid var(--edge);border-radius:11px;min-height:43px;padding:9px 12px;margin:0;max-width:100%;text-decoration:none;box-shadow:none;letter-spacing:0;text-transform:none}\n#tc button,#tc a.download,#tc summary{cursor:pointer}\n#tc button:hover:enabled{filter:brightness(.94)}\n#tc button:disabled{opacity:.48;cursor:default}\n#tc button.gold,#tc .tabs button.on{background:var(--accent);color:#241807;border-color:transparent}\n#tc button.red{color:#b62232;background:#ffe9e8;border-color:transparent}\n#tc .tabs{border-radius:14px;background:var(--soft);padding:4px;margin:17px 0 12px;flex-wrap:nowrap;gap:3px}\n#tc .tabs button{flex:1;padding:6px 3px;min-height:40px;border:0;font-size:14px}\n#tc label{font:600 13px/1.5 system-ui;color:inherit;display:block}\n#tc select,#tc input:not([type=checkbox]){display:block;width:100%;margin-top:5px}\n#tc input{accent-color:#e98715}\n#tc input[type=checkbox]{width:18px;height:18px;vertical-align:middle;margin:0 6px 0 0}\n#tc .stage{position:relative;isolation:isolate;background:#101b26;color:white;border-radius:16px;overflow:hidden;aspect-ratio:16/9;min-height:208px;display:grid;place-items:center}\n#tc .stage canvas,#tc .stage video,#tc .scene{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;max-height:none;margin:0;background:#101b26}\n#tc .scene{opacity:.76}\n#tc .corner{position:absolute;inset:14px 15px auto;font:600 11px ui-monospace,monospace;letter-spacing:1px;pointer-events:none}\n#tc .corner span,#tc #tc-stamp{background:#06101acf;padding:6px 9px;border-radius:7px}\n#tc #tc-stamp{position:absolute;bottom:12px;left:12px;font:12px monospace}\n#tc .badge{color:#10725d;background:#daf5e9;font:650 12px system-ui;padding:6px 10px;border-radius:18px}\n#tc #tc-start{position:relative;padding:12px 22px;font-size:15px;box-shadow:0 6px 25px #0004}\n#tc .actions button{flex:1;padding:9px 6px;min-width:80px}\n#tc details{padding:14px 0 2px;border-top:1px solid var(--edge);margin-top:15px}\n#tc summary{font-weight:700}\n#tc .item{border-top:1px solid var(--edge);padding:12px 0}\n#tc .item:first-child{border:none}\n#tc #tc-note{font-weight:500;font-size:13px;margin-top:12px}\n#tc #tc-lock{background:#000;color:white;border:0;position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;padding:25px;text-align:center}\n#tc #tc-lock[open]{display:flex;flex-direction:column;justify-content:space-between;align-items:center}\n#tc #tc-lock::backdrop{background:black}\n#tc #tc-unlock{background:#151515;border:1px solid #555;color:white;touch-action:none;user-select:none}\n#tc #tc-qr{width:176px;padding:8px;background:white;border-radius:10px}\n#tc #tc-qr img{width:100%;margin:0}\n#tc #tc-alert{padding:10px 14px;border-radius:10px;background:#fff0cb;color:#653700}\n#tc #tc-list video,#tc #tc-list img{width:100%;max-height:340px;object-fit:contain;border-radius:10px;background:#101b26}\n#tc .meter{height:5px;margin-top:12px;background:var(--soft);border-radius:5px;overflow:hidden}\n#tc .meter div{height:100%;background:#f39728;width:0}\n#tc #tc-frames,#tc #tc-qr{width:min(100%,370px);margin:12px auto;padding:0;background:white}\n#tc #tc-frames canvas,#tc #tc-qr canvas{width:100%;height:auto;display:block;image-rendering:pixelated}\n#tc #tc-scanbox{width:min(94vw,450px);background:var(--paper);color:var(--ink);border:none;border-radius:16px}\n#tc #tc-scanbox::backdrop{background:#000c}\n#tc #tc-scanvideo{width:100%;max-height:55vh;background:black;margin:10px auto}\n#tc #tc-guide li{margin:7px 0}\n#tc #tc-guide ol{padding-left:22px}\n#tc #tc-route{border-color:#df932c}\n#tc{--title:var(--ct-saffron,#a95100);--mint:#147d6b;--shade:color-mix(in srgb,var(--title) 8%,var(--paper))}\n@media(prefers-color-scheme:dark){#tc{--title:var(--ct-saffron,#ffb55d);--mint:#58d7b9}}\n#tc h2,#tc h3,#tc summary{color:var(--title)}\n#tc .row{justify-content:center}\n#tc .between>.row{justify-content:flex-start}\n#tc button,#tc a.download{min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center}\n#tc button:focus-visible,#tc a:focus-visible{outline:3px solid var(--title);outline-offset:2px}\n#tc #tc-share{min-width:min(100%,230px);padding:12px 24px;font-size:16px}\n#tc .center{text-align:center}\n#tc .banner{border-radius:14px;padding:12px;background:var(--soft);margin-top:12px}\n#tc #tc-full{position:absolute;bottom:10px;right:10px;border:1px solid #ffffff55;background:#081420c9;color:#fff;z-index:2}\n#tc .stage:fullscreen,#tc .stage.expanded{border-radius:0;background:#000;width:100%;height:100%;max-height:none}\n#tc .stage.expanded{position:fixed;inset:0;z-index:2147483645}\n#tc #tc-features{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#tc #tc-features article{border:1px solid var(--edge);border-radius:16px;background:var(--soft);background:linear-gradient(125deg,color-mix(in srgb,var(--tint) 12%,var(--paper)),var(--paper));padding:16px}\n#tc #tc-features svg{display:block;padding:9px;border-radius:12px;background:var(--tile);color:var(--tint);margin-bottom:12px}\n#tc #tc-features b{font-size:16px}\n#tc #tc-features p{margin-top:5px}\n#tc dialog:not(#tc-lock){position:fixed;inset:0;margin:auto;width:min(93vw,440px);box-sizing:border-box;max-height:90vh;max-height:90dvh;overflow:auto;border:1px solid var(--edge);background:var(--paper);color:var(--ink);border-radius:22px;padding:22px;box-shadow:0 20px 70px #0006;text-align:center}\n#tc dialog:not(#tc-lock)::backdrop,#tc #tc-scanbox::backdrop{background:#040911b8;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}\n#tc dialog label{text-align:left}\n#tc #tc-check{font:700 clamp(29px,8vw,39px) monospace;letter-spacing:.13em;background:var(--soft);padding:15px;border-radius:14px;display:block}\n#tc #tc-request .row button{flex:1}\n#tc #tc-request h3{font-size:22px}\n#tc #tc-request .eyebrow{font-size:11px;letter-spacing:.17em;font-weight:bold;color:var(--mint);margin-bottom:6px}\n#tc #tc-request .red,#tc #tc-gate .red{margin-top:14px}\n#tc .finder{overflow:hidden;position:relative;isolation:isolate;aspect-ratio:1;width:min(100%,50vh);background:#10171d;border-radius:18px;margin:15px auto}\n#tc #tc-scanvideo{object-fit:cover;height:100%;width:100%;margin:0;max-height:none}\n#tc .finder:before{content:\"\";position:absolute;inset:10%;box-shadow:0 0 0 120px #06132488;border:3px solid #ffb456;border-radius:18px}\n#tc .finder:after{content:\"\";position:absolute;left:13%;right:13%;height:2px;top:14%;background:#54ffc4;box-shadow:0 0 12px #40ffb0;animation:tcSweep 2.4s ease-in-out infinite alternate}\n@keyframes tcSweep{to{top:86%}}\n@media(prefers-reduced-motion:reduce){#tc .finder:after{animation:none;display:none}}\n#tc #tc-review canvas,#tc #tc-screen video{display:block;width:100%;max-height:48vh;object-fit:contain;background:#000;border-radius:12px}\n#tc #tc-choices{max-height:40vh;overflow:auto}\n#tc #tc-choices label{display:block;text-align:left;padding:10px;border-bottom:1px solid var(--edge)}\n#tc #tc-cliptools,#tc #tc-alerttools{border-top:1px solid var(--edge);padding-top:16px}\n#tc .hint{font-size:13px;color:var(--mint);font-weight:600}\n#tc #tc-notestate{min-height:1.5em}\n#tc #tc-usage{white-space:pre-line}\n#tc #tc-scanweb,#tc #tc-scanlocal,#tc #tc-copy,#tc #tc-notify,#tc #tc-forget,#tc #tc-apply{display:flex;margin:12px auto}\n@media(max-width:420px){#tc #tc-features{grid-template-columns:1fr}#tc #tc-features svg{float:left;margin:0 12px 12px 0}#tc .actions button{flex-basis:40%}}\n#tc #tc-scanweb,#tc #tc-scanlocal,#tc #tc-apply,#tc #tc-forget,#tc #tc-notify{display:flex;margin:14px auto 0}\n#tc #tc-qrcontrols{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}\n#tc .tabs button{min-height:44px;min-width:0}\n#tc #tc-scanbox .finder:before{border:none;background:linear-gradient(#ffb456,#ffb456) left top,linear-gradient(#ffb456,#ffb456) left top,linear-gradient(#ffb456,#ffb456) right top,linear-gradient(#ffb456,#ffb456) right top,linear-gradient(#ffb456,#ffb456) left bottom,linear-gradient(#ffb456,#ffb456) left bottom,linear-gradient(#ffb456,#ffb456) right bottom,linear-gradient(#ffb456,#ffb456) right bottom;background-size:24% 4px,4px 24%;background-repeat:no-repeat}\n#tc #tc-init,#tc #tc-feedback{padding:10px 12px;border-radius:10px;margin-bottom:12px;background:var(--soft);color:var(--ink)}\n#tc #tc-start,#tc .tabs{z-index:3;position:relative;pointer-events:auto}\n#tc #tc-art{pointer-events:none}\n\n#tc #tc-lock[open]{padding:0;overflow:hidden}\n#tc #tc-lockpanel{width:100%;height:100%;background:#000;color:white;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;gap:10px;overflow:auto;padding:18px;padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}\n#tc #tc-lockpanel button{flex-shrink:0;touch-action:none;user-select:none;-webkit-user-select:none}\n#tc #tc-lockpanel:fullscreen{height:100%;width:100%;background:#000}\n#tc #tc-lockpanel #tc-immersive{font-size:13px;margin-top:10px;background:#141414;color:white;border-color:#444}\n#tc #tc-stage[data-live-view=\"yes\"]{min-height:0;background:black;aspect-ratio:var(--tc-ratio,16/9);max-height:78vh;max-height:78svh}\n#tc #tc-stage[data-live-view=\"yes\"]:fullscreen,#tc #tc-stage[data-live-view=\"yes\"].expanded{width:100%;height:100%;max-height:none;aspect-ratio:auto}\n#tc #tc-stage #tc-remote{object-fit:contain;object-position:center;background:black}\n</style>\n<div id=\"tc\">\n<div class=\"panel\">\n<div class=\"between\"><div class=\"row\"><svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" aria-hidden=\"true\"><rect width=\"40\" height=\"40\" rx=\"13\" fill=\"#ffac43\"/><g stroke=\"#242019\" stroke-width=\"2.3\" fill=\"none\"><rect x=\"7\" y=\"12\" width=\"26\" height=\"18\" rx=\"5\"/><circle cx=\"20\" cy=\"21\" r=\"5\"/><path d=\"M15 9h10\"/></g></svg><h2>Tora Cam <small>4.6</small></h2></div><span class=\"badge\" id=\"tc-badge\">Local only</span></div>\n<div class=\"tabs\" role=\"group\" aria-label=\"Workspace\"><button type=\"button\" data-tab=\"camera\" class=\"on\" aria-pressed=\"true\">Camera</button><button type=\"button\" data-tab=\"viewer\" aria-pressed=\"false\">Viewer</button><button type=\"button\" data-tab=\"library\" aria-pressed=\"false\">Library</button></div>\n<p id=\"tc-init\" role=\"status\">Starting Tora Cam 4.6... If this message stays visible, the camera script did not finish loading.</p>\n<p id=\"tc-feedback\" role=\"status\" hidden></p>\n<div id=\"tc-monitor\">\n<div class=\"stage\" id=\"tc-stage\">\n<svg class=\"scene\" id=\"tc-art\" viewBox=\"0 0 640 360\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\">\n<defs><linearGradient id=\"tc-grad\" x2=\".85\" y2=\"1\"><stop stop-color=\"#293d50\"/><stop offset=\"1\" stop-color=\"#0c1822\"/></linearGradient></defs>\n<rect width=\"640\" height=\"360\" fill=\"url(#tc-grad)\"/>\n<g stroke=\"#70879b\" fill=\"none\" stroke-width=\"1.6\" opacity=\".53\"><path d=\"M0 285H640M0 294H640M51 286V61H218V285M62 285V72H207V285M135 72V285M62 161H207M0 348L126 294M205 360L262 294M446 360L405 294M640 348L514 294\"/>\n<circle cx=\"174\" cy=\"111\" r=\"17\" fill=\"#8198ad\" stroke=\"none\"/><path d=\"M62 197L112 139L168 209L207 161M62 223L135 194L207 241M420 78H579V181H420ZM432 90H567V169H432ZM432 152Q480 93 510 147T567 126\"/>\n<g fill=\"#182b39\"><rect x=\"351\" y=\"212\" width=\"232\" height=\"85\" rx=\"22\"/><rect x=\"335\" y=\"244\" width=\"42\" height=\"67\" rx=\"13\"/><rect x=\"557\" y=\"244\" width=\"42\" height=\"67\" rx=\"13\"/><rect x=\"377\" y=\"267\" width=\"180\" height=\"44\" rx=\"10\"/><path d=\"M468 212V310M351 311V326M581 311V326M404 261L398 227L436 222L442 261Z\"/></g>\n<path d=\"M95 266Q82 201 36 200Q49 245 95 266Q89 196 110 179Q131 221 95 266Q128 214 157 226Q144 257 95 266Z\" fill=\"#244452\"/><path d=\"M64 265H125L116 314H74Z\" fill=\"#263846\"/></g>\n<path d=\"M26 81V58H49M591 58H614V81M26 279V302H49M591 302H614V279\" fill=\"none\" stroke=\"#d6e6f5\" stroke-width=\"2\" opacity=\".7\"/></svg>\n<canvas id=\"tc-feed\" hidden></canvas><video id=\"tc-remote\" playsinline autoplay muted hidden></video>\n<button type=\"button\" class=\"gold\" id=\"tc-start\">Start camera</button>\n<div class=\"corner between\"><span id=\"tc-live\">CAMERA OFF</span><span id=\"tc-info\">STANDBY</span></div>\n<button type=\"button\" id=\"tc-full\" hidden>Fullscreen</button><span id=\"tc-stamp\" hidden></span>\n</div>\n<div id=\"tc-alert\" role=\"status\" class=\"space\" hidden></div>\n<div id=\"tc-actions\" class=\"row space actions\" hidden><button type=\"button\" id=\"tc-record\" class=\"gold\">Record</button><button type=\"button\" id=\"tc-snap\">Snapshot</button><button type=\"button\" id=\"tc-cover\">Lock screen</button><button type=\"button\" id=\"tc-mute\" hidden>Mute mic</button><button type=\"button\" id=\"tc-stop\" class=\"red\">Stop</button></div>\n<div id=\"tc-viewcontrols\" hidden>\n<div id=\"tc-wait\" class=\"banner center\" hidden></div>\n<div class=\"row space\"><button type=\"button\" id=\"tc-leave\" hidden>Disconnect</button><button type=\"button\" id=\"tc-audio\" hidden>Play / unmute</button></div>\n<div id=\"tc-alerttools\" class=\"space\"><h3>Viewer alerts</h3>\n<div class=\"row space\"><label><input type=\"checkbox\" checked id=\"tc-valerts\">Alerts</label><label><input type=\"checkbox\" id=\"tc-vchime\">Chime</label><label><input id=\"tc-vsound\" checked type=\"checkbox\">Sound events</label></div>\n<div class=\"grid space\"><label>Motion sensitivity <output id=\"tc-vnum\">6 / 10</output><input id=\"tc-vsense\" type=\"range\" min=\"1\" max=\"10\" value=\"6\"></label><label>Alert cooldown<select id=\"tc-gap\"><option value=\"5\">5 seconds</option><option value=\"15\" selected>15 seconds</option><option value=\"30\">30 seconds</option><option value=\"60\">1 minute</option></select></label></div>\n<div class=\"meter\"><div id=\"tc-vbar\"></div></div><p class=\"sub space\" id=\"tc-vhint\">Waiting for camera data.</p>\n<div class=\"row space\"><button type=\"button\" id=\"tc-reset\">Reset</button><button type=\"button\" id=\"tc-vnotify\">Enable notifications</button><button type=\"button\" id=\"tc-vtest\">Test</button></div>\n<p id=\"tc-notestate\" class=\"sub\" role=\"status\"></p></div>\n<div id=\"tc-cliptools\" class=\"space\"><h3>Shared clips</h3><p id=\"tc-transfer\" class=\"sub space\" role=\"status\"></p><div id=\"tc-screen\"></div><div id=\"tc-catalog\">No clips shared.</div></div>\n</div>\n<div id=\"tc-review\" class=\"banner\" hidden><h3>Private mask review</h3><p>Outgoing video is black. Check the mask below and adjust it in Image &amp; privacy. Audio follows the mic setting.</p><canvas id=\"tc-localview\"></canvas><div class=\"row space\"><button type=\"button\" class=\"gold\" id=\"tc-resume\">Confirm and resume video</button></div></div>\n<div class=\"space\" id=\"tc-network\">\n<label>Viewing connection<select id=\"tc-route\"><option value=\"internet\">Internet QR (recommended)</option><option value=\"wifi\">Local Wi-Fi / one QR</option><option value=\"lan\">Offline LAN / two-way QR</option></select></label>\n<p id=\"tc-routehint\" class=\"sub space\"></p><div id=\"tc-net\">\n<details><summary>Optional Internet relay</summary>\n<p class=\"sub space\">For networks that block direct connections. Use your own temporary TURN access on both devices. The relay handles encrypted traffic. Settings stay in memory and are never included in invitations.</p>\n<label class=\"space\">TURN URL<input autocomplete=\"off\" id=\"tc-turn\" placeholder=\"turns:relay.example.com:443?transport=tcp\"></label>\n<div class=\"grid space\"><label>Temporary username<input id=\"tc-user\" autocomplete=\"off\"></label><label>Temporary password<input type=\"password\" id=\"tc-pass\" autocomplete=\"off\"></label></div>\n<label class=\"space\"><input type=\"checkbox\" id=\"tc-force\">Use relay only</label>\n<button type=\"button\" class=\"space\" id=\"tc-forget\">Clear relay settings</button>\n</details></div>\n<div id=\"tc-pair\" class=\"space center\"><div class=\"row\"><button type=\"button\" id=\"tc-share\" class=\"gold\" disabled>Share live video</button><button type=\"button\" id=\"tc-end\" class=\"red\" hidden>End sharing</button></div>\n<p id=\"tc-ready\" class=\"sub space\">Start camera to share</p>\n<div id=\"tc-webcamera\" hidden><p class=\"sub space\">One viewer. Internet pairing uses PeerJS from jatmk.github.io. Confirm matching digits before sharing.</p>\n<button type=\"button\" id=\"tc-invite\" hidden>Create invitation</button>\n<div id=\"tc-linkbox\" hidden><div id=\"tc-qr\"></div><label>Private invitation &middot; expires in five minutes<input id=\"tc-link\" readonly></label><button type=\"button\" id=\"tc-copy\">Copy link</button></div></div>\n<div class=\"banner\" id=\"tc-owner\" hidden><h3>Clip permissions</h3><p id=\"tc-granted\" class=\"sub\">Live only. No clips shared.</p><div class=\"row space\"><button type=\"button\" id=\"tc-manage\">Choose clips</button><button type=\"button\" id=\"tc-revoke\">Revoke and lock</button></div></div></div>\n<div id=\"tc-local\" hidden>\n<p class=\"sub space\">Connect both devices to the same Wi-Fi or hotspot. Keep both pages open. Scan the offer, then scan the answer. Alternatively, exchange the two files or text privately. These contain network details. Each setup expires after five minutes.</p>\n<h3 id=\"tc-step\" class=\"space\">Create a local offer</h3>\n<div class=\"row space\"><button type=\"button\" class=\"gold\" id=\"tc-offer\">Create offer</button><button type=\"button\" id=\"tc-cancel\" hidden>Cancel pairing</button></div>\n<div id=\"tc-export\" hidden><div id=\"tc-offlineqr\" hidden><div id=\"tc-frames\"></div><div class=\"between\"><b id=\"tc-part\"></b><div id=\"tc-qrcontrols\"><button type=\"button\" id=\"tc-pauseqr\">Pause</button> <button type=\"button\" id=\"tc-nextqr\">Next</button></div></div></div>\n<div class=\"row space\"><a id=\"tc-download\" class=\"download\">Save file</a><button type=\"button\" id=\"tc-sendfile\">Share file</button><button type=\"button\" id=\"tc-copyfile\">Copy text</button></div>\n</div>\n<div id=\"tc-import\" hidden><button type=\"button\" id=\"tc-scanlocal\" class=\"gold space\">Scan offer</button>\n<label class=\"space\" id=\"tc-picklabel\" for=\"tc-file\">Choose pairing file</label><input type=\"file\" id=\"tc-file\" accept=\".txt,text/plain\">\n<details><summary>Or paste pairing text</summary><textarea id=\"tc-paste\" rows=\"3\" maxlength=\"96000\" spellcheck=\"false\" aria-label=\"Pairing text\" style=\"width:100%;color:inherit;background:var(--soft);border-radius:8px;padding:8px\"></textarea></details>\n<button type=\"button\" class=\"gold space\" id=\"tc-apply\">Load pairing file</button>\n</div>\n</div>\n</div>\n<div id=\"tc-camera\">\n<div class=\"grid space\">\n<label>Lens<select id=\"tc-lens\"><option value=\"environment\">Rear camera</option><option value=\"user\">Front camera</option></select></label>\n<label>Resolution<select id=\"tc-size\"><option>360</option><option>480</option><option selected>720</option><option>1080</option><option>2160</option></select></label>\n<label>Frame rate<select id=\"tc-fps\"><option>5</option><option selected>15</option><option>24</option><option>30</option><option>60</option></select></label>\n</div>\n<div class=\"row space\"><label><input type=\"checkbox\" id=\"tc-mic\">Use microphone</label><label><input type=\"checkbox\" id=\"tc-time\" checked>Timestamp</label><label><input type=\"checkbox\" id=\"tc-awake\" checked>Keep awake</label></div>\n<p class=\"sub space\" id=\"tc-help\">Use with permission. Audio is off by default. Lens, quality and audio changes apply on the next start.</p>\n<details><summary>Image &amp; privacy</summary>\n<div class=\"grid space\"><label>Camera name<input id=\"tc-name\" maxlength=\"24\" value=\"Home\"></label><label>Digital zoom<input type=\"range\" min=\"1\" max=\"3\" step=\".1\" value=\"1\" id=\"tc-zoom\"></label><label>Brightness<input id=\"tc-light\" type=\"range\" min=\"60\" max=\"180\" value=\"100\"></label></div>\n<div class=\"row space\"><label><input id=\"tc-mirror\" type=\"checkbox\">Mirror</label><label><input id=\"tc-mask\" type=\"checkbox\">Black out a region</label><button type=\"button\" id=\"tc-torch\" hidden>Flashlight</button></div>\n<div class=\"grid space\" id=\"tc-region\" hidden></div>\n<p class=\"sub space\">The black rectangle covers the same part of the frame in snapshots, clips and streams. Check the preview after changing zoom or lens. It does not mute audio.</p>\n</details>\n<details><summary>Detection &amp; recording</summary>\n<div class=\"row space\"><label><input id=\"tc-motion\" type=\"checkbox\">Motion</label><label><input id=\"tc-sound\" type=\"checkbox\" disabled>Sound</label><label><input id=\"tc-auto\" type=\"checkbox\">Record events</label></div>\n<div class=\"grid space\"><label>Sensitivity<input type=\"range\" id=\"tc-sense\" min=\"1\" max=\"10\" value=\"6\"></label><label>Motion area<select id=\"tc-zone\"><option>Whole frame</option><option>Left</option><option>Right</option><option>Center</option></select></label><label>Event length<select id=\"tc-length\"><option>10</option><option selected>20</option><option>30</option><option>60</option></select></label><label>Continuous clip length<select id=\"tc-period\"><option>30</option><option selected>60</option><option>120</option></select></label></div>\n<div class=\"meter\"><div id=\"tc-meter\"></div></div><p class=\"sub space\">Lengths in seconds. Alerts appear here and on the connected viewer. Clips save on the camera device. Leave this page open.</p>\n<button type=\"button\" id=\"tc-notify\" class=\"space\">Enable browser alerts</button>\n</details>\n</div>\n<div id=\"tc-viewer\" hidden><div id=\"tc-webviewer\">\n<button type=\"button\" id=\"tc-scanweb\" class=\"space\">Scan invitation</button><label class=\"space\">Camera invitation<input id=\"tc-code\" placeholder=\"Paste the private link or code\" autocomplete=\"off\"></label>\n<p class=\"sub space\">Confirm the number with the camera owner. Camera permission is optional and used only for scanning.</p>\n<div class=\"row space\"><button type=\"button\" id=\"tc-join\" class=\"gold\">Request view</button></div></div>\n</div>\n</div>\n<div id=\"tc-library\" hidden><h3>Private Library</h3>\n<div class=\"banner\" id=\"tc-running\" hidden><div class=\"row\"><strong id=\"tc-runningstate\"></strong><button type=\"button\" id=\"tc-libstop\" class=\"red\">Stop camera</button></div></div><p id=\"tc-vaultmsg\" class=\"space\" role=\"status\">Checking Library...</p>\n<div class=\"row space\"><button type=\"button\" id=\"tc-openvault\" hidden class=\"gold\">Setup</button><button type=\"button\" id=\"tc-lockvault\" hidden>Lock Library</button></div>\n<section class=\"banner\" id=\"tc-devicecard\" hidden>\n<div class=\"between\"><h3>Device verification</h3><strong id=\"tc-deviceflag\"></strong></div>\n<p class=\"space\" role=\"status\" id=\"tc-devicehelp\"></p>\n<div class=\"row space\"><button type=\"button\" id=\"tc-enrol\" class=\"gold\" hidden>Set up device verification</button><button type=\"button\" id=\"tc-verifydevice\" class=\"gold\" hidden>Verify and enable</button><button type=\"button\" id=\"tc-canceldevice\" hidden>Cancel setup</button></div></section><p class=\"sub space\">Encrypted on this browser after setup. Keep your passphrase safe. Clearing site data removes recordings. Use an isolated site for sensitive footage.</p>\n<div id=\"tc-shelf\" hidden>\n<div id=\"tc-libsharing\" class=\"row space\" hidden><button type=\"button\" id=\"tc-libchoose\">Choose clips</button><button type=\"button\" id=\"tc-librevoke\">Revoke clip access</button></div>\n<p class=\"sub\" id=\"tc-saved\"></p>\n<div class=\"row space\"><button type=\"button\" id=\"tc-refresh\">Refresh</button><button type=\"button\" id=\"tc-migrate\" hidden>Encrypt older items</button></div>\n<details><summary>Import exported captures</summary><label class=\"space\">JPEG, WebM or MP4, up to 256 MB each. Uses the file modification date. Videos are saved as recordings.<input id=\"tc-restorefiles\" type=\"file\" multiple accept=\"image/jpeg,video/webm,video/mp4\"></label></details>\n<div class=\"grid space\"><label>Filter by day<input type=\"date\" id=\"tc-date\"></label><label>Type<select id=\"tc-type\"><option value=\"\">All captures</option><option>Recording</option><option>Event</option><option>Snapshot</option></select></label><label>Storage limit<select id=\"tc-limit\"><option value=\"250\">250 MB</option><option selected value=\"1000\">1 GB</option><option value=\"4000\">4 GB</option></select></label></div>\n<label class=\"space\"><input type=\"checkbox\" id=\"tc-roll\">Automatically remove oldest encrypted items when full this session</label>\n<div class=\"row space\"><button type=\"button\" id=\"tc-select\">Select all filtered</button><button type=\"button\" id=\"tc-deselect\">Clear selection</button><button type=\"button\" id=\"tc-remove\" class=\"red\">Delete selected</button><button type=\"button\" id=\"tc-erase\" class=\"red\">Delete all recordings</button></div>\n<p class=\"hint space\" id=\"tc-count\"></p><p id=\"tc-usage\" class=\"sub space\"></p><div id=\"tc-list\"></div></div>\n</div>\n<p id=\"tc-note\" role=\"status\">Ready. No video leaves this device until you approve a viewer.</p>\n</div>\n<div class=\"panel\"><div class=\"between\"><h3>Activity</h3><button type=\"button\" id=\"tc-clear\">Clear log</button></div><div id=\"tc-log\" class=\"sub space\">No events this session.</div></div>\n<div class=\"panel\" id=\"tc-guide\">\n<h3>How to use Tora Cam</h3>\n<p class=\"sub space\">Use two devices you control. Get permission from anyone being recorded. The camera owner approves every session.</p>\n<details open><summary>01 &nbsp; Internet QR &middot; easiest</summary>\n<ol><li>Open this page on both devices. On the camera phone, select a lens, then tap <b>Start camera</b>.</li>\n<li>Tap <b>Share live video</b> to create an invitation. When online, Internet QR is selected by default.</li>\n<li>Scan the QR with the other phone's camera or use <b>Viewer &rarr; Scan invitation</b>. The in-app scanner requests access automatically. For an external link tap <b>Request view</b>.</li>\n<li>Compare the six digits on both devices. Only if they match, tap <b>Allow viewer</b> on the camera.</li></ol>\n<p class=\"sub\">Works across networks when a direct connection is available. If it fails, enter your own temporary TURN settings on both devices and create a new invitation.</p></details>\n<details><summary>02 &nbsp; Local Wi-Fi &middot; one QR</summary><p class=\"space\">Use the same Wi-Fi or hotspot. Choose Local Wi-Fi on the camera and follow the Internet QR steps. The invitation selects Wi-Fi mode on the viewer. Internet handles setup through PeerJS. Media uses a direct connection without configured STUN or TURN servers. Guest networks that isolate devices can prevent pairing.</p></details>\n<details><summary>03 &nbsp; Offline LAN &middot; two-way QR</summary><ol>\n<li>Load both pages before going offline. Keep both devices on the same reachable network. Choose <b>Offline LAN</b> on both.</li>\n<li>Start the camera and tap <b>Share live video</b>. On the viewer, open <b>Viewer</b> and scan the offer. Hold steady through all frames.</li>\n<li>The viewer displays an answer. On the camera, tap <b>Scan answer</b> and point the active lens at it. Match the six digits in the camera popup and approve.</li>\n</ol><p class=\"sub\">The viewer uses its camera only for scanning. Use the file or text exchange if scanning is unavailable. Exchange each item privately, then delete the files. Start again if pairing expires.</p></details>\n<details><summary>04 &nbsp; Record, lock and stop</summary><p class=\"space\">Set masks under Image &amp; privacy before pairing. Turn on the microphone before starting if needed. Tap Record or enable detection and Record events. Lock screen requests fullscreen and covers the preview. Your browser controls system bars. If they return, tap Enter fullscreen. Hold Unlock for 1.5 seconds to return. The camera stays active while you browse Library. Download clips you want to keep.</p></details>\n<details><summary>05 &nbsp; Viewer alerts and clip access</summary><p class=\"space\">Turn Motion on at the camera. The viewer controls their own sensitivity and cooldown. Enable and test notifications on the viewer. On the camera, unlock Library and tap Choose clips to allow playback. Keep Library open while sharing clips. Leaving Library or hiding the page locks it and revokes clip access.</p></details>\n<details><summary>06 &nbsp; Library access</summary><p class=\"space\">Create a Library passphrase before recording and store it safely. Unlock once with your password, tap Set up device verification, create a passkey and tap Verify and enable. Check for Enabled. After enrollment, Unlock always uses device verification. Losing access to that passkey can lock you out. Delete selected respects selection. Delete all recordings ignores filters and keeps snapshots.</p></details>\n</div><div class=\"panel space\"><h3>Features</h3><div id=\"tc-features\" class=\"space\"><article style=\"--tint:#b25a09;--tile:#ffe4bb\"><svg aria-hidden=\"true\" width=\"42\" height=\"42\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M3 5h12v14H3z M15 10l6-4v12l-6-4\"/></svg><b>Live view</b><p class=\"sub\">Pair by QR at home or away.</p></article><article style=\"--tint:#0b7967;--tile:#cdf4e6\"><svg aria-hidden=\"true\" width=\"42\" height=\"42\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M2 8Q12 0 22 8M5 12Q12 6 19 12M8 16Q12 12 16 16M12 20h.1\"/></svg><b>Offline LAN</b><p class=\"sub\">Pair with two QR sequences.</p></article><article style=\"--tint:#4157bb;--tile:#dce4ff\"><svg aria-hidden=\"true\" width=\"42\" height=\"42\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M5 16h14l-2-4V9a5 5 0 0 0-10 0v3zM10 20h4\"/></svg><b>Smart alerts</b><p class=\"sub\">Tune movement sensitivity and sound alerts.</p></article><article style=\"--tint:#a13663;--tile:#ffdfeb\"><svg aria-hidden=\"true\" width=\"42\" height=\"42\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M3 4h18v16H3zM10 8l5 4-5 4z\"/></svg><b>Private clips</b><p class=\"sub\">Choose which recordings a viewer can play.</p></article><article style=\"--tint:#6342ab;--tile:#eae1ff\"><svg aria-hidden=\"true\" width=\"42\" height=\"42\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3M12 14v3\"/></svg><b>Protected Library</b><p class=\"sub\">Set up encryption and optional passkey unlock.</p></article><article style=\"--tint:#286782;--tile:#cef0fe\"><svg aria-hidden=\"true\" width=\"42\" height=\"42\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M19 16A9 9 0 0 1 8 4a9 9 0 1 0 11 12z\"/></svg><b>Screen lock</b><p class=\"sub\">Cover the preview while keeping Stop available.</p></article></div><p class=\"sub space\">Keep the page in the foreground. A refresh ends sharing. Use a dedicated site for sensitive footage. Other page scripts could read unlocked content. Anyone viewing can capture the stream.</p></div>\n<dialog id=\"tc-request\" aria-labelledby=\"tc-ask\" hidden>\n<div class=\"eyebrow\">LIVE VIEW REQUEST</div><h3 id=\"tc-ask\">Allow live viewing?</h3>\n<p id=\"tc-access\" class=\"space\"></p><strong id=\"tc-check\" class=\"space\"></strong>\n<p class=\"space\">Confirm that the viewer shows the same number. Saved clips stay private.</p>\n<div class=\"row space\"><button type=\"button\" id=\"tc-no\" autofocus>Decline</button><button type=\"button\" id=\"tc-yes\" class=\"gold\">Allow viewer</button></div>\n<button type=\"button\" class=\"red\" id=\"tc-emergency\">Stop camera</button></dialog>\n<dialog id=\"tc-gate\" aria-labelledby=\"tc-gtitle\"><h3 id=\"tc-gtitle\">Unlock Library</h3>\n<p class=\"sub space\" id=\"tc-ghelp\"></p>\n<label class=\"space\">Library passphrase<input type=\"password\" id=\"tc-secret\" autocomplete=\"off\" maxlength=\"256\"></label>\n<label class=\"space\" id=\"tc-repeat\">Confirm passphrase<input type=\"password\" id=\"tc-confirm\" autocomplete=\"off\" maxlength=\"256\"></label>\n<div class=\"row space\"><button type=\"button\" id=\"tc-back\">Cancel</button><button type=\"button\" class=\"gold\" id=\"tc-enter\">Unlock</button></div>\n<p id=\"tc-gerr\" role=\"status\" class=\"space\"></p></dialog>\n<dialog id=\"tc-picker\" aria-labelledby=\"tc-ptitle\"><h3 id=\"tc-ptitle\">Share recordings</h3>\n<p class=\"sub space\">Only this viewer can request selected clips. Playback can be captured. Locking the Library revokes access.</p>\n<div id=\"tc-choices\" class=\"space\"></div>\n<label class=\"space\"><input type=\"checkbox\" id=\"tc-events\">Include new event clips while unlocked</label>\n<label class=\"space\"><input type=\"checkbox\" id=\"tc-dl\">Show download button</label>\n<div class=\"row space\"><button type=\"button\" id=\"tc-pcancel\">Cancel</button><button type=\"button\" id=\"tc-grant\" class=\"gold\">Apply access</button></div></dialog>\n<dialog id=\"tc-scanbox\"><h3>Scan invitation</h3><div class=\"finder\"><video id=\"tc-scanvideo\" muted playsinline autoplay></video></div><button type=\"button\" id=\"tc-scanlight\" hidden>Flashlight</button><p id=\"tc-scanmsg\" role=\"status\"></p><button type=\"button\" id=\"tc-closescan\" class=\"space\">Cancel scan</button></dialog>\n<dialog id=\"tc-lock\" aria-label=\"Camera active\"><div id=\"tc-lockpanel\"><div><strong id=\"tc-lockstate\">Camera active</strong><p id=\"tc-lockinfo\"></p><button type=\"button\" hidden id=\"tc-immersive\">Enter fullscreen</button></div><button type=\"button\" id=\"tc-unlock\">Hold 1.5 seconds to unlock</button><button type=\"button\" id=\"tc-kill\" class=\"red\">Stop camera</button></div></dialog>\n</div>\n";
const root=document.getElementById('tc'), $=k=>root.querySelector('#tc-'+k), click=(k,f)=>$(k).onclick=f;
root.querySelectorAll('button').forEach(b=>b.type='button');
try{const limit=localStorage.getItem('tc-limit');if(['250','1000','4000'].includes(limit))$('limit').value=limit}catch(e){}
$('limit').onchange=()=>{try{localStorage.setItem('tc-limit',$('limit').value)}catch(e){}};
const feed=$('feed'),ctx=feed.getContext('2d'),raw=document.createElement('video'),remote=$('remote'),probe=document.createElement('canvas');
raw.muted=true;raw.playsInline=true;probe.width=80;probe.height=45;
const px=probe.getContext('2d',{willReadFrequently:true});
let inLibrary=false,mode='camera',source,output,session=0,timer,wake,ac,analyser,prev,lastSample=0,lastEvent=0,notice=false,torch=false;
let rec,continuous=false,cut,recordStart,peer,channel,call,paired=false,expiry,serial=0,requestId,urls=[],log=[],dbPromise,dirty=0;
const value=k=>Number($(k).value), on=k=>$(k).checked, show=(k,b)=>$(k).hidden=!b;
const time=()=>new Date().toLocaleTimeString(), note=t=>$('note').textContent=t;
function report(t){note(t);log.unshift(time()+'  '+t);log=log.slice(0,30);$('log').textContent=log.join('\n');$('log').style.whiteSpace='pre-line'}
click('clear',()=>{log=[];$('log').textContent='No events this session.'});
function status(){
 networkUI();
 const live=!!output;
 show('running',inLibrary&&live);show('libsharing',inLibrary&&paired&&mode==='camera');
 $('runningstate').textContent=(rec?'Recording':'Camera active')+(micLive()?' / Mic on':' / Mic off')+(paired?' / Live viewer':'');
 show('viewcontrols',mode==='viewer');show('network',mode!=='viewer'||!paired);show('mute',live&&on('mic'));$('mute').textContent=micLive()?'Mute mic':'Unmute mic';
 show('owner',paired&&mode==='camera');show('wait',mode==='viewer'&&!!requestId&&!paired);
 $('leave').textContent=paired?'Disconnect':'Cancel request';
 $('badge').textContent=paired?'1 viewer':peer?'Pairing':live?'Camera active':'Local only';
 $('live').textContent=rec?'REC '+Math.floor((Date.now()-recordStart)/1000)+'s':live?'LIVE':mode==='viewer'?(paired?'LIVE':'VIEWER'):'CAMERA OFF';
 $('info').textContent=live?feed.width+' x '+feed.height:paired?'WEBRTC':'STANDBY';
 $('lockstate').textContent='Camera active'+(rec?' / Recording':'');
 $('lockinfo').textContent=(micLive()?'Mic on':'Mic off')+' / '+(paired?'1 viewer':pending?'Viewer request pending':'No viewers');
 $('record').textContent=rec?'End clip':'Record';
 $('record').className=rec?'red':'gold';
 show('actions',live);show('feed',live);show('start',mode==='camera'&&!live);
 show('art',!live&&!remote.srcObject);show('remote',!!remote.srcObject);
 show('stamp',live);$('stamp').textContent=(micLive()?'MIC ON':'MIC OFF')+(paired?' / SHARING':'');
 $('invite').disabled=!live||!!peer;show('end',!!peer&&mode==='camera');show('leave',!!peer&&mode==='viewer');
 $('join').disabled=!!peer;show('audio',!!remote.srcObject);show('full',!!remote.srcObject);
}
function feedback(t){$('feedback').textContent=t;show('feedback',!!t)}
click('libstop',stop);
function tab(t){
 feedback('');
 if(t==='library'&&inLibrary)return;
 if(t==='viewer'&&output){feedback('Stop the camera before switching to Viewer.');return}
 if(t!=='viewer'&&mode==='viewer'&&peer){feedback('Disconnect the viewer first.');return}
 if(t!==mode&&mode==='camera'&&!output&&$('start').disabled)stop();
 const next=t==='library'?'camera':t;
 if(next!==mode&&(working||workingWeb)){feedback('Wait for pairing to finish or cancel.');return}
 if(next!==mode&&!peer){serial++;wipePairing()}
 if(inLibrary||next!==mode)lockVault();
 inLibrary=t==='library';mode=next;
 root.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('on',b.dataset.tab===t);b.setAttribute('aria-pressed',String(b.dataset.tab===t))});
 show('monitor',!inLibrary);for(const k of ['viewer','library','camera'])show(k,t===k);
 status();if(inLibrary)return library();clearUrls()
}
root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
for(const [k,n] of [['size','p'],['fps',' fps']])for(const opt of $(k).options){opt.value=opt.text;opt.text+=n}
for(const [k,label,v] of [['x','Left',25],['y','Top',25],['w','Width',50],['h','Height',50]]){
 let l=document.createElement('label');l.textContent=label+' (%)';let r=document.createElement('input');r.type='range';r.id='tc-'+k;r.max=100;r.min=k==='w'||k==='h'?1:0;r.value=v;l.append(r);$('region').append(l)
}
$('mask').onchange=()=>show('region',on('mask'));
$('mic').onchange=()=>{$('sound').disabled=!on('mic');if(!on('mic'))$('sound').checked=false};
async function awake(){
 if(!output||!on('awake')){if(wake)wake.release().catch(()=>{});wake=null;return}
 if(wake&&!wake.released)return;
 try{const token=await navigator.wakeLock.request('screen');if(!output||!on('awake'))token.release();else wake=token}catch(e){note('Keep awake unavailable. Keep your screen on manually.')}
}
$('awake').onchange=awake;
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&output){awake();prev=null;if(ac)ac.resume().catch(()=>{})}});
function alertUser(t){
 report(t);$('alert').textContent=time()+'  '+t;show('alert',true);
 notifyOS(t)
}
function sample(){
 let triggered='',level=0;
 if(on('motion')){
  px.drawImage(feed,0,0,80,45);let data=px.getImageData(0,0,80,45).data,changed=0,count=0,zone=$('zone').selectedIndex;
  if(prev)for(let i=0;i<data.length;i+=4){
   const x=i/4%80;if((zone===1&&x>=40)||(zone===2&&x<40)||(zone===3&&(x<20||x>=60)))continue;
   count++;if(Math.abs(data[i+1]-prev[i+1])>26)changed++;
  }
  prev=data;level=changed/(count||1);if(level>(11-value('sense'))*.009)triggered='Motion detected';
 }else prev=null;
 if(paired&&channel?.open&&Date.now()-lastScore>=250){lastScore=Date.now();send(channel,{t:'score',score:level,enabled:on('motion'),recording:!!rec,at:Date.now()})}
 if(on('sound')&&analyser&&micLive()){
  const bytes=new Uint8Array(analyser.fftSize);analyser.getByteTimeDomainData(bytes);let sum=0;
  for(const b of bytes)sum+=(b-128)**2;
  const rms=Math.sqrt(sum/bytes.length)/128;level=Math.max(level,rms);
  if(rms>(11-value('sense'))*.018)triggered='Sound detected';
 }
 $('meter').style.width=Math.min(100,level*500)+'%';
 if(triggered&&Date.now()-lastEvent>8000){
  lastEvent=Date.now();alertUser(triggered);
  if(paired&&channel?.open)send(channel,{event:triggered,at:Date.now()});
  if(on('auto')&&!rec&&!$('scanbox').open)record(false);
 }
}
let geometry='',settle=0,review=false,lastScore=0;
function micLive(){return !!source?.getAudioTracks().some(t=>t.enabled&&t.readyState!=='ended')}
click('mute',()=>{if(source){const next=!micLive();source.getAudioTracks().forEach(t=>t.enabled=next);status()}});
click('resume',()=>{if(review&&Date.now()>=settle){review=false;show('review',false);prev=null;draw()}});
function picture(g,W,H,z){
 const w=raw.videoWidth,h=raw.videoHeight,s=Math.min(W/w,H/h)*z;
 g.fillStyle='#000';g.fillRect(0,0,W,H);
 g.save();if(on('mirror')){g.translate(W,0);g.scale(-1,1)}
 g.filter='brightness('+value('light')+'%)';g.drawImage(raw,(W-s*w)/2,(H-s*h)/2,w*s,h*s);g.restore();
 if(on('mask')){
  g.fillStyle='black';g.fillRect(Math.min(value('x'),100-value('w'))*W/100,Math.min(value('y'),100-value('h'))*H/100,value('w')*W/100,value('h')*H/100)
 }
}
// Keep each recorder's dimensions stable while the live WebRTC track rotates.
let clipSurface=null;
function copyClipFrame(){
 if(!clipSurface)return;
 const {canvas,g}=clipSurface,w=canvas.width,h=canvas.height;
 const k=Math.min(w/feed.width,h/feed.height),fw=feed.width*k,fh=feed.height*k;
 if(fw<w||fh<h){g.fillStyle='#000';g.fillRect(0,0,w,h)}
 g.drawImage(feed,(w-fw)/2,(h-fh)/2,fw,fh)
}
function draw(){
 if(!source)return;
 try{paintLive()}finally{copyClipFrame()}
}
function paintLive(){
 if(!source)return;
 const z=value('zoom'),key=raw.videoWidth+'x'+raw.videoHeight;
 if(raw.readyState>=2&&raw.videoWidth&&raw.videoHeight&&geometry!==key){
  if(feed.width!==raw.videoWidth)feed.width=raw.videoWidth;
  if(feed.height!==raw.videoHeight)feed.height=raw.videoHeight;
 }
 const W=feed.width,H=feed.height;
 if(raw.readyState<2||!raw.videoWidth||!raw.videoHeight){ctx.fillStyle='black';ctx.fillRect(0,0,W,H);prev=null;return}
 if(geometry&&key!==geometry){
  settle=Date.now()+350;prev=null;
  if(on('mask')){review=true;show('review',true);$('resume').disabled=true;report('Check the privacy mask. Shared video remains black until confirmed.')}
 }
 geometry=key;
 if(Date.now()<settle||review){
  ctx.fillStyle='black';ctx.fillRect(0,0,W,H);
  if(review&&Date.now()>=settle){
   const local=$('localview');if(local.width!==W||local.height!==H){local.width=W;local.height=H}
   picture(local.getContext('2d'),W,H,z);$('resume').disabled=false
  }
  if(Date.now()-lastSample>250){lastSample=Date.now();status()}
  return
 }
 picture(ctx,W,H,z);
 if(Date.now()-lastSample>250){lastSample=Date.now();sample();status()}
 if(on('time')){
  const f=Math.max(12,Math.round(W/49));ctx.font=f+'px monospace';ctx.fillStyle='#000a';ctx.fillRect(0,H-f*2,W,f*2);ctx.fillStyle='white';ctx.fillText($('name').value+'  '+new Date().toLocaleString(),f/2,H-f*.65,W-f)
 }
}
function stopTracks(s){if(s)s.getTracks().forEach(t=>t.stop())}
function stop(){
 feedback('');
 session++;geometry='';settle=0;review=false;show('review',false);$('localview').width=1;continuous=false;finish();endShare();clearInterval(timer);
 stopTracks(output);stopTracks(source);source=output=null;raw.srcObject=null;prev=null;torch=false;
 if(ac)ac.close().catch(()=>{});ac=analyser=null;awake();
 closeCover();
 ctx.clearRect(0,0,feed.width,feed.height);show('torch',false);show('alert',false);$('meter').style.width='0';
 for(const k of ['lens','fps','size','mic','start'])$(k).disabled=false;
 report('Camera stopped.');status();
}
click('stop',stop);click('kill',stop);
function cameraHelp(){
 if(['content:','file:','blob:'].includes(location.protocol))return 'This browser cannot access the camera from this downloaded file. Open the published HTTPS Cam page directly in Chrome.';
 if(window.isSecureContext===false)return 'Camera access needs a secure page. Use the HTTPS address directly.';
 if(window.top&&window.top!==window)return 'Open the HTTPS Cam page directly, outside the embedded preview.';
 return 'Open the published HTTPS page in a browser that supports camera access.'
}
click('start',async()=>{
 const id=++session;
 for(const k of ['lens','fps','size','mic','start'])$(k).disabled=true;
 feedback('Waiting for camera permission. Allow access in your browser or choose another tab to cancel.');
 try{
  if(!navigator.mediaDevices?.getUserMedia||window.isSecureContext===false)throw Error(cameraHelp());
  if(!feed.captureStream)throw Error('This browser cannot stream a masked camera image. Open the HTTPS page in an updated browser.');
  if(on('mic')&&window.AudioContext){ac=new AudioContext();ac.resume().catch(()=>{})}
  const height=value('size'),fps=value('fps');
  const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:$('lens').value},width:{ideal:Math.round(height*16/9)},height:{ideal:height},frameRate:{ideal:fps}},audio:on('mic')});
  if(id!==session){stopTracks(s);return}
  source=s;raw.srcObject=s;await raw.play();if(id!==session)return;
  const video=s.getVideoTracks()[0];
  video.onended=()=>{if(session===id){stop();if(confirm('Camera track ended. Restart camera? You will need to approve sharing again.'))$('start').click()}};
  if(!raw.videoWidth||!raw.videoHeight)throw Error('Camera did not provide a picture.');
  feed.width=raw.videoWidth;feed.height=raw.videoHeight;
  if(ac&&s.getAudioTracks().length){analyser=ac.createAnalyser();analyser.fftSize=1024;ac.createMediaStreamSource(s).connect(analyser)}
  if(on('sound')&&!analyser){$('sound').checked=false;alertUser('Sound detection unavailable.')}
  lastEvent=0;draw();output=feed.captureStream(fps);
  s.getAudioTracks().forEach(t=>output.addTrack(t));
  timer=setInterval(draw,1000/fps);show('torch',!!video.getCapabilities?.().torch);$('torch').textContent='Flashlight';
  feedback('');status();report('Camera started. '+(on('mic')?'Audio enabled.':'Audio off.'));awake();
 }catch(e){if(id===session){stop();const reason=({NotAllowedError:((['content:','file:','blob:'].includes(location.protocol)||window.isSecureContext===false)?cameraHelp():'Camera access denied. Check Chrome site permissions and Android app permissions. If the microphone is enabled, allow it too or switch it off.'),NotReadableError:'Camera is busy. Close other camera apps and try again.',NotFoundError:'Camera or microphone not found. Try turning off Use microphone.',OverconstrainedError:'Try a lower resolution or a different lens.'})[e.name]||e.message||'Could not start the camera.';feedback(reason);report(reason)}}
});
click('torch',async()=>{try{await source.getVideoTracks()[0].applyConstraints({advanced:[{torch:!torch}]});torch=!torch;$('torch').textContent=torch?'Light off':'Flashlight'}catch(e){note('Flashlight unavailable.')}});
const lockPanel=$('lockpanel');
const currentFull=()=>document.fullscreenElement||document.webkitFullscreenElement;
function lockButtons(){
 show('immersive',$('lock').open&&currentFull()!==lockPanel&&!!(lockPanel.requestFullscreen||lockPanel.webkitRequestFullscreen))
}
function leaveLockFull(){
 if(currentFull()!==lockPanel)return;
 try{const exit=document.exitFullscreen||document.webkitExitFullscreen;Promise.resolve(exit.call(document)).catch(()=>{})}catch(e){}
}
function closeCover(){
 if(!$('lock').open)return;
 leaveLockFull();$('lock').close()
}
async function enterLockFull(){
 if(!$('lock').open||currentFull())return;
 const request=lockPanel.requestFullscreen||lockPanel.webkitRequestFullscreen;
 if(!request)return;
 try{
  await request.call(lockPanel,{navigationUI:'hide'});
  if(!$('lock').open)leaveLockFull()
 }catch(e){}finally{lockButtons()}
}
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,lockButtons);
click('immersive',enterLockFull);
click('cover',()=>{if(!output)return;if(!$('lock').showModal)return note('Overlay requires a browser with dialog support.');lockVault();$('lock').showModal();$('unlock').focus();status();enterLockFull()});
$('lock').oncancel=e=>e.preventDefault();
let hold;
const release=()=>clearTimeout(hold);
function unlock(){release();hold=setTimeout(()=>{closeCover()},1500)}
$('unlock').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);unlock()};
$('unlock').onpointerup=$('unlock').onpointercancel=$('unlock').onblur=$('unlock').onkeyup=release;
$('unlock').onkeydown=e=>{if(!e.repeat&&(e.key==='Enter'||e.key===' '))unlock()};
$('lock').onclose=()=>{release();if(!$('lock').open){leaveLockFull();promptViewer()}};
window.addEventListener('pagehide',()=>{lockVault();stop();clearUrls()});
const subtle=window.crypto?.subtle,enc=new TextEncoder(),dec=new TextDecoder();
const rand=n=>crypto.getRandomValues(new Uint8Array(n)),rsa={name:'RSA-OAEP',hash:'SHA-256'};
let privateKey=null,vaultEpoch=0,wrapKey=null,unlocking=false,gateCancel,visibleItems=[],shelfItems=[],pendingWrite=Promise.resolve();
const selected=new Set();
function database(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const q=indexedDB.open('ToraCamMedia',2);
  q.onupgradeneeded=()=>{
   if(!q.result.objectStoreNames.contains('media'))q.result.createObjectStore('media',{keyPath:'id',autoIncrement:true});
   if(!q.result.objectStoreNames.contains('keys'))q.result.createObjectStore('keys')
  };
  q.onblocked=()=>report('Close other Tora Cam tabs to upgrade storage.');
  q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();resolve(q.result)};q.onerror=()=>reject(q.error)
 }).catch(e=>{dbPromise=null;throw e});return dbPromise
}
async function transaction(name,write,fn){
 const db=await database();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(name,write?'readwrite':'readonly');let result,reason;
  tx.oncomplete=()=>resolve(result?.result);tx.onabort=()=>reject(Error(reason||'Storage unavailable or full. Check browser storage.'));
  result=fn(tx.objectStore(name),msg=>{reason=msg;tx.abort()})
 })
}
const getConfig=()=>transaction('keys',false,s=>s.get('vault'));
const items=()=>transaction('media',false,s=>s.getAll());
const importAES=raw=>subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
async function passwordKey(password,salt){
 const k=await subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);
 return subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function seal(key,data,tag){
 const iv=rand(12);return {iv,body:await subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(tag)},key,data)}
}
const unseal=(key,x,tag)=>subtle.decrypt({name:'AES-GCM',iv:x.iv,additionalData:enc.encode(tag)},key,x.body);
async function enroll(password){
 const pair=await subtle.generateKey({...rsa,modulusLength:3072,publicExponent:new Uint8Array([1,0,1])},true,['encrypt','decrypt']);
 const secret=await subtle.exportKey('pkcs8',pair.privateKey),salt=rand(16),k=await passwordKey(password,salt);
 const cfg={salt,publicKey:pair.publicKey,wrapped:await seal(k,secret,'vault4')};
 const proof=await unseal(await passwordKey(password,salt),cfg.wrapped,'vault4');
 const key=await subtle.importKey('pkcs8',proof,rsa,false,['decrypt']);
 const test=rand(32),check=await subtle.decrypt(rsa,key,await subtle.encrypt(rsa,pair.publicKey,test));
 if(!test.every((b,i)=>new Uint8Array(check)[i]===b))throw Error('Vault verification failed.');
 await transaction('keys',true,s=>s.add(cfg,'vault'));return secret
}
async function deviceKey(device){
 const cred=await navigator.credentials.get({publicKey:{challenge:rand(32),allowCredentials:[{type:'public-key',id:device.id}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:device.salt}}}}});
 const bytes=cred?.getClientExtensionResults().prf?.results?.first;
 if(bytes?.byteLength!==32)throw Error('noPRF');
 return importAES(bytes)
}
async function entryButton(){
 const epoch=vaultEpoch;
 show('openvault',false);$('vaultmsg').textContent='Checking Library...';
 try{
  const cfg=await getConfig();if(epoch!==vaultEpoch||privateKey||!inLibrary)return;
  deviceConfig=cfg?.device?cfg:null;
  if(cfg)renderDevice(!!cfg.device);else deviceUI('new','');
  $('openvault').textContent=cfg?.device?'Unlock with device':cfg?'Unlock':'Setup';
  $('vaultmsg').textContent=!cfg?'Create a password to protect recordings.':cfg.device?'Locked. Use device verification.':'Locked. Use your Library password.';
  show('openvault',true)
 }catch(e){$('vaultmsg').textContent='Unable to read Library storage. Check browser permissions.'}
}
function clearUrls(){
 ++dirty;urls.forEach(u=>URL.revokeObjectURL(u));urls=[];$('list').replaceChildren();selected.clear();visibleItems=[];shelfItems=[];$('usage').textContent='';$('count').textContent=''
}
function lockVault(){
 ++vaultEpoch;candidate=null;deviceConfig=null;deviceUI('new','');privateKey=null;wrapKey=null;gateCancel?.();clearUrls();revoke();
 $('choices').replaceChildren();if($('picker').open)$('picker').close();
 show('shelf',false);show('lockvault',false);show('openvault',false);if(inLibrary)entryButton()
}
async function authorize(){
 if(!inLibrary)return false;if(privateKey)return true;
 if(unlocking||document.hidden)return false;
 const epoch=vaultEpoch;unlocking=true;
 try{
  if(!subtle)throw Error('Use HTTPS for encrypted recording.');
  const cfg=deviceConfig||await getConfig();if(epoch!==vaultEpoch)return false;
  if(cfg?.device){
   try{
    $('vaultmsg').textContent='Waiting for device verification...';
    const k=await deviceKey(cfg.device);
    if(!await foreground())throw Error('hidden');
    const stored=await getConfig();
    if(!stored?.device)throw Error('missing');
    const secret=await unseal(k,stored.device.wrapped,'device4');
    const key=await subtle.importKey('pkcs8',secret,rsa,false,['decrypt']);
    if(epoch!==vaultEpoch||!inLibrary||document.hidden)return false;
    privateKey=key;wrapKey=null;return true
   }catch(e){if(epoch===vaultEpoch)$('vaultmsg').textContent=problem(e)+' Library locked. Tap Unlock with device to retry.';return false}
  }
  const gate=$('gate');$('secret').value=$('confirm').value=$('gerr').textContent='';
  $('gtitle').textContent=cfg?'Unlock Library':'Set up Library';
  $('ghelp').textContent=cfg?'Enter your Library password.':'Use at least 12 characters. Store your password safely.';
  $('enter').textContent=cfg?'Unlock':'Setup';show('repeat',!cfg);
  return await new Promise((resolve,reject)=>{
   let busy=false,done=false;
   function close(result){
    if(done)return;done=true;gateCancel=null;
    $('secret').value=$('confirm').value='';$('enter').onclick=null;
    if(gate.open)gate.close();resolve(result)
   }
   gateCancel=()=>close(false);gate.oncancel=e=>{e.preventDefault();close(false)};
   click('back',gateCancel);
   async function verify(){
    if(busy||done)return;
    const password=$('secret').value;
    if(!cfg&&(password.length<12||password!==$('confirm').value)){$('gerr').textContent='Enter two matching passphrases of at least 12 characters.';return}
    busy=true;$('gerr').textContent='Verifying...';
    try{
     if(!cfg)await enroll(password);
     const current=cfg||await getConfig();
     const k=await passwordKey(password,current.salt);
     const rawKey=await unseal(k,current.wrapped,'vault4');
     const key=await subtle.importKey('pkcs8',rawKey,rsa,false,['decrypt']);
     if(done||epoch!==vaultEpoch||!inLibrary||document.hidden)return close(false);
     privateKey=key;wrapKey=k;close(true)
    }catch(e){if(!done)$('gerr').textContent=cfg?'Verification failed. Retry or use your Library passphrase.':'Could not create Library. Check browser storage and retry.'}
    finally{busy=false}
   }
   click('enter',verify);
   $('secret').onkeydown=e=>{if(e.key==='Enter'&&cfg)verify(false)};
   $('confirm').onkeydown=e=>{if(e.key==='Enter')verify(false)};
   gate.showModal();$('secret').focus()
  })
 }catch(e){report(e.message);return false}finally{unlocking=false}
}
let candidate=null,busyDevice=false,deviceTimer,deviceConfig=null;
function available(){
 return window.isSecureContext!==false&&!!window.PublicKeyCredential&&!!navigator.credentials?.get&&!!navigator.credentials?.create
}
function deviceUI(state,message){
 const enabled=state==='enabled',pending=state==='pending';
 show('devicecard',state!=='new');
 $('deviceflag').textContent=enabled?'Enabled':pending?'Step 2 of 2':state==='unsupported'?'Unavailable':'Off';
 $('deviceflag').style.color=enabled?'var(--mint)':'var(--title)';
 $('devicehelp').textContent=message;
 show('enrol',!!privateKey&&!!wrapKey&&!enabled&&state!=='unsupported'&&!pending);
 show('verifydevice',pending&&!!privateKey);
 show('canceldevice',pending&&!!privateKey);
}
function renderDevice(enabled){
 if(enabled)return deviceUI('enabled','This Library uses device verification. Your device chooses fingerprint, face or screen lock.');
 if(!available())return deviceUI('unsupported','Passkeys are unavailable here. Use a supported browser on the published HTTPS page. Password unlock is still active.');
 if(candidate)return deviceUI('pending','Passkey created. Tap Verify and enable to finish. Password unlock is still active.');
 deviceUI('off',privateKey?'Step 1 of 2. Create a passkey, then verify it. Back up important clips first. There is no password fallback after activation.':'Unlock with your Library password once to set up device verification.');
}
function problem(e){
 if(e?.name==='NotAllowedError'||e?.name==='AbortError')return 'Verification was canceled or timed out.';
 if(e?.name==='SecurityError')return 'Open the HTTPS page directly on the original site.';
 if(e?.name==='NotSupportedError'||e?.message==='noPRF')return 'The browser or passkey provider did not provide the encryption key (WebAuthn PRF). Try a compatible provider.';
 if(e?.name==='InvalidStateError')return 'This passkey could not be created. Check your device passkey settings.';
 return 'Could not verify the passkey or read the saved key. Check the device and browser profile.'
}
async function foreground(){
 if(!document.hidden)return true;
 return new Promise(resolve=>{
  function finish(){clearTimeout(timer);document.removeEventListener('visibilitychange',resume);resolve(!document.hidden)}
  function resume(){if(!document.hidden)finish()}
  const timer=setTimeout(finish,8000);document.addEventListener('visibilitychange',resume)
 })
}
async function setupDevice(verify){
 if(!inLibrary||!privateKey||!wrapKey||busyDevice||!available()||verify!==!!candidate)return;
 if(verify&&!confirm('Enable device-only unlock? Losing this passkey can lock you out of saved recordings.'))return;
 const epoch=vaultEpoch;
 busyDevice=true;
 for(const k of ['enrol','verifydevice','canceldevice'])$(k).disabled=true;
 $('devicehelp').textContent=verify?'Confirm your passkey on this device.':'Follow the device prompt to create your passkey.';
 const active=()=>epoch===vaultEpoch&&inLibrary&&privateKey&&wrapKey;
 deviceTimer=setTimeout(()=>{if(active())lockVault()},75000);
 try{
  if(!verify){
   const salt=rand(32);
   const c=await navigator.credentials.create({publicKey:{rp:{name:'Tora Cam'},user:{id:rand(32),name:'Tora Library',displayName:'Tora Library'},challenge:rand(32),pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{userVerification:'required',authenticatorAttachment:'platform',residentKey:'preferred'},extensions:{prf:{}},timeout:60000}});
   if(!await foreground()||!active())return;
   if(!c?.rawId?.byteLength)throw Error('noCredential');
   candidate={id:c.rawId,salt};renderDevice(false);return
  }
  const device={...candidate},key=await deviceKey(device);
  if(!await foreground()||!active())return;
  const cfg=await getConfig();if(!active())return;
  if(cfg.device){lockVault();return}
  const secret=await unseal(wrapKey,cfg.wrapped,'vault4');
  device.wrapped=await seal(key,secret,'device4');
  const proof=await unseal(key,device.wrapped,'device4');
  await subtle.importKey('pkcs8',proof,rsa,false,['decrypt']);
  if(!active()||document.hidden)return;
  await transaction('keys',true,(s,abort)=>{
   const q=s.get('vault');q.onsuccess=()=>{
    if(!active()||q.result?.device||!q.result)return abort('Library changed. Reopen Library.');
    s.put({...q.result,device},'vault')
   }
  });
  if(!active())return;
  const saved=await getConfig();
  if(!saved?.device)throw Error('storage');
  await unseal(key,saved.device.wrapped,'device4');
  if(!active())return;
  candidate=null;wrapKey=null;deviceConfig=saved;
  renderDevice(true);$('vaultmsg').textContent='Device verification enabled. Lock Library to test your next unlock.';
 }catch(e){
  if(active()){
   const cfg=await getConfig().catch(()=>null);
   if(!active())return;
   if(!cfg||cfg.device){lockVault();return}
   if(e.message==='noPRF'||e.name==='NotSupportedError')candidate=null;
   deviceUI(candidate?'pending':'off',problem(e)+' Password unlock is still active.')
  }
 }finally{
  clearTimeout(deviceTimer);busyDevice=false;
  for(const k of ['enrol','verifydevice','canceldevice'])$(k).disabled=false;
  if(epoch===vaultEpoch){if(document.hidden)lockVault();else show('shelf',!!privateKey)}
 }
}
click('enrol',()=>setupDevice(false));
click('verifydevice',()=>setupDevice(true));
click('canceldevice',()=>{if(!busyDevice){candidate=null;renderDevice(false)}});
async function encryptItem(x){
 const cfg=await getConfig();if(!cfg)throw Error('Set up your Library before recording.');
 const rawKey=rand(32),key=await importAES(rawKey),tag=randomId();
 const wrapped=await subtle.encrypt(rsa,cfg.publicKey,rawKey);
 const meta=await seal(key,enc.encode(JSON.stringify({kind:x.kind,at:x.at,mime:x.blob.type,duration:x.duration||0,bytes:x.blob.size})),tag+'-meta');
 const chunks=[];
 for(let i=0;i<x.blob.size;i+=1048576){
  const chunk=await seal(key,await x.blob.slice(i,i+1048576).arrayBuffer(),tag+'-'+i);
  chunks.push(new Blob([chunk.iv,chunk.body]))
 }
 return {v:4,tag,wrapped,meta,blob:new Blob(chunks)}
}
async function keyFor(x,priv){
 if(!priv||priv!==privateKey)throw Error('Library locked.');
 return importAES(await subtle.decrypt(rsa,priv,x.wrapped))
}
async function metadata(x,priv){
 if(x.v!==4)return {id:x.id,kind:x.kind,at:x.at,bytes:x.blob.size,legacy:true};
 const key=await keyFor(x,priv);
 return {...JSON.parse(dec.decode(await unseal(key,x.meta,x.tag+'-meta'))),id:x.id}
}
async function decryptItem(x,priv){
 const m=await metadata(x,priv),key=await keyFor(x,priv),out=[];let size=0;
 for(let i=0;i<x.blob.size;i+=1048604){
  if(priv!==privateKey)throw Error('Library locked.');
  const buf=await x.blob.slice(i,i+1048604).arrayBuffer();
  const plain=await unseal(key,{iv:buf.slice(0,12),body:buf.slice(12)},x.tag+'-'+size);
  out.push(plain);size+=plain.byteLength
 }
 if(size!==m.bytes||priv!==privateKey)throw Error('Clip verification failed.');
 return new Blob(out,{type:m.mime})
}
async function persist(x){
 const limit=value('limit')*1e6,roll=on('roll');
 let id;
 await transaction('media',true,(s,abort)=>{
  const q=s.getAll();q.onsuccess=()=>{
   let size=q.result.reduce((n,y)=>n+y.blob.size,x.blob.size);
   if(roll&&x.blob.size<=limit)for(const y of q.result){
    if(size<=limit)break;if(y.v!==4)continue;s.delete(y.id);size-=y.blob.size
   }
   if(size>limit)return abort('Storage limit reached. New item was not saved.');
   const add=s.add(x);add.onsuccess=()=>{id=add.result}
  }
 });return id
}
function storeMedia(blob,kind,at,duration=0,grant=0){
 if(!blob?.size){continuous=false;finish();report('Empty capture.');return}
 pendingWrite=pendingWrite.then(async()=>{
  const encrypted=await encryptItem({blob,kind,at,duration});
  const id=await persist(encrypted);report(kind+' encrypted and saved.');
  if(inLibrary&&privateKey)$('saved').textContent='New capture saved. Tap Refresh to update the list.';
  if(grant&&grant===shareEpoch&&allowEvents&&paired&&privateKey&&kind==='Event'){
   grants.set(randomId(),{id,at,kind,duration,bytes:blob.size});announce()
  }
 }).catch(e=>{continuous=false;finish();report('Capture not saved. '+e.message)})
}
async function captureReady(){
 try{if(await getConfig())return true;tab('library');feedback('Set up Library once, then return to Camera to record.');return false}
 catch(e){report('Encrypted storage unavailable.');return false}
}
click('snap',async()=>{const id=session;if(output&&await captureReady()&&id===session){draw();feed.toBlob(b=>storeMedia(b,'Snapshot',Date.now()),'image/jpeg',.94)}});
$('auto').onchange=async()=>{if(on('auto')&&!(await captureReady()))$('auto').checked=false};
const mb=n=>(n/1e6).toFixed(2)+' MB';
const describe=x=>x.kind+' / '+new Date(x.at).toLocaleString()+' / '+(x.duration?Math.ceil(x.duration)+' s / ':'')+mb(x.bytes);
function element(tag,label,cls){const el=document.createElement(tag);if(label)el.textContent=label;if(cls)el.className=cls;if(tag==='button')el.type='button';return el}
function countSelected(){
 const chosen=visibleItems.filter(x=>selected.has(x.id));
 $('count').textContent=chosen.length+' selected / '+mb(chosen.reduce((n,x)=>n+x.bytes,0));$('remove').disabled=!chosen.length
}
async function library(){
 clearUrls();const n=dirty,priv=privateKey;
 show('shelf',!!priv);show('lockvault',!!priv);show('openvault',!priv);
 if(!priv)return entryButton();
 renderDevice(!wrapKey);$('saved').textContent='';
 $('vaultmsg').textContent='Unlocked until you lock, leave Library or hide this page.';
 try{
  const all=await items();let unread=0;
  const rows=[];for(const x of all){
   if(dirty!==n)return;
   try{rows.push(await metadata(x,priv))}catch(e){unread++}
  }
  if(n!==dirty)return;
  shelfItems=rows;const legacy=rows.filter(x=>x.legacy).length;
  show('migrate',legacy>0);
  $('usage').textContent=all.length+' items / '+mb(all.reduce((n,x)=>n+x.blob.size,0))+(legacy?'\n'+legacy+' unencrypted items. Migrate to preview.':'')+(unread?'\n'+unread+' unreadable items excluded from deletion.':'');
  for(const x of rows.slice().reverse()){
   const d=new Date(x.at),day=$('date').value;
   if(day&&new Date(x.at-d.getTimezoneOffset()*60000).toISOString().slice(0,10)!==day)continue;
   if($('type').value&&$('type').value!==x.kind)continue;
   visibleItems.push(x);
   const row=element('div','','item'),label=element('label'),box=element('input');box.type='checkbox';
   label.append(box,describe(x)+(x.legacy?' / Unencrypted':''));row.append(label);$('list').append(row);
   box.onchange=()=>{if(box.checked)selected.add(x.id);else selected.delete(x.id);countSelected()};
   if(x.legacy)continue;
   const btns=element('div','','row space'),preview=element('button','Preview'),dl=element('button','Download');
   btns.append(preview,dl);row.append(btns);
   let holder=null;
   async function open(download){
    if(!download&&holder){holder.remove();holder=null;preview.textContent='Preview';return}
    try{
     const item=await transaction('media',false,s=>s.get(x.id));
     const blob=await decryptItem(item,priv);if(n!==dirty)return;
     const url=URL.createObjectURL(blob);urls.push(url);
     if(download){const a=element('a');a.href=url;a.download=filename({...x,blob});a.click();return}
     holder=element(x.kind==='Snapshot'?'img':'video');holder.src=url;holder.controls=true;holder.playsInline=true;row.append(holder);preview.textContent='Hide'
    }catch(e){note('Cannot open clip. Unlock and try again.')}
   }
   preview.onclick=()=>open(false);dl.onclick=()=>open(true)
  }
  if(!visibleItems.length)$('list').textContent='No matching items.';countSelected()
 }catch(e){report(e.message)}
}
click('openvault',async()=>{if(await authorize()&&inLibrary&&privateKey)return library()});click('lockvault',lockVault);
click('refresh',library);$('date').onchange=$('type').onchange=library;
for(const k of ['select','deselect'])click(k,()=>{$('list').querySelectorAll('input').forEach(b=>{b.checked=k==='select';b.onchange()})});
async function removeItems(all){
 const rows=all?shelfItems.filter(x=>x.kind!=='Snapshot'):visibleItems.filter(x=>selected.has(x.id));
 if(!rows.length)return note('Nothing to remove.');
 if(!confirm('Permanently delete '+rows.length+' '+(all?'recordings across ALL dates, keeping snapshots':'selected items')+' ('+mb(rows.reduce((n,x)=>n+x.bytes,0))+')?'))return;
 if(!privateKey||!inLibrary)return;
 revoke();clearUrls();
 try{await transaction('media',true,s=>rows.forEach(x=>s.delete(x.id)));report(rows.length+' items removed.')}catch(e){report(e.message)}
 library()
}
click('remove',()=>removeItems(false));click('erase',()=>removeItems(true));
click('migrate',async()=>{
 const priv=privateKey;if(!priv||!confirm('Encrypt older files in place? Keep a backup first. Each replacement is verified.'))return;
 $('migrate').disabled=true;let migrated=0;
 try{
  for(const x of await items()){
   if(x.v===4)continue;
   const item=await encryptItem(x),blob=await decryptItem(item,priv);
   for(let i=0;i<blob.size;i+=1048576){
    const a=new Uint8Array(await x.blob.slice(i,i+1048576).arrayBuffer()),b=new Uint8Array(await blob.slice(i,i+1048576).arrayBuffer());
    if(!a.every((v,k)=>v===b[k]))throw Error('Verification failed.')
   }
   if(priv!==privateKey)break;
   await transaction('media',true,s=>{const q=s.get(x.id);q.onsuccess=()=>{if(q.result&&q.result.v!==4)s.put({...item,id:x.id})}});
   migrated++
  }
  report(migrated+' items migrated.')
 }catch(e){report('Migration paused. '+e.message)}finally{$('migrate').disabled=false;library()}
});
$('restorefiles').onchange=async()=>{
 const input=$('restorefiles'),files=Array.from(input.files||[]),priv=privateKey;
 input.value='';if(!priv||!files.length)return;
 if(on('roll'))return note('Disable automatic removal before importing.');
 let done=0;
 input.disabled=true;
 try{
  for(const f of files){
   if(!f.size||!['video/webm','video/mp4','image/jpeg'].includes(f.type)||f.size>256*1024*1024)continue;
   if(priv!==privateKey)break;
   const encrypted=await encryptItem({blob:f,kind:f.type==='image/jpeg'?'Snapshot':'Recording',at:f.lastModified||Date.now()});
   if(priv!==privateKey||on('roll'))break;
   await persist(encrypted);done++
  }
  report(done+' of '+files.length+' files encrypted and imported. Keep the originals until you verify playback.')
 }catch(e){report(done+' imported. '+e.message)}
 finally{input.disabled=false;if(privateKey)library()}
};

let grants=new Map(),shareEpoch=1,allowEvents=false,allowDownload=false,offerList=[],transfer=null,clipUrl='',clipToken='',clipDownload=false,sendJob=null,timeoutClip;
function releaseClip(){
 clearTimeout(timeoutClip);transfer=null;clipToken='';clipDownload=false;
 const v=$('screen').querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}
 $('screen').replaceChildren();if(clipUrl)URL.revokeObjectURL(clipUrl);clipUrl='';$('transfer').textContent=''
}
function announce(){
 if(!paired||mode!=='camera'||!channel?.open)return;
 while(grants.size>60)grants.delete(grants.keys().next().value);
 const files=Array.from(grants,([token,x])=>({token,at:x.at,duration:x.duration||0,bytes:x.bytes,kind:x.kind})).slice(-60);
 send(channel,{t:'catalog',files,dl:allowDownload});
 $('granted').textContent=files.length+' shared'+(allowEvents?' / New events enabled':'')+'. Locking revokes access.'
}
function revoke(){
 ++shareEpoch;sendJob=null;grants.clear();allowEvents=allowDownload=false;
 $('events').checked=$('dl').checked=false;
 if(mode==='camera')announce()
}
click('revoke',()=>{lockVault();note('Clip sharing revoked. Live viewing is unchanged.')});
click('manage',()=>{if(paired)tab('library')});
click('librevoke',()=>{revoke();note('Clip access revoked.')});
click('libchoose',async()=>{
 const id=serial;if(!paired||!inLibrary||!privateKey)return;
 const priv=privateKey;
 try{
  const choices=$('choices');choices.replaceChildren();
  const rows=[];
  for(const item of (await items()).reverse()){
   if(!privateKey||priv!==privateKey||id!==serial)return;
   if(item.v!==4)continue;
   const x=await metadata(item,priv);
   if(x.kind==='Snapshot')continue;
   const label=element('label'),box=element('input');box.type='checkbox';box.checked=[...grants.values()].some(y=>x.id===y.id);
   label.append(box,describe(x));rows.push([box,x]);choices.append(label)
  }
  if(!privateKey||priv!==privateKey||id!==serial)return;
  if(!rows.length)choices.textContent='No encrypted recordings yet.';
  $('events').checked=allowEvents;$('dl').checked=allowDownload;
  click('grant',()=>{
   if(!paired||serial!==id||privateKey!==priv)return;
   const chosen=rows.filter(([box])=>box.checked);
   if(chosen.length>60){alert('Choose up to 60 recordings.');return}
   ++shareEpoch;sendJob=null;grants.clear();allowEvents=on('events');allowDownload=on('dl');
   for(const [,x] of chosen)grants.set(randomId(),x);
   announce();$('picker').close()
  });
  $('picker').showModal()
 }catch(e){note('Could not load recordings. Check the Library.')}
});
$('picker').onclose=()=>{$('choices').replaceChildren();$('grant').onclick=null};
click('pcancel',()=>$('picker').close());
function renderCatalog(d){
 const files=Array.isArray(d.files)?d.files.slice(0,60).filter(x=>x&&/^[a-f0-9]{32}$/.test(x.token)&&['Recording','Event'].includes(x.kind)&&Number.isFinite(x.at)&&Number.isFinite(x.duration)&&Number.isSafeInteger(x.bytes)&&x.bytes>0):[];
 const added=files.some(x=>!offerList.some(y=>y.token===x.token));
 offerList=files;if(!files.some(x=>x.token===clipToken)||(clipDownload&&!d.dl))releaseClip();$('catalog').replaceChildren();
 if(!files.length)$('catalog').textContent='No clips shared.';
 if(added)viewAlert('New recording shared');
 for(const x of files.slice().reverse()){
  const row=element('div','','item'),actions=element('div','','row space');
  row.append(element('p',describe(x)),actions);
  for(const download of d.dl===true?[false,true]:[false]){
   const b=element('button',download?'Download':'Play');
   b.onclick=()=>{
    if(!paired)return;
    if(x.bytes>256*1024*1024){note('Clip exceeds the 256 MB viewer limit. Use a shorter recording.');return}
    releaseClip();clipToken=x.token;clipDownload=download;transfer={token:x.token,job:randomId(),size:x.bytes,n:0,buffers:[],download,at:x.at};
    $('transfer').textContent='Requesting clip...';watchTransfer();
    send(channel,{t:'fetch',token:x.token,job:transfer.job,download})
   };actions.append(b)
  }
  $('catalog').append(row)
 }
}
function watchTransfer(){
 clearTimeout(timeoutClip);timeoutClip=setTimeout(()=>{releaseClip();note('Clip request timed out. Try again.')},30000)
}
async function provide(d){
 const priv=privateKey,x=grants.get(d.token);
 if(!priv||!x||!paired||!channel?.open||d.download&&!allowDownload||!/^[a-f0-9]{32}$/.test(d.job)||x.bytes>256*1024*1024)return;
 const job=sendJob={token:d.token,id:d.job,offset:0,epoch:shareEpoch};
 try{
  const item=await transaction('media',false,s=>s.get(x.id));
  job.file=await decryptItem(item,priv);await packet(job)
 }catch(e){if(sendJob===job){sendJob=null;send(channel,{t:'missing',job:d.job})}}
}
async function packet(job){
 const valid=()=>job===sendJob&&job.epoch===shareEpoch&&privateKey&&paired&&grants.has(job.token);
 if(!valid()||job.busy||!job.file)return;
 job.busy=true;
 try{
  while(valid()&&job.offset<job.file.size){
   const part=new Uint8Array(await job.file.slice(job.offset,job.offset+9216).arrayBuffer());
   if(!valid())return;
   const encoded=btoa(String.fromCharCode(...part)),at=job.offset;job.offset+=part.length;
   channel.send({t:'part',job:job.id,at,mime:job.file.type.includes('mp4')?'video/mp4':'video/webm',data:encoded});
   if(job.offset>=job.file.size){sendJob=null;return}
   if(job.offset%73728===0)return
  }
 }catch(e){if(valid())sendJob=null}finally{job.busy=false}
}
function receivePart(d){
 const t=transfer;if(!t||d.job!==t.job)return;
 if(d.t==='missing'){releaseClip();note('Clip unavailable.');return}
 if(d.at!==t.n||typeof d.data!=='string'||d.data.length>12288||!['video/mp4','video/webm'].includes(d.mime))return;
 try{
  const buf=Uint8Array.from(atob(d.data),c=>c.charCodeAt(0));
  if(!buf.length||buf.length>t.size-t.n||buf.length!==Math.min(9216,t.size-t.n))throw Error();
  t.buffers.push(buf);t.n+=buf.length;
  if(t.n===t.size){
   clearTimeout(timeoutClip);
   const blob=new Blob(t.buffers,{type:d.mime});clipUrl=URL.createObjectURL(blob);transfer=null;
   if(t.download){const a=element('a','Save authorized copy','download');a.href=clipUrl;a.download=filename({at:t.at,blob});$('screen').append(a);a.click()}
   else{const v=element('video');v.src=clipUrl;v.controls=true;v.playsInline=true;v.setAttribute('controlsList','nodownload');$('screen').append(v);v.play().catch(()=>{})}
   $('transfer').textContent='Clip ready.';return
  }
  if(t.n%73728===0){
   watchTransfer();$('transfer').textContent='Receiving '+Math.floor(t.n/t.size*100)+'%';
   send(channel,{t:'next',job:t.job,offset:t.n})
  }
 }catch(e){releaseClip();note('Cannot read clip.')}
}
let chime,worker,lastMotion=0,lastSound=0,hasScore=false,lastRecording=null;
async function notifyOS(t){
 if(!notice)return;
 try{
  if(worker)await worker.showNotification('Tora Cam',{body:t,tag:'tora-event'});
  else new Notification('Tora Cam',{body:t,tag:'tora-event'})
 }catch(e){notice=false;$('notestate').textContent='Use in-page alerts on this browser.';note('System notifications unavailable.');notifyLabel()}
}
function notifyLabel(){for(const k of ['notify','vnotify'])$(k).textContent=notice?'Disable notifications':'Enable notifications'}
async function switchNotify(){
 try{
  if(notice){notice=false;$('notestate').textContent='Notifications disabled.';notifyLabel();return}
  notice=await Notification.requestPermission()==='granted';
  if(notice&&'serviceWorker' in navigator&&STANDALONE&&location.protocol==='https:'){
   try{
    const reg=await navigator.serviceWorker.register('./tora-cam-sw.js',{scope:'./'});
    worker=reg.active?reg:await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(()=>r(null),4000))])
   }catch(e){}
  }
  $('notestate').textContent=notice?'Permission granted. Test on this device.':'Permission unavailable. In-page alerts remain available.';
  note($('notestate').textContent);notifyLabel()
 }catch(e){note('This browser does not offer system notifications.');$('notestate').textContent='In-page alerts only.'}
}
click('notify',switchNotify);click('vnotify',switchNotify);
click('vtest',()=>{if(notice)notifyOS('Test notification');else $('notestate').textContent='Enable notifications first.'});
function viewAlert(t){
 if(!on('valerts'))return;
 alertUser(t);
 if(on('vchime')&&chime)try{
  const osc=chime.createOscillator(),gain=chime.createGain();gain.gain.value=.06;osc.frequency.value=710;
  osc.connect(gain);gain.connect(chime.destination);osc.start();osc.stop(chime.currentTime+.16)
 }catch(e){}
}
$('vchime').onchange=()=>{if(on('vchime'))try{chime=chime||new AudioContext();chime.resume()}catch(e){note('Chime unavailable.')}};
$('vsense').oninput=()=>{$('vnum').textContent=value('vsense')+' / 10'};
click('reset',()=>{$('vsense').value=6;$('gap').value=15;$('vsense').oninput();lastMotion=lastSound=0});
function motionEvent(){
 if(Date.now()-lastMotion>=1000*value('gap')){lastMotion=Date.now();viewAlert('Motion detected')}
}
function appData(d,host){
 if(!paired||!d||typeof d!=='object')return;
 if(host){
  if(d.t==='fetch')provide(d);
  if(d.t==='next'&&sendJob&&sendJob.id===d.job&&d.offset===sendJob.offset)packet(sendJob);
  return
 }
 if(d.t==='catalog')renderCatalog(d);
 if(d.t==='part'||d.t==='missing')receivePart(d);
 if(d.t==='score'&&Number.isFinite(d.score)){
  hasScore=true;$('vhint').textContent=d.enabled?'Motion level from camera':'Camera motion detection is off.';
  $('vbar').style.width=Math.min(100,Math.max(0,d.score*500))+'%';
  if(d.enabled&&d.score>(11-value('vsense'))*.009)motionEvent();
  if(lastRecording!==null&&lastRecording!==d.recording)viewAlert(d.recording?'Recording started':'Recording stopped');
  lastRecording=d.recording
 }
 if(d.event==='Motion detected'&&!hasScore)motionEvent();
 if(d.event==='Sound detected'&&on('vsound')&&Date.now()-lastSound>=1000*value('gap')){lastSound=Date.now();viewAlert('Sound detected')}
}
let pending=null,deadline=0;
function dismiss(){
 pending=null;if($('request').open){$('request').close();$('end').focus()}show('request',false);$('check').textContent='';$('wait').textContent='';show('wait',false)
}
function promptViewer(){
 if(!pending||!output||paired||$('lock').open||document.hidden||$('request').open)return;
 if(Date.now()>=deadline)return endShare('Request expired.');
 closeScan();gateCancel?.();
 const r=$('request');show('request',true);
 $('access').textContent=(localPC?'Offline LAN':wifi()?'Local Wi-Fi':'Internet QR')+' / '+(output.getAudioTracks().some(t=>t.enabled&&t.readyState!=='ended')?'Video and microphone audio':'Video only, microphone off');
 $('check').textContent=requestId.slice(0,3)+' '+requestId.slice(3);
 if(!r.showModal)return endShare('Approval dialog unavailable. Update your browser.');
 r.showModal();$('no').focus()
}
function validApproval(){
 return pending&&pending.id===serial&&pending.c===channel&&pending.code===requestId&&channel?.open&&output&&!paired&&!document.hidden&&!$('lock').open&&$('request').open&&Date.now()<deadline
}
$('request').oncancel=e=>{e.preventDefault();$('no').click()};
click('emergency',stop);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if($('request').open)$('request').close();if(busyDevice){show('shelf',false);clearUrls();revoke();if($('picker').open)$('picker').close()}else if(privateKey||!unlocking||$('gate').open)lockVault();if($('scanbox').open)closeScan()}
 else {if(busyDevice&&privateKey&&inLibrary)library();promptViewer()}
});
function releaseView(){
 releaseClip();offerList=[];$('catalog').textContent='No clips shared.';lastMotion=lastSound=0;hasScore=false;lastRecording=null;
 $('vhint').textContent='Waiting for camera data.';$('vbar').style.width='0';
 $('stage').classList.remove('expanded');if(document.fullscreenElement===$('stage'))document.exitFullscreen().catch(()=>{})
}

function filename(x){return 'Tora-'+x.at+'.'+(x.kind==='Snapshot'?'jpg':x.blob.type.includes('mp4')?'mp4':'webm')}
function finish(){
 clearTimeout(cut);if(rec&&rec.state!=='inactive')rec.stop();
}
function releaseRecorder(surface){
 if(!surface)return;
 if(clipSurface===surface)clipSurface=null;
 surface.stream?.getVideoTracks().forEach(t=>t.stop());
 surface.canvas.width=1
}
function record(loop){
 let surface;
 if(!output||rec)return;
 try{
  const mime=['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));
  const canvas=document.createElement('canvas');canvas.width=feed.width;canvas.height=feed.height;
  surface={canvas,g:canvas.getContext('2d')};clipSurface=surface;
  surface.stream=canvas.captureStream(value('fps'));
  output.getAudioTracks().forEach(t=>surface.stream.addTrack(t));
  copyClipFrame();
  const r=new MediaRecorder(surface.stream,mime?{mimeType:mime}:{}),chunks=[],at=Date.now(),id=session,grant=allowEvents&&paired?shareEpoch:0;
  r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  r.onerror=()=>{continuous=false;report('Recording error. Try lower resolution.')};
  r.onstop=()=>{
   releaseRecorder(surface);if(rec===r){rec=null;status()}
   storeMedia(new Blob(chunks,{type:r.mimeType||chunks[0]?.type||'video/webm'}),loop?'Recording':'Event',at,(Date.now()-at)/1000,grant);
   if(continuous&&id===session&&output)record(true)
  };
  r.start(1000);rec=r;copyClipFrame();continuous=loop;recordStart=at;
  cut=setTimeout(finish,1000*value(loop?'period':'length'));status();note(loop?'Recording in separate clips. Stop before leaving.':'Recording an event clip.')
 }catch(e){releaseRecorder(surface);continuous=false;report('Recording unavailable. Try another browser or lower quality.')}
}
click('record',async()=>{const id=session;if(rec){continuous=false;finish()}else if(await captureReady()&&session===id)record(true)});
/* QRCode for JavaScript, Copyright (c) 2009 Kazuhiko Arase.
Bundled from qrcode-terminal/vendor/QRCode, adapted to browser modules.
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

==============================================================
This product also include the following software:
==============================================================

 QRCode for JavaScript

 Copyright (c) 2009 Kazuhiko Arase

 URL: http://www.d-project.com/

 Licensed under the MIT license:
   http://www.opensource.org/licenses/mit-license.php

 The word "QR Code" is registered trademark of 
 DENSO WAVE INCORPORATED
   http://www.denso-wave.com/qrcode/faqpatent-e.html

Located in ./vendor/QRCode
- project has been modified to work in Node and some refactoring was done for code cleanup
*/
const Encoder=(()=>{
const cache={},defs={
'./QR8bitByte':function(module,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},
'./QRBitBuffer':function(module,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},
'./QRErrorCorrectLevel':function(module,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},
'./QRMaskPattern':function(module,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},
'./QRMath':function(module,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},
'./QRMode':function(module,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},
'./QRPolynomial':function(module,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},
'./QRRSBlock':function(module,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},
'./QRUtil':function(module,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},
'./index':function(module,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

},
};
function get(name){if(!cache[name]){const m=cache[name]={exports:{}};defs[name](m,get)}return cache[name].exports}
return get('./index')})();
let chosen=false,qrTick,scanId=0,scanStream,scanTimer,displayId=0,workingWeb=false;
const wifi=()=>$('route').value==='wifi';
function prefer(){
 if(chosen||peer||working||workingWeb||$('scanbox').open)return;
 $('route').value=navigator.onLine===false?'lan':'internet';
 networkUI()
}
window.addEventListener('online',prefer);window.addEventListener('offline',prefer);
function paintQr(box,text){
 const qr=new Encoder(0,0);qr.addData(text);qr.make();
 const n=qr.getModuleCount(),c=document.createElement('canvas'),g=c.getContext('2d');
 c.width=c.height=(n+8)*6;g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.fillStyle='#000';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))g.fillRect((4+x)*6,(4+y)*6,6,6);
 box.replaceChildren(c)
}
async function partsFor(body,kind,key){
 let bytes=new TextEncoder().encode(body),format='p';
 if(typeof CompressionStream==='function'){
  try{bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());format='z'}catch(e){}
 }
 let str='';for(const b of bytes)str+=String.fromCharCode(b);
 const chunks=btoa(str).match(/.{1,420}/g);
 if(chunks.length>64)throw Error('Use the file option for this invitation.');
 return chunks.map((v,i)=>['TC3',kind,format,key,i,chunks.length,v].join(':'))
}
async function unpack(parts,fmt){
 const bytes=Uint8Array.from(atob(parts.join('')),x=>x.charCodeAt(0));
 if(fmt==='p')return new TextDecoder().decode(bytes);
 if(typeof DecompressionStream!=='function')throw Error('Use the pairing file on this browser.');
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
 let body='',decoder=new TextDecoder();
 while(true){
  const r=await reader.read();if(r.done)break;
  body+=decoder.decode(r.value,{stream:true});
  if(body.length>96000){await reader.cancel();throw Error('Invalid QR size.')}
 }
 return body+decoder.decode()
}
function stopFrames(){
 ++displayId;clearInterval(qrTick);$('frames').replaceChildren();show('offlineqr',false)
}
async function animateCode(body,kind){
 stopFrames();const id=displayId;
 try{
  const parts=await partsFor(body,kind,localToken);
  if(id!==displayId)return;
  let i=0,paused=false;
  function showPart(){
   paintQr($('frames'),parts[i]);$('part').textContent=(kind==='offer'?'Offer':'Answer')+' QR '+(i+1)+' / '+parts.length
  }
  function next(){i=(i+1)%parts.length;showPart()}
  showPart();show('offlineqr',true);show('qrcontrols',parts.length>1);
  $('pauseqr').textContent='Pause';
  click('pauseqr',()=>{paused=!paused;$('pauseqr').textContent=paused?'Play':'Pause'});
  click('nextqr',()=>{paused=true;$('pauseqr').textContent='Play';next()});
  if(parts.length>1)qrTick=setInterval(()=>{if(!paused&&!$('scanbox').open)next()},1150)
 }catch(e){if(id===displayId)note('QR unavailable. Use the pairing file.')}
}
function closeScan(){
 ++scanId;clearTimeout(scanTimer);stopTracks(scanStream);scanStream=null;
 $('scanvideo').srcObject=null;if($('scanbox').open)$('scanbox').close()
}
click('closescan',closeScan);$('scanbox').oncancel=e=>{e.preventDefault();closeScan()};
async function scan(){
 const host=mode==='camera',web=!localMode(),v=$('scanvideo'),dlg=$('scanbox');
 if(!window.BarcodeDetector||!dlg.showModal){alertUser(web?'Use your phone camera app to open the QR link or paste it here.':'This browser cannot scan QR codes. Use Save file or Copy text instead.');return}
 if(host&&rec){alertUser('End recording before scanning the answer, or import the file.');return}
 if(host&&!source)return;
 const my=++scanId;
 let parts=[],group='',count=0;
 dlg.showModal();$('scanmsg').textContent=web?'Point at the invitation QR.':'Hold steady until all parts are read.';
 try{
  const detector=new BarcodeDetector({formats:['qr_code']});
  if(host)v.srcObject=source;
  else{
   const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
   if(my!==scanId){stopTracks(s);return}
   scanStream=s;v.srcObject=s
  }
  await v.play();
  const tr=v.srcObject.getVideoTracks()[0];let light=!!tr.getSettings?.().torch;
  show('scanlight',!!tr.getCapabilities?.().torch);
  click('scanlight',async()=>{try{await tr.applyConstraints({advanced:[{torch:!light}]});light=!light;if(host){torch=light;$('torch').textContent=light?'Light off':'Flashlight'}}catch(e){$('scanmsg').textContent='Flashlight unavailable.'}});
  async function read(){
   if(my!==scanId)return;
   try{
    const results=await detector.detect(v);if(my!==scanId)return;
    for(const result of results){
     const text=result.rawValue;
     if(web){
      let target;try{target=new URL(text)}catch(e){continue}
      if(target.origin!==location.origin||target.pathname!==location.pathname){$('scanmsg').textContent='Use an invitation from this camera site.';continue}
      const m=target.hash.match(/^#(view|wifi)-([a-f0-9]{32})$/);
      if(!m){$('scanmsg').textContent='Expected an Internet or Local Wi-Fi invitation.';continue}
      closeScan();chooseLink(m);connect(false);return
     }
     const m=text.match(/^TC3:(offer|answer):([pz]):([0-9a-f]{32}):(\d{1,2}):(\d{1,2}):([A-Za-z0-9+/=]{1,420})$/);
     if(!m||m[1]!== (host?'answer':'offer')||(host&&m[3]!==localToken)){$('scanmsg').textContent=host?'Scan the matching viewer answer.':'Scan the camera offer.';continue}
     const i=Number(m[4]),n=Number(m[5]);if(i>=n||n>64)continue;
     const key=m[3]+m[2]+n;
     if(group!==key){group=key;parts=[];count=0}
     if(!parts[i]){parts[i]=m[6];count++}
     $('scanmsg').textContent='Read '+count+' of '+n+' parts. Keep steady.';
     if(count===n){
      const body=await unpack(parts,m[2]);if(my!==scanId)return;
      parsePair(body,host);closeScan();$('file').value='';$('paste').value=body;
      await localPair(false);return
     }
    }
    scanTimer=setTimeout(read,180)
   }catch(e){if(my===scanId){closeScan();alertUser('Could not read this code. Use the link or pairing file.')}}
  }
  read()
 }catch(e){if(my===scanId){closeScan();alertUser('Scanner unavailable. Check camera permission or use the link or file.')}}
}
click('scanlocal',scan);click('scanweb',scan);
function chooseLink(m){
 chosen=true;$('route').value=m[1]==='wifi'?'wifi':'internet';$('code').value=m[2];networkUI()
}

const localMode=()=>$('route').value==='lan';
let localFile=null,localUrl='',localPC=null,localSenders=[],localToken='',working=false,lossTimer;
function networkUI(){
 const lan=localMode(),host=mode==='camera',busy=!!peer||working;
 show('net',!lan&&!wifi());
 $('routehint').textContent=wifi()?'Same network. Internet required for QR setup only. No configured media relay.':lan?'No signaling server. Keep both pages open on the same network.':'Easy pairing on Wi-Fi or mobile data. Uses PeerJS signaling and Google STUN unless relay only is selected.';show('local',lan);show('webcamera',!lan);show('webviewer',!lan);
 show('pair',host);$('share').disabled=!output||busy||workingWeb;
 $('ready').textContent=!output?'Start camera to share':paired?'Live viewing approved':pending?'Approval pending':busy?'Pairing in progress':lan?'Create a local QR offer':'Create a private QR invitation';
 show('webcamera',host&&!lan&&busy&&!paired&&!pending);
 show('local',lan&&(!host||busy)&&!paired);
 show('webviewer',!lan&&!busy&&!paired);
 show('offer',false);$('offer').disabled=!output;
 show('cancel',false);$('cancel').textContent=paired?'End local sharing':'Cancel pairing';
 $('route').disabled=busy||workingWeb;
 $('scanlocal').textContent=host?'Scan answer':'Scan offer';
 $('scanlocal').disabled=working;
 $('scanweb').disabled=busy||workingWeb;
 for(const k of ['turn','user','pass','force','forget'])$(k).disabled=busy;
 if(!busy){
  show('import',lan&&!host);
  $('step').textContent=host?'1. Start the camera and create an offer':'1. Load the camera offer';
  $('picklabel').textContent=host?'Viewer answer file':'Camera offer file';
  $('apply').textContent=host?'Connect to viewer':'Create answer';
 }
 if(lan&&paired)$('step').textContent=host?'Local Wi-Fi / Sharing with one viewer':'Local Wi-Fi / Connected';
}
$('route').onchange=()=>{chosen=true;if(!peer&&!working){serial++;clearLocal();status();note(localMode()?'Offline pairing selected. No signaling service required.':wifi()?'Local Wi-Fi pairing selected.':'Internet pairing selected.')}};
click('forget',()=>{for(const k of ['turn','user','pass'])$(k).value='';$('force').checked=false});
function iceConfig(){
 if(wifi())return {iceServers:[]};
 const servers=[{urls:'stun:stun.l.google.com:19302'}],url=$('turn').value.trim(),user=$('user').value.trim(),pass=$('pass').value;
 if(url||user||pass||on('force')){
  if(!/^turns?:(?:[a-z0-9.-]+|\[[0-9a-f:]+\])(?::\d{1,5})?(?:\?transport=(?:tcp|udp))?$/i.test(url)||!user||!pass)throw Error('Enter a TURN URL, username and password or clear the relay settings.');
  servers.push({urls:url,username:user,credential:pass})
 }
 return {iceServers:servers,iceTransportPolicy:on('force')?'relay':'all'}
}
function wipePairing(){
 stopFrames();closeScan();
 if(localUrl)URL.revokeObjectURL(localUrl);
 localFile=null;localUrl='';$('download').removeAttribute('href');$('file').value='';$('paste').value='';
 show('export',false);show('import',false)
}
function clearLocal(){
 clearTimeout(lossTimer);working=false;
 const pc=localPC;localPC=null;localSenders=[];localToken='';wipePairing();
 if(pc)try{pc.close()}catch(e){}
}
function exportFile(desc){
 wipePairing();
 const offer=desc.type==='offer',kind=offer?'offer':'answer';
 const body=JSON.stringify({version:2,token:localToken,type:kind,sdp:desc.sdp,expires:Date.now()+300000});
 animateCode(body,kind);
 localFile=new File([body],'Tora-'+kind+'.txt',{type:'text/plain'});
 localUrl=URL.createObjectURL(localFile);$('download').href=localUrl;$('download').download=localFile.name;
 $('download').textContent='Save '+kind;show('export',true);
 show('sendfile',!!navigator.canShare?.({files:[localFile]}));
 $('step').textContent=offer?'2. Send this offer to the viewer, then load their answer':'2. Send this answer back to the camera';
 show('import',offer);$('picklabel').textContent='Viewer answer file';$('apply').textContent='Connect to viewer';
 report('Local '+kind+' ready. Keep this page open.')
}
click('sendfile',async()=>{try{await navigator.share({files:[localFile]})}catch(e){if(e.name!=='AbortError')note('Save the file and send it manually.')}});
click('copyfile',async()=>{try{await navigator.clipboard.writeText(await localFile.text());note('Pairing text copied. Keep it private.')}catch(e){note('Clipboard unavailable. Use Save file.')}});
click('cancel',()=>endShare('Local session ended.'));
function parsePair(body,host){
 if(!body||body.length>96000)throw Error('Select a valid Tora pairing file.');
 let item;try{item=JSON.parse(body)}catch(e){throw Error('Invalid pairing text. Use the original file.')}
 if(!item||item.version!==2||item.type!==(host?'answer':'offer')||!/^[a-f0-9]{32}$/.test(item.token)||!Number.isFinite(item.expires)||item.expires<Date.now()||typeof item.sdp!=='string'||!/^v=0/m.test(item.sdp)||!/^a=candidate:/m.test(item.sdp)||item.sdp.split(/\r?\n/).some(l=>l.startsWith('a=candidate:')&&!/ typ host( |$)/.test(l)))throw Error('Invalid or expired local file. Check both clocks and use a fresh '+(host?'answer.':'offer.'));
 if(host&&item.token!==localToken)throw Error('This answer belongs to another invitation.');
 return item
}
function gather(pc){
 return new Promise((resolve,reject)=>{
  let timeout;
  function finish(){
   if(pc.iceGatheringState!=='complete')return;
   clearTimeout(timeout);pc.removeEventListener('icegatheringstatechange',finish);
   const d=pc.localDescription;
   if(!d||!/^a=candidate:/m.test(d.sdp))return reject(Error('No local network address available. Check browser network permissions.'));
   resolve(d)
  }
  timeout=setTimeout(()=>{pc.removeEventListener('icegatheringstatechange',finish);reject(Error('Local network setup timed out.'))},15000);
  pc.addEventListener('icegatheringstatechange',finish);finish()
 })
}
function localChannel(dc,id,host){
 const handlers={};
 const c={get open(){return dc.readyState==='open'},on(k,fn){handlers[k]=fn},send(d){dc.send(JSON.stringify(d))},close(){dc.close()}};
 dc.onmessage=e=>{if(id!==serial)return;let d;try{d=JSON.parse(e.data)}catch(_){return}
  if(!host&&d?.approved&&requestId&&d.approved===requestId&&!paired){
   clearTimeout(expiry);paired=true;show('alert',false);status();report('Local viewer approved. Waiting for video.');if(localPC?.getReceivers().some(r=>r.track?.kind==='video'&&!r.track.muted))localPC.playLocal?.();return
  }
  handlers.data?.(d)
 };
 for(const name of ['open','error','close'])dc['on'+name]=()=>{if(id===serial)handlers[name]?.()};
 wire(c,id,host)
}
function setupLocal(host){
 const pc=new RTCPeerConnection({iceServers:[]}),id=++serial;
 localPC=peer=pc;deadline=Date.now()+300000;status();
 expiry=setTimeout(()=>{if(id===serial&&!paired)endShare('Local pairing expired. Create a fresh offer.')},300000);
 pc.onconnectionstatechange=()=>{
  if(id!==serial)return;
  clearTimeout(lossTimer);
  if(pc.connectionState==='failed')endShare('Local connection failed. Check Wi-Fi isolation or use Internet mode.');
  else if(pc.connectionState==='disconnected')lossTimer=setTimeout(()=>{if(id===serial)endShare('Local connection lost.')},12000);
 };
 if(host){
  localToken=randomId();
  for(const track of output.getTracks()){
   const tx=pc.addTransceiver(track.kind,{direction:'sendonly'});
   localSenders.push({sender:tx.sender,track})
  }
  localChannel(pc.createDataChannel('tora'),id,true)
 }else{
  const incoming=new MediaStream();
  pc.ondatachannel=e=>{if(id!==serial||channel||e.channel.label!=='tora')return e.channel.close();localChannel(e.channel,id,false)};
  pc.ontrack=e=>{
   if(id!==serial)return;
   incoming.addTrack(e.track);
   const play=()=>{if(id!==serial||!paired)return;remote.srcObject=incoming;fitRemote();remote.play().catch(()=>note('Tap Play to start video.'));status();viewAlert('Local camera connected. Playback starts muted.')};
   if(e.track.kind==='video'){e.track.onunmute=play;pc.playLocal=play;if(!e.track.muted)play()}
  }
 }
 return pc
}
async function localPair(create){
 const host=mode==='camera';
 if(!localMode()||working||(host&&!output)||(!host&&peer)||(create&&peer))return;
 working=true;const before=serial;let pc=localPC;
 $('apply').disabled=true;networkUI();
 try{
  let data;
  if(!create){
   const file=$('file').files?.[0];
   if(file&&file.size>96000)throw Error('Pairing file is too large.');
   const body=file?await file.text():$('paste').value.trim();
   if(before!==serial)return;
   data=parsePair(body,host);
  }
  if(!pc)pc=setupLocal(host);
  note('Preparing local connection...');
  if(data){
   localToken=data.token;
   await pc.setRemoteDescription({type:data.type,sdp:data.sdp});
   if(pc!==localPC)return;
   if(host){wipePairing();$('step').textContent='3. Compare the numbers on both devices';note('Connecting over Wi-Fi...');return}
  }
  const desc=host?await pc.createOffer():await pc.createAnswer();
  if(pc!==localPC)return;
  await pc.setLocalDescription(desc);
  const ready=await gather(pc);
  if(pc===localPC)exportFile(ready)
 }catch(e){
  if(pc&&pc!==localPC)return;
  if(pc&&pc.signalingState!=='have-local-offer')endShare(e.message);
  else if(pc&&create)endShare(e.message);
  else note(e.message)
 }finally{
  if(before===serial||pc===localPC||!localPC){working=false;$('apply').disabled=false;networkUI()}
 }
}
click('offer',()=>localPair(true));click('apply',()=>localPair(false));
async function approveLocal(){
 const pc=localPC,id=serial;
 if(!pc||!channel?.open||!output||paired||!requestId)return;
 $('yes').disabled=true;
 try{
  await Promise.all(localSenders.map(x=>x.sender.replaceTrack(x.track)));
  if(id!==serial)return;
  channel.send({approved:requestId});paired=true;clearTimeout(expiry);wipePairing();show('request',false);status();report('Live video shared over local Wi-Fi.')
 }catch(e){if(id===serial)endShare('Cannot start local video. Try a lower camera resolution.')}
 finally{$('yes').disabled=false}
}

const libs={};
function load(file,symbol){
 if(window[symbol])return Promise.resolve();
 if(!libs[file])libs[file]=new Promise((resolve,reject)=>{
  const tag=document.createElement('script');tag.src='https://jatmk.github.io/pdf-libs/libs/'+file+'.min.js';
  tag.onload=()=>window[symbol]?resolve():reject(Error('Library unavailable'));
  tag.onerror=()=>reject(Error('Script unavailable'));document.head.append(tag)
 }).catch(e=>{delete libs[file];throw e});
 return libs[file]
}
function randomId(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')}
function hideLink(){show('linkbox',false);$('qr').replaceChildren();$('link').value=''}
function endShare(msg){
 const wasViewer=mode==='viewer'&&paired;dismiss();if(!inLibrary)lockVault();else{revoke();if($('picker').open)$('picker').close()}releaseView();
 ++serial;clearTimeout(expiry);clearLocal();
 const old=[channel,call,peer];channel=call=peer=null;paired=false;requestId='';
 for(const o of old)if(o)try{if(o.destroy)o.destroy();else o.close()}catch(e){}
 remote.srcObject=null;delete stage.dataset.liveView;stage.style.removeProperty('--tc-ratio');remote.muted=true;$('audio').textContent='Play / unmute';show('alert',false);hideLink();show('request',false);status();
 if(typeof msg==='string')report(msg);if(wasViewer)viewAlert('Camera disconnected')
}
function send(c,obj){try{if(c?.open)c.send(obj)}catch(e){}}
function wire(c,id,host){
 channel=c;
 function current(){return serial===id&&c===channel}
 function opened(){
  if(!current()||requestId)return;
  if(localPC){wipePairing();$('step').textContent='3. Compare the approval number on both screens'}
  if(host){
   requestId=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,'0');
   pending={id,c,code:requestId};send(c,{check:requestId});hideLink();report('Viewer request pending.');status();promptViewer()
  }
 }
 c.on('open',opened);
 c.on('data',d=>{
  if(!current()||!d)return;appData(d,host);if(host)return;
  if(!paired&&!requestId&&/^\d{6}$/.test(d.check)){requestId=d.check;$('wait').textContent='Waiting for camera approval. Confirm '+requestId.slice(0,3)+' '+requestId.slice(3);show('wait',true)}

  if(d.denied)endShare('Request declined.')
 });
 c.on('close',()=>{if(current())endShare('Viewing session ended.')});
 c.on('error',()=>{if(current())endShare('Connection lost. Create a new invitation.')});
 if(c.open)opened()
}
function bindCall(m,id){
 call=m;const done=()=>{if(serial===id)endShare('Live view ended.')};
 m.on('error',done);m.on('close',done)
}
async function connect(host){
 if(peer||localMode()||working||workingWeb)return;
 if(!host){const m=$('code').value.trim().match(/#(view|wifi)-([a-f0-9]{32})$/);if(m)chooseLink(m)}
 let config;try{config=iceConfig()}catch(e){note(e.message);return}
 const code=host?randomId():$('code').value.trim().split(/#(?:view|wifi)-/).pop();
 if(!/^[0-9a-f]{32}$/.test(code)){note('Paste the complete invitation link.');return}
 if(host&&!output)return;
 const near=wifi(),id=++serial,remoteId=(near?'tcw-':'tc-')+code;
 const ok=()=>serial===id&&mode===(host?'camera':'viewer');
 note('Connecting to signaling service...');
 try{
  workingWeb=true;networkUI();
  try{await Promise.race([load('peerjs','Peer'),new Promise((_,reject)=>setTimeout(()=>reject(Error('Timeout')),15000))])}
  finally{workingWeb=false;networkUI()}
  if(!ok())return;
  const options={host:'0.peerjs.com',secure:true,path:'/',port:443,config:config};
  const p=peer=host?new Peer(remoteId,options):new Peer(options);
  status();expiry=setTimeout(()=>{if(ok())endShare('Signaling timed out. Check network and theme settings.')},20000);
  let opened=false;
  p.on('open',()=>{
   if(!ok()||opened)return;opened=true;deadline=Date.now()+300000;clearTimeout(expiry);
   expiry=setTimeout(()=>{if(ok()&&!paired)endShare('Invitation expired. Create a new one.')},300000);
   if(host){
    const link=location.origin+location.pathname+location.search+(near?'#wifi-':'#view-')+code;
    $('link').value=link;show('linkbox',true);show('qr',false);report('Invitation ready. Share privately.');
    try{paintQr($('qr'),link);show('qr',true)}catch(e){note('Use Copy link to share this invitation.')}
   }else{
    const c=p.connect(remoteId,{reliable:true});if(!c)return endShare('Camera unreachable.');
    wire(c,id,false);note('Waiting for camera response...');clearTimeout(expiry);expiry=setTimeout(()=>{if(ok()&&!channel?.open)endShare(near?'Wi-Fi connection failed. Check network isolation or try Internet QR.':'No direct connection. Try TURN settings on both devices.');else if(ok()&&!paired)expiry=setTimeout(()=>{if(ok()&&!paired)endShare('Invitation expired.')},270000)},30000)
   }
  });
  p.on('connection',c=>{if(!ok()||!host||channel){c.close();return}wire(c,id,true)});
  p.on('call',m=>{
   if(!ok()||host||call||!channel?.open||m.peer!==remoteId||!requestId||m.metadata?.check!==requestId){m.close();return}
   bindCall(m,id);
   m.on('stream',stream=>{
    if(!ok())return;
    clearTimeout(expiry);remote.srcObject=stream;fitRemote();remote.play().catch(()=>note('Tap Play to start video.'));
    paired=true;show('alert',false);$('code').value='';status();viewAlert('Camera connected. Playback starts muted.')
   });
   m.answer()
  });
  p.on('error',e=>{if(ok())endShare('Could not connect ('+e.type+'). Check the invitation, network and theme.')});
  p.on('disconnected',()=>{if(ok()&&!paired)endShare('Signaling disconnected. Try a new invitation.')})
 }catch(e){if(ok())endShare('Pairing unavailable. Check GitHub script access and HTTPS.')}
}
click('share',()=>localMode()?localPair(true):connect(true));click('invite',()=>connect(true));click('join',()=>connect(false));
click('copy',async()=>{try{await navigator.clipboard.writeText($('link').value);note('Private link copied.')}catch(e){$('link').select();note('Copy the selected link manually.')}});
click('yes',()=>{
 if(!validApproval())return;
 dismiss();
 if(localPC)return approveLocal();
 if(!channel?.open||!output||paired||!requestId)return;
 try{
  const m=peer.call(channel.peer,output,{metadata:{check:requestId}});if(!m)throw Error();
  bindCall(m,serial);paired=true;clearTimeout(expiry);show('request',false);status();report('Live sharing approved. End sharing to revoke access.')
 }catch(e){endShare('Could not start the live stream.')}
});
click('no',()=>{if(!pending)return;send(channel,{denied:true});endShare('Viewer declined.')});
for(const k of ['end','leave'])click(k,()=>{endShare('Sharing ended.');show('alert',false)});
click('audio',()=>{remote.muted=!remote.muted;remote.play().catch(()=>note('Playback blocked.'));$('audio').textContent=remote.muted?'Unmute':'Mute'});
const stage=$('stage');
function fitRemote(){
 const w=remote.videoWidth,h=remote.videoHeight;
 if(!remote.srcObject||!w||!h)return;
 stage.style.setProperty('--tc-ratio',w+' / '+h);
 stage.dataset.liveView='yes'
}
for(const ev of ['resize','loadedmetadata','playing'])remote.addEventListener(ev,fitRemote);

function fullLabel(){$('full').textContent=document.fullscreenElement===stage||stage.classList.contains('expanded')?'Exit fullscreen':'Fullscreen'}
document.addEventListener('fullscreenchange',fullLabel);
click('full',async()=>{
 if(document.fullscreenElement===stage)await document.exitFullscreen();
 else if(stage.classList.contains('expanded'))stage.classList.remove('expanded');
 else try{await stage.requestFullscreen()}catch(e){stage.classList.add('expanded')}
 fullLabel()
});
document.addEventListener('securitypolicyviolation',e=>{
 if(peer&&e.violatedDirective==='connect-src'&&String(e.blockedURI).includes('0.peerjs.com'))endShare('Theme blocked signaling. Use the Cam theme rule on /p/cam.html.');
});
const invite=location.hash.match(/^#(view|wifi)-([0-9a-f]{32})$/);
if(invite){chooseLink(invite);tab('viewer');try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}note('Invitation loaded. Tap Request view to contact the camera.')}
else {prefer();status()}
show('init',false);
if(STANDALONE&&['content:','file:','blob:'].includes(location.protocol))feedback('Opened from a local file. If camera access fails, open the published HTTPS Cam page in Chrome.');
})();
