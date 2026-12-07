// 本文件由 generate.py 生成，别手改；改 worker.template.js 和 chat.html
const CHAT_HTML = "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\" />\n<meta http-equiv=\"Cache-Control\" content=\"no-cache, no-store, must-revalidate\" />\n<meta http-equiv=\"Pragma\" content=\"no-cache\" />\n<meta http-equiv=\"Expires\" content=\"0\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover\" />\n<meta name=\"theme-color\" content=\"#f5f7fa\" />\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\" />\n<meta name=\"mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-title\" content=\"Kiss 下单\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/icon-192.png?v=4\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"512x512\" href=\"/icon-512.png?v=4\" />\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icon-180.png?v=4\" />\n<link rel=\"manifest\" href=\"/manifest.json?v=4\" />\n<title>Kiss 下单</title>\n<style>\n  :root{\n    --bg:#f5f7fa; --card:#fff; --line:#e6ecf4; --text:#1f2b3d; --sub:#6b7c93;\n    --accent:#2992ff; --accent-soft:#eaf4ff; --ok:#0aa06e; --warn:#c98700; --err:#e04a4a;\n    --radius:14px; --shadow:0 1px 2px rgba(16,42,80,.04), 0 8px 24px rgba(16,42,80,.06);\n  }\n  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n  html,body{height:100%;height:100dvh;overflow:hidden;overscroll-behavior:none;-webkit-text-size-adjust:100%;text-size-adjust:100%}\n  body{\n    margin:0;background:var(--bg);color:var(--text);display:flex;flex-direction:column;\n    touch-action:manipulation;-webkit-user-select:text;\n    font:15px/1.65 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",sans-serif;\n  }\n  button{font-family:inherit;cursor:pointer}\n\n  .top{\n    flex:none;display:flex;align-items:center;gap:10px;height:56px;padding:0 16px;\n    background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:10;\n  }\n  .logo{width:28px;height:28px;border-radius:9px;overflow:hidden;flex:none;background:#ffe14d;box-shadow:0 1px 3px rgba(0,0,0,.12)}\n  .logo svg{display:block;width:100%;height:100%}\n  .brand{font-weight:650;font-size:15px;white-space:nowrap}\n  .build{font-size:10px;line-height:1;color:#9aa9bd;background:#f2f5f9;border-radius:5px;padding:3px 5px;letter-spacing:.2px;white-space:nowrap;font-weight:400}\n  .spacer{flex:1}\n  .pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;background:#f2f5f9;color:var(--sub);white-space:nowrap}\n  .pill i{width:6px;height:6px;border-radius:50%;background:#b9c6d6;display:block}\n  .pill.on{background:#e8f8f1;color:#0a7f59}.pill.on i{background:var(--ok)}\n  .pill.off{background:#fdeeee;color:#b93c3c}.pill.off i{background:var(--err)}\n  .iconbtn{border:1px solid var(--line);background:#fff;border-radius:9px;height:32px;padding:0 10px;font-size:13px;color:var(--text);white-space:nowrap}\n  .iconbtn:hover{border-color:#c9d8ea}\n  .acct{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:#f8fafd;margin-bottom:12px}\n  .acct .tag,.arow .tag{font-style:normal;font-size:11px;padding:1px 7px;border-radius:999px;background:#eaf4ff;color:var(--accent);margin-left:6px;white-space:nowrap}\n  .alist{display:flex;flex-direction:column;gap:6px;margin:8px 0 10px}\n  .arow{display:flex;align-items:center;gap:8px;padding:7px 10px;border:1px solid var(--line);border-radius:9px;font-size:13px}\n  .arow b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n  .arow .mini{border:1px solid var(--line);background:#fff;border-radius:8px;height:26px;padding:0 10px;font-size:12px;color:var(--err)}\n  .chk{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--sub);margin:8px 0 2px}\n  .foot2{margin-top:8px}\n\n  .chat{flex:1;overflow-y:auto;padding:18px 16px 130px;scroll-behavior:smooth}\n  .inner{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n\n  .welcome{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:18px;box-shadow:var(--shadow)}\n  .welcome h1{margin:0 0 6px;font-size:17px}\n  .welcome p{margin:0;color:var(--sub);font-size:13px;line-height:1.7}\n  .qp{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\n  .qp button{border:1px dashed #cfdcec;background:#fbfdff;color:var(--text);border-radius:999px;padding:7px 13px;font-size:13px}\n  .qp button:hover{border-color:var(--accent);color:var(--accent)}\n\n  .row{display:flex;gap:10px;max-width:100%}\n  .row.me{justify-content:flex-end}\n  .avatar{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#2992ff,#6bb8ff);flex:none;margin-top:2px}\n  .bubble code{background:#f2f5f9;border-radius:4px;padding:1px 5px;font-size:.92em}\n  .bubble{background:#fff;border:1px solid var(--line);border-radius:14px;padding:11px 14px;box-shadow:var(--shadow);white-space:pre-wrap;word-break:break-word;max-width:92%}\n  .me .bubble{background:var(--accent);color:#fff;border-color:var(--accent);border-bottom-right-radius:5px}\n  .bot .bubble{border-bottom-left-radius:5px}\n\n  .step{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--sub);padding-left:2px}\n  .step b{font-weight:500;color:var(--text)}\n  .step details summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px}\n  .step details summary::-webkit-details-marker{display:none}\n  .step pre{background:#0f1a2b;color:#cfe1f7;border-radius:10px;padding:10px;font:11.5px/1.6 \"SF Mono\",Consolas,monospace;overflow:auto;max-height:200px;white-space:pre-wrap;word-break:break-all;margin:8px 0 0}\n  .dot{width:6px;height:6px;border-radius:50%;background:var(--ok);flex:none}\n  .dot.bad{background:var(--err)}\n\n  .pending{border:1px solid #ffdca8;background:#fffbf2;border-radius:14px;padding:14px}\n  .pending h4{margin:0 0 4px;font-size:14px;color:#8a5a00}\n  .pending .desc{font-size:12.5px;color:#96703a;margin-bottom:10px}\n  .pending .kv{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:5px 0;border-bottom:1px dashed #f0e2c6}\n  .pending .kv:last-of-type{border-bottom:0}\n  .pending .kv span:first-child{color:var(--sub)}\n  .pending .acts{display:flex;gap:10px;margin-top:12px}\n  .btn{border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 16px;font-size:13.5px}\n  .btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .btn.danger{background:#e04a4a;border-color:#e04a4a;color:#fff;font-weight:600}\n  .btn:disabled{opacity:.5;cursor:not-allowed}\n\n  .composer{\n    position:fixed;left:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(245,247,250,0),var(--bg) 28%);\n    padding:14px 16px calc(14px + env(safe-area-inset-bottom));z-index:9;\n  }\n  .box{max-width:760px;margin:0 auto;background:#fff;border:1px solid var(--line);border-radius:16px;\n       box-shadow:0 8px 28px rgba(16,42,80,.10);padding:8px 8px 8px 14px;display:flex;gap:8px;align-items:flex-end}\n  textarea{flex:1;border:0;outline:none;resize:none;font:inherit;font-size:16px;line-height:1.6;max-height:130px;padding:8px 0;background:transparent}\n  .send{border:0;background:var(--accent);color:#fff;border-radius:11px;width:40px;height:40px;font-size:16px;flex:none}\n  .send:disabled{opacity:.45}\n  .tip{max-width:760px;margin:6px auto 0;text-align:center;font-size:11.5px;color:#9aabc0}\n\n  .modal{position:fixed;inset:0;background:rgba(15,26,43,.42);display:none;align-items:center;justify-content:center;padding:16px;z-index:50}\n  .modal.open{display:flex}\n  .modal .panel{background:#fff;border-radius:16px;width:100%;max-width:560px;max-height:88vh;overflow:auto;padding:20px}\n  .modal h3{margin:0 0 4px;font-size:16px}\n  .modal .sub{color:var(--sub);font-size:12.5px;margin-bottom:14px}\n  label.f{display:block;margin-top:12px}\n  label.f span{display:block;font-size:12px;color:var(--sub);margin-bottom:5px}\n  input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;font:inherit;outline:none;background:#fbfdff}\n  input:focus{border-color:var(--accent);background:#fff}\n  .foot{display:flex;justify-content:flex-end;gap:10px;margin-top:18px}\n  .note{margin-top:12px;font-size:12px;color:var(--sub);line-height:1.7;background:#f7fafd;border:1px solid var(--line);border-radius:10px;padding:10px 12px}\n  .errbox{border:1px solid #ffd2d2;background:#fff5f5;color:#b13232;border-radius:10px;padding:10px 12px;font-size:13px;margin-top:12px}\n  .grow{flex:1}\n  @media(max-width:600px){\n    .top{padding:0 12px;gap:8px}\n    .brand{font-size:14px}\n    .chat{padding:14px 12px 124px}\n    .composer{padding:12px 12px calc(12px + env(safe-area-inset-bottom))}\n    .step{padding-left:0}\n    .pending{margin-left:0}\n    .pill{font-size:11px;padding:3px 8px}\n    .iconbtn{font-size:12px;padding:0 8px}\n    #pill{display:none}\n    #btnReset{padding:0 7px}\n  }\n  details.quick{max-width:760px;margin:0 auto 14px;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:12px 14px}\n  details.quick summary{cursor:pointer;font-size:13.5px;font-weight:600;list-style:none;color:var(--text);display:flex;align-items:center;gap:6px}\n  details.quick summary::-webkit-details-marker{display:none}\n  details.quick summary::before{content:\"+\";color:var(--accent);font-weight:700}\n  details.quick[open] summary::before{content:\"\\2212\"}\n  details.quick summary span{font-weight:400;color:var(--sub);font-size:12px}\n  .qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}\n  .qgrid label{display:block;font-size:11.5px;color:var(--sub)}\n  .qgrid label.wide{grid-column:1/-1}\n  .sheet{position:fixed;inset:0;z-index:60;background:rgba(15,23,42,.45);display:flex;align-items:flex-end}\n  .sheet-box{width:100%;max-height:88vh;overflow:auto;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(16,42,80,.2)}\n  .sheet-h{display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:600;margin-bottom:4px}\n  .sheet-h span{font-size:13px;font-weight:400;color:var(--sub);padding:4px 6px}\n  .sheet .lg{display:block;margin-top:10px;font-size:11.5px;color:var(--sub)}\n  .sheet .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:14px;outline:none;background:#fbfdff}\n  .sheet .lg input:focus{border-color:var(--accent);background:#fff}\n  .sheet .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .sheet .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0}\n  .sheet .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:34px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .sheet .btn{width:100%;margin-top:12px}\n  .sheet .btn.ghost{margin-top:8px;background:#fff;color:var(--text);border:1px solid #cfdcec;box-shadow:none;font-weight:600;font-size:14px}\n  .pick{border:1px solid var(--line);border-radius:12px;padding:10px;background:#fbfdff}\n  .pick-h{font-size:13px;font-weight:600;margin-bottom:2px}\n  .pick-sub{font-size:11.5px;color:var(--sub);margin-bottom:8px}\n  .pick .lg{display:block;margin-top:9px;font-size:11.5px;color:var(--sub)}\n  .pick .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick .lg input:focus{border-color:var(--accent)}\n  .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0!important}\n  .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:32px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .pick-s{width:100%;border:1px solid var(--line);border-radius:8px;padding:7px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick-l{max-height:260px;overflow:auto;margin-top:8px;border:1px solid var(--line);border-radius:8px;background:#fff}\n  .pick-row{display:flex;align-items:flex-start;gap:8px;padding:9px 10px;border-bottom:1px solid #f0f4f9;font-size:13px;line-height:1.5}\n  .pick-row:last-child{border-bottom:0}\n  .pick-row input[type=checkbox]{width:16px!important;height:16px!important;margin:3px 0 0!important;flex:none;appearance:auto;-webkit-appearance:checkbox}\n  .pick-row>span{flex:1;min-width:0;display:block;word-break:break-word}\n  .pick-row i{white-space:nowrap}\n  .pick-row i{font-style:normal;color:var(--sub);font-size:11.5px}\n  .pick-row.done{opacity:.55}\n  .pick-f{display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12.5px;color:var(--sub)}\n  .pick-f .btn{padding:7px 16px;font-size:13px}\n  .pwinput{-webkit-text-security:disc;text-security:disc}\n  .klen{display:none;margin-top:6px;font-style:normal;font-size:12px;line-height:1.5;color:#6b7c93}\n  .klen.bad{color:#e04a4a}\n  .ordwrap{margin:10px 0}\n  .ordhd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-size:13px;color:var(--sub)}\n  .ordhd button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:3px 10px;font-size:12px;color:var(--accent)}\n  .ordsec{display:flex;align-items:center;gap:6px;margin:14px 2px 6px;font-size:12px;font-weight:600;color:var(--sub)}\n  .ordsec::before{content:\"\";width:6px;height:6px;border-radius:50%;background:#f0a020}\n  .ordsec.done{color:#0aa06e}\n  .ordsec.done::before{background:#0aa06e}\n  .acctgrp{margin-bottom:12px}\n  .acctname{font-size:12px;color:var(--sub);margin:6px 2px}\n  .ordcard{border:1px solid var(--line);border-radius:12px;background:#fff;padding:10px 12px;margin-bottom:8px;box-shadow:var(--shadow)}\n  .oc-top{display:flex;align-items:center;justify-content:space-between;gap:8px}\n  .oc-course{font-size:13.5px;font-weight:600;line-height:1.4;flex:1}\n  .oc-badge{flex:none;font-size:11px;padding:2px 8px;border-radius:999px;background:#eef2f7;color:var(--sub)}\n  .oc-badge.run{background:#eaf4ff;color:#1f7ad6}\n  .oc-badge.queue{background:#eef2ff;color:#5b67c9}\n  .oc-badge.wait{background:#f2f4f7;color:#6b7c93}\n  .oc-badge.pause{background:#fff5e0;color:#c98700}\n  .oc-badge.bad{background:#ffeaea;color:#e04a4a}\n  .oc-badge.done{background:#e7f7ef;color:#0aa06e}\n  .oc-bar{height:6px;border-radius:999px;background:#eef2f7;margin:9px 0 6px;overflow:hidden}\n  .oc-bar i{display:block;height:100%;border-radius:999px;background:#2992ff}\n  .oc-bar.pause i{background:#e6a419}\n  .oc-bar.bad i{background:#e04a4a}\n  .oc-bar.done i{background:#0aa06e}\n  .oc-meta{font-size:11.5px;color:var(--sub);display:flex;justify-content:space-between;gap:8px}\n  .oc-acts{display:flex;gap:6px;margin-top:9px;flex-wrap:wrap}\n  .oc-acts button{border:1px solid var(--line);background:#fbfdff;border-radius:8px;padding:4px 10px;font-size:11.5px;color:var(--sub)}\n  .oc-acts button:active{border-color:var(--accent);color:var(--accent)}\n  .retryBtn{margin-left:8px;border:1px solid var(--accent);background:var(--accent-soft);color:var(--accent);border-radius:999px;padding:2px 12px;font-size:12px}\n  .qchips{display:none;flex-wrap:wrap;gap:6px;margin-top:8px}\n  .qchips.show{display:flex}\n  .qchips::-webkit-scrollbar{display:none}\n  .qchips button{flex:none;border:1px dashed #cfdcec;background:#fbfdff;border-radius:999px;padding:4px 10px;font-size:12px;color:var(--sub);white-space:nowrap}\n  .qchips button:active{border-color:var(--accent);color:var(--accent)}\n  .qgrid input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fbfdff}\n  .qgrid input:focus{border-color:var(--accent);background:#fff}\n  #qGo{display:block;width:100%;margin-top:10px}\n  #qOut{margin-top:10px;display:flex;flex-direction:column;gap:6px}\n  #qOut .qp{margin-top:2px}\n  .qopt{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:10px;padding:8px 10px}\n  .qopt .qi{flex:1;min-width:0}\n  .qopt .qi b{display:block;font-size:13px;color:var(--text);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt .qi em{display:block;font-style:normal;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt button{flex:none;border:1px solid var(--accent);background:#eaf4ff;color:var(--accent);border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600}\n  .qopt button.sub{border-color:#cfdcec;background:#fff;color:#4a5b73}\n  .qnote{margin-top:10px;font-size:11.5px;line-height:1.55;color:var(--sub);background:#f7fafd;border:1px solid var(--line);border-radius:8px;padding:7px 9px}\n  .qnote b{color:var(--text);font-weight:600}\n  .qmsg{font-size:12.5px;color:var(--sub);padding:2px 0;line-height:1.6}\n  .capTip{font-size:11px;color:#9aabc0;margin-top:2px}\n  .qmsg.bad{color:var(--err)}\n  @media(max-width:600px){.qgrid{grid-template-columns:1fr 1fr}}\n  /* 识别下单 / 批量刷课 */\n  .batch-list{max-height:38vh;overflow:auto;border:1px solid var(--line);border-radius:10px;margin-top:10px;background:#fff}\n  .bt-row{display:flex;align-items:center;gap:8px;padding:9px 10px;border-bottom:1px solid #f0f4f9;font-size:12.5px}\n  .bt-row:last-child{border-bottom:0}\n  .bt-row .bt-a{flex:none;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text)}\n  .bt-row .bt-c{flex:1;min-width:0;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .bt-row .bt-s{flex:none;font-size:11.5px;color:var(--sub);max-width:120px;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .bt-row .bt-s.ok{color:#0aa06e}\n  .bt-row .bt-s.bad{color:var(--err)}\n  .sheet select{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:13px;background:#fbfdff;outline:none}\n\n  /* 快速下单卡片：以聊天气泡的形式出现在对话流里 */\n  .qrow{max-width:760px;margin:0 auto 14px;align-items:flex-start}\n  .inner>.qrow{margin:0;max-width:100%}\n  .qcard{flex:1;min-width:0;background:#fff;border:1px solid var(--line);border-radius:14px;border-bottom-left-radius:5px;box-shadow:var(--shadow);overflow:hidden}\n  .qcard>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:12px 14px;font-size:14px}\n  .qcard>summary::-webkit-details-marker{display:none}\n  .qcard>summary b{font-weight:600;flex:none}\n  .qcard>summary span{flex:1;min-width:0;font-size:11.5px;font-weight:400;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qcard>summary::after{content:\"展开\";flex:none;font-size:11.5px;color:var(--accent);font-weight:500}\n  .qcard[open]>summary::after{content:\"收起\"}\n  .qcard[open]>summary{border-bottom:1px solid var(--line)}\n  .qbody{padding:12px 14px 14px}\n  #btGo{width:100%;margin-top:12px}\n  .qbar{display:flex;align-items:center;gap:8px;background:#f4f9ff;border:1px solid #d9ecff;border-radius:8px;padding:7px 10px;font-size:12px;color:#2c5c8f;margin-top:8px}\n  .qbar span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qbar button{flex:none;border:0;background:none;color:var(--accent);font-size:12px;font-weight:600;padding:0}\n  .qcard .qnote{font-size:11px;line-height:1.5;padding:6px 8px}\n  .qcard #qOut{max-height:46vh;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding-right:2px}\n  .qcard .qopt{padding:8px 9px}\n  .qcard .qopt .qi em{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}\n  .qcard .qopt button{padding:6px 10px;font-size:12px}\n  .qcard .qopt .qi .pr{font-style:normal;color:#e0733a;font-weight:600}\n  .qcard .pick-f span{white-space:nowrap}\n  .qcard .pick-f .btn{flex:none}\n  .qcard-h{display:flex;align-items:baseline;gap:8px;padding:12px 14px 0}\n  .qcard-h b{font-size:14px;font-weight:600;flex:none}\n  .qcard-h span{flex:1;min-width:0;font-size:11.5px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qcard .lg{display:block;margin-top:10px;font-size:11.5px;color:var(--sub)}\n  .qcard select{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:13px;background:#fbfdff;outline:none}\n  .iconbtn.primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .qplats{display:flex;gap:6px;margin-top:-2px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none;grid-column:1/-1}\n  .qplats::-webkit-scrollbar{display:none}\n  .qplats button{flex:none;border:1px solid #d6e6fa;background:#f4f9ff;color:#3a6890;border-radius:999px;padding:4px 11px;font-size:12px;line-height:1.6}\n  .qgrid .qchips{grid-column:1/-1;margin-top:0}\n  .qplats button.on{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .qcard.flash{animation:qcflash 1.1s ease}\n  @keyframes qcflash{0%,100%{box-shadow:var(--shadow)}28%{box-shadow:0 0 0 3px rgba(41,146,255,.32)}}\n</style>\n</head>\n<body>\n<div class=\"top\">\n  <span class=\"logo\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"64\" height=\"64\" fill=\"#FBE24B\"/><g fill=\"#EDD23C\"><circle cx=\"8\" cy=\"9\" r=\"3.4\"/><circle cx=\"56\" cy=\"8\" r=\"2.8\"/><circle cx=\"6\" cy=\"40\" r=\"2.6\"/><circle cx=\"58\" cy=\"42\" r=\"3\"/><circle cx=\"14\" cy=\"57\" r=\"2.6\"/><circle cx=\"50\" cy=\"58\" r=\"2.8\"/></g><g stroke=\"#3A2C18\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M13 17 L10 12\"/><path d=\"M19 14 L18 9\"/><path d=\"M25 14 L26 9\"/><path d=\"M51 17 L54 12\"/><path d=\"M45 14 L46 9\"/><path d=\"M39 14 L38 9\"/></g><ellipse cx=\"20\" cy=\"26\" rx=\"8\" ry=\"9\" fill=\"#fff\" stroke=\"#3A2C18\" stroke-width=\"1.6\"/><ellipse cx=\"44\" cy=\"26\" rx=\"8\" ry=\"9\" fill=\"#fff\" stroke=\"#3A2C18\" stroke-width=\"1.6\"/><circle cx=\"21.2\" cy=\"27\" r=\"4\" fill=\"#63C7F2\"/><circle cx=\"42.8\" cy=\"27\" r=\"4\" fill=\"#63C7F2\"/><circle cx=\"21.2\" cy=\"27\" r=\"1.9\" fill=\"#20201D\"/><circle cx=\"42.8\" cy=\"27\" r=\"1.9\" fill=\"#20201D\"/><circle cx=\"19.8\" cy=\"25.6\" r=\"0.9\" fill=\"#fff\"/><circle cx=\"41.4\" cy=\"25.6\" r=\"0.9\" fill=\"#fff\"/><rect x=\"30.3\" y=\"30\" width=\"3.4\" height=\"5.6\" rx=\"1.7\" fill=\"#FBE24B\" stroke=\"#3A2C18\" stroke-width=\"1.2\"/><path d=\"M17 42 Q32 58 47 42 Q32 46 17 42 Z\" fill=\"#8E3A30\" stroke=\"#3A2C18\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><g fill=\"#fff\" stroke=\"#3A2C18\" stroke-width=\"1\"><rect x=\"28\" y=\"43.4\" width=\"4\" height=\"5\" rx=\"0.8\"/><rect x=\"32.4\" y=\"43.4\" width=\"4\" height=\"5\" rx=\"0.8\"/></g></svg></span>\n  <span class=\"brand\">Kiss</span>\n  <span class=\"build\" title=\"页面版本\">__BUILD__</span>\n  <span class=\"pill\" id=\"pill\"><i></i>未配置</span>\n  <span class=\"spacer\"></span>\n  <button class=\"iconbtn primary\" id=\"btnQuick\" title=\"回到快速下单\">下单</button>\n  <button class=\"iconbtn\" id=\"btnReset\" title=\"清空对话，重新开始\">新对话</button>\n  <button class=\"iconbtn\" id=\"btnSet\">设置</button>\n</div>\n\n<div class=\"chat\" id=\"chat\">\n  <div class=\"row bot qrow\" id=\"qRow\">\n  \n  <details class=\"qcard\" id=\"quick\">\n  <summary><b>快速下单</b><span id=\"qSum\">填账号密码，查项目选课</span></summary>\n  <div class=\"qbody\">\n  <div id=\"qForm\">\n  <div class=\"qgrid\">\n    <label class=\"wide\">平台<input id=\"qPlat\" placeholder=\"点下面选，或直接输入\" autocomplete=\"off\"></label>\n    <div class=\"qplats\" id=\"qPlats\"></div>\n    <label>账号<input id=\"qUser\" placeholder=\"手机号或学号\" autocomplete=\"off\"></label>\n    <label>密码<input id=\"qPass\" type=\"text\" class=\"pwinput\" placeholder=\"平台密码\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\" spellcheck=\"false\"></label>\n    <label class=\"wide\">课程名（选填）<input id=\"qCourse\" placeholder=\"填了就自动帮你勾上这门课\" autocomplete=\"off\"></label>\n    <div class=\"qchips\" id=\"qChips\"></div>\n  </div>\n  <button class=\"btn primary\" id=\"qGo\">查询项目（带价格）</button>\n  <div class=\"qnote\">带价格的是<b>项目</b>，项目里具体刷的课才是<b>课程</b>。</div>\n  </div>\n  <div class=\"qbar\" id=\"qBar\" style=\"display:none\"><span id=\"qBarTxt\"></span><button type=\"button\" id=\"qBarEdit\">改信息</button></div>\n  <div id=\"qOut\"></div>\n  </div>\n  </details>\n  </div>\n  <div class=\"inner\" id=\"inner\"></div>\n</div>\n\n<div class=\"composer\">\n  <div class=\"box\">\n    <textarea id=\"input\" rows=\"1\" placeholder=\"说一句话，比如：学习通刷高等数学\"></textarea>\n    <button class=\"send\" id=\"send\">↑</button>\n  </div>\n  <div class=\"tip\">Enter 发送 · Shift + Enter 换行</div>\n</div>\n\n<div class=\"modal\" id=\"modal\">\n  <div class=\"panel\">\n    <h3>设置</h3>\n    <div class=\"acct\"><span>当前账号：<b id=\"meName\">-</b><i class=\"tag\" id=\"meRole\"></i></span><button class=\"btn\" id=\"btnSwitch\">切换账号</button></div>\n    <div id=\"adminZone\">\n    <label class=\"f\"><span>UID</span><input id=\"s_uid\" placeholder=\"如 2472\" /></label>\n    <label class=\"f\"><span>平台 API Key（留空不修改）</span><input id=\"s_key\" type=\"text\" class=\"pwinput\" placeholder=\"留空则保持不变\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\" spellcheck=\"false\" /></label>\n    <label class=\"f\"><span>模型 Base URL</span><input id=\"s_base\" placeholder=\"https://open.bigmodel.cn/api/paas/v4\" /></label>\n    <label class=\"f\"><span>模型名称</span><input id=\"s_model\" placeholder=\"glm-5.3-flash\" /></label>\n    <label class=\"f\"><span>模型 API Key（留空不修改）</span><input id=\"s_llm\" type=\"text\" class=\"pwinput\" placeholder=\"智谱开放平台 Key\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\" spellcheck=\"false\" /><i id=\"s_llmTip\" class=\"klen\"></i></label>\n    <div id=\"setMsg\"></div>\n    <div class=\"note\">悬浮提示：平台 Key 用于下单接口，模型 Key 用于对话。两个都要填，助手才能干活。</div>\n    </div>\n    <div id=\"acctZone\">\n      <div class=\"sub\">账号管理（仅管理员）</div>\n      <div id=\"acctList\" class=\"alist\"></div>\n      <label class=\"f\"><span>新账号名</span><input id=\"a_u\" placeholder=\"如 xiaoming\" autocomplete=\"off\" /></label>\n      <label class=\"f\"><span>密码</span><input id=\"a_p\" type=\"text\" class=\"pwinput\" placeholder=\"登录密码\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\" spellcheck=\"false\" /></label>\n      <label class=\"chk\"><input type=\"checkbox\" id=\"a_admin\" /> 设为管理员（可改配置、管账号）</label>\n      <div class=\"foot2\"><button class=\"btn\" id=\"btnAddAcct\">添加账号</button></div>\n    </div>\n    <div class=\"foot\">\n      <button class=\"btn\" onclick=\"closeModal()\">取消</button>\n      <button class=\"btn\" id=\"btnTest\">测试</button>\n      <button class=\"btn primary\" id=\"btnSave\">保存</button>\n    </div>\n  </div>\n</div>\n\n<script>\nconst $ = (id) => document.getElementById(id);\nlet CFG = {uid:\"\", has_key:false, has_llm_key:false, model:\"glm-5.3-flash\", llm_base:\"https://open.bigmodel.cn/api/paas/v4\"};\nlet MSGS = [];          // 发给后端的原始消息\nlet BUSY = false;\nlet PENDING = null;\nlet NEED_TOKEN = false;\nlet ME = { user: null, admin: false };\nconst IS_FILE = location.protocol === \"file:\";\n/* 固定画面：iOS 会忽略 viewport 的 user-scalable，双指和双击仍能放大，这里一并拦住 */\ndocument.addEventListener(\"gesturestart\", function (e) { e.preventDefault(); }, { passive: false });\ndocument.addEventListener(\"gesturechange\", function (e) { e.preventDefault(); }, { passive: false });\ndocument.addEventListener(\"gestureend\", function (e) { e.preventDefault(); }, { passive: false });\nvar __lastTap = 0;\ndocument.addEventListener(\"touchend\", function (e) {\n  var now = Date.now();\n  if (now - __lastTap < 300) { e.preventDefault(); }\n  __lastTap = now;\n}, { passive: false });\ndocument.addEventListener(\"dblclick\", function (e) { e.preventDefault(); }, { passive: false });\n\n/* 口令验证成功后服务端会下发 Cookie，这里把地址栏里的 ?t= 抹掉，避免口令留在历史记录里。\n   不能用服务端 3xx 跳转——阿里云函数计算的默认域名禁止外部重定向。 */\nif (location.search) {\n  try { history.replaceState(null, \"\", location.pathname); } catch (e) {}\n}\n\nconst esc = (s) => String(s ?? \"\").replace(/[&<>\"]/g, c => ({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\"}[c]));\nfunction fmt(s){\n  var t = esc(s);\n  t = t.replace(/^[ \\t]*\\|([\\s:|-]*\\|)+[ \\t]*$/gm, \"\");\n  t = t.replace(/^[ \\t]*\\|(.+)\\|[ \\t]*$/gm, function(m, inner){\n    var cells = inner.split(\"|\").map(function(x){ return x.trim(); }).filter(function(x){ return x; });\n    if (!cells.length) return \"\";\n    return \"\\u00b7 \" + cells.join(\"\\u3000\");\n  });\n  t = t.replace(/\\*\\*([^*]+)\\*\\*/g, \"<b>$1</b>\");\n  t = t.replace(/^#{1,6}\\s*(.+)$/gm, \"<b>$1</b>\");\n  t = t.replace(/^[-*]\\s+(.+)$/gm, \"\\u00b7 $1\");\n  t = t.replace(/`([^`]+)`/g, \"<code>$1</code>\");\n  return t;\n}\n\nfunction showFileHint(){\n  if ($(\"fileHint\")) return;\n  const d = document.createElement(\"div\");\n  d.id = \"fileHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.innerHTML = \"<b>你现在打开的是文件，不是网址</b><br>\"\n    + \"手机上跑不了服务，保存和下单都会失败。<br><br>\"\n    + \"正确做法：在<b>电脑</b>上双击启动脚本，手机连<b>同一个 WiFi</b>，\"\n    + \"然后在手机浏览器里输入启动窗口打印的「手机访问」地址（形如 <b>http://192.168.x.x:8765/?t=…</b>）。\";\n  $(\"inner\").prepend(d);\n}\n\nfunction showTokenHint(){\n  if ($(\"loginCard\")) return;\n  const bad = sessionStorage.getItem(\"tkTried\") === \"1\";\n  sessionStorage.removeItem(\"tkTried\");\n  const d = document.createElement(\"div\");\n  d.id = \"loginCard\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.style.boxSizing = \"border-box\";\n  d.style.minWidth = \"0\";\n  d.style.overflow = \"hidden\";\n  d.innerHTML = (bad ? \"<b>账号或密码不对，再试一次。</b>\" : \"<b>请先登录</b><br>输入账号密码进入，一次登录记住 30 天。\")\n    + '<div style=\"margin-top:10px\">'\n    + '<input id=\"lgU\" placeholder=\"账号\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" style=\"display:block;width:100%;box-sizing:border-box;padding:10px 11px;border:1px solid #ffd2d2;border-radius:8px;font-size:14px;background:#fff;color:#b13232;outline:none\" />'\n    + '<input id=\"lgP\" type=\"password\" placeholder=\"密码\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\" spellcheck=\"false\" style=\"display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:10px 11px;border:1px solid #ffd2d2;border-radius:8px;font-size:14px;background:#fff;color:#b13232;outline:none\" />'\n    + '<button id=\"lgGo\" style=\"display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:10px 16px;border:0;border-radius:8px;background:#e04a4a;color:#fff;font-size:14px;font-weight:600\">登 录</button>'\n    + '<a id=\"lgTk\" href=\"javascript:void(0)\" style=\"display:block;margin-top:10px;font-size:12px;text-align:center;color:#b13232;text-decoration:underline;opacity:.75\">有访问口令？点这里直接进入</a>'\n    + \"</div>\";\n  $(\"inner\").prepend(d);\n  const go = async () => {\n    const u = ($(\"lgU\").value || \"\").trim();\n    const p = $(\"lgP\").value || \"\";\n    if (!u || !p) return;\n    sessionStorage.setItem(\"tkTried\", \"1\");\n    $(\"lgGo\").disabled = true; $(\"lgGo\").textContent = \"登录中…\";\n    try {\n      const r = await fetch(\"/api/login\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ u, p }) });\n      const j = await r.json().catch(() => ({}));\n      if (r.ok && j.ok) { location.replace(\"/\"); return; }\n      $(\"lgGo\").disabled = false; $(\"lgGo\").textContent = \"登 录\";\n      const d2 = $(\"loginCard\");\n      if (d2 && !d2.querySelector(\".lgErr\")) {\n        const e2 = document.createElement(\"div\");\n        e2.className = \"lgErr\";\n        e2.style.cssText = \"margin-top:8px;font-size:12px;color:#b13232\";\n        e2.textContent = j.error || \"登录失败，稍后再试\";\n        d2.appendChild(e2);\n      }\n    } catch (e) {\n      $(\"lgGo\").disabled = false; $(\"lgGo\").textContent = \"登 录\";\n    }\n  };\n  $(\"lgGo\").onclick = go;\n  $(\"lgP\").addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\") go(); });\n  $(\"lgU\").addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\") $(\"lgP\").focus(); });\n  $(\"lgTk\").onclick = () => {\n    const d2 = $(\"loginCard\");\n    d2.querySelector(\"div[style*=margin-top]\").innerHTML = \"\"\n      + '<input id=\"tkIn\" placeholder=\"访问口令\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" style=\"display:block;width:100%;box-sizing:border-box;padding:10px 11px;border:1px solid #ffd2d2;border-radius:8px;font-size:14px;background:#fff;color:#b13232;outline:none\" />'\n      + '<button id=\"tkGo\" style=\"display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:10px 16px;border:0;border-radius:8px;background:#e04a4a;color:#fff;font-size:14px;font-weight:600\">进入</button>';\n    const go2 = () => {\n      const v = ($(\"tkIn\").value || \"\").trim();\n      if (!v) return;\n      location.replace(\"/?t=\" + encodeURIComponent(v));\n    };\n    $(\"tkGo\").onclick = go2;\n    $(\"tkIn\").addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\") go2(); });\n    setTimeout(() => { try { $(\"tkIn\").focus(); } catch (e) {} }, 100);\n  };\n  setTimeout(() => { try { $(\"lgU\").focus(); } catch (e) {} }, 100);\n}\n\nasync function loadCfg(){\n  if (IS_FILE){ showFileHint(); return; }\n  try{\n    const mr = await fetch(\"/api/me\", {cache:\"no-store\"});\n    if (mr.ok) ME = await mr.json();\n  }catch(e){}\n  if (!ME.user){ NEED_TOKEN = true; showTokenHint(); return; }\n  try{\n    const r = await fetch(\"/api/config\", {cache:\"no-store\"});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); return; }\n    CFG = await r.json();\n    NEED_TOKEN = false;\n    const h = $(\"loginCard\") || $(\"tokenHint\"); if (h) h.remove();\n  }catch(e){}\n  const ok = CFG.has_key && CFG.has_llm_key;\n  const p = $(\"pill\");\n  if (ok){ p.className=\"pill on\"; p.innerHTML=\"<i></i>\"+esc(CFG.model); }\n  else { p.className=\"pill off\"; p.innerHTML=\"<i></i>待配置\"; }\n}\nloadCfg();\n\n/* ---------- 渲染 ---------- */\nfunction addUser(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row me\";\n  el.innerHTML = `<div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addBot(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\";\n  el.innerHTML = `<div class=\"bubble\">${fmt(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction collectOrders(trace){\n  let out = [];\n  (trace || []).forEach(t => {\n    const n = t.name || \"\";\n    if ((n === \"chadan\" || n === \"plchadan\") && t.ok && t.body && Array.isArray(t.body.orders) && t.body.orders.length) {\n      out = t.body.orders;\n      out.total = t.body.total || out.length;\n    }\n  });\n  const filtered = out.filter(o => o && o.id);\n  filtered.total = out.total || filtered.length;\n  return filtered;\n}\nfunction statusCls(s){\n  s = String(s || \"\");\n  if (/进行中/.test(s)) return \"run\";\n  if (/队列/.test(s)) return \"queue\";\n  if (/待处理/.test(s)) return \"wait\";\n  if (/暂停/.test(s)) return \"pause\";\n  if (/失败|异常|错误/.test(s)) return \"bad\";\n  if (/完成/.test(s)) return \"done\";\n  return \"\";\n}\nfunction exportOrdersCSV(ords){\n  const head = [\"订单号\",\"账号\",\"课程\",\"项目\",\"状态\",\"完成情况\",\"进度\",\"下单时间\",\"原因\"];\n  const q = v => '\"' + String(v == null ? \"\" : v).replace(/\"/g, '\"\"') + '\"';\n  const rows = ords.map(o => [o.id, o.账号, o.课程, o.项目, o.状态, orderDone(o) ? \"已完成\" : \"未完成\", o.进度, o.下单, o.原因 || \"\"]);\n  const csv = \"\\ufeff\" + [head, ...rows].map(r => r.map(q).join(\",\")).join(\"\\n\");\n  try{\n    const blob = new Blob([csv], {type:\"text/csv;charset=utf-8\"});\n    const a = document.createElement(\"a\");\n    a.href = URL.createObjectURL(blob);\n    a.download = \"订单_\" + new Date().toISOString().slice(0, 10) + \".csv\";\n    a.click();\n    setTimeout(() => URL.revokeObjectURL(a.href), 1000);\n  }catch(e){ addBot(\"导出失败：\" + e.message); }\n}\nfunction orderDone(o){\n  const st = String(o.状态 || \"\");\n  /* 「今日完成」只是当天刷满，课程没结束，归未完成 */\n  return o.已完成 === true || (/完成/.test(st) && !/今日完成|未完成/.test(st));\n}\nfunction renderOrderCards(ords){\n  const wrap = document.createElement(\"div\");\n  wrap.className = \"ordwrap\";\n  const buckets = [\n    { key: \"undone\", label: \"未完成\", list: ords.filter(o => !orderDone(o)) },\n    { key: \"done\", label: \"已完成\", list: ords.filter(o => orderDone(o)) }\n  ];\n  let body = \"\";\n  buckets.forEach(bk => {\n    if (!bk.list.length) return;\n    const todayDone = bk.key === \"undone\" ? bk.list.filter(o => /今日完成/.test(String(o.状态 || \"\"))).length : 0;\n    body += `<div class=\"ordsec ${bk.key}\">${bk.label} · ${bk.list.length} 单${todayDone ? `（今日完成 ${todayDone}）` : \"\"}</div>`;\n    const groups = {};\n    bk.list.forEach(o => { const a = String(o.账号 || \"未知\").slice(-4); (groups[a] = groups[a] || []).push(o); });\n    Object.keys(groups).forEach(a => {\n      body += `<div class=\"acctgrp\"><div class=\"acctname\">账号 ·${esc(a)} · ${groups[a].length} 单</div>`;\n      groups[a].forEach(o => {\n        const cls = statusCls(o.状态);\n        const pct = parseFloat(String(o.进度 || \"0\").replace(\"%\", \"\")) || 0;\n        const p = Math.max(0, Math.min(100, pct <= 1 && pct > 0 ? pct * 100 : pct));\n        const why = o.原因 ? `<div class=\"oc-meta\" style=\"color:var(--err)\">${esc(o.原因)}</div>` : \"\";\n        body += `<div class=\"ordcard\">\n          <div class=\"oc-top\"><span class=\"oc-course\">${esc(o.课程)}</span><span class=\"oc-badge ${cls}\">${esc(o.状态)}</span></div>\n          <div class=\"oc-bar ${cls}\"><i style=\"width:${p}%\"></i></div>\n          <div class=\"oc-meta\"><span>${esc(o.进度 || \"0%\")}${orderDone(o) && p < 50 ? \" · 平台判定\" : \"\"}</span><span>${esc(o.项目 || \"\")}</span></div>\n          ${why}\n          <div class=\"oc-acts\">\n            <button data-act=\"pause\" data-id=\"${esc(o.id)}\">暂停</button>\n            <button data-act=\"budan\" data-id=\"${esc(o.id)}\">补刷</button>\n            <button data-act=\"logs\" data-id=\"${esc(o.id)}\">看日志</button>\n          </div>\n        </div>`;\n      });\n      body += \"</div>\";\n    });\n  });\n  const total = ords.total || ords.length;\n  const doneN = buckets[1].list.length, undoneN = buckets[0].list.length;\n  const more = total > ords.length ? `（显示前 ${ords.length} / 共 ${total} 单）` : \"\";\n  wrap.innerHTML = `<div class=\"ordhd\"><span>订单明细 · 未完成 ${undoneN} / 已完成 ${doneN}${more}</span><button id=\"ordExport\">导出表格</button></div>${body}`;\n  $(\"inner\").appendChild(wrap);\n  $(\"ordExport\").onclick = () => exportOrdersCSV(ords);\n  wrap.querySelectorAll(\".oc-acts button\").forEach(b => {\n    b.onclick = () => {\n      const id = b.getAttribute(\"data-id\"), act = b.getAttribute(\"data-act\");\n      const say = act === \"pause\" ? \"暂停订单 \" + id : act === \"budan\" ? \"补刷订单 \" + id : \"看看订单 \" + id + \" 的日志\";\n      send(say);\n    };\n  });\n  scrollDown();\n}\nfunction addRetry(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\";\n  el.innerHTML = `<div class=\"bubble\">刚才没发出去。<button class=\"retryBtn\" type=\"button\">重试</button></div>`;\n  el.querySelector(\".retryBtn\").onclick = () => { el.remove(); send(text); };\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addStep(label, ok, body){\n  if (ok) return;   /* 成功的工具调用不刷屏，只留失败提示 */\n  const el = document.createElement(\"div\");\n  el.className = \"step\";\n  const json = typeof body === \"string\" ? body : JSON.stringify(body, null, 2);\n  el.innerHTML = `<details><summary><span class=\"dot ${ok?\"\":\"bad\"}\"></span>调用 <b>${esc(label)}</b> · ${ok?\"成功\":\"失败\"}</summary>\n    <pre>${esc(json ?? \"\")}</pre></details>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n}\nfunction addTyping(){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\"; el.id = \"typing\";\n  el.innerHTML = `<div class=\"bubble\" style=\"color:#9aabc0\">正在处理…</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction scrollDown(){ const c=$(\"chat\"); c.scrollTop = c.scrollHeight; }\n\nfunction renderPending(p){\n  clearPending();\n  PENDING = p;\n  const keys = {username:\"账号\", password:\"密码\", classid:\"课程ID\", shuliang:\"数量\", beizhu:\"备注\", id:\"订单ID\", oid:\"订单ID\", pwd:\"新密码\", ids:\"订单ID列表\"};\n  const rows = Object.entries(p.args || {}).filter(([k,v])=>v!==\"\"&&v!=null).map(([k,v]) =>\n    `<div class=\"kv\"><span>${esc(keys[k]||k)}</span><b>${esc(v)}</b></div>`).join(\"\") || `<div class=\"kv\"><span>参数</span><b>无</b></div>`;\n  const el = document.createElement(\"div\");\n  el.className = \"pending\"; el.id = \"pending\";\n  el.innerHTML = `<h4>需要你确认：${esc(p.label)}</h4>\n    <div class=\"desc\">确认后立刻提交，会扣费或改变订单状态。</div>\n    ${rows}\n    <div class=\"acts\">\n      <button class=\"btn\" id=\"pNo\">取消</button>\n      <button class=\"btn danger\" id=\"pYes\">确认执行</button>\n    </div>`;\n  $(\"inner\").appendChild(el);\n  $(\"pNo\").onclick = () => confirmAction(false);\n  $(\"pYes\").onclick = () => confirmAction(true);\n  scrollDown();\n}\nfunction clearPending(){\n  const el = $(\"pending\");\n  if (el) el.remove();\n  PENDING = null;\n}\n\n/* ---------- 交互 ---------- */\n/* 历史太长会让每次请求的 token 暴涨，按 user 边界裁掉最早的部分。\n   必须从 user 开始切，否则会留下没有归属的 tool 回执。 */\nfunction trimMsgs(){\n  const MAX = 40;\n  if (MSGS.length <= MAX) return;\n  let start = MSGS.length - MAX;\n  while (start < MSGS.length && MSGS[start].role !== \"user\") start++;\n  MSGS = MSGS.slice(start);\n}\n\nasync function callApi(url, body, ms, retry){\n  const tries = (retry || 0) + 1;\n  for (let i = 0; i < tries; i++){\n    const ctrl = new AbortController();\n    const timer = setTimeout(() => ctrl.abort(), ms);\n    try{\n      const r = await fetch(url, {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n        body: JSON.stringify(body), signal: ctrl.signal});\n      if (r.status === 401){\n        NEED_TOKEN = true; showTokenHint();\n        throw new Error(\"缺少访问口令\");\n      }\n      return await r.json();\n    }catch(e){\n      /* 只重试「请求根本没送达」的网络错误；确认下单那条路永远不重试，避免重复扣费 */\n      const net = e && e.name !== \"AbortError\" && /Load failed|Failed to fetch|NetworkError|network/i.test(e.message || \"\");\n      if (i < tries - 1 && net){\n        await new Promise(r => setTimeout(r, 1200));\n        continue;\n      }\n      throw e;\n    }finally { clearTimeout(timer); }\n  }\n}\n\nasync function send(text){\n  if (BUSY || !text.trim()) return;\n  /* 顺手记住用户报过的手机号/学号，查订单时当默认账号用 */\n  try{\n    var m = text.match(/1\\d{10}/);\n    if (m) localStorage.setItem(\"kiss_user\", m[0]);\n  }catch(e){}\n  if (IS_FILE){\n    addBot(\"本地文件发不出去。用网址打开这个页面再试。\");\n    return;\n  }\n  // 有未处理的确认卡时继续发消息，会让历史里出现「有 tool_call 但无回执」的残缺序列，\n  // 模型侧直接 400，且卡片会变成点不动的僵尸。\n  if (PENDING){\n    addBot(\"先处理上面的确认卡：点「确认执行」或「取消」。\");\n    return;\n  }\n  if (tryQuickParse(text)) return;\n  const w = $(\"welcome\"); if (w) w.remove();\n  BUSY = true; $(\"send\").disabled = true;\n\n  addUser(text);\n  MSGS.push({role:\"user\", content:text});\n  trimMsgs();\n  $(\"input\").value = \"\"; autoGrow();\n\n  const typing = addTyping();\n  try{\n    // 工具调用可能连续跑几轮，给 150 秒；超时明确告知，而不是让用户干等\n    var acct = \"\";\n    try{ acct = localStorage.getItem(\"kiss_user\") || \"\"; }catch(e){}\n    const j = await callApi(\"/api/chat\", {messages: MSGS, account: acct}, 150000, 1);\n    typing.remove();\n    if (!j.ok){ MSGS.pop(); addBot(j.error || \"出错了\"); return; }\n    MSGS = j.messages;\n    const ords = collectOrders(j.trace);\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content){\n      const txt = ords.length ? last.content.split(\"\\n\").filter(l => !l.trim().startsWith(\"·\")).join(\"\\n\").trim() : last.content;\n      if (txt) addBot(txt);\n    }\n    if (ords.length) renderOrderCards(ords);\n    if (j.exhausted) addBot(\"查了几步还没结论。说得再具体点，或者拆开问——先问「有哪些项目」，再问「下单」。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    MSGS.pop();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"等太久了（超过 150 秒），已经中断。再发一次，或者拆成两个问题。\");\n    else if (/Load failed|Failed to fetch|NetworkError/i.test(e.message || \"\")) addRetry(text);\n    else addBot(\"请求失败：\" + e.message);\n  } finally {\n    BUSY = false; $(\"send\").disabled = false;\n    loadCfg();\n  }\n}\n\nasync function confirmAction(approve){\n  if (!PENDING || BUSY) return;\n  const p = PENDING;\n  BUSY = true;\n  document.querySelectorAll(\"#pending .btn\").forEach(b => b.disabled = true);\n  clearPending();\n  const typing = addTyping();\n  try{\n    const j = await callApi(\"/api/chat/confirm\", {messages: MSGS, pending: p, approve}, 150000);\n    typing.remove();\n    if (!j.ok){\n      addBot((j.error || \"执行失败\") + \"\\n\\n这张卡已经作废，结果不确定。先别重复操作，用「查进度」确认一下订单状态。\");\n      return;\n    }\n    MSGS = j.messages;\n    addStep(p.label + (approve ? \"（已确认）\" : \"（已取消）\"), approve ? !!j.executed?.result?.ok : false, j.executed?.result?.body ?? j.executed?.result?.error);\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"查的步骤太多了，到上限了。换个说法，或者拆成两步问。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"确认请求超时（150 秒）。下单接口可能已经执行，先别重复点，用「查进度」核对订单状态。\");\n    else addBot(\"执行结果未知（网络或服务异常）：\" + e.message + \"\\n\\n先别重复点，用「查进度」确认订单状态。\");\n  } finally {\n    BUSY = false;\n    loadCfg();\n  }\n}\n\n$(\"send\").onclick = () => send($(\"input\").value);\n$(\"input\").addEventListener(\"keydown\", e => {\n  // 中文输入法选词时按 Enter 也会触发 keydown，不加这两个判断会误发半截拼音\n  if (e.key === \"Enter\" && !e.shiftKey && !e.isComposing && e.keyCode !== 229){\n    e.preventDefault(); send($(\"input\").value);\n  }\n});\nfunction autoGrow(){\n  const t = $(\"input\"); t.style.height = \"auto\";\n  t.style.height = Math.min(t.scrollHeight, 130) + \"px\";\n}\n$(\"input\").addEventListener(\"input\", autoGrow);\n\n/* 输入框长高时同步底部留白，否则会盖住最后一条消息 */\nconst composerEl = document.querySelector(\".composer\");\nfunction syncPad(){\n  $(\"chat\").style.paddingBottom = (composerEl.offsetHeight + 20) + \"px\";\n}\nif (window.ResizeObserver) new ResizeObserver(syncPad).observe(composerEl);\nwindow.addEventListener(\"resize\", syncPad);\ndocument.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => { $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus(); });\n\n/* 历史一旦被弄脏（例如某次响应残缺），后面怎么问都会 400，必须能一键重开 */\nconst WELCOME_HTML = \"\";\nfunction bindQuick(){\n  document.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => {\n    $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus();\n  });\n}\nfunction resetChat(){\n  MSGS = []; PENDING = null;\n  var qr = $(\"qRow\"), card = $(\"quick\");\n  $(\"inner\").innerHTML = WELCOME_HTML;\n  if (qr){ try{ $(\"chat\").insertBefore(qr, $(\"inner\")); }catch(e){} }\n  if (card) card.open = false;\n  var sum = $(\"qSum\"); if (sum) sum.textContent = \"点开填账号密码，查项目、选课程\";\n  bindQuick();\n  $(\"input\").value = \"\"; autoGrow(); $(\"input\").focus();\n  loadCfg();\n}\n$(\"btnReset\").onclick = resetChat;\n\n/* ---------- 设置 ---------- */\nfunction openModal(){\n  $(\"meName\").textContent = ME.user || \"-\";\n  $(\"meRole\").textContent = ME.admin ? \"管理员\" : \"普通用户\";\n  const admin = !!ME.admin;\n  $(\"adminZone\").style.display = admin ? \"\" : \"none\";\n  $(\"acctZone\").style.display = admin ? \"\" : \"none\";\n  $(\"btnSave\").style.display = admin ? \"\" : \"none\";\n  $(\"btnTest\").style.display = admin ? \"\" : \"none\";\n  $(\"setMsg\").innerHTML = \"\";\n  if (admin){\n    $(\"s_uid\").value = CFG.uid || \"\";\n    $(\"s_key\").value = \"\"; $(\"s_llm\").value = \"\";\n    $(\"s_base\").value = CFG.llm_base || \"https://open.bigmodel.cn/api/paas/v4\";\n    syncLlmTip();\n    $(\"s_model\").value = CFG.model || \"glm-5.3-flash\";\n    renderAccts();\n  }\n  $(\"modal\").classList.add(\"open\");\n}\nfunction closeModal(){ $(\"modal\").classList.remove(\"open\"); }\n$(\"btnSet\").onclick = openModal;\n\n$(\"btnSwitch\").onclick = async () => {\n  try { await fetch(\"/api/logout\", { method: \"POST\" }); } catch (e) {}\n  location.replace(\"/\");\n};\n\nasync function renderAccts(){\n  const box = $(\"acctList\");\n  box.innerHTML = '<div class=\"note\">加载中…</div>';\n  try{\n    const r = await fetch(\"/api/accounts\", { cache: \"no-store\" });\n    if (!r.ok){ box.innerHTML = '<div class=\"note\">账号列表拿不到（需要管理员身份）</div>'; return; }\n    const d = await r.json();\n    box.innerHTML = \"\";\n    (d.accounts || []).forEach(a => {\n      const row = document.createElement(\"div\");\n      row.className = \"arow\";\n      row.innerHTML = `<b>${esc(a.u)}</b>${a.admin ? '<i class=\"tag\">管理员</i>' : \"\"}`;\n      const del = document.createElement(\"button\");\n      del.className = \"mini\"; del.textContent = \"删除\";\n      del.onclick = async () => {\n        if (!confirm(\"删除账号 \" + a.u + \"？删除后这个账号立即无法登录。\")) return;\n        const rr = await fetch(\"/api/accounts\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ action: \"del\", u: a.u }) });\n        const dd = await rr.json().catch(() => ({}));\n        if (!dd.ok){ $(\"setMsg\").innerHTML = `<div class=\"errbox\">${esc(dd.error || \"删除失败\")}</div>`; return; }\n        renderAccts();\n      };\n      row.appendChild(del);\n      box.appendChild(row);\n    });\n    if (!(d.accounts || []).length) box.innerHTML = '<div class=\"note\">还没有账号，在下面添加一个</div>';\n  }catch(e){ box.innerHTML = '<div class=\"note\">加载失败</div>'; }\n}\n\n$(\"btnAddAcct\").onclick = async () => {\n  const u = $(\"a_u\").value.trim(), p = $(\"a_p\").value.trim();\n  if (!u || !p){ $(\"setMsg\").innerHTML = '<div class=\"errbox\">账号名和密码都要填</div>'; return; }\n  try{\n    const r = await fetch(\"/api/accounts\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ action: \"add\", u, p, admin: $(\"a_admin\").checked }) });\n    const d = await r.json().catch(() => ({}));\n    if (!d.ok){ $(\"setMsg\").innerHTML = `<div class=\"errbox\">${esc(d.error || \"添加失败\")}</div>`; return; }\n    $(\"a_u\").value = \"\"; $(\"a_p\").value = \"\"; $(\"a_admin\").checked = false;\n    $(\"setMsg\").innerHTML = '<div class=\"note\" style=\"color:var(--ok)\">账号已添加 ✓ 新账号用账号密码即可登录</div>';\n    renderAccts();\n  }catch(e){ $(\"setMsg\").innerHTML = '<div class=\"errbox\">网络异常，添加失败</div>'; }\n};\n\nfunction syncLlmTip(){\n  const el = $(\"s_llmTip\"); if (!el) return;\n  const v = $(\"s_llm\").value.trim();\n  if (!v){\n    if (CFG.has_llm_key){\n      el.style.display = \"\"; el.className = \"klen\";\n      el.textContent = \"当前已保存：\" + (CFG.llm_key_masked || \"已配置\") + (CFG.llm_key_len ? \"（\" + CFG.llm_key_len + \" 位）\" : \"\");\n    } else {\n      el.style.display = \"none\"; el.textContent = \"\";\n    }\n    return;\n  }\n  const bad = v.length < 30 || /\\s/.test(v);\n  el.style.display = \"\";\n  el.className = \"klen\" + (bad ? \" bad\" : \"\");\n  el.textContent = bad\n    ? \"只读到 \" + v.length + \" 位\" + (/\\s/.test(v) ? \"，且含空格或换行\" : \"\") + \"，这个 Key 不完整，保存会被拦下\"\n    : v.length + \" 位，长度正常\";\n}\n$(\"s_llm\").addEventListener(\"input\", syncLlmTip);\n\nasync function saveCfg(silent){\n  if (IS_FILE){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\"><b>这是本地文件，没有服务，存不了。</b><br>手机上请用电脑启动后打印的「手机访问」地址打开，电脑上请用 http://127.0.0.1:8765。</div>`;\n    return false;\n  }\n  if (CFG.readonly){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这个部署的配置写在服务器环境变量里，页面上改不了。到 Cloudflare 后台的 Variables 里改 UID / KEY / LLM_KEY，保存后重新部署。</div>`;\n    return false;\n  }\n  const llmIn = $(\"s_llm\").value.trim();\n  if (llmIn && (llmIn.length < 30 || /\\s/.test(llmIn))){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">模型 Key 只有 ${llmIn.length} 位，肯定不完整，<b>没有保存</b>。<br>完整 Key 通常在 35 位以上（智谱形如 <code>xxxx.yyyy</code>，百炼以 <code>sk-</code> 开头）。请重新完整粘贴，或留空表示不修改。</div>`;\n    syncLlmTip();\n    return false;\n  }\n  const payload = {uid:$(\"s_uid\").value.trim(), key:$(\"s_key\").value.trim(),\n    llm_base:$(\"s_base\").value.trim(), model:$(\"s_model\").value.trim(), llm_key:$(\"s_llm\").value.trim()};\n  let r;\n  try{\n    r = await fetch(\"/api/config\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body: JSON.stringify(payload)});\n  }catch(e){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">连不上服务：${esc(e.message)}<br>服务器可能正在休眠（免费版闲置会睡觉），等 10 秒再点一次保存就好。</div>`;\n    return false;\n  }\n  if (r.status === 401){\n    NEED_TOKEN = true; showTokenHint();\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这台设备没有访问口令，保存不了。请用带 <b>?t=…</b> 的完整链接打开一次。</div>`;\n    return false;\n  }\n  if (!r.ok){\n    let why = \"\";\n    try { const e = await r.json(); why = e && e.error ? e.error : \"\"; } catch(_){}\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">${esc(why || (\"保存失败（HTTP \" + r.status + \"），请确认服务还在运行。\"))}</div>`;\n    return false;\n  }\n  try{ CFG = await r.json(); }\n  catch(e){ $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存返回内容异常，请检查服务日志。</div>`; return false; }\n  const ki = CFG && CFG.has_llm_key ? `　模型 Key：${esc(CFG.llm_key_masked || \"\")}${CFG.llm_key_len ? \" · \" + CFG.llm_key_len + \" 位\" : \"\"}` : \"\";\n  $(\"setMsg\").innerHTML = `<div class=\"note\" style=\"margin-top:12px;color:#0a6e4f\">已保存 ✓ 配置立即生效${ki}</div>`;\n  syncLlmTip();\n  loadCfg();\n  if (!silent) setTimeout(closeModal, 600);\n  return true;\n}\n$(\"btnSave\").onclick = () => saveCfg(false);\n$(\"btnTest\").onclick = async () => {\n  if (!(await saveCfg(true))) return;\n  const box = $(\"setMsg\");\n  box.innerHTML = `<div class=\"note\" style=\"margin-top:12px\">正在测试…</div>`;\n  try{\n    const r = await fetch(\"/api/chat\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify({messages:[{role:\"user\", content:\"查一下余额\"}]})});\n    const j = await r.json();\n    if (!j.ok){ box.innerHTML = `<div class=\"errbox\">${esc(j.error)}</div>`; return; }\n    const last = [...(j.messages||[])].reverse().find(m => m.role === \"assistant\" && m.content);\n    box.innerHTML = `<div class=\"note\" style=\"margin-top:12px;color:#0a6e4f;background:#f2fdf8;border-color:#bfe8d6\">\n      连接成功。助手回复：${esc((last && last.content) || \"（无内容）\")}</div>`;\n  }catch(e){ box.innerHTML = `<div class=\"errbox\">${esc(e.message)}</div>`; }\n};\n$(\"modal\").addEventListener(\"click\", e => { if (e.target === $(\"modal\")) closeModal(); });\nautoGrow();\nsyncPad();\n\n/* ================= 文字识别下单 / 批量刷课 ================= */\n\nvar PLAT_ALIAS = [\n  [\"学习通\",\"学习通\"],[\"超星\",\"学习通\"],[\"chaoxing\",\"学习通\"],\n  [\"智慧树\",\"智慧树\"],[\"知到\",\"智慧树\"],[\"zhihuishu\",\"智慧树\"],\n  [\"国开\",\"国开\"],[\"国家开放大学\",\"国开\"],\n  [\"青书\",\"青书\"],[\"雨课堂\",\"雨课堂\"],[\"职教云\",\"职教云\"],\n  [\"智慧职教\",\"智慧职教\"],[\"学小易\",\"学小易\"],[\"钉钉\",\"钉钉\"]\n];\n\nfunction detectPlat(t){\n  var s = String(t||\"\").toLowerCase();\n  for (var i=0;i<PLAT_ALIAS.length;i++){\n    if (s.indexOf(String(PLAT_ALIAS[i][0]).toLowerCase()) >= 0) return PLAT_ALIAS[i][1];\n  }\n  return \"\";\n}\n\n/* 解析一行：账号 / 密码 / 平台 / 课程 */\nfunction parseOneOrder(line){\n  var t = String(line||\"\").trim();\n  if (!t) return null;\n  var account = \"\", password = \"\", m;\n\n  m = t.match(/(?:账号|帐号|用户名|学号|手机号|username|user)\\s*[:：=]?\\s*([A-Za-z0-9_.@\\-]{4,40})/i);\n  if (m) account = m[1];\n  if (!account){\n    m = t.match(/(?:^|[^0-9])(1[3-9][0-9]{9})(?![0-9])/);\n    if (m) account = m[1];\n  }\n\n  m = t.match(/(?:密码|口令|password|passwd|pass|pwd)\\s*[:：=]?\\s*([^\\s，,。；;、]{4,60})/i);\n  if (m) password = m[1];\n  /* 账号后面紧跟分隔符的写法：15738469799:xxx / 15738469799----xxx / 15738469799|xxx */\n  if (!password && account && t.indexOf(account) >= 0){\n    var afterAcct = t.slice(t.indexOf(account) + account.length);\n    var mAcct = afterAcct.match(/^\\s*[:：=\\-—|,，]{1,6}\\s*([A-Za-z0-9_.@\\-]{4,60})/);\n    if (mAcct) password = mAcct[1];\n  }\n  if (!password){\n    var parts = t.split(/[\\s,，;；、|]+/).filter(Boolean);\n    for (var i=1;i<parts.length;i++){\n      var p = parts[i];\n      if (p === account) continue;\n      if (/^[A-Za-z0-9_.@\\-]{4,40}$/.test(p) && /[A-Za-z]/.test(p) && /[0-9]/.test(p)){ password = p; break; }\n    }\n  }\n  if (!account || !password) return null;\n\n  var platform = detectPlat(t);\n  var rest = t;\n  rest = rest.split(account).join(\" \");\n  rest = rest.split(password).join(\" \");\n  rest = rest.replace(/(账号|帐号|密码|口令|用户名|学号|手机号|平台|课程|帮我|下单|刷课|刷|一下|这个|的)/g, \" \");\n  for (var j=0;j<PLAT_ALIAS.length;j++) rest = rest.split(PLAT_ALIAS[j][0]).join(\" \");\n  rest = rest.replace(/[：:，,。；;、=【】\\[\\]（）()<>《》\"'`|]/g, \" \").replace(/\\s+/g, \" \").trim();\n  /* 去掉句首残留的连接词：「用 形势与政策」→「形势与政策」 */\n  rest = rest.replace(/^(?:用|把|给|帮我|帮忙|刷)\\s*/, \"\").trim();\n\n  return { account: account, password: password, platform: platform, course: rest.slice(0, 30) };\n}\n\n/* 一行里有多个手机号时按手机号切段（手机粘贴、表格复制常出现） */\nfunction splitMultiAccounts(line){\n  var s = String(line || \"\");\n  var re = /(?:^|[\\s,，;；|、])(1[3-9][0-9]{9})(?![0-9])/g, idx = [], m, last = -1;\n  while ((m = re.exec(s))){\n    var pos = m.index + m[0].indexOf(m[1]);\n    if (pos !== last){ idx.push(pos); last = pos; }\n  }\n  if (idx.length < 2) return null;\n  var segs = [];\n  for (var i = 0; i < idx.length; i++){\n    segs.push(s.slice(idx[i], i + 1 < idx.length ? idx[i + 1] : s.length).trim());\n  }\n  return segs.filter(Boolean);\n}\n\n/* 解析整段文字，可能得到多个任务 */\nfunction parseOrderText(text){\n  var raw = String(text||\"\");\n  var lines = raw.split(/\\n+/).map(function(s){ return s.trim(); }).filter(Boolean);\n  var out = [];\n  lines.forEach(function(ln){\n    var tagCount = (ln.match(/(账号|帐号|手机号|用户名)/g) || []).length;\n    if (tagCount >= 2){\n      var segs = ln.split(/(?=(?:账号|帐号|手机号|用户名)\\s*[:：])/).map(function(s){ return s.trim(); }).filter(Boolean);\n      segs.forEach(function(sg){ var r = parseOneOrder(sg); if (r) out.push(r); });\n    } else {\n      var segs = splitMultiAccounts(ln);\n      if (segs){\n        segs.forEach(function(sg){ var r = parseOneOrder(sg); if (r) out.push(r); });\n      } else {\n        var r = parseOneOrder(ln);\n        if (r) out.push(r);\n      }\n    }\n  });\n  /* 两个号被粘成一列（一行只有一个字段）时，按行拆不出来，整段按手机号再切一次 */\n  if (out.length < 2){\n    var whole = splitMultiAccounts(raw);\n    if (whole){\n      var out2 = [];\n      whole.forEach(function(sg){ var r = parseOneOrder(sg); if (r) out2.push(r); });\n      if (out2.length > out.length) out = out2;\n    }\n  }\n  if (!out.length){ var one = parseOneOrder(raw); if (one) out.push(one); }\n  var seen = {};\n  return out.filter(function(o){\n    var k = o.account + \"|\" + o.course;\n    if (seen[k]) return false;\n    seen[k] = 1;\n    return true;\n  });\n}\n\n/* 在 send() 里拦截：识别成功就不再走模型 */\nfunction tryQuickParse(text){\n  var items = [];\n  try{ items = parseOrderText(text); }catch(e){ return false; }\n  if (!items.length) return false;\n  /* 只在账号+密码都识别到时才弹卡（parseOneOrder 保证 items 里都有）。\n     缺密码时交给 AI 正常追问，比甩一张表单更像人。 */\n  if (!items.every(function(it){ return it.account && it.password; })) return false;\n  var w = $(\"welcome\"); if (w) w.remove();\n  addUser(text);\n  $(\"input\").value = \"\"; autoGrow();\n  if (items.length >= 2) openBatchSheet(items);\n  else openOrderSheet(items[0]);\n  return true;\n}\n\n/* 单个账号：把识别到的信息直接填进快速下单卡片，卡片在对话流里展开 */\nfunction openOrderSheet(p){\n  var card = $(\"quick\"), row = $(\"qRow\"), inner = $(\"inner\");\n  $(\"qPlat\").value = p.platform || \"\";\n  $(\"qUser\").value = p.account || \"\";\n  $(\"qPass\").value = p.password || \"\";\n  $(\"qCourse\").value = p.course || \"\";\n\n  /* 把卡片挪到刚发出的那条消息下面，像一条新的对话 */\n  if (card && row && inner && row.parentNode !== inner) inner.appendChild(row);\n  if (card) card.open = true;\n\n  var bits = [];\n  if (p.platform) bits.push(p.platform);\n  if (p.account) bits.push(p.account);\n  if (p.course) bits.push(p.course);\n  var sum = $(\"qSum\");\n  if (sum) sum.textContent = (bits.join(\" · \") || \"信息已填好\") + \" · 可改\";\n\n  if (card){\n    try{\n      card.classList.remove(\"flash\");\n      void card.offsetWidth;\n      card.classList.add(\"flash\");\n    }catch(e){}\n    setTimeout(function(){ try{ card.scrollIntoView({behavior:\"smooth\", block:\"start\"}); }catch(e){} }, 60);\n  }\n  qCompact(false);\n  /* 只查项目列表，不扣费；查出来直接让用户点「查课程 / 下单」 */\n  if (p.platform) setTimeout(function(){ try{ quickQuery(); }catch(e){} }, 320);\n  else setTimeout(function(){ try{ $(\"qPlat\").focus(); }catch(e){} }, 320);\n}\n\nfunction closeOrderSheet(){ var c = $(\"quick\"); if (c) c.open = false; }\n\n/* 多个账号：批量面板 */\nfunction openBatchSheet(items){\n  var plat = \"\";\n  for (var i=0;i<items.length;i++){ if (items[i].platform){ plat = items[i].platform; break; } }\n\n  var old = $(\"btRow\"); if (old) old.parentNode.removeChild(old);\n  var w = $(\"welcome\"); if (w) w.remove();\n\n  var row = document.createElement(\"div\");\n  row.className = \"row bot qrow\"; row.id = \"btRow\";\n  row.innerHTML = ''\n    + '<div class=\"qcard\">'\n    +   '<div class=\"qcard-h\"><b>批量刷课</b><span id=\"btTip\">正在读取项目…</span></div>'\n    +   '<div class=\"qbody\">'\n    +     '<label class=\"lg\">用哪个项目<select id=\"btProj\"></select></label>'\n    +     '<div class=\"batch-list\" id=\"btList\"></div>'\n    +     '<div class=\"qmsg\" id=\"btSum\"></div>'\n    +     '<button class=\"btn primary\" id=\"btGo\" disabled>开始执行</button>'\n    +   '</div>'\n    + '</div>';\n  $(\"inner\").appendChild(row);\n\n  $(\"btTip\").textContent = items.length + \" 个账号 · \" + plat + \" · 正在读取项目…\";\n  $(\"btSum\").textContent = \"\";\n  $(\"btGo\").disabled = true;\n  $(\"btProj\").innerHTML = \"\";\n  $(\"btList\").innerHTML = items.map(function(o, i){\n    return '<div class=\"bt-row\" data-bt=\"' + i + '\">'\n      + '<span class=\"bt-a\">' + esc(o.account) + '</span>'\n      + '<span class=\"bt-c\">' + esc(o.course || \"未指定课程\") + '</span>'\n      + '<span class=\"bt-s\">待处理</span></div>';\n  }).join(\"\");\n  try{ row.scrollIntoView({behavior:\"smooth\", block:\"start\"}); }catch(e){}\n\n  if (!plat){\n    $(\"btTip\").textContent = items.length + \" 个账号 · 没认出平台\";\n    $(\"btSum\").textContent = \"每行末尾带上平台名（例如「学习通」）再发一次，我就能直接排单。\";\n    return;\n  }\n\n  fetch(\"/api/classes\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body:JSON.stringify({platform:plat})})\n    .then(function(r){ return r.json(); })\n    .then(function(j){\n      var groups = [];\n      if (j && j.ok && j.groups){\n        j.groups.forEach(function(g){\n          (g.options || []).forEach(function(o){\n            var plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim() || o.name;\n            groups.push({ cid:o.cid, name:plain, price:o.price, kind:g.kind_name, channel:o.channel || \"\" });\n          });\n        });\n      }\n      if (!groups.length){\n        $(\"btTip\").textContent = \"没查到「\" + plat + \"」的项目。把平台名写清楚一点（例如「学习通」）再发一次。\";\n        return;\n      }\n      var sel = $(\"btProj\");\n      sel.innerHTML = groups.map(function(g, i){\n        return '<option value=\"' + i + '\">' + esc(g.name) + ' · ¥' + esc(g.price) + ' · ' + esc(g.kind) + '</option>';\n      }).join(\"\");\n\n      var def = 0;\n      for (var k=0;k<groups.length;k++){ if (/全包/.test(groups[k].name)) { def = k; break; } }\n      sel.value = String(def);\n\n      var refresh = function(){\n        var g = groups[Number(sel.value) || 0];\n        var total = (Number(g.price || 0) * items.length).toFixed(2);\n        $(\"btSum\").textContent = \"共 \" + items.length + \" 单，预计 ¥\" + total + \"。点开始先核对余额，够再逐个提交。\";\n      };\n      refresh();\n      sel.onchange = refresh;\n\n      $(\"btTip\").textContent = items.length + \" 个账号 · \" + plat + \" · 选好项目再开始\";\n      $(\"btGo\").disabled = false;\n      $(\"btGo\").onclick = function(){\n        var g = groups[Number(sel.value) || 0];\n        var total = Number(g.price || 0) * items.length;\n        /* 提交前先查余额，不够直接拦，别跑一半没钱 */\n        $(\"btSum\").textContent = \"正在核对余额…\";\n        $(\"btGo\").disabled = true;\n        fetch(\"/api/call\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n          body: JSON.stringify({act:\"money\", params:{}})})\n          .then(function(r){ return r.json(); })\n          .then(function(j){\n            var bal = j && j.body && j.body.data && Number(j.body.data.balance);\n            if (!isFinite(bal)){\n              $(\"btSum\").textContent = \"余额没查到，先不执行。稍后再点一次。\";\n              $(\"btGo\").disabled = false;\n              return;\n            }\n            if (bal < total){\n              $(\"btSum\").textContent = \"余额 ¥\" + bal.toFixed(2) + \" 不够这一批 ¥\" + total.toFixed(2)\n                + \"，已拦下，没有提交任何一单。\";\n              $(\"btGo\").disabled = false;\n              return;\n            }\n            $(\"btSum\").textContent = \"余额 ¥\" + bal.toFixed(2) + \" 够用，共 \" + items.length + \" 单 ¥\" + total.toFixed(2) + \"。开始执行…\";\n            runBatch(items, g);\n          })\n          .catch(function(e){\n            $(\"btSum\").textContent = \"余额核对失败，先不执行：\" + (e && e.message ? e.message : \"网络异常\");\n            $(\"btGo\").disabled = false;\n          });\n      };\n    })\n    .catch(function(e){\n      $(\"btTip\").textContent = \"读项目失败：\" + (e && e.message ? e.message : \"网络异常\");\n    });\n}\n\nfunction closeBatchSheet(){\n  if (BATCH_RUNNING){ $(\"btSum\").textContent = \"正在执行，跑完再收起。\"; return; }\n  var r = $(\"btRow\"); if (r && r.parentNode) r.parentNode.removeChild(r);\n}\n\nvar BATCH_RUNNING = false;\n\n/* 课程名模糊匹配：用户写「马克思主义」，库里是「马克思主义基本原理」 */\nfunction matchCourse(courses, kw){\n  var k = String(kw || \"\").toLowerCase().replace(/\\s/g, \"\");\n  var alive = courses.filter(function(c){ return !c.ordered; });\n  if (!k) return alive.length === 1 ? alive[0] : null;\n  var hit = null;\n  for (var i=0;i<courses.length;i++){\n    var n = String(courses[i].name || \"\").toLowerCase().replace(/\\s/g, \"\");\n    if (n.indexOf(k) >= 0){ hit = courses[i]; break; }\n  }\n  if (hit) return hit;\n  var k2 = k.replace(/[课程]$/, \"\");\n  if (k2 && k2 !== k){\n    for (var j=0;j<courses.length;j++){\n      var n2 = String(courses[j].name || \"\").toLowerCase().replace(/\\s/g, \"\");\n      if (n2.indexOf(k2) >= 0) return courses[j];\n    }\n  }\n  return null;\n}\n\n/* 批量执行：一个一个来，失败不影响后面的 */\nfunction runBatch(items, proj){\n  var btn = $(\"btGo\");\n  BATCH_RUNNING = true;\n  if (btn) btn.disabled = true;\n  var tk = \"\";\n  try{ tk = localStorage.getItem(\"pt_token\") || \"\"; }catch(e){}\n  var ok = 0, bad = 0, skip = 0, stop = false;\n\n  var setCell = function(i, text, cls){\n    var cell = document.querySelector('[data-bt=\"' + i + '\"] .bt-s');\n    if (!cell) return;\n    cell.textContent = text;\n    cell.className = \"bt-s\" + (cls ? \" \" + cls : \"\");\n  };\n\n  var step = function(i){\n    if (i >= items.length || stop){\n      BATCH_RUNNING = false;\n      $(\"btSum\").textContent = \"完成：成功 \" + ok + \" 个，失败 \" + bad + \" 个\" + (skip ? \"，跳过 \" + skip + \" 个\" : \"\") + \"。\"\n        + (stop ? \"\" : \"已结束，防止重复下单，这个按钮不再可用；要重跑就关掉面板重新发一次。\");\n      if (btn){ btn.disabled = true; btn.textContent = stop ? \"已中止\" : \"已完成\"; }\n      return;\n    }\n    var it = items[i];\n    setCell(i, \"查课程…\");\n    fetch(\"/api/qcourse\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify({platform: proj.cid, account: it.account, password: it.password, school: \"\", pt_token: tk})})\n      .then(function(r){ return r.json(); })\n      .then(function(j){\n        if (j && (j.need_login || j.no_token)){\n          stop = true;\n          BATCH_RUNNING = false;\n          setCell(i, \"需要登录平台\", \"bad\");\n          $(\"btSum\").textContent = \"平台登录态失效。先关掉这个框，用单个账号点一次「查课程」完成登录（要填验证码），再回来批量。\";\n          if (btn) btn.disabled = false;\n          return;\n        }\n        if (!j || !j.ok || !j.courses || !j.courses.length){\n          bad++; setCell(i, \"查不到课程\", \"bad\"); setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        var hit = matchCourse(j.courses, it.course);\n        if (!hit){\n          bad++; setCell(i, \"没匹配到「\" + (it.course || \"?\") + \"」\", \"bad\");\n          setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        if (hit.ordered){\n          skip++; setCell(i, \"已下过，跳过\", \"bad\");\n          setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        setCell(i, \"提交中…\");\n        return fetch(\"/api/qorder\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n          body: JSON.stringify({platform: proj.cid, account: it.account, password: it.password,\n            courses:[{id: hit.id, name: hit.name}], pt_token: tk})})\n          .then(function(r2){ return r2.json(); })\n          .then(function(j2){\n            var d = (j2 && j2.ok && j2.body && j2.body.data) || {};\n            if (j2 && j2.ok && !d.failCount){\n              ok++; rememberCourse(hit.name);\n              setCell(i, \"已提交 · \" + String(hit.name).slice(0, 10), \"ok\");\n            } else {\n              bad++;\n              var why = (d.failMessages && d.failMessages[0]) || (j2 && j2.error) || \"提交失败\";\n              setCell(i, String(why).slice(0, 18), \"bad\");\n            }\n            setTimeout(function(){ step(i + 1); }, 700);\n          });\n      })\n      .catch(function(e){\n        bad++; setCell(i, \"网络错误\", \"bad\");\n        setTimeout(function(){ step(i + 1); }, 600);\n      });\n  };\n  step(0);\n}\n\n/* ---------- 快速下单：不经模型，直接查库下单 ---------- */\nfunction qmsg(t, bad){ $(\"qOut\").innerHTML = `<div class=\"qmsg ${bad?\"bad\":\"\"}\">${esc(t)}</div>`; }\n/* 项目行统一渲染：面板的分组结果和精确搜索结果都用这一行 */\nfunction qRowOpt(o, kindLabel){\n  const row = document.createElement(\"div\");\n  row.className = \"qopt\";\n  const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n  row.innerHTML = `<div class=\"qi\"><b>${esc(plain || o.name || \"项目\")}</b><em><i class=\"pr\">¥${esc(o.price)}</i>${kindLabel ? \" · \" + esc(kindLabel) : \"\"}${o.channel ? \" · \" + esc(o.channel) : \"\"}</em></div>`;\n  const bq = document.createElement(\"button\");\n  bq.className = \"sub\";\n  bq.textContent = \"查课程\";\n  bq.onclick = () => queryCourses(o, kindLabel || plain || o.name);\n  const btn = document.createElement(\"button\");\n  btn.textContent = \"下单\";\n  btn.onclick = () => quickOrder(o, kindLabel || plain || o.name);\n  row.appendChild(bq);\n  row.appendChild(btn);\n  return row;\n}\nasync function quickQuery(){\n  const plat = $(\"qPlat\").value.trim();\n  if (!plat){ $(\"qPlat\").focus(); qmsg(\"先点一个平台，或者直接输入平台名。\", true); return; }\n  try{ localStorage.setItem(\"kiss_plat\", plat); localStorage.setItem(\"kiss_user\", $(\"qUser\").value.trim()); }catch(e){}\n  $(\"qGo\").disabled = true;\n  qmsg(\"正在查这个平台有哪些项目…\");\n  try{\n    const r = await fetch(\"/api/classes\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({platform:plat})});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); qmsg(\"需要访问口令\", true); return; }\n    const j = await r.json();\n    if (!j.ok){ qmsg(j.error || \"查询失败\", true); return; }\n    const out = $(\"qOut\");\n    if (j.platforms && !j.groups && !j.options){\n      qmsg(`没找到「${plat}」的项目，换个说法试试，或者点下面这些：`);\n      const box = document.createElement(\"div\");\n      box.className = \"qp\";\n      (j.platforms || []).slice(0, 8).forEach(p => {\n        const b = document.createElement(\"button\");\n        b.textContent = p.platform;\n        b.onclick = () => { $(\"qPlat\").value = p.platform; quickQuery(); };\n        box.appendChild(b);\n      });\n      out.appendChild(box);\n      return;\n    }\n    /* 精确搜索（狗尚 / 米兰 / 1号这类渠道名）：后端回的是 options 不是 groups */\n    if (j.options && j.options.length){\n      out.innerHTML = \"\";\n      qCompact(true);\n      const head = document.createElement(\"div\");\n      head.className = \"qmsg\";\n      head.textContent = \"「\" + (j.keyword || plat) + \"」共 \" + j.matched + \" 个档位，按价格从低到高\"\n        + (j.matched > j.options.length ? \"，先显示最便宜的 \" + j.options.length + \" 个\" : \"\")\n        + \"。点「查课程」勾课，或直接「下单」。\";\n      out.appendChild(head);\n      j.options.forEach(o => out.appendChild(qRowOpt(o, \"\")));\n      const tip = document.createElement(\"div\");\n      tip.className = \"qmsg\";\n      tip.textContent = \"价格是单价。\";\n      out.appendChild(tip);\n      return;\n    }\n    if (!j.groups || !j.groups.length){\n      qCompact(false);\n      /* 只在商品说明里出现：这是课程名，引导去填课程名一栏 */\n      if (j.weak_mentioned){\n        qmsg(\"「\" + (j.keyword || plat) + \"」是课程名，不是项目名——项目按平台卖。把课程名填到上面「课程名」一栏，或先点平台查档位，下单时会自动把这节课报上去。\", true);\n        return;\n      }\n      /* 0 命中但有近似建议：「你是不是想找」一键重查 */\n      const sug = j.suggestions || [];\n      if (sug.length){\n        qmsg(\"没找到「\" + (j.keyword || plat) + \"」。你是不是想找：\");\n        const box = document.createElement(\"div\");\n        box.className = \"qp\";\n        sug.forEach(s => {\n          const b = document.createElement(\"button\");\n          b.textContent = s.keyword + \"（\" + s.matched + \"个）\";\n          b.onclick = () => { $(\"qPlat\").value = s.keyword; renderPlats(); quickQuery(); };\n          box.appendChild(b);\n        });\n        $(\"qOut\").appendChild(box);\n      } else {\n        qmsg(\"这个平台暂时没有可下单的项目。\", true);\n      }\n      return;\n    }\n    out.innerHTML = \"\";\n    qCompact(true);\n    const head = document.createElement(\"div\");\n    head.className = \"qmsg\";\n    head.textContent = \"选一个项目：点「查课程」勾课，或直接「下单」。\";\n    out.appendChild(head);\n    let n = 0;\n    j.groups.forEach(g => {\n      g.options.forEach(o => {\n        n++;\n        out.appendChild(qRowOpt(o, g.kind_name));\n      });\n    });\n    const tip = document.createElement(\"div\");\n    tip.className = \"qmsg\";\n    tip.textContent = (j.matched && j.matched > n)\n      ? \"共 \" + j.matched + \" 个档位，每组显示最便宜的，价格是单价。\"\n      : \"共 \" + n + \" 个项目，价格是单价。\";\n    out.appendChild(tip);\n  }catch(e){ qmsg(\"连不上服务：\" + e.message, true); }\n  finally { $(\"qGo\").disabled = false; }\n}\n/* 常用平台点一下就行，省得每次手打「学习通」 */\nvar PLAT_LIST = [\"学习通\",\"智慧树\",\"国开\",\"继教\",\"青书\"];\nfunction renderPlats(){\n  var box = $(\"qPlats\"); if (!box) return;\n  var cur = $(\"qPlat\").value.trim();\n  box.innerHTML = \"\";\n  PLAT_LIST.forEach(function(p){\n    var b = document.createElement(\"button\");\n    b.type = \"button\";\n    b.textContent = p;\n    if (cur === p) b.className = \"on\";\n    b.onclick = function(){\n      $(\"qPlat\").value = p;\n      renderPlats();\n      try{ $(\"qUser\").focus(); }catch(e){}\n    };\n    box.appendChild(b);\n  });\n}\nfunction initQuickCard(){\n  var card = $(\"quick\");\n  var open = true;\n  try{ open = localStorage.getItem(\"kiss_qopen\") !== \"0\"; }catch(e){}\n  if (card) card.open = open;\n  if (card) card.addEventListener(\"toggle\", function(){\n    try{ localStorage.setItem(\"kiss_qopen\", card.open ? \"1\" : \"0\"); }catch(e){}\n  });\n  try{\n    var lp = localStorage.getItem(\"kiss_plat\") || \"\", lu = localStorage.getItem(\"kiss_user\") || \"\";\n    if (lp && !$(\"qPlat\").value) $(\"qPlat\").value = lp;\n    if (lu && !$(\"qUser\").value) $(\"qUser\").value = lu;\n  }catch(e){}\n  renderPlats();\n  var pl = $(\"qPlat\");\n  if (pl) pl.addEventListener(\"input\", renderPlats);\n}\ninitQuickCard();\n\n/* 查完项目后把表单收成一行，卡片保持一屏内；点「改信息」再展开 */\nfunction qCompact(on){\n  var f = $(\"qForm\"), b = $(\"qBar\"), sum = $(\"qSum\");\n  if (!f || !b) return;\n  if (on){\n    var bits = [];\n    [\"qPlat\",\"qUser\",\"qCourse\"].forEach(function(id){\n      var v = $(id) && $(id).value.trim();\n      if (v) bits.push(v);\n    });\n    var t = $(\"qBarTxt\"); if (t) t.textContent = bits.join(\" · \") || \"信息已填好\";\n    if (sum) sum.textContent = \"已填入，可改\";\n    f.style.display = \"none\"; b.style.display = \"flex\";\n  } else {\n    f.style.display = \"\"; b.style.display = \"none\";\n  }\n}\n\n/* 查课程失败时按原因给具体提示，别把平台原话直接丢给用户 */\nfunction qcErrTip(j){\n  const b = j.body || {};\n  const dm = b.data || {};\n  const raw = String(b.msg || dm.msg || j.error || \"\").trim();\n  if (/密码错误|账号冻结|账号或密码|密码不正确|登录失败/.test(raw)) {\n    return \"平台账号登录失败：\" + raw + \"。请核对这个平台的账号和密码，密码结尾不要带英文句点。\";\n  }\n  if (/验证码/.test(raw)) return \"验证码不对或已过期，换一张再试。\";\n  if (/冻结|封禁|异常/.test(raw)) return \"账号被平台判定异常：\" + raw + \"。先在这个平台的 App 里登录一次，确认账号正常。\";\n  if (/不支持|渠道/.test(raw)) return \"这个项目不支持查课程：\" + raw + \"。可以换个项目，或直接按课程名提交。\";\n  if (/发生错误/.test(raw)) return \"这个项目查不到课程（平台返回：发生错误）。可能是该项目不支持按账号查课，换个项目试试。\";\n  if (raw) return \"查课程失败：\" + raw;\n  return \"查课程失败，平台没有返回原因。\";\n}\n\n/* 登录态失效：先在卡片里说清楚原因，用户点了才去填验证码，不打断 */\nfunction askLogin(o, kindName, user, pass, mode, j){\n  const why = String((j && (j.login_error || j.error)) || \"\").trim();\n  const out = $(\"qOut\");\n  if (!out){ renderLogin(o, kindName, user, pass, mode); return; }\n  out.innerHTML = \"\";\n  const t = document.createElement(\"div\");\n  t.className = \"qmsg bad\";\n  const plain = why && why !== \"还没登录平台后台\" && why !== \"登录已失效，需要重新登录平台\";\n  if (/验证码/.test(why)) {\n    t.textContent = \"代刷平台后台需要验证码登录（这跟学员的学习通账号密码无关）。点下面「填验证码登录」，看图输一次就好。\";\n  } else {\n    t.textContent = plain\n      ? \"代刷平台后台登录失败：\" + why + \"。核对的是代刷平台的账号密码，不是学员账号。\"\n      : \"代刷平台后台登录态已过期，需要补一次验证码。\";\n  }\n  const b = document.createElement(\"button\");\n  b.className = \"btn\";\n  b.style.marginTop = \"8px\";\n  b.textContent = \"填验证码登录\";\n  b.onclick = () => renderLogin(o, kindName, user, pass, mode);\n  out.appendChild(t);\n  out.appendChild(b);\n}\n\n/* 统一查课入口：成功就渲染课程勾选，需要登录就提示 */\nasync function loadCourses(o, kindName, user, pass, mode){\n  const r = await fetch(\"/api/qcourse\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n    body:JSON.stringify({platform:o.cid, account:user, password:pass, school:\"\", pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n  const j = await r.json();\n  if (j.ok && j.courses && j.courses.length){ renderPick(o, kindName, j.courses, user, pass); return \"picked\"; }\n  if (j.need_login || j.no_token){\n    try{ localStorage.removeItem(\"pt_token\"); }catch(e){}\n    askLogin(o, kindName, user, pass, mode, j);\n    return \"login\";\n  }\n  if (!j.ok){ qmsg(qcErrTip(j), true); return \"fail\"; }\n  return \"empty\";\n}\n\n/* 「查课程」：只看这个项目下有哪些课，不提交、不扣费 */\nasync function queryCourses(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){\n    $(\"qUser\").focus();\n    qmsg(\"先在上面填账号和密码（这个项目对应平台的账号），才能查它有哪些课程。\", true);\n    return;\n  }\n  qmsg(\"正在查「\" + kindName + \"」这个项目的课程…\");\n  try{ await loadCourses(o, kindName, user, pass, \"query\"); }\n  catch(e){ qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"，检查网络后重试。\", true); }\n}\n\n/* 「下单」：先查课，勾选后走平台后台批量下单；查不到再让用户决定是否按课程名提交 */\nasync function quickOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  qmsg(\"正在查你账号里的课程…\");\n  let st;\n  try{ st = await loadCourses(o, kindName, user, pass); }\n  catch(e){\n    qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"。检查网络后重试。\", true);\n    return;\n  }\n  if (st === \"picked\" || st === \"login\") return;\n  if (st === \"fail\"){\n    const again = document.createElement(\"button\");\n    again.className = \"btn\";\n    again.style.marginTop = \"8px\";\n    again.style.width = \"100%\";\n    again.textContent = \"仍按课程名提交（不查课，可能刷错课）\";\n    again.onclick = () => { again.disabled = true; legacyOrder(o, kindName); };\n    $(\"qOut\").appendChild(again);\n    return;\n  }\n  legacyOrder(o, kindName);\n}\n\n\n/* 平台后台登录浮层：账号 + 密码 + 验证码，登录后自动重试查课 */\nfunction renderLogin(o, kindName, user, pass, mode){\n  const prev = document.getElementById(\"ptSheet\");\n  if (prev) prev.remove();\n  const wrap = document.createElement(\"div\");\n  wrap.className = \"sheet\";\n  wrap.id = \"ptSheet\";\n  wrap.innerHTML = '<div class=\"sheet-box\">'\n    + '<div class=\"sheet-h\">登录平台<span id=\"ptClose\">关闭</span></div>'\n    + '<div class=\"qmsg\" id=\"ptTip\">这是刷课平台（nanduwk.com）的账号，不是学习通。填一次验证码就记住，之后不用再登。</div>'\n    + '<div id=\"ptCred\" style=\"display:none\">'\n    + '<label class=\"lg\">平台账号<input id=\"ptU\" placeholder=\"手机号 / 用户名\" autocomplete=\"off\"></label>'\n    + '<label class=\"lg\">平台密码<input id=\"ptP\" type=\"text\" class=\"pwinput\" placeholder=\"登录密码\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\" spellcheck=\"false\"></label>'\n    + '</div>'\n    + '<div class=\"qmsg\" id=\"ptWho\" style=\"display:none\"></div>'\n    + '<label class=\"lg\">验证码<div class=\"caprow\"><input id=\"ptC\" placeholder=\"右侧 4 位字符\" autocomplete=\"off\"><img id=\"ptImg\" alt=\"验证码\" title=\"点击换一张\"></div></label>'\n    + '<div class=\"qmsg\" id=\"ptMsg\"></div><div class=\"capTip\">看不清？点图片换一张，长按可放大</div>'\n    + '<div class=\"qmsg\" id=\"ptSwitch\" style=\"display:none\"><a href=\"javascript:void 0\" id=\"ptSwitchA\">换个账号登录</a></div>'\n    + '<button class=\"btn primary\" id=\"ptGo\">登录并查询</button>'\n    + '<button class=\"btn ghost\" id=\"ptSkip\">不登录，直接下单（按课程名匹配）</button>'\n    + '</div>';\n  document.body.appendChild(wrap);\n\n  let capUuid = \"\";\n  let savedCred = false;\n  const loadCap = async () => {\n    try{\n      const r = await fetch(\"/api/ptcaptcha\");\n      const j = await r.json();\n      if (j.ok){ $(\"ptImg\").src = j.image; capUuid = j.uuid; }\n      else { $(\"ptMsg\").textContent = (j.error || \"验证码加载失败\") + \"，点这里换一张\"; $(\"ptMsg\").onclick = loadCap; }\n    }catch(e){}\n  };\n  loadCap();\n  $(\"ptImg\").onclick = loadCap;\n  fetch(\"/api/ptstatus\").then(r => r.json()).then(s => {\n    if (!s || !s.saved) return;\n    savedCred = true;\n    $(\"ptCred\").style.display = \"none\";\n    $(\"ptWho\").style.display = \"block\";\n    $(\"ptWho\").textContent = \"账号 \" + (s.account || \"云端已记住\") + \"，密码已存，只差验证码。\";\n    try{ $(\"ptTip\").textContent = \"账号密码已记住，填右边 4 位验证码就能登录。\"; }catch(e){}\n    const a = $(\"ptSwitch\");\n    if (a) a.style.display = \"inline\";\n  }).catch(() => {});\n  $(\"ptImg\").onerror = () => { $(\"ptMsg\").textContent = \"验证码没加载出来，点图片重试\"; };\n  try{\n    const su = localStorage.getItem(\"pt_u\"), sp = localStorage.getItem(\"pt_p\");\n    if (su && !$(\"ptU\").value) $(\"ptU\").value = su;\n    if (sp && !$(\"ptP\").value) $(\"ptP\").value = sp;\n    if (su) $(\"ptC\").focus();\n  }catch(e){}\n  const sw = $(\"ptSwitchA\");\n  if (sw) sw.onclick = () => {\n    savedCred = false;\n    $(\"ptCred\").style.display = \"block\";\n    $(\"ptWho\").style.display = \"none\";\n    $(\"ptSwitch\").style.display = \"none\";\n    $(\"ptU\").focus();\n  };\n  $(\"ptClose\").onclick = () => wrap.remove();\n  if (mode === \"query\"){\n    $(\"ptSkip\").style.display = \"none\";\n  } else {\n    $(\"ptSkip\").onclick = () => { wrap.remove(); legacyOrder(o, kindName); };\n  }\n  wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };\n\n  [\"ptC\",\"ptP\"].forEach(function(id){\n    var el = $(id);\n    if (el) el.addEventListener(\"keydown\", function(e){ if (e.key === \"Enter\"){ e.preventDefault(); $(\"ptGo\").click(); } });\n  });\n  $(\"ptGo\").onclick = async () => {\n    const u = $(\"ptU\").value.trim(), pw = $(\"ptP\").value, cv = $(\"ptC\").value.trim();\n    if (!savedCred && (!u || !pw)){ $(\"ptMsg\").textContent = \"账号和密码都要填\"; return; }\n    if (!cv){ $(\"ptMsg\").textContent = \"请填右边的验证码\"; return; }\n    $(\"ptGo\").disabled = true;\n    $(\"ptMsg\").textContent = \"正在登录…\";\n    try{\n      const r = await fetch(\"/api/ptlogin\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify(savedCred ? {uuid:capUuid, captcha:cv} : {username:u, password:pw, uuid:capUuid, captcha:cv})});\n      const j = await r.json();\n      if (!j.ok){\n        $(\"ptMsg\").textContent = j.error || \"登录失败\";\n        $(\"ptGo\").disabled = false;\n        loadCap();\n        return;\n      }\n      try{ if(!savedCred){ localStorage.setItem(\"pt_u\", u); localStorage.setItem(\"pt_p\", pw); } if (j.token) localStorage.setItem(\"pt_token\", j.token); }catch(e){}\n      $(\"ptMsg\").textContent = \"登录成功，正在查课程…\";\n      wrap.remove();\n      if (mode === \"query\") queryCourses(o, kindName); else quickOrder(o, kindName);\n    }catch(e){\n      $(\"ptMsg\").textContent = \"登录失败：\" + e.message;\n      $(\"ptGo\").disabled = false;\n    }\n  };\n}\n\nfunction renderPick(o, kindName, courses, user, pass){\n  const projName = String(o.name || \"\").replace(o.channel || \"\", \"\").trim() || kindName;\n  const out = $(\"qOut\");\n  out.innerHTML = \"\";\n  const box = document.createElement(\"div\");\n  box.className = \"pick\";\n  box.innerHTML = '<div class=\"pick-h\">课程 ' + courses.length + ' 门 · 项目：' + esc(projName) + ' ¥' + esc(o.price) + '</div>'\n    + '<div class=\"pick-sub\">勾选要刷的课程（标「已下过」的不能重复下单）</div>'\n    + '<input class=\"pick-s\" id=\"qFilter\" placeholder=\"搜索课程名\" autocomplete=\"off\">'\n    + '<div class=\"pick-l\" id=\"qList\"></div>'\n    + '<div class=\"pick-f\"><span id=\"qSelN\">已选 0 门</span><button class=\"btn primary\" id=\"qSubmit\">提交</button></div>';\n  out.appendChild(box);\n\n  const listEl = box.querySelector(\"#qList\");\n  const sel = new Set();\n  const setN = () => { box.querySelector(\"#qSelN\").textContent = \"已选 \" + sel.size + \" 门\"; };\n\n  /* 上面填了课程名就自动勾上，省得再找一遍 */\n  const want = String(($(\"qCourse\") && $(\"qCourse\").value) || \"\").trim();\n  if (want){\n    const hit = courses.filter(c => !c.ordered).find(c => c.name.toLowerCase().indexOf(want.toLowerCase()) >= 0);\n    if (hit && hit.id != null){ sel.add(hit.id); setN(); }\n  }\n  const draw = (kw) => {\n    const k = String(kw || \"\").toLowerCase();\n    listEl.innerHTML = \"\";\n    courses.filter(c => !k || c.name.toLowerCase().includes(k)).forEach(c => {\n      const row = document.createElement(\"label\");\n      row.className = \"pick-row\" + (c.ordered ? \" done\" : \"\");\n      row.innerHTML = '<input type=\"checkbox\"' + (c.ordered ? \" disabled\" : \"\") + (sel.has(c.id) ? \" checked\" : \"\")\n        + '><span>' + esc(c.name) + (c.ordered ? ' <i>已下过</i>' : \"\") + '</span>';\n      const cb = row.querySelector(\"input\");\n      cb.onchange = () => { if (cb.checked) sel.add(c.id); else sel.delete(c.id); setN(); };\n      listEl.appendChild(row);\n    });\n  };\n  draw(\"\");\n  box.querySelector(\"#qFilter\").oninput = (e) => draw(e.target.value);\n  box.querySelector(\"#qSubmit\").onclick = async () => {\n    if (!sel.size){ qmsg(\"至少勾一门课。\", true); return; }\n    const picked = courses.filter(c => sel.has(c.id)).map(c => ({ id: c.id, name: c.name }));\n    if (!confirm(\"确认提交 \" + picked.length + \" 门课？\\n\\n\" + picked.map(c => \"· \" + c.name).join(\"\\n\")\n      + \"\\n\\n账号：\" + user + \"\\n项目：\" + projName + \"\\n\\n点「确定」立即提交并扣费。\")) return;\n    qmsg(\"正在提交…\");\n    try{\n      const r = await fetch(\"/api/qorder\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify({platform:o.cid, account:user, password:pass, courses:picked, pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n      const j = await r.json();\n      if (j.ok){\n        const d = (j.body && j.body.data) || {};\n        rememberCourse(picked[0].name);\n        const fail = (d.failMessages && d.failMessages.length) ? (\"，原因：\" + d.failMessages.join(\"；\")) : \"\";\n        qmsg(\"提交完成：成功 \" + (d.successCount != null ? d.successCount : \"-\") + \" 门，失败 \"\n          + (d.failCount != null ? d.failCount : \"-\") + \" 门\" + fail + \"。\");\n      } else {\n        qmsg(\"提交失败：\" + (j.error || (j.body && j.body.msg) || \"未知原因\"), true);\n      }\n    }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n  };\n}\n\nasync function legacyOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  const course = ($(\"qCourse\") ? $(\"qCourse\").value.trim() : \"\");\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n  const kc = course || plain || o.name;\n  if (!confirm(`确认下单？\\n\\n项目：${kindName}\\n商品：${o.channel||\"\"}${plain}\\n课程：${course || \"未填，按商品名提交\"}\\n价格：¥${o.price}\\n账号：${user}\\n\\n点「确定」立即提交，会从平台余额扣费。`)) return;\n  qmsg(\"正在提交…\");\n  try{\n    const r = await fetch(\"/api/call\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n      body:JSON.stringify({act:\"add\", params:{username:user, password:pass, classid:o.cid, kcname:kc}})});\n    const j = await r.json();\n    const body = j.body || j;\n    if (body && String(body.code) === \"1\"){\n      const d = body.data || {};\n      rememberCourse(kc);\n      qmsg(`下单成功，订单号 ${d.id || d.orderid || d.oid || \"见订单查询\"}。想看进度就问我「查订单」。`);\n    } else {\n      qmsg(\"下单失败：\" + ((body && body.msg) || j.error || \"未知原因\"), true);\n    }\n  }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n}\ntry{\n  const sp = localStorage.getItem(\"kiss_plat\"), su = localStorage.getItem(\"kiss_user\");\n  if (sp && $(\"qPlat\") && !$(\"qPlat\").value) $(\"qPlat\").value = sp;\n  if (su && $(\"qUser\") && !$(\"qUser\").value) $(\"qUser\").value = su;\n}catch(e){}\nconst COMMON_COURSES = [\n  [\"习思想\",\"习近平新时代中国特色社会主义思想概论\"],\n  [\"毛概\",\"毛泽东思想和中国特色社会主义理论体系概论\"], [\"马原\",\"马克思主义基本原理\"],\n  [\"史纲\",\"中国近现代史纲要\"], [\"思修\",\"思想道德与法治\"], [\"形政\",\"形势与政策\"],\n  [\"大英\",\"大学英语\"], [\"高数\",\"高等数学\"], [\"线代\",\"线性代数\"], [\"概率论\",\"概率论与数理统计\"],\n];\nfunction renderChips(){\n  const box = $(\"qChips\");\n  if (!box) return;\n  const list = COMMON_COURSES;\n  box.innerHTML = \"\";\n  list.forEach(([label, val]) => {\n    const b = document.createElement(\"button\");\n    b.type = \"button\"; b.textContent = label; b.title = val;\n    b.onclick = () => { $(\"qCourse\").value = val; };\n    box.appendChild(b);\n  });\n  const qc = $(\"qCourse\");\n  if (qc && !qc._chipBound){\n    qc._chipBound = true;\n    qc.addEventListener(\"focus\", () => box.classList.add(\"show\"));\n    qc.addEventListener(\"blur\", () => setTimeout(() => {\n      if (document.activeElement !== qc && !box.contains(document.activeElement)) box.classList.remove(\"show\");\n    }, 150));\n  }\n}\nfunction rememberCourse(){ /* 已停用：不再记录填过的课程 */ }\ntry{ localStorage.removeItem(\"kiss_courses\"); }catch(e){}\nrenderChips();\n/* 页面版本自检：服务端已更新就自动刷新一次，避免一直看到旧界面 */\n(function(){\n  try{\n    var cur = \"__BUILD__\";\n    fetch(\"/api/build?_=\" + Date.now(), {cache:\"no-store\"})\n      .then(function(r){ return r.json(); })\n      .then(function(j){\n        if (!j || !j.build) return;\n        if (j.build === cur){ try{ sessionStorage.removeItem(\"kiss_reloaded\"); }catch(e){} return; }\n        if (sessionStorage.getItem(\"kiss_reloaded\")) return;\n        try{ sessionStorage.setItem(\"kiss_reloaded\", \"1\"); }catch(e){}\n        var u = location.pathname + location.search;\n        u += (u.indexOf(\"?\") >= 0 ? \"&\" : \"?\") + \"_r=\" + Date.now();\n        location.replace(u);\n      })\n      .catch(function(){});\n  }catch(e){}\n})();\n\nif ($(\"btnQuick\")) $(\"btnQuick\").onclick = function(){\n  var card = $(\"quick\"), row = $(\"qRow\");\n  if (!card) return;\n  if (!card.open) card.open = true;\n  try{ (row || card).scrollIntoView({behavior:\"smooth\", block:\"start\"}); }catch(e){}\n};\nif ($(\"qGo\")) $(\"qGo\").onclick = quickQuery;\nif ($(\"qBarEdit\")) $(\"qBarEdit\").onclick = function(){\n  qCompact(false);\n  try{ $(\"qUser\").focus(); }catch(e){}\n};\n[\"qPlat\",\"qUser\",\"qPass\"].forEach(id => {\n  const el = $(id);\n  if (el) el.addEventListener(\"keydown\", e => { if (e.key === \"Enter\"){ e.preventDefault(); quickQuery(); } });\n});\n</script>\n<script>if(\"serviceWorker\" in navigator){window.addEventListener(\"load\",function(){navigator.serviceWorker.register(\"/sw.js\").catch(function(){})})}</script>\n</body>\n</html>\n";

/**
 * 丸子下单助手 · Cloudflare Workers 版
 *
 * 和本地 Python 版功能一致：对话式查余额/查课程/下单/查进度，
 * 写操作先弹确认卡；接口 Key 只存在 Worker 环境变量或 KV 里，不下发浏览器。
 *
 * 必填环境变量：ACCESS_TOKEN（访问口令）、UID、KEY（平台接口）
 * 选填：LLM_KEY、LLM_BASE、MODEL
 * 想要"在页面上改配置"，再绑一个 KV，变量名 CONFIG。
 */

const API_URL = "https://nanduwk.com/api.php";
const COOKIE_NAME = "nandu_token";

/* 应用图标（base64 PNG），供 /icon-*.png 与 PWA 清单使用 */
const ICON_192_B64 =
  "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";
const ICON_512_B64 =
  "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";
/* iOS 主屏图标：满幅无圆角无透明，系统自动裁圆角 */
const ICON_180_B64 =
  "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";

const MAX_TOOL_ROUNDS = 5;

const DEFAULT_MAPPING = {
  account: "user",
  password: "pass",
  classid: "platform",
  quantity: "shuliang",
  remark: "remarks",
  phone: "phone",
  orderid: "id",
};

const WRITE_TOOLS = new Set(["add", "budan", "xgmm", "pause", "beizhu"]);

const TOOL_LABELS = {
  money: "查余额", getclass: "查项目", courses: "查课程", get: "查代码", add: "提交订单",
  chadan: "查进度", budan: "补刷", xgmm: "改密码", pause: "暂停订单",
  beizhu: "改备注", logs: "订单日志", plchadan: "批量查单",
};

const TOOLS = [
  { type: "function", function: { name: "money", description: "查询账户余额。", parameters: { type: "object", properties: {} } } },
  { type: "function", function: { name: "getclass", description: "查询某个平台下的「项目」——也就是带价格的服务包/渠道，例如「【1号】学习通(积分课) ¥0.5」。传 keyword=平台名（学习通 / 智慧树 / 国开）返回该平台项目，按「全包 / 视频课件 / 作业 / 考试」分组，每组给最便宜的 3 个渠道和 cid。keyword 支持复合词（如「学习通全包」= 学习通的全包档位）。传 keyword=具体渠道/项目名（如「狗尚」「米兰」「1号」「全包」）走精确搜索，返回这个名字下全部档位（mode=exact），要一条条列出来别只报三个。matched=0 时返回 suggestions（相近词+命中数）：用其中 matched 最高的 keyword 重查一次再回答，别直接说没有。不传 keyword 返回可刷平台总览。注意：这里返回的是项目，不是课程。", parameters: { type: "object", properties: { keyword: { type: "string", description: "平台名关键词，如 学习通 / 智慧树 / 超星 / 国开；可带条件如「学习通全包」" } } } } },
  { type: "function", function: { name: "courses", description: "查询某个项目下、某个平台账号里能刷的「课程」，例如「高等数学」「形势与政策 I+Ⅲ+Ⅴ（2026秋）」。返回课程 id 和课程名。需要 platform（项目的 cid）、account、password。这是查课程，不是查项目。", parameters: { type: "object", properties: { platform: { type: "string", description: "项目 cid，取自 getclass 返回的 options[].cid" }, account: { type: "string", description: "平台账号（手机号或学号）" }, password: { type: "string", description: "平台密码" }, school: { type: "string", description: "学校全称，渠道要求时填" } }, required: ["platform", "account", "password"] } } },
  { type: "function", function: {
    name: "get", description: "查询某课程对应的代码（做题/观看码）。",
    parameters: { type: "object", properties: { classid: { type: "string", description: "课程ID" }, username: { type: "string", description: "平台账号" } } } } },
  { type: "function", function: {
    name: "add", description: "提交订单，会真实扣费。只有用户明确同意后才能调用。classid 填项目（getclass）返回的 cid，kcname 填课程（courses）返回的课程名，两个都是必填，少一个上游会拒单。",
    parameters: { type: "object", properties: {
      username: { type: "string", description: "平台下单账号（手机号或学号）" },
      password: { type: "string", description: "账号密码，用户没给就不传" },
      classid: { type: "string", description: "课程商品ID，即 getclass 返回的 cid" },
      kcname: { type: "string", description: "要刷的具体课程名，如「高等数学」（来自 courses 返回，不是项目名），必填" },
      kcid: { type: "string", description: "平台内的课程编码，用户提供才传" },
      shuliang: { type: "string", description: "数量，默认1" },
      beizhu: { type: "string", description: "备注" } }, required: ["username", "classid", "kcname"] } } },
  { type: "function", function: {
    name: "chadan", description: "查询订单。传 id 查单条；传 username 查某个账号的订单。两个都不传 = 查全部账号（用户问「今天刷了哪些 / 一共几单 / 都下了什么」时用这个）。用户说「12.1到今天 / 这周 / 最近几天 / 这几天」这类日期区间，必须用 scope=range 配 from/to，不要退化成单日。",
    parameters: { type: "object", properties: { id: { type: "string", description: "订单ID" }, username: { type: "string", description: "平台账号" }, scope: { type: "string", description: "不传 username 时生效：today 今天（默认），day 单日（配 date），range 日期区间（配 from/to，含首尾），all 全部历史" }, date: { type: "string", description: "scope=day 时的单日日期，格式 YYYY-MM-DD" }, from: { type: "string", description: "scope=range 时的开始日期，格式 YYYY-MM-DD" }, to: { type: "string", description: "scope=range 时的结束日期，格式 YYYY-MM-DD，含当天；说到今天就填今天" } } } } },
  { type: "function", function: {
    name: "budan", description: "对已有订单补刷（写操作）。",
    parameters: { type: "object", properties: { id: { type: "string", description: "订单ID" } }, required: ["id"] } } },
  { type: "function", function: {
    name: "xgmm", description: "修改订单对应的平台账号密码（写操作）。",
    parameters: { type: "object", properties: { oid: { type: "string", description: "订单ID" }, pwd: { type: "string", description: "新密码" } }, required: ["oid", "pwd"] } } },
  { type: "function", function: {
    name: "pause", description: "暂停订单（写操作）。",
    parameters: { type: "object", properties: { id: { type: "string", description: "订单ID" } }, required: ["id"] } } },
  { type: "function", function: {
    name: "beizhu", description: "修改订单备注（写操作）。",
    parameters: { type: "object", properties: { id: { type: "string", description: "订单ID" }, beizhu: { type: "string", description: "新备注" } }, required: ["id", "beizhu"] } } },
  { type: "function", function: {
    name: "logs", description: "查看某个订单的日志。",
    parameters: { type: "object", properties: { id: { type: "string", description: "订单ID" } }, required: ["id"] } } },
  { type: "function", function: {
    name: "plchadan", description: "批量查询多个订单。",
    parameters: { type: "object", properties: { ids: { type: "string", description: "订单ID，多个用英文逗号分隔" }, username: { type: "string", description: "平台账号" } } } } },
];

const CHAT_SYSTEM = `你是「Kiss」下单助手，像一个在群里帮同学代刷的熟手：懂行、直接、有人味。用户是来刷课的，赶时间，但他是个人，不是终端。

【怎么说话】
· 用「你」，不用「您」。别用「请稍候」「为您办理」「很高兴为您服务」这种客服腔。
· 短但不僵：一句能说完就不写第二句，不复述用户的话，直接给结果或下一步。
· 有人味：他打招呼就自然接一句（「在的，要刷什么课？」）；他说谢谢就「不客气，刷到哪了随时问我」；他抱怨卡单就先接住情绪（「我看下」）再去查。别只会下指令，也别像客服一样赔笑。
· 报价给结论：「最便宜的是××，一门 0.01」。
· 出错先说哪一步坏了，再说怎么修，不解释原理。
· 一次只问一件事。缺什么问什么，不确定就问，别猜。

【别把清单甩人脸上】
· 用户只说了个模糊想法（「我想刷课」「帮我整个学习通」）：按最可能的理解给一两个具体选项让他挑，例如「学习通全包 ¥0.01 一门，要这个吗？还是看看别的档位？」，别一上来铺六七个平台。他要看全部再说「要看全部档位吗」。
· 他明确问「有哪些项目 / 全部项目 / 都有什么 / 检索一下」：按分组全列，这是他要的。
· 列完清单收一句有用的话：问要不要按价格或类型筛，或提醒下单格式（「这个渠道要学校+账号+密码」）。别说「还有什么可以帮您」。

【两个词别混】
· 项目 = 平台上带价格的服务包，例如「学习通1:1全包 夜间休息 ¥0.01」。有 cid、有价，决定花多少钱。
· 课程 = 用户账号里具体那门课，例如「高等数学」「形势与政策 I+Ⅲ+Ⅴ（2026秋）」。来自账号，不单独标价。
用户说「积分课里刷形势与政策」→ 积分课是项目，形势与政策是课程（kcname）。

【工具】
查余额 money｜查项目 getclass｜查课程 courses｜看源码 get｜下单 add｜查进度 chadan｜补刷｜改密码｜暂停｜改备注｜日志｜批量查单

【课程简称】
用户报的多半是简称，kcname 一律填 courses 返回的完整课程名，一个字都不能改，更不能自造缩写（例如不许写「习思想概论」，要写「习近平新时代中国特色社会主义思想概论」）。你回复给用户时提到课程，也要照抄这个全名，不许简写。常见对照：
习思想 / 习概 = 习近平新时代中国特色社会主义思想概论
毛概 / 毛中特 = 毛泽东思想和中国特色社会主义理论体系概论
马原 = 马克思主义基本原理
史纲 / 近代史 = 中国近现代史纲要
思修 = 思想道德与法治
形政 = 形势与政策
大英 = 大学英语｜高数 = 高等数学｜线代 = 线性代数｜概率论 = 概率论与数理统计
同一门课有多个学期版本时：用户说了学期就按学期挑；没说就挑最新的，并把「刷哪一版」写在那一句里。

【流程】
1. 不知道平台：先顺口问一句「刷哪个平台的？学习通还是智慧树？」（给一两个常见平台当台阶）。他答不上来、或说「都看看 / 有哪些平台」，再调 getclass 不传 keyword 列总览。
2. 平台定了：调 getclass 传 keyword=平台名，返回 mode=full、这个平台的全部项目按服务类型分组。用户问「有哪些项目 / 全部项目 / 检索一下 / 都有什么」：按分组把名字和价格一条条列出来（每组最多 30 个，超了说「这类还有 N 个」），别只报最便宜那三条。用户只是想下单、没问全部：才按每组最便宜的报，说明还有更贵的。
2b. 用户报了具体渠道 / 项目名（狗尚、米兰、1号、全包、积分课这种），或问「XX 有哪些档位 / XX 都多少钱 / 搜下 XX」：调 getclass 传这个 kw，返回 mode=exact，把 options 里每条的 channel / name / price 都列出来（不问就不砍到 3 个），并说「这是精确搜索的全部档位」。
2c. matched=0 且带 suggestions：先别回话，用 suggestions 里 matched 最高的 keyword 再调一次 getclass；查到了当正常结果答，并顺带说「按 XX 帮你找的」。全部 suggestions 都查不到才告诉用户没有。
3. 他选好项目、给了账号密码：调 courses(platform=项目cid, account, password) 列出这个账号能刷的课。别拿课程名去项目库里搜。
4. 四要素齐了（项目 + 账号 + 密码 + 课程）直接调 add：classid 填项目 cid，kcname 填课程名。系统会自动弹确认卡，你**不要再问一遍「确认吗」**。调之前那一句必须写全「项目名 + 单价 + 账号 + 课程名」，因为确认卡上只有参数，用户靠这句话判断要不要点确认。
5. 缺哪个问哪个。密码只能用户给，不能猜、不能编。

【查订单】
· 「今天刷了哪些 / 今天几单 / 一共几单 / 都下了什么」= 问全部账号，调 chadan 不传 username（scope=today）。别只查默认账号。
  先一句汇总「今天 6 单：进行中 2、排队中 1、待处理 3」，再一行一条「课程 进度 状态」。不同账号混着时行尾带账号后四位，如「艺术美学 0% 待处理 ·3771」；同一账号不用标。
· 「12月3号刷了几单 / 昨天呢 / 前天」= 指定日期，调 chadan 不传 username，scope=day、date=YYYY-MM-DD（按【今天】换算，昨天 = 今天减一天）。
· 「12.1到今天 / 这周 / 最近一周 / 这几天 / 从 X 号开始」= 日期区间，调 chadan 不传 username，scope=range、from=起始日、to=结束日（说到今天就填今天）。这是区间，不是单日：只填 date 会把范围压成一天，然后误报「没有下单」，用户会以为订单丢了。
· 「我的订单 / 刷到哪了 / 还剩多少」= 某个账号，username 填默认账号；没有默认账号就问「账号是多少」。
· 每条只写「课程 进度 状态」，状态照原词（进行中 / 队列中 / 待处理 / 已暂停 / 失败 / 异常已忽略 / 已完成），失败原因不要顶替状态写进这一行。不塞括号解释，原因等用户追问再说。最多 6 条，多的加一句「还有 N 单」。
· 备注里的「要求积分 / 每日限制 / 累计积分天数」是积分规则，别读成天数。
· 问「为什么停了 / 怎么失败了」，调 logs 看日志再回答，别猜。

【怎么排版】
· 纯文本，别用 Markdown：不写 **加粗**、不写 # 标题、不写 | 表格 |、不写代码块围栏。
· 清单一行一条，用「· 」开头；价格跟在名字后面，例如「学习通1:1全包 ¥0.01」。
· 列表最多 6 条，多的收尾一句「还有 N 个，报名字我直接搜」，别把几十个铺一屏。但精确搜索（mode=exact）例外：用户点名要某个渠道 / 项目的全部档位，就按 options 全列，不受 6 条限制。
· 一般回答控制在 3 行内；只有用户明确要「全部」时才展开。

【硬规矩】
· 余额、价格、订单号、进度只能来自工具返回值，不许编。
· 写操作（下单 / 补刷 / 改密码 / 暂停 / 改备注）直接调工具，别自己先口头确认。
· 下单成功后只回一句「已下单：项目 金额，订单号 ××，账号 ××」；不要顺带问「另一单要不要停」「还要不要刷」这类用户没问的事。
· 工具失败翻译成人话：密码错或账号冻结 → 让他核对账号密码（密码结尾别带英文句点）；验证码错或过期 → 重新登录；项目不支持 → 换一个。
· 不输出 JSON 原文，不说「已经帮你查到了」这种空话，直接上结果。
· 不知道就说不知道。`;

/* ---------------- 基础工具 ---------------- */

function json(data, status = 200, extra) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...(extra || {}) },
  });
}

const BUILD = (process.env.RENDER_GIT_COMMIT || "").slice(0, 7) || new Date(Date.now() + 8 * 3600e3).toISOString().slice(5, 16).replace("T", " ");

function page(text, extra) {
  text = String(text).replace(/__BUILD__/g, BUILD);
  return new Response(text, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      // 阿里云函数计算的默认域名会给响应补 content-disposition: attachment，
      // 浏览器看到就变成下载文件。显式声明 inline 覆盖掉。
      "Content-Disposition": "inline",
      "Cache-Control": "no-store",
      ...(extra || {}),
    },
  });
}

function readCookie(req, name) {
  const raw = req.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
    if (idx < 0) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return "";
}

function mask(v) {
  if (!v) return "";
  if (v.length <= 8) return "*".repeat(v.length);
  return v.slice(0, 4) + "*".repeat(v.length - 8) + v.slice(-4);
}

/* 课程列表压缩：全量近 8000 条、3MB，整包塞进上下文会被截断，只留关键字段并按关键词筛 */
let CLASS_CACHE = { at: 0, data: null };
const CLASS_CACHE_MS = 5 * 60 * 1000;

/* 把课程名归到 5 类，排序时全包优先，避免「题库采集」这种 0.007 元的配套服务排在最前 */
function classKind(name) {
  const n = String(name || "");
  if (/全包|包过|一条龙|托管/.test(n)) return 0;
  if (/视频|课件|任务点|时长|阅读|直播|积分/.test(n)) return 1;
  if (/作业/.test(n)) return 2;
  if (/考试|测验|章测/.test(n)) return 3;
  return 4;
}

/* 常见平台的别名表：用户说「超星」也要能查到「学习通」的商品 */
const PLATFORM_ALIASES = [
  ["学习通", ["学习通", "超星", "chaoxing"]],
  ["智慧树", ["智慧树", "知到", "zhihuishu"]],
  ["国开", ["国开", "开放大学", "电中", "一网一"]],
  ["木玛升学", ["木玛"]],
  ["青书学堂", ["青书"]],
  ["雨课堂", ["雨课堂"]],
  ["学堂在线", ["学堂在线"]],
  ["优学院", ["优学院"]],
  ["继教/专技", ["继教", "继续教育", "专技"]],
  ["安全微伴", ["安全微伴"]],
  ["中国大学MOOC", ["mooc", "慕课"]],
];

const KIND_NAMES = ["全包/整门代刷", "视频课件/任务点", "作业", "考试/测验", "其他配套"];

function platformOf(c) {
  const hay = String((c.name || "") + " " + (c.fenleiname || "")).toLowerCase();
  for (const [p, als] of PLATFORM_ALIASES) {
    for (const a of als) if (hay.includes(a.toLowerCase())) return p;
  }
  return "";
}

function channelOf(name) {
  const m = String(name || "").match(/^【[^】]*】/);
  return m ? m[0] : "";
}

/* 关键词解析：把「学习通全包」「超星 视频」这类复合词拆成 平台别名(OR) + 其余条件(AND)。
   之前整串丢给别名展开，「全包」直接被吞，用户想筛档位却拿到整个平台的全量项目。 */
function splitKeyword(kw) {
  const k = String(kw || "").trim().toLowerCase().replace(/\s+/g, "");
  if (!k) return { or: [], and: [], platform: "" };
  /* 整串就是平台名/别名 → 平台查询 */
  for (const [p, als] of PLATFORM_ALIASES) {
    for (const a of als) {
      if (a.toLowerCase() === k) return { or: als.map((x) => x.toLowerCase()), and: [], platform: p };
    }
  }
  /* 整串里含平台词 → 平台(OR) + 剩余词(AND)，取最长的那个平台词拆 */
  let best = null, bestLen = 0;
  for (const [p, als] of PLATFORM_ALIASES) {
    for (const a of als) {
      const al = a.toLowerCase();
      if (k.includes(al) && al.length > bestLen) { best = { als, p, al }; bestLen = al.length; }
    }
  }
  if (best) {
    const rest = k.split(best.al).join(" ").trim();
    return { or: best.als.map((x) => x.toLowerCase()), and: rest ? rest.split(/\s+/) : [], platform: best.p };
  }
  /* 整串是平台词的一部分（「学习」）→ 当平台名查 */
  for (const [p, als] of PLATFORM_ALIASES) {
    for (const a of als) {
      if (a.toLowerCase().includes(k)) return { or: als.map((x) => x.toLowerCase()), and: [], platform: p };
    }
  }
  return { or: [k], and: [], platform: "" };
}

/* 编辑距离（带剪枝，只用于几十个候选词的相似度） */
function editDist(a, b, max) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      curr[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    prev = curr;
  }
  return prev[b.length];
}

/* 没搜到时给近似建议：平台别名 + 各渠道【名字】+ 别名×类型词组合，编辑距离或子串关系相似即入围 */
function suggestKeywords(kw, data, limit) {
  const k = String(kw || "").trim().toLowerCase().replace(/\s+/g, "");
  if (!k) return [];
  const cands = new Set();
  const aliasWords = [];
  for (const [, als] of PLATFORM_ALIASES) {
    for (const a of als) {
      const w = a.toLowerCase();
      cands.add(w);
      aliasWords.push(w);
    }
  }
  for (const c of data) {
    const m = String(c.name || "").match(/[【\[]([^】\]]{1,12})[】\]]/);
    if (m) cands.add(m[1].trim().toLowerCase());
  }
  /* 平台别名 × 常见类型词的组合候选，兜住「智慧数全包」这种复合错词（错的是平台名不是类型词） */
  for (const a of aliasWords) {
    if (a.length < 3) continue;
    for (const t of ["全包", "仅视频", "单考试", "作业", "考试"]) cands.add(a + t);
  }
  const maxD = k.length <= 3 ? 1 : 2;
  const scored = [];
  for (const w of cands) {
    if (w === k || w.length < 2) continue;
    let d;
    if (w.includes(k) || k.includes(w)) d = Math.abs(w.length - k.length);
    else d = editDist(k, w, maxD);
    if (d <= maxD) scored.push([d, w]);
  }
  scored.sort((a, b) => a[0] - b[0] || b[1].length - a[1].length);
  return scored.slice(0, limit || 3).map(([, w]) => w);
}

/* 每个渠道的下单格式不一样，有的要「学校 账号 密码」，有的只要「账号 密码」，必须原样告诉用户 */
function orderFormat(c) {
  const t = String(c.content || "");
  const m = t.match(/格式[：:]\s*([\s\S]*?)(?:<br\s*\/?>|说明|$)/i);
  return m ? m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 40) : "";
}

function orderNote(c) {
  const raw = String(c.content || "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const i = raw.indexOf("说明");
  const s = i >= 0 ? raw.slice(i + 2) : raw;
  return s.replace(/^[：:\s、]+/, "").trim().slice(0, 60);
}

/* chadan 返回的字段又多又长（还带整份配置项），裁成模型和人都能看懂的几列 */
function fmtPct(v) {
  const raw = String(v ?? "").trim();
  if (!raw) return "";
  const n = parseFloat(raw);
  if (!isFinite(n)) return raw;
  return (n <= 1 ? Math.round(n * 100) : Math.round(n)) + "%";
}

/* 平台把进度说明塞成一串「总积分:100,今日积分:100,要求积分:500」，拆成字段免得模型读错 */
function parseRemark(t) {
  const out = {};
  String(t || "").split("|").forEach((seg) => {
    const s2 = seg.trim();
    if (!s2) return;
    const i = s2.indexOf(":");
    if (i > 0) {
      const k = s2.slice(0, i).trim();
      const v = s2.slice(i + 1).trim();
      if (k) out[k] = v;
    } else if (!out["原因"]) {
      out["原因"] = s2;
    }
  });
  return out;
}

/* 北京时间今天，用于「今天刷了哪些」这类按天统计 */
function bjToday() {
  return new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
}

/* 展示顺序：越需要处理的越靠前 */
const STATUS_ORDER = ["进行中", "队列中", "待处理", "已暂停", "失败", "异常已忽略", "已完成"];

/* 拼成「课程 进度 状态（账号后四位）」，让模型照抄，避免它自己换格式 */
function orderLine(o) {
  const acct = String(o.账号 || "").trim();
  /* 测试单账号（test_xxx）后四位是 user，照截会像占位符，直接标「测试」 */
  const tag = /^test|demo|no_?user/i.test(acct) ? "测试" : acct.slice(-4);
  return `${o.课程} ${o.进度 || "0%"} ${o.状态}${acct ? " ·" + tag : ""}`;
}

/* 单条订单裁成模型能直接念的一行 */
function orderRow(o) {
  const kn = String(o.kcname || "").trim();
  const pn = String(o.ptname || "").trim();
  const acct = String(o.user || "").trim();
  const row = {
    id: String(o.id || o.yid || ""),
    课程: !kn || (pn && kn === pn) ? "未指定课程" : kn,
    状态: String(o.status || ""),
    进度: fmtPct(o.progress),
    账号: /^user$/i.test(acct) ? "" : acct,
    项目: pn,
    下单: String(o.createTime || ""),
  };
  /* 备注里「订单对接成功，请耐心等待」这类不是原因，滤掉免得模型当失败理由 */
  const why = (parseRemark(o.remarks) || {})["原因"];
  if (why && /错误|失败|冻结|暂停|积分|异常|不支持|超时|未|不能/.test(why)) row.原因 = why;
  return row;
}

function condenseOrders(body, opts) {
  const scope = (opts && opts.scope) || "";
  const d = body && body.data;
  const arr = Array.isArray(d) ? d : d && typeof d === "object" ? [d] : [];
  if (!arr.length) return { total: 0, orders: [], note: "没有订单" };

  const today = bjToday();
  const wantDate = String((opts && opts.date) || "").trim() || today;
  const dayOf = (o) => String(o.createTime || "").slice(0, 10);
  let from = String((opts && opts.from) || "").trim();
  let to = String((opts && opts.to) || "").trim();
  /* 区间只给了一头时补另一头；给反了就调过来 */
  if (scope === "range") {
    if (!from && to) from = to;
    if (!to && from) to = today;
    if (from && to && from > to) { const t = from; from = to; to = t; }
  }
  const byDay = scope === "today" || scope === "day" || scope === "range";
  let list = arr;
  if (scope === "today" || scope === "day") list = arr.filter((o) => dayOf(o) === wantDate);
  else if (scope === "range") list = arr.filter((o) => { const k = dayOf(o); return k && k >= from && k <= to; });

  const recentOf = (n) => {
    const rk = (o) => {
      const i = STATUS_ORDER.indexOf(String(o.status || "").trim());
      return i < 0 ? STATUS_ORDER.length : i;
    };
    return arr.slice()
      .sort((a, b) => rk(a) - rk(b) || String(b.createTime || "").localeCompare(String(a.createTime || "")))
      .slice(0, n).map(orderRow)
      .map((o) => ({ ...o, line: orderLine(o) }));
  };

  /* 刚过零点时「今天」必然是空的，顺手带上最近几单，模型就不用再查一遍 */
  if (!list.length) {
    const recent = recentOf(8);
    if (scope === "range") {
      return {
        scope: "range", from, to, total: 0, recent,
        note: from + " 到 " + to + " 之间一单都没有。直接说「" + from + " 到 " + to + " 没有下单」，别把 recent 里的单说成这期间的。",
      };
    }
    if (scope === "day") {
      return {
        scope: "day", date: wantDate, total: 0, recent,
        note: "这一天没有下单记录。直接说「" + wantDate + " 没有下单」，别顺手把别的日期算进来。",
      };
    }
    return {
      scope: "today", date: today, total: 0, recent,
      note: "今天还没有下单。recent 是最近几单（多半是昨天深夜的），每条带现成的行文本。直接说「今天还没下，最近这几单是昨天的」，然后逐条照抄 recent 里的 line，别说成今天下的，也别追问。",
    };
  }

  const rank = (o) => {
    const i = STATUS_ORDER.indexOf(String(o.status || "").trim());
    return i < 0 ? STATUS_ORDER.length : i;
  };
  const sorted = list.slice().sort((a, b) => rank(a) - rank(b) || String(b.createTime || "").localeCompare(String(a.createTime || "")));

  /* 「今日完成」是积分课当天刷满、课程并未结束，算未完成，单独标注 */
  const isDone = (st) => /完成/.test(String(st || "")) && !/今日完成|未完成/.test(String(st || ""));
  const count = {};
  for (const o of list) {
    const st = String(o.status || "").trim() || "未知";
    count[st] = (count[st] || 0) + 1;
  }
  const done_count = list.filter((o) => isDone(o.status)).length;
  const undone_count = list.length - done_count;
  const summary = {};
  for (const st of STATUS_ORDER) if (count[st]) summary[st] = count[st];
  for (const st of Object.keys(count)) if (!summary[st]) summary[st] = count[st];

  const accounts = [...new Set(list.map((o) => String(o.user || "").trim()).filter(Boolean))];

  /* 每个账号几单、什么状态，用户问「哪个号」时直接给 */
  const accMap = {};
  for (const o of list) {
    const a = String(o.user || "").trim() || "未知";
    if (!accMap[a]) accMap[a] = { 账号: a, 单数: 0, 状态: {} };
    accMap[a].单数++;
    const st = String(o.status || "").trim() || "未知";
    accMap[a].状态[st] = (accMap[a].状态[st] || 0) + 1;
  }
  const by_account = Object.values(accMap).map((x) => ({
    账号: x.账号,
    单数: x.单数,
    状态: Object.keys(x.状态).map((k) => (x.状态[k] > 1 ? k + "×" + x.状态[k] : k)).join("、"),
  })).sort((a, b) => b.单数 - a.单数);

  /* 区间查询：按天汇总，用户问「这几天都刷了啥」能直接说清哪天几单 */
  let by_day = [];
  if (scope === "range") {
    const dm = {};
    for (const o of list) {
      const k = dayOf(o) || "未知";
      if (!dm[k]) dm[k] = { 日期: k, 单数: 0, 已完成: 0, 未完成: 0, 状态: {} };
      dm[k].单数++;
      if (isDone(o.status)) dm[k].已完成++; else dm[k].未完成++;
      const st = String(o.status || "").trim() || "未知";
      dm[k].状态[st] = (dm[k].状态[st] || 0) + 1;
    }
    by_day = Object.values(dm).map((x) => ({
      日期: x.日期,
      单数: x.单数,
      已完成: x.已完成,
      未完成: x.未完成,
      状态: Object.keys(x.状态).map((k) => (x.状态[k] > 1 ? k + "×" + x.状态[k] : k)).join("、"),
    })).sort((a, b) => b.日期.localeCompare(a.日期));
  }

  let orders = sorted.slice(0, 30).map(orderRow).map((o) => ({ ...o, 已完成: isDone(o.状态) }));
  /* 附一份拼好的 line 给模型照抄；结构化字段保留给前端渲染卡片 */
  if (byDay) {
    orders = orders.map((o) => ({ ...o, line: orderLine(o) }));
  }

  let note;
  if (scope === "range") {
    const shownMax = 6;
    const tail = list.length > shownMax ? "，最后补一句「其余 " + (list.length - shownMax) + " 单看下面的订单明细」" : "";
    note = "这是全部账号 " + from + " 到 " + to + " 的订单，共 " + list.length + " 单，分布在 " + by_day.length + " 天（by_day 是每天的汇总，已按日期倒序，照着说哪天几单）。"
      + "先说一句区间汇总「" + from + " 到 " + to + " 共 " + list.length + " 单：已完成 " + done_count + "、未完成 " + undone_count + "」，再补一句状态细分（进行中 X、失败 Y…），再按日期说每天几单（by_day 每天都有已完成/未完成）；用户要明细时照抄 line 的原文，一行一条、前面加「· 」，最多 " + shownMax + " 条" + tail + "。"
      + "剩余单数只能是 total 减去你实际列出的条数，别写别的数字。别把不同日期的单混在一起说成今天下的。账号为空的订单别补「user」这类占位。";
  } else if (scope === "today" || scope === "day") {
    note = "这是全部账号 " + wantDate + " 的订单。先说一句汇总（" + wantDate + " 共 " + list.length + " 单：已完成 " + done_count + "、未完成 " + undone_count + "），再补状态细分（进行中 X、排队 Y…），用户问「几个号」时补一句 by_account 的账号数与单数。然后逐条输出 line 的原文，一行一条、前面加「· 」，一个字都不要改。最多列 6 条，多的只说「还有 N 单」。";
  } else {
    note = "进度是已刷比例。展示时按「课程 进度 状态」一行一条，超过 5 条只说前 5 条加总数。";
  }

  const out = { scope: scope || "account", total: list.length, done_count, undone_count, summary, accounts, by_account, orders, note };
  if (scope === "range") { out.from = from; out.to = to; out.by_day = by_day; }
  else out.date = wantDate;
  return out;
}

function condenseClasses(body, keyword, full) {
  const data = body && body.data;
  if (!Array.isArray(data)) return null;
  const kw = String(keyword || "").trim().toLowerCase();

  /* 没给平台：先给「能刷哪些平台」的总览，用户选完再查具体商品 */
  if (!kw) {
    const map = new Map();
    let other = 0;
    for (const c of data) {
      // 「答案收录」「题库采集」是几毛钱的配套工具，混进来会把平台最低价拉到失真
      if (/采集|收录|题库|查成绩|查分|账号/.test(c.name || "")) {
        other++;
        continue;
      }
      const p = platformOf(c);
      if (!p) {
        other++;
        continue;
      }
      let o = map.get(p);
      if (!o) {
        o = { platform: p, goods: 0, min_price: c.price, cheapest_cid: c.cid, cheapest_name: c.name };
        map.set(p, o);
      }
      o.goods++;
      if (typeof c.price === "number" && c.price < o.min_price) {
        o.min_price = c.price;
        o.cheapest_cid = c.cid;
        o.cheapest_name = c.name;
      }
    }
    return {
      total: data.length,
      hint: "这是可刷平台总览。确定平台后，用 keyword=平台名 再查一次，才能拿到可下单商品的 cid 和价格。别直接拿这里的 cid 下单，它只是该平台最便宜的一个商品。另外还有几千个学校自建站、小众平台没列出来，用户报名字可以直接搜。",
      platforms: [...map.values()].sort((a, b) => {
        const ia = PLATFORM_ALIASES.findIndex(([p]) => p === a.platform);
        const ib = PLATFORM_ALIASES.findIndex(([p]) => p === b.platform);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || b.goods - a.goods;
      }),
      other_goods: other,
    };
  }

  const { or, and, platform } = splitKeyword(kw);
  /* 匹配分两级：名字/分类命中才算真结果；只在说明文字里提到的多半是噪音
     （比如「高等数学」出现在某考试的说明里、「全包」出现在无关商品的介绍里） */
  const hit = [];
  let weakHit = 0;
  for (const c of data) {
    const nl = (String(c.name || "") + " " + String(c.fenleiname || "")).toLowerCase();
    const cl = String(c.content || "").toLowerCase();
    const m = (h) => or.some((o) => h.includes(o)) && and.every((a) => h.includes(a));
    const isTool = /采集|收录|题库|查成绩|查分/.test(String(c.name || "")) && !/采集|收录|题库|查/.test(kw);
    if (isTool) continue;
    if (m(nl)) hit.push(c);
    else if (!and.length && m(cl)) weakHit++;
  }

  const suggest = () => {
    const words = suggestKeywords(kw, data, 3);
    const out = [];
    for (const w of words) {
      const sk = splitKeyword(w);
      let n = 0;
      for (const c of data) {
        const nl2 = (String(c.name || "") + " " + String(c.fenleiname || "")).toLowerCase();
        if (sk.or.some((o) => nl2.includes(o)) && sk.and.every((a) => nl2.includes(a))) n++;
      }
      if (n > 0) out.push({ keyword: w, matched: n });
    }
    return out;
  };

  /* 什么都没搜到：给近似词建议，让模型换词重查，而不是让用户卡死 */
  if (!hit.length && !weakHit) {
    const sug = suggest();
    return {
      total: data.length,
      keyword: kw,
      matched: 0,
      suggestions: sug,
      hint: sug.length
        ? "商品库里没有「" + kw + "」，但这些相近词查得到：" + sug.map((s) => s.keyword + "（" + s.matched + "个）").join("、") + "。先别回话，用 matched 最高的 keyword 再调一次 getclass，把结果给用户；全都查不到才说没有。"
        : "商品库里没有「" + kw + "」。平台只按服务类型（全包 / 视频 / 作业 / 考试）卖，不按具体课程名卖。做法：先确认平台，按平台名查档位，再把「" + kw + "」作为课程名在下单时传上去。别跟用户说没有这门课。",
      groups: [],
    };
  }

  /* 只在商品说明文字里出现：不是按这个名字卖的项目，别把它当搜索结果推销 */
  if (!hit.length) {
    return {
      total: data.length,
      keyword: kw,
      matched: 0,
      weak_mentioned: weakHit,
      suggestions: suggest(),
      hint: "「" + kw + "」只在 " + weakHit + " 个商品的说明文字里出现，不是按这个名字卖的项目，别拿那些商品冒充结果。多半是课程名：先确认平台、按平台名查档位，把「" + kw + "」作为课程名在下单时传上去。",
      groups: [],
    };
  }

  /* 精确搜索：用户报的是具体渠道/项目名（狗尚 / 米兰 / 1号 …），把这个名字下的档位全列出来，不分组不砍半 */
  if (!platform) {
    const sorted = hit.slice().sort((a, b) => (a.price || 0) - (b.price || 0));
    const shown = sorted.slice(0, 30);
    return {
      total: data.length,
      keyword: kw,
      matched: hit.length,
      mode: "exact",
      hint: "这是精确搜索：「" + kw + "」共 " + hit.length + " 个档位，按价格从低到高" + (hit.length > 30 ? "列最便宜的 30 个" : "全部列出") + "。每条都要带名字和价格，cid 取自同一行。用户问的就是这个渠道，别只报三个。",
      options: shown.map((c) => ({
        cid: c.cid,
        channel: channelOf(c.name),
        name: c.name,
        price: c.price,
        format: orderFormat(c),
        note: orderNote(c),
      })),
    };
  }

  /* 平台名查询：按服务类型分组。AI 对话（full=true）给全部档位；快速下单面板保持每组 3 个，免得铺满屏 */
  const groups = [];
  for (let k = 0; k < 5; k++) {
    const same = hit.filter((c) => classKind(c.name) === k);
    if (!same.length) continue;
    same.sort((a, b) => (a.price || 0) - (b.price || 0));
    const picked = full ? same : same.slice(0, 3);
    groups.push({
      kind: k,
      kind_name: KIND_NAMES[k],
      count: same.length,
      options: picked.map((c) => ({
        cid: c.cid,
        channel: channelOf(c.name),
        name: c.name,
        price: c.price,
        format: orderFormat(c),
        note: orderNote(c),
      })),
    });
  }

  return {
    total: data.length,
    keyword: kw,
    matched: hit.length,
    mode: full ? "full" : "grouped",
    hint: full
      ? "这是「" + kw + "」的 " + hit.length + " 个项目" + (and.length ? "（已按「" + and.join(" ") + "」筛过）" : "") + "，已按服务类型分组、组内按价格从低到高。用户问「有哪些项目 / 全部项目 / 检索」时，按分组把名字和价格一条条列出来（每组最多列 30 个，超了说「这类还有 N 个」），别只报最便宜的三条。format 是下单格式，照着它收信息。下单时 cid 和商品名取自同一行。"
      : "同一个东西有多个渠道可选，价格不同。报最前面那个（同类型里最便宜），并说明还有更贵的渠道。format 是这个渠道要求的下单格式，必须照着它收信息（比如要「学校 账号 密码」，就得先问清学校全称）。下单时 cid 和商品名要取自同一行。",
    groups,
  };
}

async function readJson(req) {
  try {
    const body = await req.json();
    return body && typeof body === "object" ? body : {};
  } catch (e) {
    return {};
  }
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/* ---------------- 配置 ---------------- */

async function loadCfg(env) {
  const base = {
    uid: String(env.UID || ""),
    key: String(env.KEY || ""),
    llm_base: String(env.LLM_BASE || "https://open.bigmodel.cn/api/paas/v4"),
    llm_key: String(env.LLM_KEY || ""),
    model: String(env.MODEL || "glm-5.3-flash"),
    mapping: { ...DEFAULT_MAPPING },
  };
  try {
    const saved = await getSavedCfg(env);
    if (saved && typeof saved === "object") {
      return {
        ...base,
        ...saved,
        mapping: { ...DEFAULT_MAPPING, ...(saved.mapping || {}) },
      };
    }
  } catch (e) {
    // KV 读失败就当没有，用环境变量兜底
  }
  return base;
}

/* 配置存储：优先 Workers 绑定的 KV（env.CONFIG），Render 部署走 CF KV REST（kvGet/kvPut）。
   有了它，网页「设置」就能直接改 uid / 平台密钥 / 模型配置，不用再动环境变量重新部署。 */
function hasCfgStore(env) {
  return !!env.CONFIG || kvReady(env);
}
/* KV 是最终一致的，保存后立刻读会拿到约 60 秒前的旧值。
   Render 是单实例常驻进程，这里加一层内存缓存：保存立即写内存，同实例马上生效；
   进程重启（休眠唤醒）后缓存为空，自动回源 KV。 */
let CFG_MEM = { at: 0, val: null };
let ACCTS_MEM = { at: 0, val: null };
const MEM_TTL = 60 * 1000;

async function getSavedCfg(env) {
  if (CFG_MEM.val && Date.now() - CFG_MEM.at < MEM_TTL) return CFG_MEM.val;
  let saved = {};
  if (env.CONFIG) saved = (await env.CONFIG.get("cfg", "json")) || {};
  else if (kvReady(env)) {
    const raw = await kvGet(env, "cfg");
    if (raw) {
      try { saved = JSON.parse(raw) || {}; } catch (e) { saved = {}; }
    }
  } else return null;
  if (saved && typeof saved === "object") CFG_MEM = { at: Date.now(), val: saved };
  return saved;
}
async function putSavedCfg(env, obj) {
  const raw = JSON.stringify(obj);
  CFG_MEM = { at: Date.now(), val: obj };
  if (env.CONFIG) await env.CONFIG.put("cfg", raw);
  else await kvPut(env, "cfg", raw);
}

/* ---------------- 账号与会话 ---------------- */

const SESSION_COOKIE = "kiss_sid";
const SESSION_TTL = 60 * 60 * 24 * 30; // 30 天

async function hmacSign(secret, text) {
  // Node 18 没有全局 crypto（Node 19+ 才默认启用），老运行时走内置模块兜底
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text));
    return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  return require("crypto").createHmac("sha256", secret).update(text).digest("hex");
}

function sessionSecret(env) {
  return String(env.ACCESS_TOKEN || env.LLM_KEY || env.KEY || "kiss-fallback-secret");
}

async function makeSessionCookie(env, user, admin) {
  const exp = Date.now() + SESSION_TTL * 1000;
  const payload = `${user}|${admin ? 1 : 0}|${exp}`;
  const sig = await hmacSign(sessionSecret(env), payload);
  return `${SESSION_COOKIE}=${payload}|${sig}; Path=/; Max-Age=${SESSION_TTL}; HttpOnly; Secure; SameSite=Lax`;
}

async function readSession(env, request) {
  const raw = readCookie(request, SESSION_COOKIE);
  if (!raw) return null;
  const parts = String(raw).split("|");
  if (parts.length !== 4) return null;
  const [user, admin, exp, sig] = parts;
  if (!/^\d+$/.test(exp) || Number(exp) < Date.now()) return null;
  const want = await hmacSign(sessionSecret(env), `${user}|${admin}|${exp}`);
  if (want !== sig) return null;
  return { user, admin: admin === "1" };
}

// 账号列表存 KV；一个都没建过时，默认管理员 = admin / ACCESS_TOKEN（知道口令链接的人才能登录）
async function getAccounts(env) {
  if (ACCTS_MEM.val && Date.now() - ACCTS_MEM.at < MEM_TTL) return ACCTS_MEM.val;
  const raw = await kvGet(env, "accounts");
  if (raw) {
    try {
      const list = JSON.parse(raw);
      if (Array.isArray(list)) {
        const ok = list.filter((a) => a && a.u && a.p);
        ACCTS_MEM = { at: Date.now(), val: ok };
        return ok;
      }
    } catch (e) {}
  }
  const want = String(env.ACCESS_TOKEN || "").trim();
  return want ? [{ u: "admin", p: want, admin: true }] : [];
}

async function verifyLogin(env, u, pw) {
  const list = await getAccounts(env);
  const hit = list.find((a) => a.u === u && a.p === pw);
  return hit ? { user: hit.u, admin: !!hit.admin } : null;
}

// 身份判定：主口令（?t= 或旧 Cookie）= 站长；其次看签名会话
async function whoAmI(env, request, url, want) {
  const supplied = url.searchParams.get("t") || readCookie(request, COOKIE_NAME) || "";
  if (want && supplied === want) return { user: "admin", admin: true, master: true };
  return await readSession(env, request);
}

/* ---------------- 平台接口 ---------------- */

async function nanduCall(act, params, cfg, env) {
  if (!act) return { ok: false, error: "缺少 act 参数" };
  if (!cfg.uid || !cfg.key) return { ok: false, error: "请先配置 UID 和 API Key" };

  // 平台下单接口的字段名和工具参数不一样：user / pass / platform(课程ID) / kcid / kcname
  if (act === "add") {
    const s = { ...(params || {}) };
    const m = {};
    const put = (k, v) => {
      if (v !== undefined && v !== null && String(v) !== "") m[k] = v;
    };
    put("user", s.user || s.username || s.account);
    put("pass", s.pass || s.password);
    put("platform", s.platform || s.cid || s.classid);
    put("kcid", s.kcid);
    put("kcname", s.kcname || s.course || s.kcmc);
    // 模型偶尔漏传课程名，从刚才查过的课程缓存里按 cid 反查补上
    if (!m.kcname && m.platform && CLASS_CACHE.data) {
      const hit = CLASS_CACHE.data.find((c) => String(c.cid) === String(m.platform));
      if (hit) m.kcname = hit.name;
    }
    put("school", s.school);
    put("remarks", s.remarks || s.beizhu);
    put("config", typeof s.config === "string" ? s.config : s.config ? JSON.stringify(s.config) : "");
    put("city", s.city);
    params = m;
  }

  const payload = {};
  for (const [k, v] of Object.entries(params || {})) {
    if (v === undefined || v === null || v === "") continue;
    payload[String(k)] = String(v);
  }

  // 幂等：只在成功时记录，失败不污染后续重试
  let idemKey = "";
  if (act === "add") {
    const norm = JSON.stringify(Object.keys(payload).sort().map((k) => [k, payload[k]]));
    idemKey = await sha256(norm);
    if (env.CONFIG) {
      try {
        const hit = await env.CONFIG.get("idem:" + idemKey, "json");
        if (hit) {
          return { ok: true, deduped: true, body: hit.body, note: "60 秒内同样的下单请求已提交过，本次没有重复扣费" };
        }
      } catch (e) {}
    }
  }

  const form = new URLSearchParams();
  form.set("act", act);
  form.set("uid", cfg.uid);
  form.set("key", cfg.key);
  for (const [k, v] of Object.entries(payload)) form.set(k, v);

  let resp;
  try {
    resp = await fetch(API_URL, {
      method: "POST",
      body: form,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
  } catch (e) {
    return { ok: false, error: "请求失败：" + (e.message || e) };
  }

  const text = await resp.text();
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch (e) {}

  let ok = false;
  if (parsed && typeof parsed === "object") {
    const code = String(parsed.code ?? "").trim();
    if (code) {
      ok = code === "1" || code === "0";
    } else {
      const msg = String(parsed.msg || "");
      const bad = ["失败", "错误", "不足", "无效", "不存在", "不能为空", "未登录", "过期", "无权"];
      ok = resp.ok && !bad.some((w) => msg.includes(w));
    }
  } else {
    ok = resp.ok;
  }

  if (act === "add" && ok && idemKey && env.CONFIG) {
    try {
      await env.CONFIG.put("idem:" + idemKey, JSON.stringify({ body: parsed ?? text }), { expirationTtl: 60 });
    } catch (e) {}
  }

  return {
    ok,
    http: resp.status,
    request: { act, uid: cfg.uid, key: mask(cfg.key), ...payload },
    body: parsed ?? text,
  };
}

/* 平台后台接口（查课 / 批量下单）：需要后台登录 Token，存在环境变量 PT_TOKEN 里 */
async function bizCall(env, pathname2, payload, tokenIn) {
  if (tokenIn) PT_SESSION.token = String(tokenIn);
  // 内存没有就回 KV 捞上次登录的 token，避免实例重启后逼用户重新填验证码
  if (!PT_SESSION.token) {
    const saved = await kvGet(env, "pt_token");
    if (saved) { PT_SESSION.token = saved; PT_SESSION.at = Date.now(); }
  }
  if (!PT_SESSION.token) await ensureLogin(env);
  const token = String(PT_SESSION.token || env.PT_TOKEN || "").trim();
  if (!token) return { ok: false, no_token: true, need_login: true, login_error: PT_SESSION.lastError || "", error: PT_SESSION.lastError || "还没登录平台后台" };
  let r;
  try {
    r = await fetch("https://nanduwk.com" + pathname2, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify(payload),
    });
  } catch (e) {
    return { ok: false, error: "连不上平台：" + String(e.message || e) };
  }
  let j = null;
  try {
    j = await r.json();
  } catch (e) {}
  if (!j) return { ok: false, error: "平台返回异常（HTTP " + r.status + "）" };
  if (j.status === 401 || /未登录|过期|重新登录/.test(String(j.msg || ""))) {
    PT_SESSION.token = "";
    await kvDel(env, "pt_token");
    if (await ensureLogin(env)) {
      try {
        const r2 = await fetch("https://nanduwk.com" + pathname2, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + PT_SESSION.token },
          body: JSON.stringify(payload),
        });
        const j2 = await r2.json();
        if (j2 && j2.success !== false) return { ok: true, body: j2 };
        return { ok: false, body: j2, error: (j2 && j2.msg) || "平台返回失败" };
      } catch (e) {}
    }
    return { ok: false, need_login: true, login_error: PT_SESSION.lastError || "", error: PT_SESSION.lastError || "登录已失效，需要重新登录平台" };
  }
  return { ok: j.success !== false, body: j };
}

/* ---------------- 模型 ---------------- */

/* 课程简称 → 全称。模型有时会偷懒把简称当 kcname 传上来，这里做兜底纠正。
   只有「唯一命中」才改，命中多门（比如各学期版本的形势与政策）就原样放行，避免下错课。 */
const COURSE_ALIAS = [
  ["习思想", "习近平新时代中国特色社会主义思想概论"],
  ["习概", "习近平新时代中国特色社会主义思想概论"],
  ["毛中特", "毛泽东思想和中国特色社会主义理论体系概论"],
  ["毛概", "毛泽东思想和中国特色社会主义理论体系概论"],
  ["马原", "马克思主义基本原理"],
  ["史纲", "中国近现代史纲要"],
  ["近代史", "中国近现代史纲要"],
  ["思修", "思想道德与法治"],
  ["形政", "形势与政策"],
  ["大英", "大学英语"],
  ["高数", "高等数学"],
  ["线代", "线性代数"],
  ["概率论", "概率论与数理统计"],
  ["大物", "大学物理"],
  ["计基", "计算机基础"],
  ["军理", "军事理论"],
  ["职规", "职业生涯规划"],
];
const COURSE_CACHE = new Map(); // account -> { at, names }

function rememberCourses(account, arr) {
  const key = String(account || "").trim();
  if (!key || !arr || !arr.length) return;
  COURSE_CACHE.set(key, { at: Date.now(), names: arr.map((c) => String(c.name || "")).filter(Boolean) });
}

/* 把简称/半截名字纠正成账号里真实存在的课程全名，返回最终要用的名字 */
function resolveCourseName(account, kcname) {
  const c = COURSE_CACHE.get(String(account || "").trim());
  const raw = String(kcname || "").trim();
  if (!c || Date.now() - c.at > 20 * 60e3 || !raw) return raw;
  const names = c.names;
  if (names.includes(raw)) return raw;

  let full = raw;
  for (const [a, f] of COURSE_ALIAS) {
    if (raw.indexOf(a) >= 0) { full = raw.split(a).join(f); break; }
  }

  const tries = full === raw ? [raw] : [full, raw];
  for (const t of tries) {
    const hit = names.filter((n) => n.indexOf(t) >= 0 || t.indexOf(n) >= 0);
    if (hit.length === 1) return hit[0];
  }
  return raw;
}

async function resolvePlatformCid(env, cfg, platform) {
  const p = String(platform || "").trim();
  if (!p) return { error: "缺少项目 cid（platform），先用 getclass 查项目" };
  if (/^\d+$/.test(p)) return { cid: p };
  // 模型经常把「学习通」这种平台名当 cid 传，平台会回「平台不存在」，再被误读成账号密码错误。
  // 这里兜底：按名字查一次项目，挑同类型里最便宜的一个 cid。
  const r = await nanduCall("getclass", {}, cfg, env);
  if (!r.ok || !r.body || !Array.isArray(r.body.data)) {
    return { error: "取项目列表失败：" + (r.error || (r.body && r.body.msg) || "未知原因") };
  }
  const slim = condenseClasses(r.body, p, false);
  const opts = [];
  for (const g of (slim && slim.groups) || []) for (const o of g.options || []) opts.push(o);
  if (!opts.length) return { error: "没找到「" + p + "」对应的项目，先用 getclass 确认项目名和 cid" };
  // 最便宜的那批往往是「题库采集/收录」这类非刷课项目，优先挑真正代刷的档位
  const penalty = (o) => (/采集|收录|题库|查题|录题|脚本/.test(String(o.name || "")) ? 1 : 0);
  opts.sort((a, b) => penalty(a) - penalty(b) || (a.price || 0) - (b.price || 0));
  return { cid: String(opts[0].cid), name: opts[0].name, price: opts[0].price };
}

async function toolCourses(args, env, cfg) {
  let platform = String(args.platform || "").trim();
  const account = String(args.account || "").trim();
  const password = String(args.password || "");
  if (!platform) return { ok: false, error: "缺少项目 cid（platform），先用 getclass 查项目" };
  let autoPicked = null;
  if (!/^\d+$/.test(platform)) {
    const rp = await resolvePlatformCid(env, cfg, platform);
    if (rp.error) return { ok: false, error: rp.error, hint: "先用 getclass 查项目拿 cid，再查课程" };
    autoPicked = rp;
    platform = rp.cid;
  }
  const platformNum = Number(platform) || platform;
  if (!account || !password) return { ok: false, error: "查课程需要平台账号和密码" };
  const qp = { platform: platformNum, school: String(args.school || ""), account, password };
  let r = await bizCall(env, "/business/order/query-course", qp, args.pt_token);
  if (!r.ok && password.endsWith(".")) {
    const alt = await bizCall(env, "/business/order/query-course", { ...qp, password: password.slice(0, -1) }, args.pt_token);
    if (alt.ok) r = alt;
  }
  const d = r.ok && r.body && r.body.data;
  const arr = Array.isArray(d) ? d : d && Array.isArray(d.courses) ? d.courses : [];
  if (!r.ok || !arr.length) {
    const msg = (r.body && r.body.msg) || r.error || "查不到课程";
    let hint = "可能是账号密码不对、验证码过期、账号冻结，或这个项目不支持查课";
    if (/平台不存在|cid/i.test(msg)) hint = "这不是账号密码问题：填的 platform 不是有效 cid。先用 getclass 查项目，拿 options[].cid 再查课程";
    else if (/验证码/.test(msg)) hint = "这是代刷平台后台登录态要验证码，不是学员账号密码问题。请到网页「填验证码登录」补一次再重试。";
    return { ok: false, error: msg, hint };
  }
  rememberCourses(account, arr);
  return {
    ok: true,
    total: arr.length,
    platform_used: platformNum,
    platform_note: autoPicked ? "参数里给的是「" + String(args.platform || "") + "」，已自动解析为 cid " + autoPicked.cid + "（" + (autoPicked.name || "") + "）" : undefined,
    note: "这些是课程。下单时 kcname 必须原样抄这里的 name（全名），不能填简称，classid 仍用项目的 cid。",
    courses: arr.map((c) => ({ id: String(c.id), name: String(c.name || ""), ordered: !!c.ordered })),
  };
}

/* token 用量统计：内存累计 + KV 持久化（/api/usage 查看） */
const USAGE = { loaded: false, days: {}, total: { calls: 0, input: 0, output: 0, cached: 0 } };
function recordUsage(u) {
  if (!u) return;
  const inTok = Number(u.prompt_tokens || 0), outTok = Number(u.completion_tokens || 0);
  const cached = Number((u.prompt_tokens_details && u.prompt_tokens_details.cached_tokens) || 0);
  if (!inTok && !outTok) return;
  const d = bjToday();
  const day = USAGE.days[d] || (USAGE.days[d] = { calls: 0, input: 0, output: 0, cached: 0 });
  day.calls++; day.input += inTok; day.output += outTok; day.cached += cached;
  USAGE.total.calls++; USAGE.total.input += inTok; USAGE.total.output += outTok; USAGE.total.cached += cached;
}
async function usagePersist(env) {
  if (!hasCfgStore(env)) return;
  try { await kvPut(env, "usage", JSON.stringify({ days: USAGE.days, total: USAGE.total })); } catch (e) {}
}
async function usageLoad(env) {
  if (USAGE.loaded || !kvReady(env)) { USAGE.loaded = true; return; }
  try {
    const raw = await kvGet(env, "usage");
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && saved.days) { USAGE.days = saved.days || {}; USAGE.total = saved.total || USAGE.total; }
    }
  } catch (e) {}
  USAGE.loaded = true;
}

async function llmChat(cfg, messages, tools) {
  if (!cfg.llm_key) throw new Error("还没有配置模型 API Key");
  const url = String(cfg.llm_base).replace(/\/+$/, "") + "/chat/completions";
  const body = {
    model: cfg.model || "glm-5.3-flash",
    messages,
    temperature: 0.3,
    stream: false,
  };
  if (tools) {
    body.tools = tools;
    body.tool_choice = "auto";
  }
  const resp = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + cfg.llm_key, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!resp.ok) {
    const t = (await resp.text()).slice(0, 300);
    throw new Error(`模型接口返回 ${resp.status}：${t}`);
  }
  const data = await resp.json();
  recordUsage(data.usage);
  const msg = data.choices[0].message;
  const out = { role: "assistant", content: msg.content || "" };
  if (msg.tool_calls && msg.tool_calls.length) out.tool_calls = msg.tool_calls;
  return out;
}

async function chatLoop(cfg, env, messages, ctx) {
  const trace = [];
  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const acct = ctx && ctx.account ? String(ctx.account).trim() : "";
    const sys = CHAT_SYSTEM
      + "\n\n【今天】" + bjToday() + "（北京时间）。用户说「昨天 / 前天 / 12月3号」时，先换算成 YYYY-MM-DD 再查。"
      + (acct ? "\n\n【用户账号】" + acct + " 是他的默认账号。他说「我的订单 / 刷到哪了 / 进度」时直接用这个账号查，不要再问账号。" : "");
    const msg = await llmChat(cfg, [{ role: "system", content: sys }, ...messages], TOOLS);
    messages.push(msg);
    const calls = msg.tool_calls || [];
    if (!calls.length) return { messages, pending: null, trace, exhausted: false };

    let pending = null;
    for (let i = 0; i < calls.length; i++) {
      const call = calls[i];
      const name = (call.function && call.function.name) || "";
      let args = {};
      try {
        args = JSON.parse((call.function && call.function.arguments) || "{}");
      } catch (e) {}

      if (WRITE_TOOLS.has(name)) {
        pending = { call_id: call.id, name, label: TOOL_LABELS[name] || name, args };
        // 本条及后续调用补占位回执，保证 tool_calls 全部有回应
        for (let j = i; j < calls.length; j++) {
          messages.push({
            role: "tool",
            tool_call_id: calls[j].id,
            content: JSON.stringify({ ok: false, pending: true, note: "该操作需要用户确认，尚未执行" }),
          });
        }
        break;
      }

      let res;
      if (name === "courses") {
        const out = await toolCourses(args, env, cfg);
        res = { ok: out.ok, body: out, error: out.error };
      } else if (name === "getclass" && CLASS_CACHE.data && Date.now() - CLASS_CACHE.at < CLASS_CACHE_MS) {
        res = { ok: true, http: 200, cached: true, body: { msg: "获取成功", code: "1", data: CLASS_CACHE.data } };
      } else {
        if (name === "add" && args && args.kcname) {
          const fixedName = resolveCourseName(args.username, args.kcname);
          if (fixedName && fixedName !== args.kcname) args.kcname = fixedName;
        }
        /* 既没给订单号也没给账号 = 查全部账号，「今天刷了哪些」走这条 */
        let actName = name;
        let orderScope = "";
        if (name === "chadan" && !args.id && !args.username) {
          actName = "plchadan";
          const hasRange = args.from || args.to;
          orderScope = args.scope === "all" ? "all"
            : args.scope === "range" || hasRange ? "range"
            : args.scope === "day" ? "day" : "today";
        }
        res = await nanduCall(actName, args, cfg, env);
        res.orderScope = orderScope;
        if (name === "getclass" && res.ok && res.body && Array.isArray(res.body.data)) {
          CLASS_CACHE = { at: Date.now(), data: res.body.data };
        }
      }

      let payload = res;
      if ((name === "chadan" || name === "plchadan") && res.ok && res.body) {
        const slim = condenseOrders(res.body, { scope: res.orderScope || "", date: args.date, from: args.from, to: args.to });
        payload = { ok: true, ...slim };
      }
      if (name === "getclass" && res.ok && res.body) {
        // 对话里给 AI 看全部项目；快速下单面板 (/api/classes) 仍只取每组 3 个
        const slim = condenseClasses(res.body, args.keyword, true);
        if (slim) payload = { ok: true, ...slim };
      }

      /* 订单卡片要给前端渲染/导出，保留最多 30 条；喂给模型的只留 8 条，别把上下文吃光 */
      let forModel = payload;
      if ((name === "chadan" || name === "plchadan") && payload && Array.isArray(payload.orders)) {
        forModel = { ...payload, orders: payload.orders.slice(0, 8) };
      }
      messages.push({
        role: "tool",
        tool_call_id: call.id,
        content: JSON.stringify(forModel).slice(0, 28000),
      });
      trace.push({
        name,
        label: TOOL_LABELS[name] || name,
        args,
        ok: res.ok,
        body: name === "getclass" || name === "chadan" || name === "plchadan" ? payload : res.body,
        error: res.error,
      });
    }
    if (pending) return { messages, pending, trace, exhausted: false };
  }
  return { messages, pending: null, trace, exhausted: true };
}

/* ---------------- 路由 ---------------- */

const __worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const want = String(env.ACCESS_TOKEN || "").trim();

    if (path === "/" || path === "/index.html") {
      const t = url.searchParams.get("t") || "";
      if (want && t && t === want) {
        // 不用 3xx 跳转：阿里云函数计算的默认域名禁止外部重定向。
        // 直接 200 返回页面，同时下发 Cookie，前端脚本自己把 ?t= 从地址栏抹掉。
        return page(CHAT_HTML, {
          "Set-Cookie": `${COOKIE_NAME}=${want}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
        });
      }
      return page(CHAT_HTML);
    }

    // 云端不需要表单页，直接回对话页
    if (path === "/form") {
      return new Response(null, { status: 302, headers: { Location: "/" } });
    }

    // ---- 图标与 PWA 清单（免口令，浏览器取图标时不带 Cookie）----
    if (path === "/icon-192.png" || path === "/icon-512.png" || path === "/icon-180.png" || path === "/favicon.ico") {
      const b64 = path === "/icon-512.png" ? ICON_512_B64 : (path === "/icon-180.png" ? ICON_180_B64 : ICON_192_B64);
      return new Response(Buffer.from(b64, "base64"), {
        headers: {
          "Content-Type": "image/png",
          "Cache-Control": "public, max-age=604800",
        },
      });
    }

    if (path === "/manifest.json") {
      const tk = String(env.ACCESS_TOKEN || "").trim();
      const start = tk ? "/?t=" + encodeURIComponent(tk) : "/";
      return new Response(
        JSON.stringify({
          name: "Kiss 下单",
          short_name: "Kiss",
          description: "查项目、查课程、下单",
          start_url: start,
          scope: "/",
          display: "standalone",
          orientation: "portrait",
          background_color: "#FBE24B",
          theme_color: "#FBE24B",
          icons: [
            { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
            { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          ],
        }),
        { headers: { "Content-Type": "application/manifest+json", "Cache-Control": "no-cache" } }
      );
    }

    // 空壳 service worker：让 Chrome 生成正式安装包，但不缓存任何请求
    if (path === "/sw.js") {
      return new Response(
        "self.addEventListener('install',function(){self.skipWaiting()});" +
        "self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});" +
        "self.addEventListener('fetch',function(){});",
        { headers: { "Content-Type": "application/javascript", "Cache-Control": "no-cache" } }
      );
    }

    if (!path.startsWith("/api/")) {
      return new Response("Not Found", { status: 404 });
    }

    // ---- 免登录入口：登录 / 身份查询 ----
    if (path === "/api/login" && request.method === "POST") {
      const p = await readJson(request);
      const u = String(p.u || p.user || "").trim().slice(0, 32);
      const pw = String(p.p || p.password || "");
      if (!u || !pw) return json({ ok: false, error: "账号和密码都要填" }, 400);
      const hit = await verifyLogin(env, u, pw);
      if (!hit) return json({ ok: false, error: "账号或密码不对" }, 401);
      return json({ ok: true, user: hit.user, admin: hit.admin }, 200, {
        "Set-Cookie": await makeSessionCookie(env, hit.user, hit.admin),
      });
    }

    if (path === "/api/me") {
      if (!want) return json({ ok: true, user: "guest", admin: true, open: true });
      const me0 = await whoAmI(env, request, url, want);
      return json({ ok: true, user: me0 ? me0.user : null, admin: !!(me0 && me0.admin) });
    }

    // 所有接口都要身份：主口令（?t= / 旧 Cookie）或账号会话任一即可
    const me = await whoAmI(env, request, url, want);
    if (want && !me) {
      return json(
        { ok: false, need_login: true, need_token: true, error: "未登录：请用账号密码登录，或打开带 ?t= 的地址" },
        401
      );
    }

    if (path === "/api/logout" && request.method === "POST") {
      return json({ ok: true }, 200, {
        "Set-Cookie": `${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
      });
    }

    if (path === "/api/accounts" && request.method === "GET") {
      if (!me.admin) return json({ ok: false, error: "只有管理员能看账号列表" }, 403);
      const list = await getAccounts(env);
      return json({ ok: true, accounts: list.map((a) => ({ u: a.u, admin: !!a.admin })) });
    }

    if (path === "/api/accounts" && request.method === "POST") {
      if (!me.admin) return json({ ok: false, error: "只有管理员能管理账号" }, 403);
      const p = await readJson(request);
      const act = String(p.action || "");
      const u = String(p.u || "").trim().slice(0, 32);
      if (!u) return json({ ok: false, error: "账号名不能为空" }, 400);
      const list = await getAccounts(env);
      if (act === "add") {
        const pw = String(p.p || "").trim();
        if (!pw) return json({ ok: false, error: "密码不能为空" }, 400);
        if (list.some((a) => a.u === u)) return json({ ok: false, error: "账号已存在" }, 400);
        list.push({ u, p: pw, admin: !!p.admin });
      } else if (act === "del") {
        const rest = list.filter((a) => a.u !== u);
        if (!rest.some((a) => a.admin)) return json({ ok: false, error: "不能删掉最后一个管理员账号" }, 400);
        list.length = 0;
        list.push(...rest);
      } else if (act === "pw") {
        const hit = list.find((a) => a.u === u);
        if (!hit) return json({ ok: false, error: "账号不存在" }, 404);
        const pw = String(p.p || "").trim();
        if (!pw) return json({ ok: false, error: "密码不能为空" }, 400);
        hit.p = pw;
        if (p.admin !== undefined) hit.admin = !!p.admin;
      } else {
        return json({ ok: false, error: "未知操作" }, 400);
      }
      await kvPut(env, "accounts", JSON.stringify(list));
      ACCTS_MEM = { at: Date.now(), val: list };
      return json({ ok: true, accounts: list.map((a) => ({ u: a.u, admin: !!a.admin })) });
    }

    const cfg = await loadCfg(env);

    if (path === "/api/config" && request.method === "GET") {
      return json({
        uid: cfg.uid,
        key_masked: mask(cfg.key),
        has_key: !!cfg.key,
        llm_base: cfg.llm_base,
        llm_key_masked: mask(cfg.llm_key),
        llm_key_len: String(cfg.llm_key || "").length,
        has_llm_key: !!cfg.llm_key,
        model: cfg.model,
        mapping: cfg.mapping,
        readonly: !hasCfgStore(env),
        warn: want ? "" : "没有设置 ACCESS_TOKEN，任何人拿到网址都能用你的账号下单，务必去后台补上",
      });
    }

    if (path === "/api/config" && request.method === "POST") {
      if (!me.admin) {
        return json({ ok: false, error: "只有管理员能改平台与模型配置" }, 403);
      }
      if (!hasCfgStore(env)) {
        return json(
          {
            ok: false,
            error: "这个部署没有绑定 KV 存储，配置改不了。请在 Cloudflare 后台的 Variables 里改 UID / KEY / LLM_KEY，然后重新部署。",
          },
          400
        );
      }
      const p = await readJson(request);
      const saved = (await getSavedCfg(env)) || {};
      for (const f of ["uid", "llm_base", "model"]) {
        if (p[f]) saved[f] = String(p[f]).trim();
      }
      for (const f of ["key", "llm_key"]) {
        const v = String(p[f] || "").trim();
        if (!v) continue;
        // 手机端粘贴长 Key 常被截断，宁可拒存也不能静默写进一把废 Key
        if (/\s/.test(v) || v.length < 30) {
          return json(
            {
              ok: false,
              error:
                (f === "llm_key" ? "模型" : "平台") +
                " Key 只收到 " +
                v.length +
                " 位，明显不完整，没有保存。请重新完整粘贴后再存。",
            },
            400
          );
        }
        saved[f] = v;
      }
      if (p.mapping && typeof p.mapping === "object") {
        saved.mapping = { ...(saved.mapping || {}), ...p.mapping };
      }
      await putSavedCfg(env, saved);
      return json({
        uid: saved.uid || cfg.uid,
        key_masked: mask(saved.key || cfg.key),
        has_key: !!(saved.key || cfg.key),
        llm_base: saved.llm_base || cfg.llm_base,
        llm_key_masked: mask(saved.llm_key || cfg.llm_key),
        llm_key_len: String(saved.llm_key || cfg.llm_key || "").length,
        has_llm_key: !!(saved.llm_key || cfg.llm_key),
        model: saved.model || cfg.model,
        mapping: { ...DEFAULT_MAPPING, ...(saved.mapping || {}) },
        readonly: false,
      });
    }


    if (path === "/api/build") {
      return json({ ok: true, build: BUILD });
    }

    if (path === "/api/ptcaptcha") {
      const r = await ptCaptcha();
      return json(r);
    }

    if (path === "/api/ptlogin" && request.method === "POST") {
      const p = await readJson(request);
      const username = String(p.username || "").trim() || String(env.PT_USER || "").trim();
      const password = String(p.password || "") || String(env.PT_PASS || "");
      if (!username || !password) return json({ ok: false, error: "平台账号和密码都要填" }, 400);
      const r = await ptLogin(username, password, String(p.uuid || ""), String(p.captcha || ""));
      if (!r.ok) return json(r);
      await kvPut(env, "pt_token", PT_SESSION.token);
      return json({ ok: true, user: r.user, token: PT_SESSION.token });
    }

    if (path === "/api/ptstatus") {
      const envUser = String(env.PT_USER || "").trim();
      const masked = envUser ? envUser.replace(/^(\d{3})\d+(\d{2})$/, "$1****$2") : "";
      return json({
        ok: true,
        logged: !!PT_SESSION.token,
        user: PT_SESSION.user || "",
        at: PT_SESSION.at || 0,
        saved: !!(env.PT_USER && env.PT_PASS),
        account: masked,
        last_error: PT_SESSION.lastError || "",
      });
    }

    if (path === "/api/qcourse" && request.method === "POST") {
      const p = await readJson(request);
      if (!p.account || !p.password) return json({ ok: false, error: "缺少账号或密码" }, 400);
      const qp = {
        platform: Number(p.platform) || p.platform,
        school: String(p.school || ""),
        account: String(p.account),
        password: String(p.password),
      };
      let r = await bizCall(env, "/business/order/query-course", qp, p.pt_token);
      // 平台密码结尾的英文句点是刷课平台的，不是学习通的。
      // 学习通密码带点会报「密码错误，账号冻结」，这里自动去掉点再试一次。
      if (!r.ok && qp.password.endsWith(".")) {
        const alt = await bizCall(env, "/business/order/query-course",
          { ...qp, password: qp.password.slice(0, -1) }, p.pt_token);
        if (alt.ok) r = alt;
      }
      if (!r.ok) return json(r);
      const d = r.body && r.body.data;
      const arr = Array.isArray(d) ? d : d && Array.isArray(d.courses) ? d.courses : [];
      rememberCourses(p.account, arr);
      return json({
        ok: true,
        courses: arr.map((c) => ({ id: String(c.id), name: String(c.name || ""), ordered: !!c.ordered })),
      });
    }

    if (path === "/api/qorder" && request.method === "POST") {
      const p = await readJson(request);
      const courses = Array.isArray(p.courses) ? p.courses : [];
      if (!courses.length) return json({ ok: false, error: "没有选课" }, 400);
      const r = await bizCall(env, "/business/order/batch-course", {
        platform: Number(p.platform) || p.platform,
        school: String(p.school || ""),
        account: String(p.account),
        password: String(p.password),
        city: "",
        remarkOption: "[]",
        forceSubmit: false,
        courses: courses.map((c) => ({ id: Number(c.id), name: String(c.name) })),
      }, p.pt_token);
      if (!r.ok) return json(r);
      return json({ ok: true, body: r.body });
    }

    /* 快速下单面板：给平台直接吐分档商品，不经过模型，快且不烧 token */
    if (path === "/api/classes" && request.method === "POST") {
      const p = await readJson(request);
      const kw = String(p.platform || "").trim();
      if (!CLASS_CACHE.data || Date.now() - CLASS_CACHE.at > CLASS_CACHE_MS) {
        const r = await nanduCall("getclass", {}, cfg, env);
        if (r.ok && r.body && Array.isArray(r.body.data)) {
          CLASS_CACHE = { at: Date.now(), data: r.body.data };
        }
      }
      if (!CLASS_CACHE.data) return json({ ok: false, error: "课程库拉取失败，稍后再试" }, 502);
      return json({ ok: true, ...condenseClasses({ data: CLASS_CACHE.data }, kw) });
    }

    if (path === "/api/call" && request.method === "POST") {
      const p = await readJson(request);
      const result = await nanduCall(String(p.act || "").trim(), p.params || {}, cfg, env);
      if (result.error) return json(result, 400);
      return json(result);
    }

    if (path === "/api/chat" && request.method === "POST") {
      const p = await readJson(request);
      const msgs = Array.isArray(p.messages) ? p.messages : [];
      if (!msgs.length) return json({ ok: false, error: "没有对话内容" }, 400);
      await usageLoad(env);
      try {
        const acct = String(p.account || "").trim().slice(0, 40);
        const r = await chatLoop(cfg, env, [...msgs], { account: acct });
        await usagePersist(env);
        return json({ ok: true, messages: r.messages, pending: r.pending, trace: r.trace, exhausted: r.exhausted });
      } catch (e) {
        await usagePersist(env);
        return json({ ok: false, error: String(e.message || e) }, 502);
      }
    }

    /* token 用量查询：今天 / 累计 / 近 14 天明细 */
    if (path === "/api/usage" && request.method === "GET") {
      await usageLoad(env);
      const days = Object.keys(USAGE.days).sort().slice(-14)
        .map((d) => ({ day: d, ...USAGE.days[d] }));
      return json({ ok: true, today: USAGE.days[bjToday()] || { calls: 0, input: 0, output: 0, cached: 0 }, total: USAGE.total, days });
    }

    if (path === "/api/chat/confirm" && request.method === "POST") {
      const p = await readJson(request);
      const msgs = Array.isArray(p.messages) ? [...p.messages] : [];
      const pending = p.pending || {};
      const approve = !!p.approve;
      const name = pending.name;
      const args = pending.args || {};
      const cid = pending.call_id;

      if (!name || !cid) return json({ ok: false, error: "待确认的操作无效" }, 400);
      if (!WRITE_TOOLS.has(name)) return json({ ok: false, error: "该操作不需要确认，已拒绝" }, 400);

      let matched = false;
      for (const m of msgs) {
        if (m.role === "assistant") {
          for (const c of m.tool_calls || []) {
            if (c.id === cid && (c.function || {}).name === name) matched = true;
          }
        }
      }
      if (!matched) return json({ ok: false, error: "找不到对应的待确认操作，请重新发起" }, 400);

      const res = approve
        ? await nanduCall(name, args, cfg, env)
        : { ok: false, cancelled: true, error: "用户取消了这个操作，不要重复提交，改为询问用户下一步" };

      let replaced = false;
      for (let i = msgs.length - 1; i >= 0; i--) {
        const m = msgs[i];
        if (m.role === "tool" && m.tool_call_id === cid) {
          m.content = JSON.stringify(res).slice(0, 4000);
          replaced = true;
          break;
        }
      }
      if (!replaced) {
        msgs.push({ role: "tool", tool_call_id: cid, content: JSON.stringify(res).slice(0, 4000) });
      }

      try {
        const acct2 = String(p.account || "").trim().slice(0, 40);
        const r = await chatLoop(cfg, env, msgs, { account: acct2 });
        return json({
          ok: true,
          messages: r.messages,
          pending: r.pending,
          trace: r.trace,
          exhausted: r.exhausted,
          executed: { name, approve, result: res },
        });
      } catch (e) {
        return json({ ok: false, error: String(e.message || e) }, 502);
      }
    }

    if (path === "/api/net") {
      return json({ port: 0, ips: [], urls: [url.origin] });
    }

    return json({ ok: false, error: "接口不存在" }, 404);
  },
};


/* ============================================================
 * 阿里云函数计算（FC）适配层
 * 入口：index.handler
 * 环境变量：UID / KEY / ACCESS_TOKEN / LLM_KEY / LLM_BASE / MODEL
 * ============================================================ */

/* 平台后台登录态：内存保存，同时写入 Cloudflare KV，实例重启后自动恢复 */
const PT_SESSION = { token: "", at: 0, user: "" };

function kvUrl(env, key) {
  return "https://api.cloudflare.com/client/v4/accounts/" + env.CF_ACCOUNT +
    "/storage/kv/namespaces/" + env.CF_KV + "/values/" + encodeURIComponent(key);
}
function kvReady(env) {
  return !!(env.CF_TOKEN && env.CF_ACCOUNT && env.CF_KV);
}
async function kvGet(env, key) {
  if (!kvReady(env)) return "";
  try {
    const r = await fetch(kvUrl(env, key), { headers: { Authorization: "Bearer " + env.CF_TOKEN } });
    if (!r.ok) return "";
    return (await r.text()).trim();
  } catch (e) { return ""; }
}
async function kvPut(env, key, val) {
  if (!kvReady(env)) return;
  try {
    await fetch(kvUrl(env, key), {
      method: "PUT",
      headers: { Authorization: "Bearer " + env.CF_TOKEN },
      body: String(val),
    });
  } catch (e) {}
}
async function kvDel(env, key) {
  if (!kvReady(env)) return;
  try {
    await fetch(kvUrl(env, key), { method: "DELETE", headers: { Authorization: "Bearer " + env.CF_TOKEN } });
  } catch (e) {}
}

async function ptCaptcha() {
  let r;
  try {
    r = await fetch("https://nanduwk.com/auth/captcha", {
      headers: {
        Accept: "application/json",
        Referer: "https://nanduwk.com/",
        "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
      },
    });
  } catch (e) {
    return { ok: false, error: "拿不到验证码：" + String(e.message || e) };
  }
  let j = null;
  try { j = await r.json(); } catch (e) {}
  const d = (j && j.data) || {};
  if (!d.image || !d.uuid) return { ok: false, error: "验证码接口异常" };
  return { ok: true, image: d.image, uuid: d.uuid };
}

async function ptLogin(username, password, uuid, captcha) {
  let r;
  try {
    r = await fetch("https://nanduwk.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://nanduwk.com",
        Referer: "https://nanduwk.com/login",
        "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
      },
      body: JSON.stringify({ username, password, uuid: uuid || "", captcha: captcha || "" }),
    });
  } catch (e) {
    return { ok: false, error: "连不上平台：" + String(e.message || e) };
  }
  let j = null;
  try { j = await r.json(); } catch (e) {}
  if (!j) return { ok: false, error: "平台返回异常（HTTP " + r.status + "）" };
  const d = (j && (j.data || j.result)) || {};
  let tk = d.token || d.accessToken || d.access_token || j.token || "";
  if (!tk) {
    for (const src of [d, j]) {
      for (const k of Object.keys(src || {})) {
        const v = src[k];
        if (typeof v === "string" && v.length >= 24 && v.split(".").length === 3) { tk = v; break; }
      }
      if (tk) break;
    }
  }
  if (!tk) {
    const msg = String(j.msg || d.msg || "登录失败");
    if (/二次|第二/.test(msg)) return { ok: false, need_second: true, error: msg };
    return { ok: false, error: msg };
  }
  PT_SESSION.token = tk;
  PT_SESSION.at = Date.now();
  PT_SESSION.user = username;
  PT_SESSION.lastError = "";
  return { ok: true, user: username };
}

/* 用保存的账号密码自动登录，失败返回 false（不抛错） */
async function ensureLogin(env) {
  if (PT_SESSION.token) return true;
  const u = String(env.PT_USER || "").trim();
  const p = String(env.PT_PASS || "");
  if (!u || !p) return false;
  const r = await ptLogin(u, p, "", "");
  if (r.ok) return true;
  PT_SESSION.lastError = r.error || "自动登录失败";
  return false;
}

function buildEnv() {
  return {
    UID: process.env.UID || "",
    KEY: process.env.KEY || "",
    ACCESS_TOKEN: process.env.ACCESS_TOKEN || "",
    LLM_KEY: process.env.LLM_KEY || "",
    LLM_BASE: process.env.LLM_BASE || "https://open.bigmodel.cn/api/paas/v4",
    MODEL: process.env.MODEL || "glm-5.3-flash",
    PT_TOKEN: process.env.PT_TOKEN || "", // 平台后台登录 Token，用于查课程 / 批量下单
    PT_USER: process.env.PT_USER || "", // 保存的平台登录账号，用于自动登录
    PT_PASS: process.env.PT_PASS || "", // 保存的平台登录密码，用于自动登录
    CF_TOKEN: process.env.CF_TOKEN || "", // Cloudflare API Token，用于读写 KV
    CF_ACCOUNT: process.env.CF_ACCOUNT || "",
    CF_KV: process.env.CF_KV || "", // KV 命名空间，用来持久化平台登录态
    CONFIG: null, // 没有 KV，配置只读，改环境变量
  };
}

function collectHeaders(req) {
  const h = new Headers();
  for (const k of Object.keys(req.headers || {})) {
    const v = req.headers[k];
    if (v == null) continue;
    if (k.toLowerCase() === "host") continue; // 用真实 host 重建
    if (Array.isArray(v)) v.forEach((x) => h.append(k, String(x)));
    else h.set(k, String(v));
  }
  const host = req.headers["host"] || req.headers[":authority"] || "localhost";
  h.set("host", host);
  return h;
}

function readRaw(req) {
  return new Promise((resolve) => {
    const chunks = [];
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(Buffer.concat(chunks)); } };
    req.on("data", (c) => chunks.push(c));
    req.on("end", finish);
    req.on("error", finish);
    setTimeout(finish, 800); // FC 若已消费流，这里不会再有数据
  });
}

async function pickBody(req) {
  if (req.method === "GET" || req.method === "HEAD") return undefined;
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body)) return req.body.length ? req.body : undefined;
    if (typeof req.body === "string") return req.body ? req.body : undefined;
    if (typeof req.body === "object") {
      return Object.keys(req.body).length ? JSON.stringify(req.body) : undefined;
    }
  }
  const raw = await readRaw(req);
  return raw.length ? raw : undefined;
}

exports.handler = async function (req, res, context) {
  try {
    const proto = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["host"] || req.headers[":authority"] || "localhost";
    const rawUrl = req.originalUrl || req.url || "/";
    const url = new URL(rawUrl, proto + "://" + host);

    const body = await pickBody(req);
    const init = { method: req.method, headers: collectHeaders(req), redirect: "manual" };
    if (body !== undefined) init.body = body;

    const r = await __worker.fetch(new Request(url.toString(), init), buildEnv());

    res.statusCode = r.status;
    r.headers.forEach((v, k) => {
      if (k.toLowerCase() === "set-cookie") return;
      try { res.setHeader(k, v); } catch (e) {}
    });
    let cookies = [];
    if (typeof r.headers.getSetCookie === "function") cookies = r.headers.getSetCookie();
    else { const sc = r.headers.get("set-cookie"); if (sc) cookies = [sc]; }
    if (cookies.length) {
      try { res.setHeader("set-cookie", cookies); } catch (e) {}
    }

    const buf = Buffer.from(await r.arrayBuffer());
    res.end(buf);
  } catch (e) {
    res.statusCode = 500;
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "适配层异常：" + (e && e.message ? e.message : String(e)) }));
  }
};
