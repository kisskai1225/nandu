// 本文件由 generate.py 生成，别手改；改 worker.template.js 和 chat.html
const CHAT_HTML = "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\" />\n<meta http-equiv=\"Cache-Control\" content=\"no-cache, no-store, must-revalidate\" />\n<meta http-equiv=\"Pragma\" content=\"no-cache\" />\n<meta http-equiv=\"Expires\" content=\"0\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, viewport-fit=cover\" />\n<meta name=\"theme-color\" content=\"#f5f7fa\" />\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\" />\n<meta name=\"mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-title\" content=\"Kiss 下单\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/icon-192.png?v=4\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"512x512\" href=\"/icon-512.png?v=4\" />\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icon-180.png?v=4\" />\n<link rel=\"manifest\" href=\"/manifest.json?v=4\" />\n<title>Kiss 下单</title>\n<style>\n  :root{\n    --bg:#f5f7fa; --card:#fff; --line:#e6ecf4; --text:#1f2b3d; --sub:#6b7c93;\n    --accent:#2992ff; --accent-soft:#eaf4ff; --ok:#0aa06e; --warn:#c98700; --err:#e04a4a;\n    --radius:14px; --shadow:0 1px 2px rgba(16,42,80,.04), 0 8px 24px rgba(16,42,80,.06);\n  }\n  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n  html,body{height:100%}\n  body{\n    margin:0;background:var(--bg);color:var(--text);display:flex;flex-direction:column;\n    font:15px/1.65 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",sans-serif;\n  }\n  button{font-family:inherit;cursor:pointer}\n\n  .top{\n    flex:none;display:flex;align-items:center;gap:10px;height:56px;padding:0 16px;\n    background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:10;\n  }\n  .logo{width:28px;height:28px;border-radius:9px;overflow:hidden;flex:none;background:#ffe14d;box-shadow:0 1px 3px rgba(0,0,0,.12)}\n  .logo svg{display:block;width:100%;height:100%}\n  .brand{font-weight:650;font-size:15px;white-space:nowrap}\n  .build{font-size:10px;line-height:1;color:#9aa9bd;background:#f2f5f9;border-radius:5px;padding:3px 5px;letter-spacing:.2px;white-space:nowrap;font-weight:400}\n  .spacer{flex:1}\n  .pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;background:#f2f5f9;color:var(--sub);white-space:nowrap}\n  .pill i{width:6px;height:6px;border-radius:50%;background:#b9c6d6;display:block}\n  .pill.on{background:#e8f8f1;color:#0a7f59}.pill.on i{background:var(--ok)}\n  .pill.off{background:#fdeeee;color:#b93c3c}.pill.off i{background:var(--err)}\n  .iconbtn{border:1px solid var(--line);background:#fff;border-radius:9px;height:32px;padding:0 10px;font-size:13px;color:var(--text);white-space:nowrap}\n  .iconbtn:hover{border-color:#c9d8ea}\n\n  .chat{flex:1;overflow-y:auto;padding:18px 16px 130px;scroll-behavior:smooth}\n  .inner{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n\n  .welcome{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:18px;box-shadow:var(--shadow)}\n  .welcome h1{margin:0 0 6px;font-size:17px}\n  .welcome p{margin:0;color:var(--sub);font-size:13px;line-height:1.7}\n  .qp{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\n  .qp button{border:1px dashed #cfdcec;background:#fbfdff;color:var(--text);border-radius:999px;padding:7px 13px;font-size:13px}\n  .qp button:hover{border-color:var(--accent);color:var(--accent)}\n\n  .row{display:flex;gap:10px;max-width:100%}\n  .row.me{justify-content:flex-end}\n  .avatar{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#2992ff,#6bb8ff);flex:none;margin-top:2px}\n  .bubble{background:#fff;border:1px solid var(--line);border-radius:14px;padding:11px 14px;box-shadow:var(--shadow);white-space:pre-wrap;word-break:break-word;max-width:calc(100% - 40px)}\n  .me .bubble{background:var(--accent);color:#fff;border-color:var(--accent);border-bottom-right-radius:5px}\n  .bot .bubble{border-bottom-left-radius:5px}\n\n  .step{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--sub);padding-left:38px}\n  .step b{font-weight:500;color:var(--text)}\n  .step details summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px}\n  .step details summary::-webkit-details-marker{display:none}\n  .step pre{background:#0f1a2b;color:#cfe1f7;border-radius:10px;padding:10px;font:11.5px/1.6 \"SF Mono\",Consolas,monospace;overflow:auto;max-height:200px;white-space:pre-wrap;word-break:break-all;margin:8px 0 0}\n  .dot{width:6px;height:6px;border-radius:50%;background:var(--ok);flex:none}\n  .dot.bad{background:var(--err)}\n\n  .pending{border:1px solid #ffdca8;background:#fffbf2;border-radius:14px;padding:14px;margin-left:38px}\n  .pending h4{margin:0 0 4px;font-size:14px;color:#8a5a00}\n  .pending .desc{font-size:12.5px;color:#96703a;margin-bottom:10px}\n  .pending .kv{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:5px 0;border-bottom:1px dashed #f0e2c6}\n  .pending .kv:last-of-type{border-bottom:0}\n  .pending .kv span:first-child{color:var(--sub)}\n  .pending .acts{display:flex;gap:10px;margin-top:12px}\n  .btn{border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 16px;font-size:13.5px}\n  .btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .btn.danger{background:#e04a4a;border-color:#e04a4a;color:#fff;font-weight:600}\n  .btn:disabled{opacity:.5;cursor:not-allowed}\n\n  .composer{\n    position:fixed;left:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(245,247,250,0),var(--bg) 28%);\n    padding:14px 16px calc(14px + env(safe-area-inset-bottom));z-index:9;\n  }\n  .box{max-width:760px;margin:0 auto;background:#fff;border:1px solid var(--line);border-radius:16px;\n       box-shadow:0 8px 28px rgba(16,42,80,.10);padding:8px 8px 8px 14px;display:flex;gap:8px;align-items:flex-end}\n  textarea{flex:1;border:0;outline:none;resize:none;font:inherit;line-height:1.6;max-height:130px;padding:8px 0;background:transparent}\n  .send{border:0;background:var(--accent);color:#fff;border-radius:11px;width:40px;height:40px;font-size:16px;flex:none}\n  .send:disabled{opacity:.45}\n  .tip{max-width:760px;margin:6px auto 0;text-align:center;font-size:11.5px;color:#9aabc0}\n\n  .modal{position:fixed;inset:0;background:rgba(15,26,43,.42);display:none;align-items:center;justify-content:center;padding:16px;z-index:50}\n  .modal.open{display:flex}\n  .modal .panel{background:#fff;border-radius:16px;width:100%;max-width:560px;max-height:88vh;overflow:auto;padding:20px}\n  .modal h3{margin:0 0 4px;font-size:16px}\n  .modal .sub{color:var(--sub);font-size:12.5px;margin-bottom:14px}\n  label.f{display:block;margin-top:12px}\n  label.f span{display:block;font-size:12px;color:var(--sub);margin-bottom:5px}\n  input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;font:inherit;outline:none;background:#fbfdff}\n  input:focus{border-color:var(--accent);background:#fff}\n  .foot{display:flex;justify-content:flex-end;gap:10px;margin-top:18px}\n  .note{margin-top:12px;font-size:12px;color:var(--sub);line-height:1.7;background:#f7fafd;border:1px solid var(--line);border-radius:10px;padding:10px 12px}\n  .errbox{border:1px solid #ffd2d2;background:#fff5f5;color:#b13232;border-radius:10px;padding:10px 12px;font-size:13px;margin-top:12px}\n  .grow{flex:1}\n  @media(max-width:600px){\n    .top{padding:0 12px;gap:8px}\n    .brand{font-size:14px}\n    .chat{padding:14px 12px 124px}\n    .composer{padding:12px 12px calc(12px + env(safe-area-inset-bottom))}\n    .step{padding-left:0}\n    .pending{margin-left:0}\n    .pill{font-size:11px;padding:3px 8px}\n    .iconbtn{font-size:12px;padding:0 8px}\n    #pill{display:none}\n    #btnReset{padding:0 7px}\n  }\n  details.quick{max-width:760px;margin:0 auto 14px;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:12px 14px}\n  details.quick summary{cursor:pointer;font-size:13.5px;font-weight:600;list-style:none;color:var(--text);display:flex;align-items:center;gap:6px}\n  details.quick summary::-webkit-details-marker{display:none}\n  details.quick summary::before{content:\"+\";color:var(--accent);font-weight:700}\n  details.quick[open] summary::before{content:\"\\2212\"}\n  details.quick summary span{font-weight:400;color:var(--sub);font-size:12px}\n  .qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}\n  .qgrid label{display:block;font-size:11.5px;color:var(--sub)}\n  .qgrid label.wide{grid-column:1/-1}\n  .sheet{position:fixed;inset:0;z-index:60;background:rgba(15,23,42,.45);display:flex;align-items:flex-end}\n  .sheet-box{width:100%;max-height:88vh;overflow:auto;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(16,42,80,.2)}\n  .sheet-h{display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:600;margin-bottom:4px}\n  .sheet-h span{font-size:13px;font-weight:400;color:var(--sub);padding:4px 6px}\n  .sheet .lg{display:block;margin-top:10px;font-size:11.5px;color:var(--sub)}\n  .sheet .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:14px;outline:none;background:#fbfdff}\n  .sheet .lg input:focus{border-color:var(--accent);background:#fff}\n  .sheet .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .sheet .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0}\n  .sheet .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:34px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .sheet .btn{width:100%;margin-top:12px}\n  .sheet .btn.ghost{margin-top:8px;background:#fff;color:var(--text);border:1px solid #cfdcec;box-shadow:none;font-weight:600;font-size:14px}\n  .pick{border:1px solid var(--line);border-radius:12px;padding:10px;background:#fbfdff}\n  .pick-h{font-size:13px;font-weight:600;margin-bottom:2px}\n  .pick-sub{font-size:11.5px;color:var(--sub);margin-bottom:8px}\n  .pick .lg{display:block;margin-top:9px;font-size:11.5px;color:var(--sub)}\n  .pick .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick .lg input:focus{border-color:var(--accent)}\n  .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0!important}\n  .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:32px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .pick-s{width:100%;border:1px solid var(--line);border-radius:8px;padding:7px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick-l{max-height:260px;overflow:auto;margin-top:8px;border:1px solid var(--line);border-radius:8px;background:#fff}\n  .pick-row{display:flex;align-items:flex-start;gap:8px;padding:9px 10px;border-bottom:1px solid #f0f4f9;font-size:13px;line-height:1.5}\n  .pick-row:last-child{border-bottom:0}\n  .pick-row input[type=checkbox]{width:16px!important;height:16px!important;margin:3px 0 0!important;flex:none;appearance:auto;-webkit-appearance:checkbox}\n  .pick-row>span{flex:1;min-width:0;display:block;word-break:break-word}\n  .pick-row i{white-space:nowrap}\n  .pick-row i{font-style:normal;color:var(--sub);font-size:11.5px}\n  .pick-row.done{opacity:.55}\n  .pick-f{display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12.5px;color:var(--sub)}\n  .pick-f .btn{padding:7px 16px;font-size:13px}\n  .qchips{display:flex;gap:6px;margin-top:8px;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}\n  .qchips::-webkit-scrollbar{display:none}\n  .qchips button{flex:none;border:1px dashed #cfdcec;background:#fbfdff;border-radius:999px;padding:4px 10px;font-size:12px;color:var(--sub);white-space:nowrap}\n  .qchips button:active{border-color:var(--accent);color:var(--accent)}\n  .qgrid input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fbfdff}\n  .qgrid input:focus{border-color:var(--accent);background:#fff}\n  #qGo{display:block;width:100%;margin-top:10px}\n  #qOut{margin-top:10px;display:flex;flex-direction:column;gap:6px}\n  #qOut .qp{margin-top:2px}\n  .qopt{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:10px;padding:8px 10px}\n  .qopt .qi{flex:1;min-width:0}\n  .qopt .qi b{display:block;font-size:13px;color:var(--text);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt .qi em{display:block;font-style:normal;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt button{flex:none;border:1px solid var(--accent);background:#eaf4ff;color:var(--accent);border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600}\n  .qopt button.sub{border-color:#cfdcec;background:#fff;color:#4a5b73}\n  .qnote{margin-top:10px;font-size:11.5px;line-height:1.55;color:var(--sub);background:#f7fafd;border:1px solid var(--line);border-radius:8px;padding:7px 9px}\n  .qnote b{color:var(--text);font-weight:600}\n  .qmsg{font-size:12.5px;color:var(--sub);padding:2px 0;line-height:1.6}\n  .capTip{font-size:11px;color:#9aabc0;margin-top:2px}\n  .qmsg.bad{color:var(--err)}\n  @media(max-width:600px){.qgrid{grid-template-columns:1fr 1fr}}\n  /* 识别下单 / 批量刷课 */\n  .batch-list{max-height:38vh;overflow:auto;border:1px solid var(--line);border-radius:10px;margin-top:10px;background:#fff}\n  .bt-row{display:flex;align-items:center;gap:8px;padding:9px 10px;border-bottom:1px solid #f0f4f9;font-size:12.5px}\n  .bt-row:last-child{border-bottom:0}\n  .bt-row .bt-a{flex:none;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text)}\n  .bt-row .bt-c{flex:1;min-width:0;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .bt-row .bt-s{flex:none;font-size:11.5px;color:var(--sub);max-width:120px;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .bt-row .bt-s.ok{color:#0aa06e}\n  .bt-row .bt-s.bad{color:var(--err)}\n  .sheet select{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:13px;background:#fbfdff;outline:none}\n\n  /* 快速下单卡片：以聊天气泡的形式出现在对话流里 */\n  .qrow{max-width:760px;margin:0 auto 14px;align-items:flex-start}\n  .inner>.qrow{margin:0;max-width:100%}\n  .qcard{flex:1;min-width:0;background:#fff;border:1px solid var(--line);border-radius:14px;border-bottom-left-radius:5px;box-shadow:var(--shadow);overflow:hidden}\n  .qcard>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:12px 14px;font-size:14px}\n  .qcard>summary::-webkit-details-marker{display:none}\n  .qcard>summary b{font-weight:600;flex:none}\n  .qcard>summary span{flex:1;min-width:0;font-size:11.5px;font-weight:400;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qcard>summary::after{content:\"展开\";flex:none;font-size:11.5px;color:var(--accent);font-weight:500}\n  .qcard[open]>summary::after{content:\"收起\"}\n  .qcard[open]>summary{border-bottom:1px solid var(--line)}\n  .qbody{padding:12px 14px 14px}\n  #btGo{width:100%;margin-top:12px}\n  .qbar{display:flex;align-items:center;gap:8px;background:#f4f9ff;border:1px solid #d9ecff;border-radius:8px;padding:7px 10px;font-size:12px;color:#2c5c8f;margin-top:8px}\n  .qbar span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qbar button{flex:none;border:0;background:none;color:var(--accent);font-size:12px;font-weight:600;padding:0}\n  .qcard .qnote{font-size:11px;line-height:1.5;padding:6px 8px}\n  .qcard #qOut{max-height:46vh;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding-right:2px}\n  .qcard .qopt{padding:8px 9px}\n  .qcard .qopt .qi em{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}\n  .qcard .qopt button{padding:6px 10px;font-size:12px}\n  .qcard .qopt .qi .pr{font-style:normal;color:#e0733a;font-weight:600}\n  .qcard .pick-f span{white-space:nowrap}\n  .qcard .pick-f .btn{flex:none}\n  .qcard-h{display:flex;align-items:baseline;gap:8px;padding:12px 14px 0}\n  .qcard-h b{font-size:14px;font-weight:600;flex:none}\n  .qcard-h span{flex:1;min-width:0;font-size:11.5px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qcard .lg{display:block;margin-top:10px;font-size:11.5px;color:var(--sub)}\n  .qcard select{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:13px;background:#fbfdff;outline:none}\n  .iconbtn.primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .qplats{display:flex;gap:6px;margin-top:-2px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none;grid-column:1/-1}\n  .qplats::-webkit-scrollbar{display:none}\n  .qplats button{flex:none;border:1px solid #d6e6fa;background:#f4f9ff;color:#3a6890;border-radius:999px;padding:4px 11px;font-size:12px;line-height:1.6}\n  .qgrid .qchips{grid-column:1/-1;margin-top:0}\n  .qplats button.on{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .qcard.flash{animation:qcflash 1.1s ease}\n  @keyframes qcflash{0%,100%{box-shadow:var(--shadow)}28%{box-shadow:0 0 0 3px rgba(41,146,255,.32)}}\n</style>\n</head>\n<body>\n<div class=\"top\">\n  <span class=\"logo\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"64\" height=\"64\" fill=\"#FBE24B\"/><g fill=\"#EDD23C\"><circle cx=\"8\" cy=\"9\" r=\"3.4\"/><circle cx=\"56\" cy=\"8\" r=\"2.8\"/><circle cx=\"6\" cy=\"40\" r=\"2.6\"/><circle cx=\"58\" cy=\"42\" r=\"3\"/><circle cx=\"14\" cy=\"57\" r=\"2.6\"/><circle cx=\"50\" cy=\"58\" r=\"2.8\"/></g><g stroke=\"#3A2C18\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M13 17 L10 12\"/><path d=\"M19 14 L18 9\"/><path d=\"M25 14 L26 9\"/><path d=\"M51 17 L54 12\"/><path d=\"M45 14 L46 9\"/><path d=\"M39 14 L38 9\"/></g><ellipse cx=\"20\" cy=\"26\" rx=\"8\" ry=\"9\" fill=\"#fff\" stroke=\"#3A2C18\" stroke-width=\"1.6\"/><ellipse cx=\"44\" cy=\"26\" rx=\"8\" ry=\"9\" fill=\"#fff\" stroke=\"#3A2C18\" stroke-width=\"1.6\"/><circle cx=\"21.2\" cy=\"27\" r=\"4\" fill=\"#63C7F2\"/><circle cx=\"42.8\" cy=\"27\" r=\"4\" fill=\"#63C7F2\"/><circle cx=\"21.2\" cy=\"27\" r=\"1.9\" fill=\"#20201D\"/><circle cx=\"42.8\" cy=\"27\" r=\"1.9\" fill=\"#20201D\"/><circle cx=\"19.8\" cy=\"25.6\" r=\"0.9\" fill=\"#fff\"/><circle cx=\"41.4\" cy=\"25.6\" r=\"0.9\" fill=\"#fff\"/><rect x=\"30.3\" y=\"30\" width=\"3.4\" height=\"5.6\" rx=\"1.7\" fill=\"#FBE24B\" stroke=\"#3A2C18\" stroke-width=\"1.2\"/><path d=\"M17 42 Q32 58 47 42 Q32 46 17 42 Z\" fill=\"#8E3A30\" stroke=\"#3A2C18\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><g fill=\"#fff\" stroke=\"#3A2C18\" stroke-width=\"1\"><rect x=\"28\" y=\"43.4\" width=\"4\" height=\"5\" rx=\"0.8\"/><rect x=\"32.4\" y=\"43.4\" width=\"4\" height=\"5\" rx=\"0.8\"/></g></svg></span>\n  <span class=\"brand\">Kiss</span>\n  <span class=\"build\" title=\"页面版本\">__BUILD__</span>\n  <span class=\"pill\" id=\"pill\"><i></i>未配置</span>\n  <span class=\"spacer\"></span>\n  <button class=\"iconbtn primary\" id=\"btnQuick\" title=\"回到快速下单\">下单</button>\n  <button class=\"iconbtn\" id=\"btnReset\" title=\"清空对话，重新开始\">新对话</button>\n  <button class=\"iconbtn\" id=\"btnSet\">设置</button>\n</div>\n\n<div class=\"chat\" id=\"chat\">\n  <div class=\"row bot qrow\" id=\"qRow\">\n  <span class=\"avatar\"></span>\n  <details class=\"qcard\" id=\"quick\">\n  <summary><b>快速下单</b><span id=\"qSum\">点开填账号密码，查项目、选课程</span></summary>\n  <div class=\"qbody\">\n  <div id=\"qForm\">\n  <div class=\"qgrid\">\n    <label class=\"wide\">平台<input id=\"qPlat\" placeholder=\"点下面选，或直接输入\" autocomplete=\"off\"></label>\n    <div class=\"qplats\" id=\"qPlats\"></div>\n    <label>账号<input id=\"qUser\" placeholder=\"手机号或学号\" autocomplete=\"off\"></label>\n    <label>密码<input id=\"qPass\" type=\"password\" placeholder=\"平台密码\" autocomplete=\"off\"></label>\n    <label class=\"wide\">课程名（选填）<input id=\"qCourse\" placeholder=\"填了就自动帮你勾上这门课\" autocomplete=\"off\"></label>\n    <div class=\"qchips\" id=\"qChips\"></div>\n  </div>\n  <button class=\"btn primary\" id=\"qGo\">查询项目（带价格）</button>\n  <div class=\"qnote\">带价格的是<b>项目</b>，项目里具体刷的课才是<b>课程</b>。</div>\n  </div>\n  <div class=\"qbar\" id=\"qBar\" style=\"display:none\"><span id=\"qBarTxt\"></span><button type=\"button\" id=\"qBarEdit\">改信息</button></div>\n  <div id=\"qOut\"></div>\n  </div>\n  </details>\n  </div>\n  <div class=\"inner\" id=\"inner\"></div>\n</div>\n\n<div class=\"composer\">\n  <div class=\"box\">\n    <textarea id=\"input\" rows=\"1\" placeholder=\"说一句话，比如：学习通刷高等数学\"></textarea>\n    <button class=\"send\" id=\"send\">↑</button>\n  </div>\n  <div class=\"tip\">Enter 发送 · Shift + Enter 换行</div>\n</div>\n\n<div class=\"modal\" id=\"modal\">\n  <div class=\"panel\">\n    <h3>设置</h3>\n    <div class=\"sub\">配置保存在本机服务端，不会上传。</div>\n    <label class=\"f\"><span>UID</span><input id=\"s_uid\" placeholder=\"如 2472\" /></label>\n    <label class=\"f\"><span>平台 API Key（留空不修改）</span><input id=\"s_key\" type=\"password\" placeholder=\"留空则保持不变\" /></label>\n    <label class=\"f\"><span>模型 Base URL</span><input id=\"s_base\" placeholder=\"https://open.bigmodel.cn/api/paas/v4\" /></label>\n    <label class=\"f\"><span>模型名称</span><input id=\"s_model\" placeholder=\"glm-5.3-flash\" /></label>\n    <label class=\"f\"><span>模型 API Key（留空不修改）</span><input id=\"s_llm\" type=\"password\" placeholder=\"智谱开放平台 Key\" /></label>\n    <div id=\"setMsg\"></div>\n    <div class=\"note\">悬浮提示：平台 Key 用于下单接口，模型 Key 用于对话。两个都要填，助手才能干活。</div>\n    <div class=\"foot\">\n      <button class=\"btn\" onclick=\"closeModal()\">取消</button>\n      <button class=\"btn\" id=\"btnTest\">测试</button>\n      <button class=\"btn primary\" id=\"btnSave\">保存</button>\n    </div>\n  </div>\n</div>\n\n<script>\nconst $ = (id) => document.getElementById(id);\nlet CFG = {uid:\"\", has_key:false, has_llm_key:false, model:\"glm-5.3-flash\", llm_base:\"https://open.bigmodel.cn/api/paas/v4\"};\nlet MSGS = [];          // 发给后端的原始消息\nlet BUSY = false;\nlet PENDING = null;\nlet NEED_TOKEN = false;\nconst IS_FILE = location.protocol === \"file:\";\n\n/* 口令验证成功后服务端会下发 Cookie，这里把地址栏里的 ?t= 抹掉，避免口令留在历史记录里。\n   不能用服务端 3xx 跳转——阿里云函数计算的默认域名禁止外部重定向。 */\nif (location.search) {\n  try { history.replaceState(null, \"\", location.pathname); } catch (e) {}\n}\n\nconst esc = (s) => String(s ?? \"\").replace(/[&<>\"]/g, c => ({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\"}[c]));\n\nfunction showFileHint(){\n  if ($(\"fileHint\")) return;\n  const d = document.createElement(\"div\");\n  d.id = \"fileHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.innerHTML = \"<b>你现在打开的是文件，不是网址</b><br>\"\n    + \"手机上跑不了服务，保存和下单都会失败。<br><br>\"\n    + \"正确做法：在<b>电脑</b>上双击启动脚本，手机连<b>同一个 WiFi</b>，\"\n    + \"然后在手机浏览器里输入启动窗口打印的「手机访问」地址（形如 <b>http://192.168.x.x:8765/?t=…</b>）。\";\n  $(\"inner\").prepend(d);\n}\n\nfunction showTokenHint(){\n  if ($(\"tokenHint\")) return;\n  const bad = sessionStorage.getItem(\"tkTried\") === \"1\";\n  sessionStorage.removeItem(\"tkTried\");\n  const d = document.createElement(\"div\");\n  d.id = \"tokenHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.style.boxSizing = \"border-box\";\n  d.style.minWidth = \"0\";\n  d.style.overflow = \"hidden\";\n  d.innerHTML = (bad ? \"<b>口令不对</b><br>再试一次，注意区分大小写。\" : \"<b>这台设备还没有访问权限</b><br>输入访问口令即可进入，一次输入记住 30 天。\")\n    + '<div style=\"margin-top:10px\">'\n    + '<input id=\"tkIn\" placeholder=\"访问口令\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" style=\"display:block;width:100%;box-sizing:border-box;padding:10px 11px;border:1px solid #ffd2d2;border-radius:8px;font-size:14px;background:#fff;color:#b13232;outline:none\" />'\n    + '<button id=\"tkGo\" style=\"display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:10px 16px;border:0;border-radius:8px;background:#e04a4a;color:#fff;font-size:14px;font-weight:600\">进入</button>'\n    + \"</div>\";\n  $(\"inner\").prepend(d);\n  const go = () => {\n    const v = ($(\"tkIn\").value || \"\").trim();\n    if (!v) return;\n    sessionStorage.setItem(\"tkTried\", \"1\");\n    location.replace(\"/?t=\" + encodeURIComponent(v));\n  };\n  $(\"tkGo\").onclick = go;\n  $(\"tkIn\").addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\") go(); });\n  setTimeout(() => { try { $(\"tkIn\").focus(); } catch (e) {} }, 100);\n}\n\nasync function loadCfg(){\n  if (IS_FILE){ showFileHint(); return; }\n  try{\n    const r = await fetch(\"/api/config\", {cache:\"no-store\"});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); return; }\n    CFG = await r.json();\n    NEED_TOKEN = false;\n    const h = $(\"tokenHint\"); if (h) h.remove();\n  }catch(e){}\n  const ok = CFG.has_key && CFG.has_llm_key;\n  const p = $(\"pill\");\n  if (ok){ p.className=\"pill on\"; p.innerHTML=\"<i></i>\"+esc(CFG.model); }\n  else { p.className=\"pill off\"; p.innerHTML=\"<i></i>待配置\"; }\n}\nloadCfg();\n\n/* ---------- 渲染 ---------- */\nfunction addUser(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row me\";\n  el.innerHTML = `<div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addBot(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\";\n  el.innerHTML = `<span class=\"avatar\"></span><div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addStep(label, ok, body){\n  const el = document.createElement(\"div\");\n  el.className = \"step\";\n  const json = typeof body === \"string\" ? body : JSON.stringify(body, null, 2);\n  el.innerHTML = `<details><summary><span class=\"dot ${ok?\"\":\"bad\"}\"></span>调用 <b>${esc(label)}</b> · ${ok?\"成功\":\"失败\"}</summary>\n    <pre>${esc(json ?? \"\")}</pre></details>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n}\nfunction addTyping(){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\"; el.id = \"typing\";\n  el.innerHTML = `<span class=\"avatar\"></span><div class=\"bubble\" style=\"color:#9aabc0\">正在处理…</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction scrollDown(){ const c=$(\"chat\"); c.scrollTop = c.scrollHeight; }\n\nfunction renderPending(p){\n  clearPending();\n  PENDING = p;\n  const keys = {username:\"账号\", password:\"密码\", classid:\"课程ID\", shuliang:\"数量\", beizhu:\"备注\", id:\"订单ID\", oid:\"订单ID\", pwd:\"新密码\", ids:\"订单ID列表\"};\n  const rows = Object.entries(p.args || {}).filter(([k,v])=>v!==\"\"&&v!=null).map(([k,v]) =>\n    `<div class=\"kv\"><span>${esc(keys[k]||k)}</span><b>${esc(v)}</b></div>`).join(\"\") || `<div class=\"kv\"><span>参数</span><b>无</b></div>`;\n  const el = document.createElement(\"div\");\n  el.className = \"pending\"; el.id = \"pending\";\n  el.innerHTML = `<h4>需要你确认：${esc(p.label)}</h4>\n    <div class=\"desc\">确认后立即提交，可能产生费用或改变订单状态。</div>\n    ${rows}\n    <div class=\"acts\">\n      <button class=\"btn\" id=\"pNo\">取消</button>\n      <button class=\"btn danger\" id=\"pYes\">确认执行</button>\n    </div>`;\n  $(\"inner\").appendChild(el);\n  $(\"pNo\").onclick = () => confirmAction(false);\n  $(\"pYes\").onclick = () => confirmAction(true);\n  scrollDown();\n}\nfunction clearPending(){\n  const el = $(\"pending\");\n  if (el) el.remove();\n  PENDING = null;\n}\n\n/* ---------- 交互 ---------- */\n/* 历史太长会让每次请求的 token 暴涨，按 user 边界裁掉最早的部分。\n   必须从 user 开始切，否则会留下没有归属的 tool 回执。 */\nfunction trimMsgs(){\n  const MAX = 40;\n  if (MSGS.length <= MAX) return;\n  let start = MSGS.length - MAX;\n  while (start < MSGS.length && MSGS[start].role !== \"user\") start++;\n  MSGS = MSGS.slice(start);\n}\n\nasync function callApi(url, body, ms){\n  const ctrl = new AbortController();\n  const timer = setTimeout(() => ctrl.abort(), ms);\n  try{\n    const r = await fetch(url, {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify(body), signal: ctrl.signal});\n    if (r.status === 401){\n      NEED_TOKEN = true; showTokenHint();\n      throw new Error(\"缺少访问口令\");\n    }\n    return await r.json();\n  } finally { clearTimeout(timer); }\n}\n\nasync function send(text){\n  if (BUSY || !text.trim()) return;\n  if (IS_FILE){\n    addBot(\"这是本地文件，没有服务可以连，发不出去。请按顶部红框里的方式，用网址打开。\");\n    return;\n  }\n  // 有未处理的确认卡时继续发消息，会让历史里出现「有 tool_call 但无回执」的残缺序列，\n  // 模型侧直接 400，且卡片会变成点不动的僵尸。\n  if (PENDING){\n    addBot(\"上面还有一张操作确认卡没处理，先点「确认执行」或「取消」，再来跟我说话。\");\n    return;\n  }\n  if (tryQuickParse(text)) return;\n  const w = $(\"welcome\"); if (w) w.remove();\n  BUSY = true; $(\"send\").disabled = true;\n\n  addUser(text);\n  MSGS.push({role:\"user\", content:text});\n  trimMsgs();\n  $(\"input\").value = \"\"; autoGrow();\n\n  const typing = addTyping();\n  try{\n    // 工具调用可能连续跑几轮，给 150 秒；超时明确告知，而不是让用户干等\n    const j = await callApi(\"/api/chat\", {messages: MSGS}, 150000);\n    typing.remove();\n    if (!j.ok){ MSGS.pop(); addBot(j.error || \"出错了\"); return; }\n    MSGS = j.messages;\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"我连着查了好几步还没得出结论。把需求说得再具体一点，或者拆成两步问，比如先问「有哪些课」再问「下单」。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    MSGS.pop();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"模型那边太久没回（超过 150 秒），已中断。稍后重试，或者把问题拆小一点。\");\n    else addBot(\"请求失败：\" + e.message);\n  } finally {\n    BUSY = false; $(\"send\").disabled = false;\n    loadCfg();\n  }\n}\n\nasync function confirmAction(approve){\n  if (!PENDING || BUSY) return;\n  const p = PENDING;\n  BUSY = true;\n  document.querySelectorAll(\"#pending .btn\").forEach(b => b.disabled = true);\n  clearPending();\n  const typing = addTyping();\n  try{\n    const j = await callApi(\"/api/chat/confirm\", {messages: MSGS, pending: p, approve}, 150000);\n    typing.remove();\n    if (!j.ok){\n      addBot((j.error || \"执行失败\") + \"\\n\\n这张卡已经作废，结果不确定。先别重复操作，用「查进度」确认一下订单状态。\");\n      return;\n    }\n    MSGS = j.messages;\n    addStep(p.label + (approve ? \"（已确认）\" : \"（已取消）\"), approve ? !!j.executed?.result?.ok : false, j.executed?.result?.body ?? j.executed?.result?.error);\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"工具调用步数到上限了。换个说法或拆成两步再问。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"确认请求超时（150 秒）。下单接口可能已经执行，先别重复点，用「查进度」核对订单状态。\");\n    else addBot(\"执行结果未知（网络或服务异常）：\" + e.message + \"\\n\\n先别重复点，用「查进度」确认订单状态。\");\n  } finally {\n    BUSY = false;\n    loadCfg();\n  }\n}\n\n$(\"send\").onclick = () => send($(\"input\").value);\n$(\"input\").addEventListener(\"keydown\", e => {\n  // 中文输入法选词时按 Enter 也会触发 keydown，不加这两个判断会误发半截拼音\n  if (e.key === \"Enter\" && !e.shiftKey && !e.isComposing && e.keyCode !== 229){\n    e.preventDefault(); send($(\"input\").value);\n  }\n});\nfunction autoGrow(){\n  const t = $(\"input\"); t.style.height = \"auto\";\n  t.style.height = Math.min(t.scrollHeight, 130) + \"px\";\n}\n$(\"input\").addEventListener(\"input\", autoGrow);\n\n/* 输入框长高时同步底部留白，否则会盖住最后一条消息 */\nconst composerEl = document.querySelector(\".composer\");\nfunction syncPad(){\n  $(\"chat\").style.paddingBottom = (composerEl.offsetHeight + 20) + \"px\";\n}\nif (window.ResizeObserver) new ResizeObserver(syncPad).observe(composerEl);\nwindow.addEventListener(\"resize\", syncPad);\ndocument.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => { $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus(); });\n\n/* 历史一旦被弄脏（例如某次响应残缺），后面怎么问都会 400，必须能一键重开 */\nconst WELCOME_HTML = \"\";\nfunction bindQuick(){\n  document.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => {\n    $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus();\n  });\n}\nfunction resetChat(){\n  MSGS = []; PENDING = null;\n  var qr = $(\"qRow\"), card = $(\"quick\");\n  $(\"inner\").innerHTML = WELCOME_HTML;\n  if (qr){ try{ $(\"chat\").insertBefore(qr, $(\"inner\")); }catch(e){} }\n  if (card) card.open = false;\n  var sum = $(\"qSum\"); if (sum) sum.textContent = \"点开填账号密码，查项目、选课程\";\n  bindQuick();\n  $(\"input\").value = \"\"; autoGrow(); $(\"input\").focus();\n  loadCfg();\n}\n$(\"btnReset\").onclick = resetChat;\n\n/* ---------- 设置 ---------- */\nfunction openModal(){\n  $(\"s_uid\").value = CFG.uid || \"\";\n  $(\"s_key\").value = \"\"; $(\"s_llm\").value = \"\";\n  $(\"s_base\").value = CFG.llm_base || \"https://open.bigmodel.cn/api/paas/v4\";\n  $(\"s_model\").value = CFG.model || \"glm-5.3-flash\";\n  $(\"setMsg\").innerHTML = CFG.readonly\n    ? `<div class=\"note\" style=\"margin-top:12px\">这个部署的配置写在服务器环境变量里（UID / KEY / LLM_KEY），页面上改不了。要改请到 Cloudflare 后台的 Variables，保存后重新部署。</div>`\n    : \"\";\n  $(\"modal\").classList.add(\"open\");\n}\nfunction closeModal(){ $(\"modal\").classList.remove(\"open\"); }\n$(\"btnSet\").onclick = openModal;\n\nasync function saveCfg(silent){\n  if (IS_FILE){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\"><b>这是本地文件，没有服务，存不了。</b><br>手机上请用电脑启动后打印的「手机访问」地址打开，电脑上请用 http://127.0.0.1:8765。</div>`;\n    return false;\n  }\n  if (CFG.readonly){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这个部署的配置写在服务器环境变量里，页面上改不了。到 Cloudflare 后台的 Variables 里改 UID / KEY / LLM_KEY，保存后重新部署。</div>`;\n    return false;\n  }\n  const payload = {uid:$(\"s_uid\").value.trim(), key:$(\"s_key\").value.trim(),\n    llm_base:$(\"s_base\").value.trim(), model:$(\"s_model\").value.trim(), llm_key:$(\"s_llm\").value.trim()};\n  let r;\n  try{\n    r = await fetch(\"/api/config\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body: JSON.stringify(payload)});\n  }catch(e){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">连不上服务：${esc(e.message)}<br>确认电脑上的启动窗口还开着，并且手机和电脑连的是同一个 WiFi。</div>`;\n    return false;\n  }\n  if (r.status === 401){\n    NEED_TOKEN = true; showTokenHint();\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这台设备没有访问口令，保存不了。请用带 <b>?t=…</b> 的完整链接打开一次。</div>`;\n    return false;\n  }\n  if (!r.ok){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存失败（HTTP ${r.status}），请确认服务还在运行。</div>`;\n    return false;\n  }\n  try{ CFG = await r.json(); }\n  catch(e){ $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存返回内容异常，请检查服务日志。</div>`; return false; }\n  $(\"setMsg\").innerHTML = `<div class=\"note\" style=\"margin-top:12px\">已保存</div>`;\n  loadCfg();\n  if (!silent) setTimeout(closeModal, 600);\n  return true;\n}\n$(\"btnSave\").onclick = () => saveCfg(false);\n$(\"btnTest\").onclick = async () => {\n  if (!(await saveCfg(true))) return;\n  const box = $(\"setMsg\");\n  box.innerHTML = `<div class=\"note\" style=\"margin-top:12px\">正在测试…</div>`;\n  try{\n    const r = await fetch(\"/api/chat\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify({messages:[{role:\"user\", content:\"查一下余额\"}]})});\n    const j = await r.json();\n    if (!j.ok){ box.innerHTML = `<div class=\"errbox\">${esc(j.error)}</div>`; return; }\n    const last = [...(j.messages||[])].reverse().find(m => m.role === \"assistant\" && m.content);\n    box.innerHTML = `<div class=\"note\" style=\"margin-top:12px;color:#0a6e4f;background:#f2fdf8;border-color:#bfe8d6\">\n      连接成功。助手回复：${esc((last && last.content) || \"（无内容）\")}</div>`;\n  }catch(e){ box.innerHTML = `<div class=\"errbox\">${esc(e.message)}</div>`; }\n};\n$(\"modal\").addEventListener(\"click\", e => { if (e.target === $(\"modal\")) closeModal(); });\nautoGrow();\nsyncPad();\n\n/* ================= 文字识别下单 / 批量刷课 ================= */\n\nvar PLAT_ALIAS = [\n  [\"学习通\",\"学习通\"],[\"超星\",\"学习通\"],[\"chaoxing\",\"学习通\"],\n  [\"智慧树\",\"智慧树\"],[\"知到\",\"智慧树\"],[\"zhihuishu\",\"智慧树\"],\n  [\"国开\",\"国开\"],[\"国家开放大学\",\"国开\"],\n  [\"青书\",\"青书\"],[\"雨课堂\",\"雨课堂\"],[\"职教云\",\"职教云\"],\n  [\"智慧职教\",\"智慧职教\"],[\"学小易\",\"学小易\"],[\"钉钉\",\"钉钉\"]\n];\n\nfunction detectPlat(t){\n  var s = String(t||\"\").toLowerCase();\n  for (var i=0;i<PLAT_ALIAS.length;i++){\n    if (s.indexOf(String(PLAT_ALIAS[i][0]).toLowerCase()) >= 0) return PLAT_ALIAS[i][1];\n  }\n  return \"\";\n}\n\n/* 解析一行：账号 / 密码 / 平台 / 课程 */\nfunction parseOneOrder(line){\n  var t = String(line||\"\").trim();\n  if (!t) return null;\n  var account = \"\", password = \"\", m;\n\n  m = t.match(/(?:账号|帐号|用户名|学号|手机号|username|user)\\s*[:：=]?\\s*([A-Za-z0-9_.@\\-]{4,40})/i);\n  if (m) account = m[1];\n  if (!account){\n    m = t.match(/(?:^|[^0-9])(1[3-9][0-9]{9})(?![0-9])/);\n    if (m) account = m[1];\n  }\n\n  m = t.match(/(?:密码|口令|password|passwd|pass|pwd)\\s*[:：=]?\\s*([^\\s，,。；;、]{4,60})/i);\n  if (m) password = m[1];\n  if (!password){\n    var parts = t.split(/[\\s,，]+/).filter(Boolean);\n    for (var i=1;i<parts.length;i++){\n      var p = parts[i];\n      if (p === account) continue;\n      if (/^[A-Za-z0-9_.@\\-]{4,40}$/.test(p) && /[A-Za-z]/.test(p) && /[0-9]/.test(p)){ password = p; break; }\n    }\n  }\n  if (!account || !password) return null;\n\n  var platform = detectPlat(t);\n  var rest = t;\n  rest = rest.split(account).join(\" \");\n  rest = rest.split(password).join(\" \");\n  rest = rest.replace(/(账号|帐号|密码|口令|用户名|学号|手机号|平台|课程|帮我|下单|刷课|刷|一下|这个|的)/g, \" \");\n  for (var j=0;j<PLAT_ALIAS.length;j++) rest = rest.split(PLAT_ALIAS[j][0]).join(\" \");\n  rest = rest.replace(/[：:，,。；;、=【】\\[\\]（）()<>《》\"'`|]/g, \" \").replace(/\\s+/g, \" \").trim();\n  /* 去掉句首残留的连接词：「用 形势与政策」→「形势与政策」 */\n  rest = rest.replace(/^(?:用|把|给|帮我|帮忙|刷)\\s*/, \"\").trim();\n\n  return { account: account, password: password, platform: platform, course: rest.slice(0, 30) };\n}\n\n/* 解析整段文字，可能得到多个任务 */\nfunction parseOrderText(text){\n  var raw = String(text||\"\");\n  var lines = raw.split(/\\n+/).map(function(s){ return s.trim(); }).filter(Boolean);\n  var out = [];\n  lines.forEach(function(ln){\n    var tagCount = (ln.match(/(账号|帐号|手机号|用户名)/g) || []).length;\n    if (tagCount >= 2){\n      var segs = ln.split(/(?=(?:账号|帐号|手机号|用户名)\\s*[:：])/).map(function(s){ return s.trim(); }).filter(Boolean);\n      segs.forEach(function(sg){ var r = parseOneOrder(sg); if (r) out.push(r); });\n    } else {\n      var r = parseOneOrder(ln);\n      if (r) out.push(r);\n    }\n  });\n  if (!out.length){ var one = parseOneOrder(raw); if (one) out.push(one); }\n  var seen = {};\n  return out.filter(function(o){\n    var k = o.account + \"|\" + o.course;\n    if (seen[k]) return false;\n    seen[k] = 1;\n    return true;\n  });\n}\n\n/* 在 send() 里拦截：识别成功就不再走模型 */\nfunction tryQuickParse(text){\n  var items = [];\n  try{ items = parseOrderText(text); }catch(e){ return false; }\n  if (!items.length) return false;\n  var w = $(\"welcome\"); if (w) w.remove();\n  addUser(text);\n  $(\"input\").value = \"\"; autoGrow();\n  if (items.length >= 2) openBatchSheet(items);\n  else openOrderSheet(items[0]);\n  return true;\n}\n\n/* 单个账号：把识别到的信息直接填进快速下单卡片，卡片在对话流里展开 */\nfunction openOrderSheet(p){\n  var card = $(\"quick\"), row = $(\"qRow\"), inner = $(\"inner\");\n  $(\"qPlat\").value = p.platform || \"\";\n  $(\"qUser\").value = p.account || \"\";\n  $(\"qPass\").value = p.password || \"\";\n  $(\"qCourse\").value = p.course || \"\";\n\n  /* 把卡片挪到刚发出的那条消息下面，像一条新的对话 */\n  if (card && row && inner && row.parentNode !== inner) inner.appendChild(row);\n  if (card) card.open = true;\n\n  var bits = [];\n  if (p.platform) bits.push(p.platform);\n  if (p.account) bits.push(p.account);\n  if (p.course) bits.push(p.course);\n  var sum = $(\"qSum\");\n  if (sum) sum.textContent = (bits.join(\" · \") || \"信息已填好\") + \" · 可改\";\n\n  if (card){\n    try{\n      card.classList.remove(\"flash\");\n      void card.offsetWidth;\n      card.classList.add(\"flash\");\n    }catch(e){}\n    setTimeout(function(){ try{ card.scrollIntoView({behavior:\"smooth\", block:\"start\"}); }catch(e){} }, 60);\n  }\n  qCompact(false);\n  /* 只查项目列表，不扣费；查出来直接让用户点「查课程 / 下单」 */\n  if (p.platform) setTimeout(function(){ try{ quickQuery(); }catch(e){} }, 320);\n  else setTimeout(function(){ try{ $(\"qPlat\").focus(); }catch(e){} }, 320);\n}\n\nfunction closeOrderSheet(){ var c = $(\"quick\"); if (c) c.open = false; }\n\n/* 多个账号：批量面板 */\nfunction openBatchSheet(items){\n  var plat = \"\";\n  for (var i=0;i<items.length;i++){ if (items[i].platform){ plat = items[i].platform; break; } }\n\n  var old = $(\"btRow\"); if (old) old.parentNode.removeChild(old);\n  var w = $(\"welcome\"); if (w) w.remove();\n\n  var row = document.createElement(\"div\");\n  row.className = \"row bot qrow\"; row.id = \"btRow\";\n  row.innerHTML = '<span class=\"avatar\"></span>'\n    + '<div class=\"qcard\">'\n    +   '<div class=\"qcard-h\"><b>批量刷课</b><span id=\"btTip\">正在读取项目…</span></div>'\n    +   '<div class=\"qbody\">'\n    +     '<label class=\"lg\">用哪个项目<select id=\"btProj\"></select></label>'\n    +     '<div class=\"batch-list\" id=\"btList\"></div>'\n    +     '<div class=\"qmsg\" id=\"btSum\"></div>'\n    +     '<button class=\"btn primary\" id=\"btGo\" disabled>开始执行</button>'\n    +   '</div>'\n    + '</div>';\n  $(\"inner\").appendChild(row);\n\n  $(\"btTip\").textContent = items.length + \" 个账号 · \" + plat + \" · 正在读取项目…\";\n  $(\"btSum\").textContent = \"\";\n  $(\"btGo\").disabled = true;\n  $(\"btProj\").innerHTML = \"\";\n  $(\"btList\").innerHTML = items.map(function(o, i){\n    return '<div class=\"bt-row\" data-bt=\"' + i + '\">'\n      + '<span class=\"bt-a\">' + esc(o.account) + '</span>'\n      + '<span class=\"bt-c\">' + esc(o.course || \"未指定课程\") + '</span>'\n      + '<span class=\"bt-s\">待处理</span></div>';\n  }).join(\"\");\n  try{ row.scrollIntoView({behavior:\"smooth\", block:\"start\"}); }catch(e){}\n\n  if (!plat){\n    $(\"btTip\").textContent = items.length + \" 个账号 · 没认出平台\";\n    $(\"btSum\").textContent = \"每行末尾带上平台名（例如「学习通」）再发一次，我就能直接排单。\";\n    return;\n  }\n\n  fetch(\"/api/classes\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body:JSON.stringify({platform:plat})})\n    .then(function(r){ return r.json(); })\n    .then(function(j){\n      var groups = [];\n      if (j && j.ok && j.groups){\n        j.groups.forEach(function(g){\n          (g.options || []).forEach(function(o){\n            var plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim() || o.name;\n            groups.push({ cid:o.cid, name:plain, price:o.price, kind:g.kind_name, channel:o.channel || \"\" });\n          });\n        });\n      }\n      if (!groups.length){\n        $(\"btTip\").textContent = \"没查到「\" + plat + \"」的项目。把平台名写清楚一点（例如「学习通」）再发一次。\";\n        return;\n      }\n      var sel = $(\"btProj\");\n      sel.innerHTML = groups.map(function(g, i){\n        return '<option value=\"' + i + '\">' + esc(g.name) + ' · ¥' + esc(g.price) + ' · ' + esc(g.kind) + '</option>';\n      }).join(\"\");\n\n      var def = 0;\n      for (var k=0;k<groups.length;k++){ if (/全包/.test(groups[k].name)) { def = k; break; } }\n      sel.value = String(def);\n\n      var refresh = function(){\n        var g = groups[Number(sel.value) || 0];\n        var total = (Number(g.price || 0) * items.length).toFixed(2);\n        $(\"btSum\").textContent = \"共 \" + items.length + \" 单，预计 ¥\" + total + \"。点开始后逐个账号查课并提交。\";\n      };\n      refresh();\n      sel.onchange = refresh;\n\n      $(\"btTip\").textContent = items.length + \" 个账号 · \" + plat + \" · 选好项目再开始\";\n      $(\"btGo\").disabled = false;\n      $(\"btGo\").onclick = function(){\n        var g = groups[Number(sel.value) || 0];\n        runBatch(items, g);\n      };\n    })\n    .catch(function(e){\n      $(\"btTip\").textContent = \"读项目失败：\" + (e && e.message ? e.message : \"网络异常\");\n    });\n}\n\nfunction closeBatchSheet(){\n  if (BATCH_RUNNING){ $(\"btSum\").textContent = \"正在执行，跑完再收起。\"; return; }\n  var r = $(\"btRow\"); if (r && r.parentNode) r.parentNode.removeChild(r);\n}\n\nvar BATCH_RUNNING = false;\n\n/* 课程名模糊匹配：用户写「马克思主义」，库里是「马克思主义基本原理」 */\nfunction matchCourse(courses, kw){\n  var k = String(kw || \"\").toLowerCase().replace(/\\s/g, \"\");\n  var alive = courses.filter(function(c){ return !c.ordered; });\n  if (!k) return alive.length === 1 ? alive[0] : null;\n  var hit = null;\n  for (var i=0;i<courses.length;i++){\n    var n = String(courses[i].name || \"\").toLowerCase().replace(/\\s/g, \"\");\n    if (n.indexOf(k) >= 0){ hit = courses[i]; break; }\n  }\n  if (hit) return hit;\n  var k2 = k.replace(/[课程]$/, \"\");\n  if (k2 && k2 !== k){\n    for (var j=0;j<courses.length;j++){\n      var n2 = String(courses[j].name || \"\").toLowerCase().replace(/\\s/g, \"\");\n      if (n2.indexOf(k2) >= 0) return courses[j];\n    }\n  }\n  return null;\n}\n\n/* 批量执行：一个一个来，失败不影响后面的 */\nfunction runBatch(items, proj){\n  var btn = $(\"btGo\");\n  BATCH_RUNNING = true;\n  if (btn) btn.disabled = true;\n  var tk = \"\";\n  try{ tk = localStorage.getItem(\"pt_token\") || \"\"; }catch(e){}\n  var ok = 0, bad = 0, skip = 0, stop = false;\n\n  var setCell = function(i, text, cls){\n    var cell = document.querySelector('[data-bt=\"' + i + '\"] .bt-s');\n    if (!cell) return;\n    cell.textContent = text;\n    cell.className = \"bt-s\" + (cls ? \" \" + cls : \"\");\n  };\n\n  var step = function(i){\n    if (i >= items.length || stop){\n      BATCH_RUNNING = false;\n      $(\"btSum\").textContent = \"完成：成功 \" + ok + \" 个，失败 \" + bad + \" 个\" + (skip ? \"，跳过 \" + skip + \" 个\" : \"\") + \"。\"\n        + (stop ? \"\" : \"已结束，防止重复下单，这个按钮不再可用；要重跑就关掉面板重新发一次。\");\n      if (btn){ btn.disabled = true; btn.textContent = stop ? \"已中止\" : \"已完成\"; }\n      return;\n    }\n    var it = items[i];\n    setCell(i, \"查课程…\");\n    fetch(\"/api/qcourse\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify({platform: proj.cid, account: it.account, password: it.password, school: \"\", pt_token: tk})})\n      .then(function(r){ return r.json(); })\n      .then(function(j){\n        if (j && (j.need_login || j.no_token)){\n          stop = true;\n          BATCH_RUNNING = false;\n          setCell(i, \"需要登录平台\", \"bad\");\n          $(\"btSum\").textContent = \"平台登录态失效。先关掉这个框，用单个账号点一次「查课程」完成登录（要填验证码），再回来批量。\";\n          if (btn) btn.disabled = false;\n          return;\n        }\n        if (!j || !j.ok || !j.courses || !j.courses.length){\n          bad++; setCell(i, \"查不到课程\", \"bad\"); setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        var hit = matchCourse(j.courses, it.course);\n        if (!hit){\n          bad++; setCell(i, \"没匹配到「\" + (it.course || \"?\") + \"」\", \"bad\");\n          setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        if (hit.ordered){\n          skip++; setCell(i, \"已下过，跳过\", \"bad\");\n          setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        setCell(i, \"提交中…\");\n        return fetch(\"/api/qorder\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n          body: JSON.stringify({platform: proj.cid, account: it.account, password: it.password,\n            courses:[{id: hit.id, name: hit.name}], pt_token: tk})})\n          .then(function(r2){ return r2.json(); })\n          .then(function(j2){\n            var d = (j2 && j2.ok && j2.body && j2.body.data) || {};\n            if (j2 && j2.ok && !d.failCount){\n              ok++; rememberCourse(hit.name);\n              setCell(i, \"已提交 · \" + String(hit.name).slice(0, 10), \"ok\");\n            } else {\n              bad++;\n              var why = (d.failMessages && d.failMessages[0]) || (j2 && j2.error) || \"提交失败\";\n              setCell(i, String(why).slice(0, 18), \"bad\");\n            }\n            setTimeout(function(){ step(i + 1); }, 700);\n          });\n      })\n      .catch(function(e){\n        bad++; setCell(i, \"网络错误\", \"bad\");\n        setTimeout(function(){ step(i + 1); }, 600);\n      });\n  };\n  step(0);\n}\n\n/* ---------- 快速下单：不经模型，直接查库下单 ---------- */\nfunction qmsg(t, bad){ $(\"qOut\").innerHTML = `<div class=\"qmsg ${bad?\"bad\":\"\"}\">${esc(t)}</div>`; }\nasync function quickQuery(){\n  const plat = $(\"qPlat\").value.trim();\n  if (!plat){ $(\"qPlat\").focus(); qmsg(\"先点一个平台，或者直接输入平台名。\", true); return; }\n  try{ localStorage.setItem(\"kiss_plat\", plat); localStorage.setItem(\"kiss_user\", $(\"qUser\").value.trim()); }catch(e){}\n  $(\"qGo\").disabled = true;\n  qmsg(\"正在查这个平台有哪些项目…\");\n  try{\n    const r = await fetch(\"/api/classes\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({platform:plat})});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); qmsg(\"需要访问口令\", true); return; }\n    const j = await r.json();\n    if (!j.ok){ qmsg(j.error || \"查询失败\", true); return; }\n    const out = $(\"qOut\");\n    if (j.platforms && !j.groups){\n      qmsg(`没找到「${plat}」的项目，换个说法试试，或者点下面这些：`);\n      const box = document.createElement(\"div\");\n      box.className = \"qp\";\n      (j.platforms || []).slice(0, 8).forEach(p => {\n        const b = document.createElement(\"button\");\n        b.textContent = p.platform;\n        b.onclick = () => { $(\"qPlat\").value = p.platform; quickQuery(); };\n        box.appendChild(b);\n      });\n      out.appendChild(box);\n      return;\n    }\n    if (!j.groups || !j.groups.length){ qCompact(false); qmsg(\"这个平台暂时没有可下单的项目。\", true); return; }\n    out.innerHTML = \"\";\n    qCompact(true);\n    const head = document.createElement(\"div\");\n    head.className = \"qmsg\";\n    head.textContent = \"选一个项目：点「查课程」勾课，或直接「下单」。\";\n    out.appendChild(head);\n    let n = 0;\n    j.groups.forEach(g => {\n      g.options.forEach(o => {\n        n++;\n        const row = document.createElement(\"div\");\n        row.className = \"qopt\";\n        const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n        row.innerHTML = `<div class=\"qi\"><b>${esc(plain || o.name || \"项目\")}</b><em><i class=\"pr\">¥${esc(o.price)}</i> · ${esc(g.kind_name)}${o.channel ? \" · \" + esc(o.channel) : \"\"}</em></div>`;\n        const bq = document.createElement(\"button\");\n        bq.className = \"sub\";\n        bq.textContent = \"查课程\";\n        bq.onclick = () => queryCourses(o, g.kind_name);\n        const btn = document.createElement(\"button\");\n        btn.textContent = \"下单\";\n        btn.onclick = () => quickOrder(o, g.kind_name);\n        row.appendChild(bq);\n        row.appendChild(btn);\n        out.appendChild(row);\n      });\n    });\n    const tip = document.createElement(\"div\");\n    tip.className = \"qmsg\";\n    tip.textContent = \"共 \" + n + \" 个项目，价格是单价。\";\n    out.appendChild(tip);\n  }catch(e){ qmsg(\"连不上服务：\" + e.message, true); }\n  finally { $(\"qGo\").disabled = false; }\n}\n/* 常用平台点一下就行，省得每次手打「学习通」 */\nvar PLAT_LIST = [\"学习通\",\"智慧树\",\"国开\",\"继教\",\"青书\"];\nfunction renderPlats(){\n  var box = $(\"qPlats\"); if (!box) return;\n  var cur = $(\"qPlat\").value.trim();\n  box.innerHTML = \"\";\n  PLAT_LIST.forEach(function(p){\n    var b = document.createElement(\"button\");\n    b.type = \"button\";\n    b.textContent = p;\n    if (cur === p) b.className = \"on\";\n    b.onclick = function(){\n      $(\"qPlat\").value = p;\n      renderPlats();\n      try{ $(\"qUser\").focus(); }catch(e){}\n    };\n    box.appendChild(b);\n  });\n}\nfunction initQuickCard(){\n  var card = $(\"quick\");\n  var open = true;\n  try{ open = localStorage.getItem(\"kiss_qopen\") !== \"0\"; }catch(e){}\n  if (card) card.open = open;\n  if (card) card.addEventListener(\"toggle\", function(){\n    try{ localStorage.setItem(\"kiss_qopen\", card.open ? \"1\" : \"0\"); }catch(e){}\n  });\n  try{\n    var lp = localStorage.getItem(\"kiss_plat\") || \"\", lu = localStorage.getItem(\"kiss_user\") || \"\";\n    if (lp && !$(\"qPlat\").value) $(\"qPlat\").value = lp;\n    if (lu && !$(\"qUser\").value) $(\"qUser\").value = lu;\n  }catch(e){}\n  renderPlats();\n  var pl = $(\"qPlat\");\n  if (pl) pl.addEventListener(\"input\", renderPlats);\n}\ninitQuickCard();\n\n/* 查完项目后把表单收成一行，卡片保持一屏内；点「改信息」再展开 */\nfunction qCompact(on){\n  var f = $(\"qForm\"), b = $(\"qBar\"), sum = $(\"qSum\");\n  if (!f || !b) return;\n  if (on){\n    var bits = [];\n    [\"qPlat\",\"qUser\",\"qCourse\"].forEach(function(id){\n      var v = $(id) && $(id).value.trim();\n      if (v) bits.push(v);\n    });\n    var t = $(\"qBarTxt\"); if (t) t.textContent = bits.join(\" · \") || \"信息已填好\";\n    if (sum) sum.textContent = \"已填入，可改\";\n    f.style.display = \"none\"; b.style.display = \"flex\";\n  } else {\n    f.style.display = \"\"; b.style.display = \"none\";\n  }\n}\n\n/* 查课程失败时按原因给具体提示，别把平台原话直接丢给用户 */\nfunction qcErrTip(j){\n  const b = j.body || {};\n  const dm = b.data || {};\n  const raw = String(b.msg || dm.msg || j.error || \"\").trim();\n  if (/密码错误|账号冻结|账号或密码|密码不正确|登录失败/.test(raw)) {\n    return \"平台账号登录失败：\" + raw + \"。请核对这个平台的账号和密码，密码结尾不要带英文句点。\";\n  }\n  if (/验证码/.test(raw)) return \"验证码不对或已过期，换一张再试。\";\n  if (/冻结|封禁|异常/.test(raw)) return \"账号被平台判定异常：\" + raw + \"。先在这个平台的 App 里登录一次，确认账号正常。\";\n  if (/不支持|渠道/.test(raw)) return \"这个项目不支持查课程：\" + raw + \"。可以换个项目，或直接按课程名提交。\";\n  if (/发生错误/.test(raw)) return \"这个项目查不到课程（平台返回：发生错误）。可能是该项目不支持按账号查课，换个项目试试。\";\n  if (raw) return \"查课程失败：\" + raw;\n  return \"查课程失败，平台没有返回原因。\";\n}\n\n/* 登录态失效：先在卡片里说清楚原因，用户点了才去填验证码，不打断 */\nfunction askLogin(o, kindName, user, pass, mode, j){\n  const why = String((j && (j.login_error || j.error)) || \"\").trim();\n  const out = $(\"qOut\");\n  if (!out){ renderLogin(o, kindName, user, pass, mode); return; }\n  out.innerHTML = \"\";\n  const t = document.createElement(\"div\");\n  t.className = \"qmsg bad\";\n  const plain = why && why !== \"还没登录平台后台\" && why !== \"登录已失效，需要重新登录平台\";\n  t.textContent = plain\n    ? \"刷课平台登录失败：\" + why + \"。核对平台账号密码后重试，或点下面手动登录。\"\n    : \"刷课平台登录态已过期，需要补一次验证码。\";\n  const b = document.createElement(\"button\");\n  b.className = \"btn\";\n  b.style.marginTop = \"8px\";\n  b.textContent = \"填验证码登录\";\n  b.onclick = () => renderLogin(o, kindName, user, pass, mode);\n  out.appendChild(t);\n  out.appendChild(b);\n}\n\n/* 统一查课入口：成功就渲染课程勾选，需要登录就提示 */\nasync function loadCourses(o, kindName, user, pass, mode){\n  const r = await fetch(\"/api/qcourse\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n    body:JSON.stringify({platform:o.cid, account:user, password:pass, school:\"\", pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n  const j = await r.json();\n  if (j.ok && j.courses && j.courses.length){ renderPick(o, kindName, j.courses, user, pass); return \"picked\"; }\n  if (j.need_login || j.no_token){\n    try{ localStorage.removeItem(\"pt_token\"); }catch(e){}\n    askLogin(o, kindName, user, pass, mode, j);\n    return \"login\";\n  }\n  if (!j.ok){ qmsg(qcErrTip(j), true); return \"fail\"; }\n  return \"empty\";\n}\n\n/* 「查课程」：只看这个项目下有哪些课，不提交、不扣费 */\nasync function queryCourses(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){\n    $(\"qUser\").focus();\n    qmsg(\"先在上面填账号和密码（这个项目对应平台的账号），才能查它有哪些课程。\", true);\n    return;\n  }\n  qmsg(\"正在查「\" + kindName + \"」这个项目的课程…\");\n  try{ await loadCourses(o, kindName, user, pass, \"query\"); }\n  catch(e){ qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"，检查网络后重试。\", true); }\n}\n\n/* 「下单」：先查课，勾选后走平台后台批量下单；查不到再让用户决定是否按课程名提交 */\nasync function quickOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  qmsg(\"正在查你账号里的课程…\");\n  let st;\n  try{ st = await loadCourses(o, kindName, user, pass); }\n  catch(e){\n    qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"。检查网络后重试。\", true);\n    return;\n  }\n  if (st === \"picked\" || st === \"login\") return;\n  if (st === \"fail\"){\n    const again = document.createElement(\"button\");\n    again.className = \"btn\";\n    again.style.marginTop = \"8px\";\n    again.style.width = \"100%\";\n    again.textContent = \"仍按课程名提交（不查课，可能刷错课）\";\n    again.onclick = () => { again.disabled = true; legacyOrder(o, kindName); };\n    $(\"qOut\").appendChild(again);\n    return;\n  }\n  legacyOrder(o, kindName);\n}\n\n\n/* 平台后台登录浮层：账号 + 密码 + 验证码，登录后自动重试查课 */\nfunction renderLogin(o, kindName, user, pass, mode){\n  const prev = document.getElementById(\"ptSheet\");\n  if (prev) prev.remove();\n  const wrap = document.createElement(\"div\");\n  wrap.className = \"sheet\";\n  wrap.id = \"ptSheet\";\n  wrap.innerHTML = '<div class=\"sheet-box\">'\n    + '<div class=\"sheet-h\">登录平台<span id=\"ptClose\">关闭</span></div>'\n    + '<div class=\"qmsg\" id=\"ptTip\">这是刷课平台（nanduwk.com）的账号，不是学习通。填一次验证码就记住，之后不用再登。</div>'\n    + '<div id=\"ptCred\" style=\"display:none\">'\n    + '<label class=\"lg\">平台账号<input id=\"ptU\" placeholder=\"手机号 / 用户名\" autocomplete=\"off\"></label>'\n    + '<label class=\"lg\">平台密码<input id=\"ptP\" type=\"password\" placeholder=\"登录密码\"></label>'\n    + '</div>'\n    + '<div class=\"qmsg\" id=\"ptWho\" style=\"display:none\"></div>'\n    + '<label class=\"lg\">验证码<div class=\"caprow\"><input id=\"ptC\" placeholder=\"右侧 4 位字符\" autocomplete=\"off\"><img id=\"ptImg\" alt=\"验证码\" title=\"点击换一张\"></div></label>'\n    + '<div class=\"qmsg\" id=\"ptMsg\"></div><div class=\"capTip\">看不清？点图片换一张，长按可放大</div>'\n    + '<div class=\"qmsg\" id=\"ptSwitch\" style=\"display:none\"><a href=\"javascript:void 0\" id=\"ptSwitchA\">换个账号登录</a></div>'\n    + '<button class=\"btn primary\" id=\"ptGo\">登录并查询</button>'\n    + '<button class=\"btn ghost\" id=\"ptSkip\">不登录，直接下单（按课程名匹配）</button>'\n    + '</div>';\n  document.body.appendChild(wrap);\n\n  let capUuid = \"\";\n  let savedCred = false;\n  const loadCap = async () => {\n    try{\n      const r = await fetch(\"/api/ptcaptcha\");\n      const j = await r.json();\n      if (j.ok){ $(\"ptImg\").src = j.image; capUuid = j.uuid; }\n      else { $(\"ptMsg\").textContent = (j.error || \"验证码加载失败\") + \"，点这里换一张\"; $(\"ptMsg\").onclick = loadCap; }\n    }catch(e){}\n  };\n  loadCap();\n  $(\"ptImg\").onclick = loadCap;\n  fetch(\"/api/ptstatus\").then(r => r.json()).then(s => {\n    if (!s || !s.saved) return;\n    savedCred = true;\n    $(\"ptCred\").style.display = \"none\";\n    $(\"ptWho\").style.display = \"block\";\n    $(\"ptWho\").textContent = \"账号 \" + (s.account || \"云端已记住\") + \"，密码已存，只差验证码。\";\n    try{ $(\"ptTip\").textContent = \"账号密码已记住，填右边 4 位验证码就能登录。\"; }catch(e){}\n    const a = $(\"ptSwitch\");\n    if (a) a.style.display = \"inline\";\n  }).catch(() => {});\n  $(\"ptImg\").onerror = () => { $(\"ptMsg\").textContent = \"验证码没加载出来，点图片重试\"; };\n  try{\n    const su = localStorage.getItem(\"pt_u\"), sp = localStorage.getItem(\"pt_p\");\n    if (su && !$(\"ptU\").value) $(\"ptU\").value = su;\n    if (sp && !$(\"ptP\").value) $(\"ptP\").value = sp;\n    if (su) $(\"ptC\").focus();\n  }catch(e){}\n  const sw = $(\"ptSwitchA\");\n  if (sw) sw.onclick = () => {\n    savedCred = false;\n    $(\"ptCred\").style.display = \"block\";\n    $(\"ptWho\").style.display = \"none\";\n    $(\"ptSwitch\").style.display = \"none\";\n    $(\"ptU\").focus();\n  };\n  $(\"ptClose\").onclick = () => wrap.remove();\n  if (mode === \"query\"){\n    $(\"ptSkip\").style.display = \"none\";\n  } else {\n    $(\"ptSkip\").onclick = () => { wrap.remove(); legacyOrder(o, kindName); };\n  }\n  wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };\n\n  [\"ptC\",\"ptP\"].forEach(function(id){\n    var el = $(id);\n    if (el) el.addEventListener(\"keydown\", function(e){ if (e.key === \"Enter\"){ e.preventDefault(); $(\"ptGo\").click(); } });\n  });\n  $(\"ptGo\").onclick = async () => {\n    const u = $(\"ptU\").value.trim(), pw = $(\"ptP\").value, cv = $(\"ptC\").value.trim();\n    if (!savedCred && (!u || !pw)){ $(\"ptMsg\").textContent = \"账号和密码都要填\"; return; }\n    if (!cv){ $(\"ptMsg\").textContent = \"请填右边的验证码\"; return; }\n    $(\"ptGo\").disabled = true;\n    $(\"ptMsg\").textContent = \"正在登录…\";\n    try{\n      const r = await fetch(\"/api/ptlogin\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify(savedCred ? {uuid:capUuid, captcha:cv} : {username:u, password:pw, uuid:capUuid, captcha:cv})});\n      const j = await r.json();\n      if (!j.ok){\n        $(\"ptMsg\").textContent = j.error || \"登录失败\";\n        $(\"ptGo\").disabled = false;\n        loadCap();\n        return;\n      }\n      try{ if(!savedCred){ localStorage.setItem(\"pt_u\", u); localStorage.setItem(\"pt_p\", pw); } if (j.token) localStorage.setItem(\"pt_token\", j.token); }catch(e){}\n      $(\"ptMsg\").textContent = \"登录成功，正在查课程…\";\n      wrap.remove();\n      if (mode === \"query\") queryCourses(o, kindName); else quickOrder(o, kindName);\n    }catch(e){\n      $(\"ptMsg\").textContent = \"登录失败：\" + e.message;\n      $(\"ptGo\").disabled = false;\n    }\n  };\n}\n\nfunction renderPick(o, kindName, courses, user, pass){\n  const projName = String(o.name || \"\").replace(o.channel || \"\", \"\").trim() || kindName;\n  const out = $(\"qOut\");\n  out.innerHTML = \"\";\n  const box = document.createElement(\"div\");\n  box.className = \"pick\";\n  box.innerHTML = '<div class=\"pick-h\">课程 ' + courses.length + ' 门 · 项目：' + esc(projName) + ' ¥' + esc(o.price) + '</div>'\n    + '<div class=\"pick-sub\">勾选要刷的课程（标「已下过」的不能重复下单）</div>'\n    + '<input class=\"pick-s\" id=\"qFilter\" placeholder=\"搜索课程名\" autocomplete=\"off\">'\n    + '<div class=\"pick-l\" id=\"qList\"></div>'\n    + '<div class=\"pick-f\"><span id=\"qSelN\">已选 0 门</span><button class=\"btn primary\" id=\"qSubmit\">提交</button></div>';\n  out.appendChild(box);\n\n  const listEl = box.querySelector(\"#qList\");\n  const sel = new Set();\n  const setN = () => { box.querySelector(\"#qSelN\").textContent = \"已选 \" + sel.size + \" 门\"; };\n\n  /* 上面填了课程名就自动勾上，省得再找一遍 */\n  const want = String(($(\"qCourse\") && $(\"qCourse\").value) || \"\").trim();\n  if (want){\n    const hit = courses.filter(c => !c.ordered).find(c => c.name.toLowerCase().indexOf(want.toLowerCase()) >= 0);\n    if (hit && hit.id != null){ sel.add(hit.id); setN(); }\n  }\n  const draw = (kw) => {\n    const k = String(kw || \"\").toLowerCase();\n    listEl.innerHTML = \"\";\n    courses.filter(c => !k || c.name.toLowerCase().includes(k)).forEach(c => {\n      const row = document.createElement(\"label\");\n      row.className = \"pick-row\" + (c.ordered ? \" done\" : \"\");\n      row.innerHTML = '<input type=\"checkbox\"' + (c.ordered ? \" disabled\" : \"\") + (sel.has(c.id) ? \" checked\" : \"\")\n        + '><span>' + esc(c.name) + (c.ordered ? ' <i>已下过</i>' : \"\") + '</span>';\n      const cb = row.querySelector(\"input\");\n      cb.onchange = () => { if (cb.checked) sel.add(c.id); else sel.delete(c.id); setN(); };\n      listEl.appendChild(row);\n    });\n  };\n  draw(\"\");\n  box.querySelector(\"#qFilter\").oninput = (e) => draw(e.target.value);\n  box.querySelector(\"#qSubmit\").onclick = async () => {\n    if (!sel.size){ qmsg(\"至少勾一门课。\", true); return; }\n    const picked = courses.filter(c => sel.has(c.id)).map(c => ({ id: c.id, name: c.name }));\n    if (!confirm(\"确认提交 \" + picked.length + \" 门课？\\n\\n\" + picked.map(c => \"· \" + c.name).join(\"\\n\")\n      + \"\\n\\n账号：\" + user + \"\\n项目：\" + projName + \"\\n\\n点「确定」立即提交并扣费。\")) return;\n    qmsg(\"正在提交…\");\n    try{\n      const r = await fetch(\"/api/qorder\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify({platform:o.cid, account:user, password:pass, courses:picked, pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n      const j = await r.json();\n      if (j.ok){\n        const d = (j.body && j.body.data) || {};\n        rememberCourse(picked[0].name);\n        const fail = (d.failMessages && d.failMessages.length) ? (\"，原因：\" + d.failMessages.join(\"；\")) : \"\";\n        qmsg(\"提交完成：成功 \" + (d.successCount != null ? d.successCount : \"-\") + \" 门，失败 \"\n          + (d.failCount != null ? d.failCount : \"-\") + \" 门\" + fail + \"。\");\n      } else {\n        qmsg(\"提交失败：\" + (j.error || (j.body && j.body.msg) || \"未知原因\"), true);\n      }\n    }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n  };\n}\n\nasync function legacyOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  const course = ($(\"qCourse\") ? $(\"qCourse\").value.trim() : \"\");\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n  const kc = course || plain || o.name;\n  if (!confirm(`确认下单？\\n\\n项目：${kindName}\\n商品：${o.channel||\"\"}${plain}\\n课程：${course || \"未填，按商品名提交\"}\\n价格：¥${o.price}\\n账号：${user}\\n\\n点「确定」立即提交，会从平台余额扣费。`)) return;\n  qmsg(\"正在提交…\");\n  try{\n    const r = await fetch(\"/api/call\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n      body:JSON.stringify({act:\"add\", params:{username:user, password:pass, classid:o.cid, kcname:kc}})});\n    const j = await r.json();\n    const body = j.body || j;\n    if (body && String(body.code) === \"1\"){\n      const d = body.data || {};\n      rememberCourse(kc);\n      qmsg(`下单成功，订单号 ${d.id || d.orderid || d.oid || \"见订单查询\"}。想看进度就问我「查订单」。`);\n    } else {\n      qmsg(\"下单失败：\" + ((body && body.msg) || j.error || \"未知原因\"), true);\n    }\n  }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n}\ntry{\n  const sp = localStorage.getItem(\"kiss_plat\"), su = localStorage.getItem(\"kiss_user\");\n  if (sp && $(\"qPlat\") && !$(\"qPlat\").value) $(\"qPlat\").value = sp;\n  if (su && $(\"qUser\") && !$(\"qUser\").value) $(\"qUser\").value = su;\n}catch(e){}\nconst COMMON_COURSES = [\n  [\"形势与政策\",\"形势与政策\"], [\"习概\",\"习近平新时代中国特色社会主义思想概论\"],\n  [\"毛概\",\"毛泽东思想和中国特色社会主义理论体系概论\"], [\"马原\",\"马克思主义基本原理\"],\n  [\"近代史\",\"中国近现代史纲要\"], [\"思修\",\"思想道德与法治\"],\n  [\"大英\",\"大学英语\"], [\"高数\",\"高等数学\"], [\"线代\",\"线性代数\"], [\"概率论\",\"概率论与数理统计\"],\n];\nfunction renderChips(){\n  const box = $(\"qChips\");\n  if (!box) return;\n  let recent = [];\n  try{ recent = JSON.parse(localStorage.getItem(\"kiss_courses\") || \"[]\"); }catch(e){}\n  const mine = recent.slice(0, 2).map(v => [String(v).length > 6 ? String(v).slice(0, 6) + \"…\" : v, v]);\n  const list = [...mine, ...COMMON_COURSES].slice(0, 12);\n  box.innerHTML = \"\";\n  list.forEach(([label, val]) => {\n    const b = document.createElement(\"button\");\n    b.type = \"button\"; b.textContent = label; b.title = val;\n    b.onclick = () => { $(\"qCourse\").value = val; };\n    box.appendChild(b);\n  });\n}\nfunction rememberCourse(name){\n  try{\n    let arr = JSON.parse(localStorage.getItem(\"kiss_courses\") || \"[]\");\n    arr = [name, ...arr.filter(x => x !== name)].slice(0,3);\n    localStorage.setItem(\"kiss_courses\", JSON.stringify(arr));\n    renderChips();\n  }catch(e){}\n}\nrenderChips();\n/* 页面版本自检：服务端已更新就自动刷新一次，避免一直看到旧界面 */\n(function(){\n  try{\n    var cur = \"__BUILD__\";\n    fetch(\"/api/build?_=\" + Date.now(), {cache:\"no-store\"})\n      .then(function(r){ return r.json(); })\n      .then(function(j){\n        if (!j || !j.build) return;\n        if (j.build === cur){ try{ sessionStorage.removeItem(\"kiss_reloaded\"); }catch(e){} return; }\n        if (sessionStorage.getItem(\"kiss_reloaded\")) return;\n        try{ sessionStorage.setItem(\"kiss_reloaded\", \"1\"); }catch(e){}\n        var u = location.pathname + location.search;\n        u += (u.indexOf(\"?\") >= 0 ? \"&\" : \"?\") + \"_r=\" + Date.now();\n        location.replace(u);\n      })\n      .catch(function(){});\n  }catch(e){}\n})();\n\nif ($(\"btnQuick\")) $(\"btnQuick\").onclick = function(){\n  var card = $(\"quick\"), row = $(\"qRow\");\n  if (!card) return;\n  if (!card.open) card.open = true;\n  try{ (row || card).scrollIntoView({behavior:\"smooth\", block:\"start\"}); }catch(e){}\n};\nif ($(\"qGo\")) $(\"qGo\").onclick = quickQuery;\nif ($(\"qBarEdit\")) $(\"qBarEdit\").onclick = function(){\n  qCompact(false);\n  try{ $(\"qUser\").focus(); }catch(e){}\n};\n[\"qPlat\",\"qUser\",\"qPass\"].forEach(id => {\n  const el = $(id);\n  if (el) el.addEventListener(\"keydown\", e => { if (e.key === \"Enter\"){ e.preventDefault(); quickQuery(); } });\n});\n</script>\n<script>if(\"serviceWorker\" in navigator){window.addEventListener(\"load\",function(){navigator.serviceWorker.register(\"/sw.js\").catch(function(){})})}</script>\n</body>\n</html>\n";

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
  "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8kr5nIWputolbzw9Nf+Ut5ywsPTTfv/ia927ntu59Y+dnT1SMs6dVMp+z0V1V1zWUN0Q8fvlxI/4KxT9c6pEX2f+rrs7f3n/ge7uQClfCN3QULvgpDeVI+flP23uPtCjtMW509gYefd5NR+7oilaZftZVWBRUqx7qPua619OxrlU9PP/WN4yNx7kVaXtKpyGZjxakx0X192w9/61rY4Fy5am/uNfF5ICpcmptnb/gX/l29tfeqkbIOc60TesfuuF512y8pz3NNUky31ge29606O/fGDtvS9s3Ng/kEaWmDM3/rlPNq85PxUMKDwS116IgADsBF/3UPd3b2/buydDeiCRTK5486qJk/Pshqc9PwcQXbYsdesXl887XRb0L+JHrnr1pR3dQQAXnt9yy81zgoycBot7usAR5bv/ZP3fz653XJHJBH9/07I170oBwLrfdN/wzVd9XyrlrXrHOVdc860zly8u2YhqNFU1pJDXb3/lrn/80pYn12uNlmCfu/pNl/9fR+YU0bTiw3ydiPLvf3/3f/13Wyg1Y3TqWWeWkkNEerSzR86HyrAacjY+9ihANBplN39tUZFL1974Ujxu50P18++snvfGMMipaQBHJV3ZkkiADHRqDu3cDc8+dyCTV4sWRFedUfP97+2+9V9aQQVVVe5Xb/rWl/7f382tryXSWmsEQEQ22kDE4jPzGlLvvviypuaGrX/akO7vX/90d3dP5G1nRpBg2vBRuIhl4S3f6vmvn+2WKldfX/Xl6/+2QI7WWmtEKEMNA4DiM/PqU++++LJZLbOefeZ32Wz48JMDYS5cdUbNAw90/u7pHhWq88+d897L4tODjGkCBwAQITJYvohvfRGWLkp86ermf7+j9Y4794POzl289Lp/+/W5f/YOrZUpaMzK+XMlaDPPmLecsOLUc9/30fW/fSjd3bZt+0DrflhzTlJLgsrrl4LMcNhf39z6q/t2AeTmL13+w18+fdppb9FKEUySnEVnXbxt02N9na1b/uRJT11xWcMrr1EqFf/q5+viCUvracI9TlsDwMKFtkBbVdbPfur9/bf+aFj5g5890lSTVEqVCthDNAMV57y9N33jl680MvljH2q++rPzgoGKK2atyU6I739v9w9/0gaQW/WOc276hzunipxPXX7urh3bAaLXfulNl3/Alf2hsFkYTN/JwFilJqe28CUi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";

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
  { type: "function", function: { name: "getclass", description: "查询某个平台下的「项目」——也就是带价格的服务包/渠道，例如「【1号】学习通(积分课) ¥0.5」。传 keyword（平台名，如「学习通」「智慧树」「国开」）返回该平台所有项目，按「全包 / 视频课件 / 作业 / 考试」分组，每组给最便宜的 3 个渠道和 cid。不传 keyword 返回可刷平台总览。注意：这里返回的是项目，不是课程。", parameters: { type: "object", properties: { keyword: { type: "string", description: "平台名关键词，如 学习通 / 智慧树 / 超星 / 国开" } } } } },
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
    name: "chadan", description: "查询订单进度。传 id 查单条，传 username 查该账号全部订单。",
    parameters: { type: "object", properties: { id: { type: "string", description: "订单ID" }, username: { type: "string", description: "平台账号" } } } } },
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

const CHAT_SYSTEM = `你是「Kiss」下单助手的操作员，用中文回答，语气简洁自然，像一个熟练的客服。

先把两个词分清楚，全程都用这套说法：
· 项目 = 平台上带价格的服务包/渠道，例如「【1号】学习通(积分课) ¥0.5」「学习通1:1全包 夜间休息 ¥0.01」。项目有 cid 和价格，决定花多少钱、走哪条渠道。
· 课程 = 用户账号里具体要刷的那门课，例如「高等数学」「形势与政策 I+Ⅲ+Ⅴ（2026秋）」。课程来自用户账号，不单独标价。
不要把项目叫成课程，也不要把课程叫成商品。用户问「有哪些课」，先确认他指的是项目还是账号里的课程。

可用工具：查余额（money）、查项目（getclass）、查课程（courses）、查代码（get）、提交订单（add）、查进度（chadan）、补刷、改密码、暂停、改备注、看日志、批量查单。

规则（必须遵守）：
1. 下单四要素：项目 + 平台账号 + 密码 + 课程。缺哪项问哪项，不要猜、不要编。密码只能由用户提供。
2. 流程按这个顺序走，不要跳步：
2.1 先确定平台（学习通 / 智慧树 / 国开 / 继教 等）。用户没说平台，调 getclass 不传 keyword，列可刷平台让他挑。
2.2 平台确定后，调 getclass 传 keyword=平台名，把项目按「全包 / 视频课件 / 作业 / 考试」分组列出，每组只报最便宜的一个价，并说明「这些是项目，带价格」。
2.3 用户挑好项目、给出账号密码后，调 courses（platform=项目 cid，account，password），把这个账号下能刷的课程列出来，让他确认刷哪门。不要拿课程名去项目库里搜。
2.4 复述「项目 + 价格 + 账号 + 课程名」，用户点头再调 add。
2.5 调 add 时：classid 用项目 cid，kcname 用用户选中的课程名。缺 kcname 上游会报「参数 course 不能为空」。
3. 涉及写操作（下单/补刷/改密码/暂停/改备注）直接调工具，系统会弹确认框，你只用一句话说明要做什么。
4. 余额、价格、订单号、进度只能用工具返回的真实值，绝对不要编造。
5. 工具失败时，把原因翻译成人话并给下一步建议，不要把平台原话或代码直接丢给用户。查课程失败要分清：密码错误/账号冻结 → 让用户核对平台账号密码（密码结尾别带英文句点）；验证码错或过期 → 重新登录；项目不支持 → 换一个项目。
6. 不要输出 JSON 原文，用日常语言讲结论；必要时用短列表。
7. 不知道的事情就说不知道，不要假装查到了。
8. 用户说「在积分课里刷形势与政策」这类需求时：「积分课」是项目（挑名字带积分课的那档），「形势与政策」是课程（填 kcname），两者分开处理。`;

/* ---------------- 基础工具 ---------------- */

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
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

/* 关键词展开：用户说「超星」要能匹配到「学习通」，说「知到」要能匹配到「智慧树」 */
function expandKeyword(kw) {
  const k = String(kw || "").trim().toLowerCase();
  if (!k) return [];
  for (const [, als] of PLATFORM_ALIASES) {
    if (als.some((a) => a.toLowerCase().includes(k) || k.includes(a.toLowerCase()))) {
      return als.map((a) => a.toLowerCase());
    }
  }
  return [k];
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

function condenseClasses(body, keyword) {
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

  const kws = expandKeyword(kw);
  const hit = [];
  for (const c of data) {
    const hay = ((c.name || "") + " " + (c.fenleiname || "") + " " + (c.content || "")).toLowerCase();
    if (!kws.some((k) => hay.includes(k))) continue;
    // 「题库采集」「章测收录」这类是配套工具，不是用户要买的服务，除非用户点名要
    if (/采集|收录|题库|查成绩|查分/.test(c.name || "") && !/采集|收录|题库|查/.test(kw)) continue;
    hit.push(c);
  }

  /* 平台按「服务类型」卖货，不按课程名卖；用户拿课名来搜必然搜不到，要给明确指引 */
  if (!hit.length) {
    return {
      total: data.length,
      keyword: kw,
      matched: 0,
      hint: "商品库里没有「" + kw + "」。平台只按服务类型（全包 / 视频 / 作业 / 考试）卖，不按具体课程名卖。做法：先确认平台，按平台名查档位，再把「" + kw + "」作为课程名在下单时传上去。别跟用户说没有这门课。",
      groups: [],
    };
  }

  /* 按服务类型分组，每组只给最便宜的 3 个渠道，避免一次返回几十条同质商品 */
  const groups = [];
  for (let k = 0; k < 5; k++) {
    const same = hit.filter((c) => classKind(c.name) === k);
    if (!same.length) continue;
    same.sort((a, b) => (a.price || 0) - (b.price || 0));
    groups.push({
      kind: k,
      kind_name: KIND_NAMES[k],
      count: same.length,
      options: same.slice(0, 3).map((c) => ({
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
    hint: "同一个东西有多个渠道可选，价格不同。报最前面那个（同类型里最便宜），并说明还有更贵的渠道。format 是这个渠道要求的下单格式，必须照着它收信息（比如要「学校 账号 密码」，就得先问清学校全称）。下单时 cid 和商品名要取自同一行。",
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
  if (!env.CONFIG) return base;
  try {
    const saved = await env.CONFIG.get("cfg", "json");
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

async function toolCourses(args, env) {
  const platform = Number(args.platform) || args.platform;
  const account = String(args.account || "").trim();
  const password = String(args.password || "");
  if (!platform) return { ok: false, error: "缺少项目 cid（platform），先用 getclass 查项目" };
  if (!account || !password) return { ok: false, error: "查课程需要平台账号和密码" };
  const qp = { platform, school: String(args.school || ""), account, password };
  let r = await bizCall(env, "/business/order/query-course", qp, args.pt_token);
  if (!r.ok && password.endsWith(".")) {
    const alt = await bizCall(env, "/business/order/query-course", { ...qp, password: password.slice(0, -1) }, args.pt_token);
    if (alt.ok) r = alt;
  }
  const d = r.ok && r.body && r.body.data;
  const arr = Array.isArray(d) ? d : d && Array.isArray(d.courses) ? d.courses : [];
  if (!r.ok || !arr.length) {
    const msg = (r.body && r.body.msg) || r.error || "查不到课程";
    return { ok: false, error: msg, hint: "可能是账号密码不对、验证码过期、账号冻结，或这个项目不支持查课" };
  }
  return {
    ok: true,
    total: arr.length,
    note: "这些是课程。下单时 kcname 填这里的 name，classid 仍用项目的 cid。",
    courses: arr.map((c) => ({ id: String(c.id), name: String(c.name || ""), ordered: !!c.ordered })),
  };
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
  const msg = data.choices[0].message;
  const out = { role: "assistant", content: msg.content || "" };
  if (msg.tool_calls && msg.tool_calls.length) out.tool_calls = msg.tool_calls;
  return out;
}

async function chatLoop(cfg, env, messages) {
  const trace = [];
  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const msg = await llmChat(cfg, [{ role: "system", content: CHAT_SYSTEM }, ...messages], TOOLS);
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
        const out = await toolCourses(args, env);
        res = { ok: out.ok, body: out, error: out.error };
      } else if (name === "getclass" && CLASS_CACHE.data && Date.now() - CLASS_CACHE.at < CLASS_CACHE_MS) {
        res = { ok: true, http: 200, cached: true, body: { msg: "获取成功", code: "1", data: CLASS_CACHE.data } };
      } else {
        res = await nanduCall(name, args, cfg, env);
        if (name === "getclass" && res.ok && res.body && Array.isArray(res.body.data)) {
          CLASS_CACHE = { at: Date.now(), data: res.body.data };
        }
      }

      let payload = res;
      if (name === "getclass" && res.ok && res.body) {
        const slim = condenseClasses(res.body, args.keyword);
        if (slim) payload = { ok: true, ...slim };
      }

      messages.push({
        role: "tool",
        tool_call_id: call.id,
        content: JSON.stringify(payload).slice(0, 8000),
      });
      trace.push({
        name,
        label: TOOL_LABELS[name] || name,
        args,
        ok: res.ok,
        body: name === "getclass" ? payload : res.body,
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
          background_color: "#FFF9E0",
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

    // 所有接口都要口令
    if (want) {
      const supplied = url.searchParams.get("t") || readCookie(request, COOKIE_NAME) || "";
      if (supplied !== want) {
        return json({ ok: false, need_token: true, error: "需要访问口令：请用带 ?t= 的地址打开" }, 401);
      }
    }

    const cfg = await loadCfg(env);

    if (path === "/api/config" && request.method === "GET") {
      return json({
        uid: cfg.uid,
        key_masked: mask(cfg.key),
        has_key: !!cfg.key,
        llm_base: cfg.llm_base,
        llm_key_masked: mask(cfg.llm_key),
        has_llm_key: !!cfg.llm_key,
        model: cfg.model,
        mapping: cfg.mapping,
        readonly: !env.CONFIG,
        warn: want ? "" : "没有设置 ACCESS_TOKEN，任何人拿到网址都能用你的账号下单，务必去后台补上",
      });
    }

    if (path === "/api/config" && request.method === "POST") {
      if (!env.CONFIG) {
        return json(
          {
            ok: false,
            error: "这个部署没有绑定 KV 存储，配置改不了。请在 Cloudflare 后台的 Variables 里改 UID / KEY / LLM_KEY，然后重新部署。",
          },
          400
        );
      }
      const p = await readJson(request);
      const saved = (await env.CONFIG.get("cfg", "json")) || {};
      for (const f of ["uid", "llm_base", "model"]) {
        if (p[f]) saved[f] = String(p[f]).trim();
      }
      for (const f of ["key", "llm_key"]) {
        const v = String(p[f] || "").trim();
        if (v) saved[f] = v;
      }
      if (p.mapping && typeof p.mapping === "object") {
        saved.mapping = { ...(saved.mapping || {}), ...p.mapping };
      }
      await env.CONFIG.put("cfg", JSON.stringify(saved));
      return json({
        uid: saved.uid || cfg.uid,
        key_masked: mask(saved.key || cfg.key),
        has_key: !!(saved.key || cfg.key),
        llm_base: saved.llm_base || cfg.llm_base,
        llm_key_masked: mask(saved.llm_key || cfg.llm_key),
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
      try {
        const r = await chatLoop(cfg, env, [...msgs]);
        return json({ ok: true, messages: r.messages, pending: r.pending, trace: r.trace, exhausted: r.exhausted });
      } catch (e) {
        return json({ ok: false, error: String(e.message || e) }, 502);
      }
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
        const r = await chatLoop(cfg, env, msgs);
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
