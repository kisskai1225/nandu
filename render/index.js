// 本文件由 generate.py 生成，别手改；改 worker.template.js 和 chat.html
const CHAT_HTML = "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\" />\n<meta http-equiv=\"Cache-Control\" content=\"no-cache, no-store, must-revalidate\" />\n<meta http-equiv=\"Pragma\" content=\"no-cache\" />\n<meta http-equiv=\"Expires\" content=\"0\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, viewport-fit=cover\" />\n<meta name=\"theme-color\" content=\"#f5f7fa\" />\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\" />\n<meta name=\"mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-title\" content=\"Kiss 下单\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/icon-192.png?v=3\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"512x512\" href=\"/icon-512.png?v=3\" />\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icon-180.png?v=3\" />\n<link rel=\"manifest\" href=\"/manifest.json?v=3\" />\n<title>Kiss 下单</title>\n<style>\n  :root{\n    --bg:#f5f7fa; --card:#fff; --line:#e6ecf4; --text:#1f2b3d; --sub:#6b7c93;\n    --accent:#2992ff; --accent-soft:#eaf4ff; --ok:#0aa06e; --warn:#c98700; --err:#e04a4a;\n    --radius:14px; --shadow:0 1px 2px rgba(16,42,80,.04), 0 8px 24px rgba(16,42,80,.06);\n  }\n  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n  html,body{height:100%}\n  body{\n    margin:0;background:var(--bg);color:var(--text);display:flex;flex-direction:column;\n    font:15px/1.65 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",sans-serif;\n  }\n  button{font-family:inherit;cursor:pointer}\n\n  .top{\n    flex:none;display:flex;align-items:center;gap:10px;height:56px;padding:0 16px;\n    background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:10;\n  }\n  .logo{width:28px;height:28px;border-radius:9px;overflow:hidden;flex:none;background:#ffe14d;box-shadow:0 1px 3px rgba(0,0,0,.12)}\n  .logo svg{display:block;width:100%;height:100%}\n  .brand{font-weight:650;font-size:15px;white-space:nowrap}\n  .build{font-size:10px;line-height:1;color:#9aa9bd;background:#f2f5f9;border-radius:5px;padding:3px 5px;letter-spacing:.2px;white-space:nowrap;font-weight:400}\n  .spacer{flex:1}\n  .pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;background:#f2f5f9;color:var(--sub);white-space:nowrap}\n  .pill i{width:6px;height:6px;border-radius:50%;background:#b9c6d6;display:block}\n  .pill.on{background:#e8f8f1;color:#0a7f59}.pill.on i{background:var(--ok)}\n  .pill.off{background:#fdeeee;color:#b93c3c}.pill.off i{background:var(--err)}\n  .iconbtn{border:1px solid var(--line);background:#fff;border-radius:9px;height:32px;padding:0 10px;font-size:13px;color:var(--text);white-space:nowrap}\n  .iconbtn:hover{border-color:#c9d8ea}\n\n  .chat{flex:1;overflow-y:auto;padding:18px 16px 130px;scroll-behavior:smooth}\n  .inner{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n\n  .welcome{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:18px;box-shadow:var(--shadow)}\n  .welcome h1{margin:0 0 6px;font-size:17px}\n  .welcome p{margin:0;color:var(--sub);font-size:13px;line-height:1.7}\n  .qp{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\n  .qp button{border:1px dashed #cfdcec;background:#fbfdff;color:var(--text);border-radius:999px;padding:7px 13px;font-size:13px}\n  .qp button:hover{border-color:var(--accent);color:var(--accent)}\n\n  .row{display:flex;gap:10px;max-width:100%}\n  .row.me{justify-content:flex-end}\n  .avatar{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#2992ff,#6bb8ff);flex:none;margin-top:2px}\n  .bubble{background:#fff;border:1px solid var(--line);border-radius:14px;padding:11px 14px;box-shadow:var(--shadow);white-space:pre-wrap;word-break:break-word;max-width:calc(100% - 40px)}\n  .me .bubble{background:var(--accent);color:#fff;border-color:var(--accent);border-bottom-right-radius:5px}\n  .bot .bubble{border-bottom-left-radius:5px}\n\n  .step{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--sub);padding-left:38px}\n  .step b{font-weight:500;color:var(--text)}\n  .step details summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px}\n  .step details summary::-webkit-details-marker{display:none}\n  .step pre{background:#0f1a2b;color:#cfe1f7;border-radius:10px;padding:10px;font:11.5px/1.6 \"SF Mono\",Consolas,monospace;overflow:auto;max-height:200px;white-space:pre-wrap;word-break:break-all;margin:8px 0 0}\n  .dot{width:6px;height:6px;border-radius:50%;background:var(--ok);flex:none}\n  .dot.bad{background:var(--err)}\n\n  .pending{border:1px solid #ffdca8;background:#fffbf2;border-radius:14px;padding:14px;margin-left:38px}\n  .pending h4{margin:0 0 4px;font-size:14px;color:#8a5a00}\n  .pending .desc{font-size:12.5px;color:#96703a;margin-bottom:10px}\n  .pending .kv{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:5px 0;border-bottom:1px dashed #f0e2c6}\n  .pending .kv:last-of-type{border-bottom:0}\n  .pending .kv span:first-child{color:var(--sub)}\n  .pending .acts{display:flex;gap:10px;margin-top:12px}\n  .btn{border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 16px;font-size:13.5px}\n  .btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .btn.danger{background:#e04a4a;border-color:#e04a4a;color:#fff;font-weight:600}\n  .btn:disabled{opacity:.5;cursor:not-allowed}\n\n  .composer{\n    position:fixed;left:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(245,247,250,0),var(--bg) 28%);\n    padding:14px 16px calc(14px + env(safe-area-inset-bottom));z-index:9;\n  }\n  .box{max-width:760px;margin:0 auto;background:#fff;border:1px solid var(--line);border-radius:16px;\n       box-shadow:0 8px 28px rgba(16,42,80,.10);padding:8px 8px 8px 14px;display:flex;gap:8px;align-items:flex-end}\n  textarea{flex:1;border:0;outline:none;resize:none;font:inherit;line-height:1.6;max-height:130px;padding:8px 0;background:transparent}\n  .send{border:0;background:var(--accent);color:#fff;border-radius:11px;width:40px;height:40px;font-size:16px;flex:none}\n  .send:disabled{opacity:.45}\n  .tip{max-width:760px;margin:6px auto 0;text-align:center;font-size:11.5px;color:#9aabc0}\n\n  .modal{position:fixed;inset:0;background:rgba(15,26,43,.42);display:none;align-items:center;justify-content:center;padding:16px;z-index:50}\n  .modal.open{display:flex}\n  .modal .panel{background:#fff;border-radius:16px;width:100%;max-width:560px;max-height:88vh;overflow:auto;padding:20px}\n  .modal h3{margin:0 0 4px;font-size:16px}\n  .modal .sub{color:var(--sub);font-size:12.5px;margin-bottom:14px}\n  label.f{display:block;margin-top:12px}\n  label.f span{display:block;font-size:12px;color:var(--sub);margin-bottom:5px}\n  input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;font:inherit;outline:none;background:#fbfdff}\n  input:focus{border-color:var(--accent);background:#fff}\n  .foot{display:flex;justify-content:flex-end;gap:10px;margin-top:18px}\n  .note{margin-top:12px;font-size:12px;color:var(--sub);line-height:1.7;background:#f7fafd;border:1px solid var(--line);border-radius:10px;padding:10px 12px}\n  .errbox{border:1px solid #ffd2d2;background:#fff5f5;color:#b13232;border-radius:10px;padding:10px 12px;font-size:13px;margin-top:12px}\n  .grow{flex:1}\n  @media(max-width:600px){\n    .top{padding:0 12px;gap:8px}\n    .brand{font-size:14px}\n    .chat{padding:14px 12px 124px}\n    .composer{padding:12px 12px calc(12px + env(safe-area-inset-bottom))}\n    .step{padding-left:0}\n    .pending{margin-left:0}\n    .pill{font-size:11px;padding:3px 8px}\n    .iconbtn{font-size:12px;padding:0 8px}\n    #pill{display:none}\n    #btnReset{padding:0 7px}\n  }\n  details.quick{max-width:760px;margin:0 auto 14px;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:12px 14px}\n  details.quick summary{cursor:pointer;font-size:13.5px;font-weight:600;list-style:none;color:var(--text);display:flex;align-items:center;gap:6px}\n  details.quick summary::-webkit-details-marker{display:none}\n  details.quick summary::before{content:\"+\";color:var(--accent);font-weight:700}\n  details.quick[open] summary::before{content:\"\\2212\"}\n  details.quick summary span{font-weight:400;color:var(--sub);font-size:12px}\n  .qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}\n  .qgrid label{display:block;font-size:11.5px;color:var(--sub)}\n  .qgrid label.wide{grid-column:1/-1}\n  .sheet{position:fixed;inset:0;z-index:60;background:rgba(15,23,42,.45);display:flex;align-items:flex-end}\n  .sheet-box{width:100%;max-height:88vh;overflow:auto;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(16,42,80,.2)}\n  .sheet-h{display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:600;margin-bottom:4px}\n  .sheet-h span{font-size:13px;font-weight:400;color:var(--sub);padding:4px 6px}\n  .sheet .lg{display:block;margin-top:10px;font-size:11.5px;color:var(--sub)}\n  .sheet .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:14px;outline:none;background:#fbfdff}\n  .sheet .lg input:focus{border-color:var(--accent);background:#fff}\n  .sheet .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .sheet .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0}\n  .sheet .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:34px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .sheet .btn{width:100%;margin-top:12px}\n  .sheet .btn.ghost{margin-top:8px;background:#fff;color:var(--text);border:1px solid #cfdcec;box-shadow:none;font-weight:600;font-size:14px}\n  .pick{border:1px solid var(--line);border-radius:12px;padding:10px;background:#fbfdff}\n  .pick-h{font-size:13px;font-weight:600;margin-bottom:2px}\n  .pick-sub{font-size:11.5px;color:var(--sub);margin-bottom:8px}\n  .pick .lg{display:block;margin-top:9px;font-size:11.5px;color:var(--sub)}\n  .pick .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick .lg input:focus{border-color:var(--accent)}\n  .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0!important}\n  .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:32px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .pick-s{width:100%;border:1px solid var(--line);border-radius:8px;padding:7px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick-l{max-height:260px;overflow:auto;margin-top:8px;border:1px solid var(--line);border-radius:8px;background:#fff}\n  .pick-row{display:flex;align-items:flex-start;gap:8px;padding:9px 10px;border-bottom:1px solid #f0f4f9;font-size:13px;line-height:1.5}\n  .pick-row:last-child{border-bottom:0}\n  .pick-row input[type=checkbox]{width:16px!important;height:16px!important;margin:3px 0 0!important;flex:none;appearance:auto;-webkit-appearance:checkbox}\n  .pick-row>span{flex:1;min-width:0;display:block;word-break:break-word}\n  .pick-row i{white-space:nowrap}\n  .pick-row i{font-style:normal;color:var(--sub);font-size:11.5px}\n  .pick-row.done{opacity:.55}\n  .pick-f{display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12.5px;color:var(--sub)}\n  .pick-f .btn{padding:7px 16px;font-size:13px}\n  .qchips{display:flex;gap:6px;margin-top:8px;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}\n  .qchips::-webkit-scrollbar{display:none}\n  .qchips button{flex:none;border:1px dashed #cfdcec;background:#fbfdff;border-radius:999px;padding:4px 10px;font-size:12px;color:var(--sub);white-space:nowrap}\n  .qchips button:active{border-color:var(--accent);color:var(--accent)}\n  .qgrid input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fbfdff}\n  .qgrid input:focus{border-color:var(--accent);background:#fff}\n  #qGo{display:block;width:100%;margin-top:10px}\n  #qOut{margin-top:10px;display:flex;flex-direction:column;gap:6px}\n  #qOut .qp{margin-top:2px}\n  .qopt{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:10px;padding:8px 10px}\n  .qopt .qi{flex:1;min-width:0}\n  .qopt .qi b{display:block;font-size:13px;color:var(--text);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt .qi em{display:block;font-style:normal;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt button{flex:none;border:1px solid var(--accent);background:#eaf4ff;color:var(--accent);border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600}\n  .qopt button.sub{border-color:#cfdcec;background:#fff;color:#4a5b73}\n  .qnote{margin-top:10px;font-size:11.5px;line-height:1.55;color:var(--sub);background:#f7fafd;border:1px solid var(--line);border-radius:8px;padding:7px 9px}\n  .qnote b{color:var(--text);font-weight:600}\n  .qmsg{font-size:12.5px;color:var(--sub);padding:2px 0;line-height:1.6}\n  .capTip{font-size:11px;color:#9aabc0;margin-top:2px}\n  .qmsg.bad{color:var(--err)}\n  @media(max-width:600px){.qgrid{grid-template-columns:1fr 1fr}}\n  /* 识别下单 / 批量刷课 */\n  .batch-list{max-height:38vh;overflow:auto;border:1px solid var(--line);border-radius:10px;margin-top:10px;background:#fff}\n  .bt-row{display:flex;align-items:center;gap:8px;padding:9px 10px;border-bottom:1px solid #f0f4f9;font-size:12.5px}\n  .bt-row:last-child{border-bottom:0}\n  .bt-row .bt-a{flex:none;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text)}\n  .bt-row .bt-c{flex:1;min-width:0;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .bt-row .bt-s{flex:none;font-size:11.5px;color:var(--sub);max-width:120px;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .bt-row .bt-s.ok{color:#0aa06e}\n  .bt-row .bt-s.bad{color:var(--err)}\n  .sheet select{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:13px;background:#fbfdff;outline:none}\n\n  /* 快速下单卡片：以聊天气泡的形式出现在对话流里 */\n  .qrow{max-width:760px;margin:0 auto 14px;align-items:flex-start}\n  .inner>.qrow{margin:0;max-width:100%}\n  .qcard{flex:1;min-width:0;background:#fff;border:1px solid var(--line);border-radius:14px;border-bottom-left-radius:5px;box-shadow:var(--shadow);overflow:hidden}\n  .qcard>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:12px 14px;font-size:14px}\n  .qcard>summary::-webkit-details-marker{display:none}\n  .qcard>summary b{font-weight:600;flex:none}\n  .qcard>summary span{flex:1;min-width:0;font-size:11.5px;font-weight:400;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qcard>summary::after{content:\"展开\";flex:none;font-size:11.5px;color:var(--accent);font-weight:500}\n  .qcard[open]>summary::after{content:\"收起\"}\n  .qcard[open]>summary{border-bottom:1px solid var(--line)}\n  .qbody{padding:12px 14px 14px}\n  .qbody .btn{width:100%;margin-top:12px}\n  .qbar{display:flex;align-items:center;gap:8px;background:#f4f9ff;border:1px solid #d9ecff;border-radius:8px;padding:7px 10px;font-size:12px;color:#2c5c8f;margin-top:8px}\n  .qbar span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qbar button{flex:none;border:0;background:none;color:var(--accent);font-size:12px;font-weight:600;padding:0}\n  .qcard .qnote{font-size:11px;line-height:1.5;padding:6px 8px}\n  .qcard #qOut{max-height:40vh;overflow-y:auto;overscroll-behavior:contain;padding-right:2px}\n  .qcard .qopt .qi em{white-space:normal;font-size:12px}\n  .qcard .pick-f span{white-space:nowrap}\n  .qcard .pick-f .btn{flex:none}\n  .qcard-h{display:flex;align-items:baseline;gap:8px;padding:12px 14px 0}\n  .qcard-h b{font-size:14px;font-weight:600;flex:none}\n  .qcard-h span{flex:1;min-width:0;font-size:11.5px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qcard .lg{display:block;margin-top:10px;font-size:11.5px;color:var(--sub)}\n  .qcard select{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:13px;background:#fbfdff;outline:none}\n  .qcard.flash{animation:qcflash 1.1s ease}\n  @keyframes qcflash{0%,100%{box-shadow:var(--shadow)}28%{box-shadow:0 0 0 3px rgba(41,146,255,.32)}}\n</style>\n</head>\n<body>\n<div class=\"top\">\n  <span class=\"logo\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"64\" height=\"64\" fill=\"#FFE24D\"/><g fill=\"#E7C93B\"><ellipse cx=\"10\" cy=\"13\" rx=\"4.4\" ry=\"3.4\"/><ellipse cx=\"53\" cy=\"11\" rx=\"3.4\" ry=\"2.8\"/><ellipse cx=\"7\" cy=\"34\" rx=\"3\" ry=\"3.8\"/><ellipse cx=\"57\" cy=\"36\" rx=\"3.6\" ry=\"2.8\"/><ellipse cx=\"12\" cy=\"54\" rx=\"3.4\" ry=\"2.8\"/><ellipse cx=\"52\" cy=\"56\" rx=\"3.8\" ry=\"2.8\"/><ellipse cx=\"32\" cy=\"6\" rx=\"3\" ry=\"2.4\"/><ellipse cx=\"31\" cy=\"59\" rx=\"3.4\" ry=\"2.6\"/></g><circle cx=\"24\" cy=\"27\" r=\"8.6\" fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.5\"/><circle cx=\"40\" cy=\"27\" r=\"8.6\" fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.5\"/><circle cx=\"24.6\" cy=\"27.4\" r=\"4.3\" fill=\"#5BC8F5\"/><circle cx=\"39.4\" cy=\"27.4\" r=\"4.3\" fill=\"#5BC8F5\"/><circle cx=\"24.6\" cy=\"27.4\" r=\"2.1\" fill=\"#1F1F1F\"/><circle cx=\"39.4\" cy=\"27.4\" r=\"2.1\" fill=\"#1F1F1F\"/><circle cx=\"23.2\" cy=\"25.8\" r=\"1\" fill=\"#fff\"/><circle cx=\"38\" cy=\"25.8\" r=\"1\" fill=\"#fff\"/><path d=\"M20 39.5 Q32 50.5 44 39.5\" fill=\"none\" stroke=\"#3B2F1A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.1\"><rect x=\"26\" y=\"39.8\" width=\"5\" height=\"5.6\" rx=\"1.1\"/><rect x=\"33\" y=\"39.8\" width=\"5\" height=\"5.6\" rx=\"1.1\"/></g></svg></span>\n  <span class=\"brand\">Kiss</span>\n  <span class=\"build\" title=\"页面版本\">__BUILD__</span>\n  <span class=\"pill\" id=\"pill\"><i></i>未配置</span>\n  <span class=\"spacer\"></span>\n  <button class=\"iconbtn\" id=\"btnReset\" title=\"清空对话，重新开始\">新对话</button>\n  <button class=\"iconbtn\" id=\"btnSet\">设置</button>\n</div>\n\n<div class=\"chat\" id=\"chat\">\n  <div class=\"row bot qrow\" id=\"qRow\">\n  <span class=\"avatar\"></span>\n  <details class=\"qcard\" id=\"quick\">\n  <summary><b>快速下单</b><span id=\"qSum\">点开填账号密码，查项目、选课程</span></summary>\n  <div class=\"qbody\">\n  <div id=\"qForm\">\n  <div class=\"qgrid\">\n    <label class=\"wide\">平台 / 项目<input id=\"qPlat\" placeholder=\"学习通 / 智慧树 / 国开\" autocomplete=\"off\"></label>\n    <label class=\"wide\">课程名（选填）<input id=\"qCourse\" placeholder=\"如 高等数学，只在查不到课程时才用\" autocomplete=\"off\"></label>\n    <label>账号<input id=\"qUser\" placeholder=\"手机号或学号\" autocomplete=\"off\"></label>\n    <label>密码<input id=\"qPass\" type=\"password\" placeholder=\"平台密码\" autocomplete=\"off\"></label>\n  </div>\n  <div class=\"qnote\">带价格的是<b>项目</b>，项目里具体刷的课才是<b>课程</b>。点右侧「查课程」看有哪些课。</div>\n  <div class=\"qchips\" id=\"qChips\"></div>\n  <button class=\"btn primary\" id=\"qGo\">① 查询项目（带价格）</button>\n  </div>\n  <div class=\"qbar\" id=\"qBar\" style=\"display:none\"><span id=\"qBarTxt\"></span><button type=\"button\" id=\"qBarEdit\">改信息</button></div>\n  <div id=\"qOut\"></div>\n  </div>\n  </details>\n  </div>\n  <div class=\"inner\" id=\"inner\">\n    <div class=\"welcome\" id=\"welcome\">\n      <h1>直接说你要办的事</h1>\n      <p>我能查余额、找项目、查课程、下单、查进度、改备注、补刷、暂停。涉及下单这类会扣钱的操作，执行前一定先让你确认。</p>\n      <div class=\"qp\">\n        <button>查一下余额</button>\n        <button>学习通有哪些项目可以下单</button>\n        <button>查一下这个账号有哪些课程</button>\n        <button>查订单 12345 的进度</button>\n      </div>\n    </div>\n  </div>\n</div>\n\n<div class=\"composer\">\n  <div class=\"box\">\n    <textarea id=\"input\" rows=\"1\" placeholder=\"说一句话，比如：学习通刷高等数学\"></textarea>\n    <button class=\"send\" id=\"send\">↑</button>\n  </div>\n  <div class=\"tip\">Enter 发送 · Shift + Enter 换行</div>\n</div>\n\n<div class=\"modal\" id=\"modal\">\n  <div class=\"panel\">\n    <h3>设置</h3>\n    <div class=\"sub\">配置保存在本机服务端，不会上传。</div>\n    <label class=\"f\"><span>UID</span><input id=\"s_uid\" placeholder=\"如 2472\" /></label>\n    <label class=\"f\"><span>平台 API Key（留空不修改）</span><input id=\"s_key\" type=\"password\" placeholder=\"留空则保持不变\" /></label>\n    <label class=\"f\"><span>模型 Base URL</span><input id=\"s_base\" placeholder=\"https://open.bigmodel.cn/api/paas/v4\" /></label>\n    <label class=\"f\"><span>模型名称</span><input id=\"s_model\" placeholder=\"glm-5.3-flash\" /></label>\n    <label class=\"f\"><span>模型 API Key（留空不修改）</span><input id=\"s_llm\" type=\"password\" placeholder=\"智谱开放平台 Key\" /></label>\n    <div id=\"setMsg\"></div>\n    <div class=\"note\">悬浮提示：平台 Key 用于下单接口，模型 Key 用于对话。两个都要填，助手才能干活。</div>\n    <div class=\"foot\">\n      <button class=\"btn\" onclick=\"closeModal()\">取消</button>\n      <button class=\"btn\" id=\"btnTest\">测试</button>\n      <button class=\"btn primary\" id=\"btnSave\">保存</button>\n    </div>\n  </div>\n</div>\n\n<script>\nconst $ = (id) => document.getElementById(id);\nlet CFG = {uid:\"\", has_key:false, has_llm_key:false, model:\"glm-5.3-flash\", llm_base:\"https://open.bigmodel.cn/api/paas/v4\"};\nlet MSGS = [];          // 发给后端的原始消息\nlet BUSY = false;\nlet PENDING = null;\nlet NEED_TOKEN = false;\nconst IS_FILE = location.protocol === \"file:\";\n\n/* 口令验证成功后服务端会下发 Cookie，这里把地址栏里的 ?t= 抹掉，避免口令留在历史记录里。\n   不能用服务端 3xx 跳转——阿里云函数计算的默认域名禁止外部重定向。 */\nif (location.search) {\n  try { history.replaceState(null, \"\", location.pathname); } catch (e) {}\n}\n\nconst esc = (s) => String(s ?? \"\").replace(/[&<>\"]/g, c => ({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\"}[c]));\n\nfunction showFileHint(){\n  if ($(\"fileHint\")) return;\n  const d = document.createElement(\"div\");\n  d.id = \"fileHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.innerHTML = \"<b>你现在打开的是文件，不是网址</b><br>\"\n    + \"手机上跑不了服务，保存和下单都会失败。<br><br>\"\n    + \"正确做法：在<b>电脑</b>上双击启动脚本，手机连<b>同一个 WiFi</b>，\"\n    + \"然后在手机浏览器里输入启动窗口打印的「手机访问」地址（形如 <b>http://192.168.x.x:8765/?t=…</b>）。\";\n  $(\"inner\").prepend(d);\n}\n\nfunction showTokenHint(){\n  if ($(\"tokenHint\")) return;\n  const bad = sessionStorage.getItem(\"tkTried\") === \"1\";\n  sessionStorage.removeItem(\"tkTried\");\n  const d = document.createElement(\"div\");\n  d.id = \"tokenHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.style.boxSizing = \"border-box\";\n  d.style.minWidth = \"0\";\n  d.style.overflow = \"hidden\";\n  d.innerHTML = (bad ? \"<b>口令不对</b><br>再试一次，注意区分大小写。\" : \"<b>这台设备还没有访问权限</b><br>输入访问口令即可进入，一次输入记住 30 天。\")\n    + '<div style=\"margin-top:10px\">'\n    + '<input id=\"tkIn\" placeholder=\"访问口令\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" style=\"display:block;width:100%;box-sizing:border-box;padding:10px 11px;border:1px solid #ffd2d2;border-radius:8px;font-size:14px;background:#fff;color:#b13232;outline:none\" />'\n    + '<button id=\"tkGo\" style=\"display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:10px 16px;border:0;border-radius:8px;background:#e04a4a;color:#fff;font-size:14px;font-weight:600\">进入</button>'\n    + \"</div>\";\n  $(\"inner\").prepend(d);\n  const go = () => {\n    const v = ($(\"tkIn\").value || \"\").trim();\n    if (!v) return;\n    sessionStorage.setItem(\"tkTried\", \"1\");\n    location.replace(\"/?t=\" + encodeURIComponent(v));\n  };\n  $(\"tkGo\").onclick = go;\n  $(\"tkIn\").addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\") go(); });\n  setTimeout(() => { try { $(\"tkIn\").focus(); } catch (e) {} }, 100);\n}\n\nasync function loadCfg(){\n  if (IS_FILE){ showFileHint(); return; }\n  try{\n    const r = await fetch(\"/api/config\", {cache:\"no-store\"});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); return; }\n    CFG = await r.json();\n    NEED_TOKEN = false;\n    const h = $(\"tokenHint\"); if (h) h.remove();\n  }catch(e){}\n  const ok = CFG.has_key && CFG.has_llm_key;\n  const p = $(\"pill\");\n  if (ok){ p.className=\"pill on\"; p.innerHTML=\"<i></i>\"+esc(CFG.model); }\n  else { p.className=\"pill off\"; p.innerHTML=\"<i></i>待配置\"; }\n}\nloadCfg();\n\n/* ---------- 渲染 ---------- */\nfunction addUser(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row me\";\n  el.innerHTML = `<div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addBot(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\";\n  el.innerHTML = `<span class=\"avatar\"></span><div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addStep(label, ok, body){\n  const el = document.createElement(\"div\");\n  el.className = \"step\";\n  const json = typeof body === \"string\" ? body : JSON.stringify(body, null, 2);\n  el.innerHTML = `<details><summary><span class=\"dot ${ok?\"\":\"bad\"}\"></span>调用 <b>${esc(label)}</b> · ${ok?\"成功\":\"失败\"}</summary>\n    <pre>${esc(json ?? \"\")}</pre></details>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n}\nfunction addTyping(){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\"; el.id = \"typing\";\n  el.innerHTML = `<span class=\"avatar\"></span><div class=\"bubble\" style=\"color:#9aabc0\">正在处理…</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction scrollDown(){ const c=$(\"chat\"); c.scrollTop = c.scrollHeight; }\n\nfunction renderPending(p){\n  clearPending();\n  PENDING = p;\n  const keys = {username:\"账号\", password:\"密码\", classid:\"课程ID\", shuliang:\"数量\", beizhu:\"备注\", id:\"订单ID\", oid:\"订单ID\", pwd:\"新密码\", ids:\"订单ID列表\"};\n  const rows = Object.entries(p.args || {}).filter(([k,v])=>v!==\"\"&&v!=null).map(([k,v]) =>\n    `<div class=\"kv\"><span>${esc(keys[k]||k)}</span><b>${esc(v)}</b></div>`).join(\"\") || `<div class=\"kv\"><span>参数</span><b>无</b></div>`;\n  const el = document.createElement(\"div\");\n  el.className = \"pending\"; el.id = \"pending\";\n  el.innerHTML = `<h4>需要你确认：${esc(p.label)}</h4>\n    <div class=\"desc\">确认后立即提交，可能产生费用或改变订单状态。</div>\n    ${rows}\n    <div class=\"acts\">\n      <button class=\"btn\" id=\"pNo\">取消</button>\n      <button class=\"btn danger\" id=\"pYes\">确认执行</button>\n    </div>`;\n  $(\"inner\").appendChild(el);\n  $(\"pNo\").onclick = () => confirmAction(false);\n  $(\"pYes\").onclick = () => confirmAction(true);\n  scrollDown();\n}\nfunction clearPending(){\n  const el = $(\"pending\");\n  if (el) el.remove();\n  PENDING = null;\n}\n\n/* ---------- 交互 ---------- */\n/* 历史太长会让每次请求的 token 暴涨，按 user 边界裁掉最早的部分。\n   必须从 user 开始切，否则会留下没有归属的 tool 回执。 */\nfunction trimMsgs(){\n  const MAX = 40;\n  if (MSGS.length <= MAX) return;\n  let start = MSGS.length - MAX;\n  while (start < MSGS.length && MSGS[start].role !== \"user\") start++;\n  MSGS = MSGS.slice(start);\n}\n\nasync function callApi(url, body, ms){\n  const ctrl = new AbortController();\n  const timer = setTimeout(() => ctrl.abort(), ms);\n  try{\n    const r = await fetch(url, {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify(body), signal: ctrl.signal});\n    if (r.status === 401){\n      NEED_TOKEN = true; showTokenHint();\n      throw new Error(\"缺少访问口令\");\n    }\n    return await r.json();\n  } finally { clearTimeout(timer); }\n}\n\nasync function send(text){\n  if (BUSY || !text.trim()) return;\n  if (IS_FILE){\n    addBot(\"这是本地文件，没有服务可以连，发不出去。请按顶部红框里的方式，用网址打开。\");\n    return;\n  }\n  // 有未处理的确认卡时继续发消息，会让历史里出现「有 tool_call 但无回执」的残缺序列，\n  // 模型侧直接 400，且卡片会变成点不动的僵尸。\n  if (PENDING){\n    addBot(\"上面还有一张操作确认卡没处理，先点「确认执行」或「取消」，再来跟我说话。\");\n    return;\n  }\n  if (tryQuickParse(text)) return;\n  const w = $(\"welcome\"); if (w) w.remove();\n  BUSY = true; $(\"send\").disabled = true;\n\n  addUser(text);\n  MSGS.push({role:\"user\", content:text});\n  trimMsgs();\n  $(\"input\").value = \"\"; autoGrow();\n\n  const typing = addTyping();\n  try{\n    // 工具调用可能连续跑几轮，给 150 秒；超时明确告知，而不是让用户干等\n    const j = await callApi(\"/api/chat\", {messages: MSGS}, 150000);\n    typing.remove();\n    if (!j.ok){ MSGS.pop(); addBot(j.error || \"出错了\"); return; }\n    MSGS = j.messages;\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"我连着查了好几步还没得出结论。把需求说得再具体一点，或者拆成两步问，比如先问「有哪些课」再问「下单」。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    MSGS.pop();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"模型那边太久没回（超过 150 秒），已中断。稍后重试，或者把问题拆小一点。\");\n    else addBot(\"请求失败：\" + e.message);\n  } finally {\n    BUSY = false; $(\"send\").disabled = false;\n    loadCfg();\n  }\n}\n\nasync function confirmAction(approve){\n  if (!PENDING || BUSY) return;\n  const p = PENDING;\n  BUSY = true;\n  document.querySelectorAll(\"#pending .btn\").forEach(b => b.disabled = true);\n  clearPending();\n  const typing = addTyping();\n  try{\n    const j = await callApi(\"/api/chat/confirm\", {messages: MSGS, pending: p, approve}, 150000);\n    typing.remove();\n    if (!j.ok){\n      addBot((j.error || \"执行失败\") + \"\\n\\n这张卡已经作废，结果不确定。先别重复操作，用「查进度」确认一下订单状态。\");\n      return;\n    }\n    MSGS = j.messages;\n    addStep(p.label + (approve ? \"（已确认）\" : \"（已取消）\"), approve ? !!j.executed?.result?.ok : false, j.executed?.result?.body ?? j.executed?.result?.error);\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"工具调用步数到上限了。换个说法或拆成两步再问。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"确认请求超时（150 秒）。下单接口可能已经执行，先别重复点，用「查进度」核对订单状态。\");\n    else addBot(\"执行结果未知（网络或服务异常）：\" + e.message + \"\\n\\n先别重复点，用「查进度」确认订单状态。\");\n  } finally {\n    BUSY = false;\n    loadCfg();\n  }\n}\n\n$(\"send\").onclick = () => send($(\"input\").value);\n$(\"input\").addEventListener(\"keydown\", e => {\n  // 中文输入法选词时按 Enter 也会触发 keydown，不加这两个判断会误发半截拼音\n  if (e.key === \"Enter\" && !e.shiftKey && !e.isComposing && e.keyCode !== 229){\n    e.preventDefault(); send($(\"input\").value);\n  }\n});\nfunction autoGrow(){\n  const t = $(\"input\"); t.style.height = \"auto\";\n  t.style.height = Math.min(t.scrollHeight, 130) + \"px\";\n}\n$(\"input\").addEventListener(\"input\", autoGrow);\n\n/* 输入框长高时同步底部留白，否则会盖住最后一条消息 */\nconst composerEl = document.querySelector(\".composer\");\nfunction syncPad(){\n  $(\"chat\").style.paddingBottom = (composerEl.offsetHeight + 20) + \"px\";\n}\nif (window.ResizeObserver) new ResizeObserver(syncPad).observe(composerEl);\nwindow.addEventListener(\"resize\", syncPad);\ndocument.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => { $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus(); });\n\n/* 历史一旦被弄脏（例如某次响应残缺），后面怎么问都会 400，必须能一键重开 */\nconst WELCOME_HTML = $(\"welcome\").outerHTML;\nfunction bindQuick(){\n  document.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => {\n    $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus();\n  });\n}\nfunction resetChat(){\n  MSGS = []; PENDING = null;\n  var qr = $(\"qRow\"), card = $(\"quick\");\n  $(\"inner\").innerHTML = WELCOME_HTML;\n  if (qr){ try{ $(\"chat\").insertBefore(qr, $(\"inner\")); }catch(e){} }\n  if (card) card.open = false;\n  var sum = $(\"qSum\"); if (sum) sum.textContent = \"点开填账号密码，查项目、选课程\";\n  bindQuick();\n  $(\"input\").value = \"\"; autoGrow(); $(\"input\").focus();\n  loadCfg();\n}\n$(\"btnReset\").onclick = resetChat;\n\n/* ---------- 设置 ---------- */\nfunction openModal(){\n  $(\"s_uid\").value = CFG.uid || \"\";\n  $(\"s_key\").value = \"\"; $(\"s_llm\").value = \"\";\n  $(\"s_base\").value = CFG.llm_base || \"https://open.bigmodel.cn/api/paas/v4\";\n  $(\"s_model\").value = CFG.model || \"glm-5.3-flash\";\n  $(\"setMsg\").innerHTML = CFG.readonly\n    ? `<div class=\"note\" style=\"margin-top:12px\">这个部署的配置写在服务器环境变量里（UID / KEY / LLM_KEY），页面上改不了。要改请到 Cloudflare 后台的 Variables，保存后重新部署。</div>`\n    : \"\";\n  $(\"modal\").classList.add(\"open\");\n}\nfunction closeModal(){ $(\"modal\").classList.remove(\"open\"); }\n$(\"btnSet\").onclick = openModal;\n\nasync function saveCfg(silent){\n  if (IS_FILE){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\"><b>这是本地文件，没有服务，存不了。</b><br>手机上请用电脑启动后打印的「手机访问」地址打开，电脑上请用 http://127.0.0.1:8765。</div>`;\n    return false;\n  }\n  if (CFG.readonly){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这个部署的配置写在服务器环境变量里，页面上改不了。到 Cloudflare 后台的 Variables 里改 UID / KEY / LLM_KEY，保存后重新部署。</div>`;\n    return false;\n  }\n  const payload = {uid:$(\"s_uid\").value.trim(), key:$(\"s_key\").value.trim(),\n    llm_base:$(\"s_base\").value.trim(), model:$(\"s_model\").value.trim(), llm_key:$(\"s_llm\").value.trim()};\n  let r;\n  try{\n    r = await fetch(\"/api/config\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body: JSON.stringify(payload)});\n  }catch(e){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">连不上服务：${esc(e.message)}<br>确认电脑上的启动窗口还开着，并且手机和电脑连的是同一个 WiFi。</div>`;\n    return false;\n  }\n  if (r.status === 401){\n    NEED_TOKEN = true; showTokenHint();\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这台设备没有访问口令，保存不了。请用带 <b>?t=…</b> 的完整链接打开一次。</div>`;\n    return false;\n  }\n  if (!r.ok){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存失败（HTTP ${r.status}），请确认服务还在运行。</div>`;\n    return false;\n  }\n  try{ CFG = await r.json(); }\n  catch(e){ $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存返回内容异常，请检查服务日志。</div>`; return false; }\n  $(\"setMsg\").innerHTML = `<div class=\"note\" style=\"margin-top:12px\">已保存</div>`;\n  loadCfg();\n  if (!silent) setTimeout(closeModal, 600);\n  return true;\n}\n$(\"btnSave\").onclick = () => saveCfg(false);\n$(\"btnTest\").onclick = async () => {\n  if (!(await saveCfg(true))) return;\n  const box = $(\"setMsg\");\n  box.innerHTML = `<div class=\"note\" style=\"margin-top:12px\">正在测试…</div>`;\n  try{\n    const r = await fetch(\"/api/chat\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify({messages:[{role:\"user\", content:\"查一下余额\"}]})});\n    const j = await r.json();\n    if (!j.ok){ box.innerHTML = `<div class=\"errbox\">${esc(j.error)}</div>`; return; }\n    const last = [...(j.messages||[])].reverse().find(m => m.role === \"assistant\" && m.content);\n    box.innerHTML = `<div class=\"note\" style=\"margin-top:12px;color:#0a6e4f;background:#f2fdf8;border-color:#bfe8d6\">\n      连接成功。助手回复：${esc((last && last.content) || \"（无内容）\")}</div>`;\n  }catch(e){ box.innerHTML = `<div class=\"errbox\">${esc(e.message)}</div>`; }\n};\n$(\"modal\").addEventListener(\"click\", e => { if (e.target === $(\"modal\")) closeModal(); });\nautoGrow();\nsyncPad();\n\n/* ================= 文字识别下单 / 批量刷课 ================= */\n\nvar PLAT_ALIAS = [\n  [\"学习通\",\"学习通\"],[\"超星\",\"学习通\"],[\"chaoxing\",\"学习通\"],\n  [\"智慧树\",\"智慧树\"],[\"知到\",\"智慧树\"],[\"zhihuishu\",\"智慧树\"],\n  [\"国开\",\"国开\"],[\"国家开放大学\",\"国开\"],\n  [\"青书\",\"青书\"],[\"雨课堂\",\"雨课堂\"],[\"职教云\",\"职教云\"],\n  [\"智慧职教\",\"智慧职教\"],[\"学小易\",\"学小易\"],[\"钉钉\",\"钉钉\"]\n];\n\nfunction detectPlat(t){\n  var s = String(t||\"\").toLowerCase();\n  for (var i=0;i<PLAT_ALIAS.length;i++){\n    if (s.indexOf(String(PLAT_ALIAS[i][0]).toLowerCase()) >= 0) return PLAT_ALIAS[i][1];\n  }\n  return \"\";\n}\n\n/* 解析一行：账号 / 密码 / 平台 / 课程 */\nfunction parseOneOrder(line){\n  var t = String(line||\"\").trim();\n  if (!t) return null;\n  var account = \"\", password = \"\", m;\n\n  m = t.match(/(?:账号|帐号|用户名|学号|手机号|username|user)\\s*[:：=]?\\s*([A-Za-z0-9_.@\\-]{4,40})/i);\n  if (m) account = m[1];\n  if (!account){\n    m = t.match(/(?:^|[^0-9])(1[3-9][0-9]{9})(?![0-9])/);\n    if (m) account = m[1];\n  }\n\n  m = t.match(/(?:密码|口令|password|passwd|pass|pwd)\\s*[:：=]?\\s*([^\\s，,。；;、]{4,60})/i);\n  if (m) password = m[1];\n  if (!password){\n    var parts = t.split(/[\\s,，]+/).filter(Boolean);\n    for (var i=1;i<parts.length;i++){\n      var p = parts[i];\n      if (p === account) continue;\n      if (/^[A-Za-z0-9_.@\\-]{4,40}$/.test(p) && /[A-Za-z]/.test(p) && /[0-9]/.test(p)){ password = p; break; }\n    }\n  }\n  if (!account || !password) return null;\n\n  var platform = detectPlat(t);\n  var rest = t;\n  rest = rest.split(account).join(\" \");\n  rest = rest.split(password).join(\" \");\n  rest = rest.replace(/(账号|帐号|密码|口令|用户名|学号|手机号|平台|课程|帮我|下单|刷课|刷|一下|这个|的)/g, \" \");\n  for (var j=0;j<PLAT_ALIAS.length;j++) rest = rest.split(PLAT_ALIAS[j][0]).join(\" \");\n  rest = rest.replace(/[：:，,。；;、=【】\\[\\]（）()<>《》\"'`|]/g, \" \").replace(/\\s+/g, \" \").trim();\n  /* 去掉句首残留的连接词：「用 形势与政策」→「形势与政策」 */\n  rest = rest.replace(/^(?:用|把|给|帮我|帮忙|刷)\\s*/, \"\").trim();\n\n  return { account: account, password: password, platform: platform, course: rest.slice(0, 30) };\n}\n\n/* 解析整段文字，可能得到多个任务 */\nfunction parseOrderText(text){\n  var raw = String(text||\"\");\n  var lines = raw.split(/\\n+/).map(function(s){ return s.trim(); }).filter(Boolean);\n  var out = [];\n  lines.forEach(function(ln){\n    var tagCount = (ln.match(/(账号|帐号|手机号|用户名)/g) || []).length;\n    if (tagCount >= 2){\n      var segs = ln.split(/(?=(?:账号|帐号|手机号|用户名)\\s*[:：])/).map(function(s){ return s.trim(); }).filter(Boolean);\n      segs.forEach(function(sg){ var r = parseOneOrder(sg); if (r) out.push(r); });\n    } else {\n      var r = parseOneOrder(ln);\n      if (r) out.push(r);\n    }\n  });\n  if (!out.length){ var one = parseOneOrder(raw); if (one) out.push(one); }\n  var seen = {};\n  return out.filter(function(o){\n    var k = o.account + \"|\" + o.course;\n    if (seen[k]) return false;\n    seen[k] = 1;\n    return true;\n  });\n}\n\n/* 在 send() 里拦截：识别成功就不再走模型 */\nfunction tryQuickParse(text){\n  var items = [];\n  try{ items = parseOrderText(text); }catch(e){ return false; }\n  if (!items.length) return false;\n  var w = $(\"welcome\"); if (w) w.remove();\n  addUser(text);\n  $(\"input\").value = \"\"; autoGrow();\n  if (items.length >= 2) openBatchSheet(items);\n  else openOrderSheet(items[0]);\n  return true;\n}\n\n/* 单个账号：把识别到的信息直接填进快速下单卡片，卡片在对话流里展开 */\nfunction openOrderSheet(p){\n  var card = $(\"quick\"), row = $(\"qRow\"), inner = $(\"inner\");\n  $(\"qPlat\").value = p.platform || \"\";\n  $(\"qUser\").value = p.account || \"\";\n  $(\"qPass\").value = p.password || \"\";\n  $(\"qCourse\").value = p.course || \"\";\n\n  /* 把卡片挪到刚发出的那条消息下面，像一条新的对话 */\n  if (card && row && inner && row.parentNode !== inner) inner.appendChild(row);\n  if (card) card.open = true;\n\n  var bits = [];\n  if (p.platform) bits.push(p.platform);\n  if (p.account) bits.push(p.account);\n  if (p.course) bits.push(p.course);\n  var sum = $(\"qSum\");\n  if (sum) sum.textContent = (bits.join(\" · \") || \"信息已填好\") + \" · 可改\";\n\n  if (card){\n    try{\n      card.classList.remove(\"flash\");\n      void card.offsetWidth;\n      card.classList.add(\"flash\");\n    }catch(e){}\n    setTimeout(function(){ try{ card.scrollIntoView({behavior:\"smooth\", block:\"start\"}); }catch(e){} }, 60);\n  }\n  qCompact(false);\n  /* 只查项目列表，不扣费；查出来直接让用户点「查课程 / 下单」 */\n  if (p.platform) setTimeout(function(){ try{ quickQuery(); }catch(e){} }, 320);\n  else setTimeout(function(){ try{ $(\"qPlat\").focus(); }catch(e){} }, 320);\n}\n\nfunction closeOrderSheet(){ var c = $(\"quick\"); if (c) c.open = false; }\n\n/* 多个账号：批量面板 */\nfunction openBatchSheet(items){\n  var plat = \"\";\n  for (var i=0;i<items.length;i++){ if (items[i].platform){ plat = items[i].platform; break; } }\n\n  var old = $(\"btRow\"); if (old) old.parentNode.removeChild(old);\n  var w = $(\"welcome\"); if (w) w.remove();\n\n  var row = document.createElement(\"div\");\n  row.className = \"row bot qrow\"; row.id = \"btRow\";\n  row.innerHTML = '<span class=\"avatar\"></span>'\n    + '<div class=\"qcard\">'\n    +   '<div class=\"qcard-h\"><b>批量刷课</b><span id=\"btTip\">正在读取项目…</span></div>'\n    +   '<div class=\"qbody\">'\n    +     '<label class=\"lg\">用哪个项目<select id=\"btProj\"></select></label>'\n    +     '<div class=\"batch-list\" id=\"btList\"></div>'\n    +     '<div class=\"qmsg\" id=\"btSum\"></div>'\n    +     '<button class=\"btn primary\" id=\"btGo\" disabled>开始执行</button>'\n    +   '</div>'\n    + '</div>';\n  $(\"inner\").appendChild(row);\n\n  $(\"btTip\").textContent = items.length + \" 个账号 · \" + plat + \" · 正在读取项目…\";\n  $(\"btSum\").textContent = \"\";\n  $(\"btGo\").disabled = true;\n  $(\"btProj\").innerHTML = \"\";\n  $(\"btList\").innerHTML = items.map(function(o, i){\n    return '<div class=\"bt-row\" data-bt=\"' + i + '\">'\n      + '<span class=\"bt-a\">' + esc(o.account) + '</span>'\n      + '<span class=\"bt-c\">' + esc(o.course || \"未指定课程\") + '</span>'\n      + '<span class=\"bt-s\">待处理</span></div>';\n  }).join(\"\");\n  try{ row.scrollIntoView({behavior:\"smooth\", block:\"start\"}); }catch(e){}\n\n  if (!plat){\n    $(\"btTip\").textContent = items.length + \" 个账号 · 没认出平台\";\n    $(\"btSum\").textContent = \"每行末尾带上平台名（例如「学习通」）再发一次，我就能直接排单。\";\n    return;\n  }\n\n  fetch(\"/api/classes\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body:JSON.stringify({platform:plat})})\n    .then(function(r){ return r.json(); })\n    .then(function(j){\n      var groups = [];\n      if (j && j.ok && j.groups){\n        j.groups.forEach(function(g){\n          (g.options || []).forEach(function(o){\n            var plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim() || o.name;\n            groups.push({ cid:o.cid, name:plain, price:o.price, kind:g.kind_name, channel:o.channel || \"\" });\n          });\n        });\n      }\n      if (!groups.length){\n        $(\"btTip\").textContent = \"没查到「\" + plat + \"」的项目。把平台名写清楚一点（例如「学习通」）再发一次。\";\n        return;\n      }\n      var sel = $(\"btProj\");\n      sel.innerHTML = groups.map(function(g, i){\n        return '<option value=\"' + i + '\">' + esc(g.name) + ' · ¥' + esc(g.price) + ' · ' + esc(g.kind) + '</option>';\n      }).join(\"\");\n\n      var def = 0;\n      for (var k=0;k<groups.length;k++){ if (/全包/.test(groups[k].name)) { def = k; break; } }\n      sel.value = String(def);\n\n      var refresh = function(){\n        var g = groups[Number(sel.value) || 0];\n        var total = (Number(g.price || 0) * items.length).toFixed(2);\n        $(\"btSum\").textContent = \"共 \" + items.length + \" 单，预计 ¥\" + total + \"。点开始后逐个账号查课并提交。\";\n      };\n      refresh();\n      sel.onchange = refresh;\n\n      $(\"btTip\").textContent = items.length + \" 个账号 · \" + plat + \" · 选好项目再开始\";\n      $(\"btGo\").disabled = false;\n      $(\"btGo\").onclick = function(){\n        var g = groups[Number(sel.value) || 0];\n        runBatch(items, g);\n      };\n    })\n    .catch(function(e){\n      $(\"btTip\").textContent = \"读项目失败：\" + (e && e.message ? e.message : \"网络异常\");\n    });\n}\n\nfunction closeBatchSheet(){\n  if (BATCH_RUNNING){ $(\"btSum\").textContent = \"正在执行，跑完再收起。\"; return; }\n  var r = $(\"btRow\"); if (r && r.parentNode) r.parentNode.removeChild(r);\n}\n\nvar BATCH_RUNNING = false;\n\n/* 课程名模糊匹配：用户写「马克思主义」，库里是「马克思主义基本原理」 */\nfunction matchCourse(courses, kw){\n  var k = String(kw || \"\").toLowerCase().replace(/\\s/g, \"\");\n  var alive = courses.filter(function(c){ return !c.ordered; });\n  if (!k) return alive.length === 1 ? alive[0] : null;\n  var hit = null;\n  for (var i=0;i<courses.length;i++){\n    var n = String(courses[i].name || \"\").toLowerCase().replace(/\\s/g, \"\");\n    if (n.indexOf(k) >= 0){ hit = courses[i]; break; }\n  }\n  if (hit) return hit;\n  var k2 = k.replace(/[课程]$/, \"\");\n  if (k2 && k2 !== k){\n    for (var j=0;j<courses.length;j++){\n      var n2 = String(courses[j].name || \"\").toLowerCase().replace(/\\s/g, \"\");\n      if (n2.indexOf(k2) >= 0) return courses[j];\n    }\n  }\n  return null;\n}\n\n/* 批量执行：一个一个来，失败不影响后面的 */\nfunction runBatch(items, proj){\n  var btn = $(\"btGo\");\n  BATCH_RUNNING = true;\n  if (btn) btn.disabled = true;\n  var tk = \"\";\n  try{ tk = localStorage.getItem(\"pt_token\") || \"\"; }catch(e){}\n  var ok = 0, bad = 0, skip = 0, stop = false;\n\n  var setCell = function(i, text, cls){\n    var cell = document.querySelector('[data-bt=\"' + i + '\"] .bt-s');\n    if (!cell) return;\n    cell.textContent = text;\n    cell.className = \"bt-s\" + (cls ? \" \" + cls : \"\");\n  };\n\n  var step = function(i){\n    if (i >= items.length || stop){\n      BATCH_RUNNING = false;\n      $(\"btSum\").textContent = \"完成：成功 \" + ok + \" 个，失败 \" + bad + \" 个\" + (skip ? \"，跳过 \" + skip + \" 个\" : \"\") + \"。\"\n        + (stop ? \"\" : \"已结束，防止重复下单，这个按钮不再可用；要重跑就关掉面板重新发一次。\");\n      if (btn){ btn.disabled = true; btn.textContent = stop ? \"已中止\" : \"已完成\"; }\n      return;\n    }\n    var it = items[i];\n    setCell(i, \"查课程…\");\n    fetch(\"/api/qcourse\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify({platform: proj.cid, account: it.account, password: it.password, school: \"\", pt_token: tk})})\n      .then(function(r){ return r.json(); })\n      .then(function(j){\n        if (j && (j.need_login || j.no_token)){\n          stop = true;\n          BATCH_RUNNING = false;\n          setCell(i, \"需要登录平台\", \"bad\");\n          $(\"btSum\").textContent = \"平台登录态失效。先关掉这个框，用单个账号点一次「查课程」完成登录（要填验证码），再回来批量。\";\n          if (btn) btn.disabled = false;\n          return;\n        }\n        if (!j || !j.ok || !j.courses || !j.courses.length){\n          bad++; setCell(i, \"查不到课程\", \"bad\"); setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        var hit = matchCourse(j.courses, it.course);\n        if (!hit){\n          bad++; setCell(i, \"没匹配到「\" + (it.course || \"?\") + \"」\", \"bad\");\n          setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        if (hit.ordered){\n          skip++; setCell(i, \"已下过，跳过\", \"bad\");\n          setTimeout(function(){ step(i + 1); }, 600); return;\n        }\n        setCell(i, \"提交中…\");\n        return fetch(\"/api/qorder\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n          body: JSON.stringify({platform: proj.cid, account: it.account, password: it.password,\n            courses:[{id: hit.id, name: hit.name}], pt_token: tk})})\n          .then(function(r2){ return r2.json(); })\n          .then(function(j2){\n            var d = (j2 && j2.ok && j2.body && j2.body.data) || {};\n            if (j2 && j2.ok && !d.failCount){\n              ok++; rememberCourse(hit.name);\n              setCell(i, \"已提交 · \" + String(hit.name).slice(0, 10), \"ok\");\n            } else {\n              bad++;\n              var why = (d.failMessages && d.failMessages[0]) || (j2 && j2.error) || \"提交失败\";\n              setCell(i, String(why).slice(0, 18), \"bad\");\n            }\n            setTimeout(function(){ step(i + 1); }, 700);\n          });\n      })\n      .catch(function(e){\n        bad++; setCell(i, \"网络错误\", \"bad\");\n        setTimeout(function(){ step(i + 1); }, 600);\n      });\n  };\n  step(0);\n}\n\n/* ---------- 快速下单：不经模型，直接查库下单 ---------- */\nfunction qmsg(t, bad){ $(\"qOut\").innerHTML = `<div class=\"qmsg ${bad?\"bad\":\"\"}\">${esc(t)}</div>`; }\nasync function quickQuery(){\n  const plat = $(\"qPlat\").value.trim();\n  if (!plat){ $(\"qPlat\").focus(); return; }\n  try{ localStorage.setItem(\"kiss_plat\", plat); localStorage.setItem(\"kiss_user\", $(\"qUser\").value.trim()); }catch(e){}\n  $(\"qGo\").disabled = true;\n  qmsg(\"正在查这个平台有哪些项目…\");\n  try{\n    const r = await fetch(\"/api/classes\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({platform:plat})});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); qmsg(\"需要访问口令\", true); return; }\n    const j = await r.json();\n    if (!j.ok){ qmsg(j.error || \"查询失败\", true); return; }\n    const out = $(\"qOut\");\n    if (j.platforms && !j.groups){\n      qmsg(`没找到「${plat}」的项目，换个说法试试，或者点下面这些：`);\n      const box = document.createElement(\"div\");\n      box.className = \"qp\";\n      (j.platforms || []).slice(0, 8).forEach(p => {\n        const b = document.createElement(\"button\");\n        b.textContent = p.platform;\n        b.onclick = () => { $(\"qPlat\").value = p.platform; quickQuery(); };\n        box.appendChild(b);\n      });\n      out.appendChild(box);\n      return;\n    }\n    if (!j.groups || !j.groups.length){ qCompact(false); qmsg(\"这个平台暂时没有可下单的项目。\", true); return; }\n    out.innerHTML = \"\";\n    qCompact(true);\n    const head = document.createElement(\"div\");\n    head.className = \"qmsg\";\n    head.textContent = \"以下是可下单的项目（带价格）。点「查课程」看这个项目能刷哪些课，点「下单」直接去刷。\";\n    out.appendChild(head);\n    let n = 0;\n    j.groups.forEach(g => {\n      g.options.forEach(o => {\n        n++;\n        const row = document.createElement(\"div\");\n        row.className = \"qopt\";\n        const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n        row.innerHTML = `<div class=\"qi\"><b>${esc(plain || o.name || \"项目\")}</b><em>¥${esc(o.price)} · 项目：${esc(g.kind_name)}${o.channel ? \" · \" + esc(o.channel) : \"\"}</em></div>`;\n        const bq = document.createElement(\"button\");\n        bq.className = \"sub\";\n        bq.textContent = \"查课程\";\n        bq.onclick = () => queryCourses(o, g.kind_name);\n        const btn = document.createElement(\"button\");\n        btn.textContent = \"下单\";\n        btn.onclick = () => quickOrder(o, g.kind_name);\n        row.appendChild(bq);\n        row.appendChild(btn);\n        out.appendChild(row);\n      });\n    });\n    const tip = document.createElement(\"div\");\n    tip.className = \"qmsg\";\n    tip.textContent = `共 ${n} 个项目可选，价格是单价。项目里能刷的课要点「查课程」才看得到；填了账号密码才能查。`;\n    out.appendChild(tip);\n  }catch(e){ qmsg(\"连不上服务：\" + e.message, true); }\n  finally { $(\"qGo\").disabled = false; }\n}\n/* 查完项目后把表单收成一行，卡片保持一屏内；点「改信息」再展开 */\nfunction qCompact(on){\n  var f = $(\"qForm\"), b = $(\"qBar\"), sum = $(\"qSum\");\n  if (!f || !b) return;\n  if (on){\n    var bits = [];\n    [\"qPlat\",\"qUser\",\"qCourse\"].forEach(function(id){\n      var v = $(id) && $(id).value.trim();\n      if (v) bits.push(v);\n    });\n    var t = $(\"qBarTxt\"); if (t) t.textContent = bits.join(\" · \") || \"信息已填好\";\n    if (sum) sum.textContent = \"已填入，可改\";\n    f.style.display = \"none\"; b.style.display = \"flex\";\n  } else {\n    f.style.display = \"\"; b.style.display = \"none\";\n  }\n}\n\n/* 查课程失败时按原因给具体提示，别把平台原话直接丢给用户 */\nfunction qcErrTip(j){\n  const b = j.body || {};\n  const dm = b.data || {};\n  const raw = String(b.msg || dm.msg || j.error || \"\").trim();\n  if (/密码错误|账号冻结|账号或密码|密码不正确|登录失败/.test(raw)) {\n    return \"平台账号登录失败：\" + raw + \"。请核对这个平台的账号和密码，密码结尾不要带英文句点。\";\n  }\n  if (/验证码/.test(raw)) return \"验证码不对或已过期，换一张再试。\";\n  if (/冻结|封禁|异常/.test(raw)) return \"账号被平台判定异常：\" + raw + \"。先在这个平台的 App 里登录一次，确认账号正常。\";\n  if (/不支持|渠道/.test(raw)) return \"这个项目不支持查课程：\" + raw + \"。可以换个项目，或直接按课程名提交。\";\n  if (/发生错误/.test(raw)) return \"这个项目查不到课程（平台返回：发生错误）。可能是该项目不支持按账号查课，换个项目试试。\";\n  if (raw) return \"查课程失败：\" + raw;\n  return \"查课程失败，平台没有返回原因。\";\n}\n\n/* 统一查课入口：成功就渲染课程勾选，需要登录就弹登录框 */\nasync function loadCourses(o, kindName, user, pass, mode){\n  const r = await fetch(\"/api/qcourse\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n    body:JSON.stringify({platform:o.cid, account:user, password:pass, school:\"\", pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n  const j = await r.json();\n  if (j.ok && j.courses && j.courses.length){ renderPick(o, kindName, j.courses, user, pass); return \"picked\"; }\n  if (j.need_login || j.no_token){ try{ localStorage.removeItem(\"pt_token\"); }catch(e){} renderLogin(o, kindName, user, pass, mode); return \"login\"; }\n  if (!j.ok){ qmsg(qcErrTip(j), true); return \"fail\"; }\n  return \"empty\";\n}\n\n/* 「查课程」：只看这个项目下有哪些课，不提交、不扣费 */\nasync function queryCourses(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){\n    $(\"qUser\").focus();\n    qmsg(\"先在上面填账号和密码（这个项目对应平台的账号），才能查它有哪些课程。\", true);\n    return;\n  }\n  qmsg(\"正在查「\" + kindName + \"」这个项目的课程…\");\n  try{ await loadCourses(o, kindName, user, pass, \"query\"); }\n  catch(e){ qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"，检查网络后重试。\", true); }\n}\n\n/* 「下单」：先查课，勾选后走平台后台批量下单；查不到再让用户决定是否按课程名提交 */\nasync function quickOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  qmsg(\"正在查你账号里的课程…\");\n  let st;\n  try{ st = await loadCourses(o, kindName, user, pass); }\n  catch(e){\n    qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"。检查网络后重试。\", true);\n    return;\n  }\n  if (st === \"picked\" || st === \"login\") return;\n  if (st === \"fail\"){\n    const again = document.createElement(\"button\");\n    again.className = \"btn\";\n    again.style.marginTop = \"8px\";\n    again.style.width = \"100%\";\n    again.textContent = \"仍按课程名提交（不查课，可能刷错课）\";\n    again.onclick = () => { again.disabled = true; legacyOrder(o, kindName); };\n    $(\"qOut\").appendChild(again);\n    return;\n  }\n  legacyOrder(o, kindName);\n}\n\n\n/* 平台后台登录浮层：账号 + 密码 + 验证码，登录后自动重试查课 */\nfunction renderLogin(o, kindName, user, pass, mode){\n  const prev = document.getElementById(\"ptSheet\");\n  if (prev) prev.remove();\n  const wrap = document.createElement(\"div\");\n  wrap.className = \"sheet\";\n  wrap.id = \"ptSheet\";\n  wrap.innerHTML = '<div class=\"sheet-box\">'\n    + '<div class=\"sheet-h\">登录平台<span id=\"ptClose\">关闭</span></div>'\n    + '<div class=\"qmsg\" id=\"ptTip\">填你在这个刷课平台（nanduwk.com）的账号和密码，跟学习通无关。账号密码会记在这台手机上，验证码填一次就够，之后不用再登。</div>'\n    + '<div id=\"ptCred\" style=\"display:none\">'\n    + '<label class=\"lg\">平台账号<input id=\"ptU\" placeholder=\"手机号 / 用户名\" autocomplete=\"off\"></label>'\n    + '<label class=\"lg\">平台密码<input id=\"ptP\" type=\"password\" placeholder=\"登录密码\"></label>'\n    + '</div>'\n    + '<div class=\"qmsg\" id=\"ptWho\" style=\"display:none\"></div>'\n    + '<label class=\"lg\">验证码<div class=\"caprow\"><input id=\"ptC\" placeholder=\"右侧 4 位字符\" autocomplete=\"off\"><img id=\"ptImg\" alt=\"验证码\" title=\"点击换一张\"></div></label>'\n    + '<div class=\"qmsg\" id=\"ptMsg\"></div><div class=\"capTip\">看不清？点图片换一张，长按可放大</div>'\n    + '<div class=\"qmsg\" id=\"ptSwitch\" style=\"display:none\"><a href=\"javascript:void 0\" id=\"ptSwitchA\">换个账号登录</a></div>'\n    + '<button class=\"btn primary\" id=\"ptGo\">登录并查询</button>'\n    + '<button class=\"btn ghost\" id=\"ptSkip\">不登录，直接下单（按课程名匹配）</button>'\n    + '</div>';\n  document.body.appendChild(wrap);\n\n  let capUuid = \"\";\n  let savedCred = false;\n  const loadCap = async () => {\n    try{\n      const r = await fetch(\"/api/ptcaptcha\");\n      const j = await r.json();\n      if (j.ok){ $(\"ptImg\").src = j.image; capUuid = j.uuid; }\n      else { $(\"ptMsg\").textContent = (j.error || \"验证码加载失败\") + \"，点这里换一张\"; $(\"ptMsg\").onclick = loadCap; }\n    }catch(e){}\n  };\n  loadCap();\n  $(\"ptImg\").onclick = loadCap;\n  fetch(\"/api/ptstatus\").then(r => r.json()).then(s => {\n    if (!s || !s.saved) return;\n    savedCred = true;\n    $(\"ptCred\").style.display = \"none\";\n    $(\"ptWho\").style.display = \"block\";\n    $(\"ptWho\").textContent = \"账号 \" + (s.account || \"云端已记住\") + \"，密码云端已存，只需填右边验证码。\";\n    try{ $(\"ptTip\").textContent = \"账号密码云端已存，这次只需填右边 4 位验证码，填完就不用再登了。\"; }catch(e){}\n    const a = $(\"ptSwitch\");\n    if (a) a.style.display = \"inline\";\n  }).catch(() => {});\n  $(\"ptImg\").onerror = () => { $(\"ptMsg\").textContent = \"验证码没加载出来，点图片重试\"; };\n  try{\n    const su = localStorage.getItem(\"pt_u\"), sp = localStorage.getItem(\"pt_p\");\n    if (su && !$(\"ptU\").value) $(\"ptU\").value = su;\n    if (sp && !$(\"ptP\").value) $(\"ptP\").value = sp;\n    if (su) $(\"ptC\").focus();\n  }catch(e){}\n  const sw = $(\"ptSwitchA\");\n  if (sw) sw.onclick = () => {\n    savedCred = false;\n    $(\"ptCred\").style.display = \"block\";\n    $(\"ptWho\").style.display = \"none\";\n    $(\"ptSwitch\").style.display = \"none\";\n    $(\"ptU\").focus();\n  };\n  $(\"ptClose\").onclick = () => wrap.remove();\n  if (mode === \"query\"){\n    $(\"ptSkip\").style.display = \"none\";\n    $(\"ptTip\").textContent = \"填一次验证码就能看这个项目下有哪些课程。账号密码云端已存，跟学习通登录无关。\";\n  } else {\n    $(\"ptSkip\").onclick = () => { wrap.remove(); legacyOrder(o, kindName); };\n  }\n  wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };\n\n  $(\"ptGo\").onclick = async () => {\n    const u = $(\"ptU\").value.trim(), pw = $(\"ptP\").value, cv = $(\"ptC\").value.trim();\n    if (!savedCred && (!u || !pw)){ $(\"ptMsg\").textContent = \"账号和密码都要填\"; return; }\n    if (!cv){ $(\"ptMsg\").textContent = \"请填右边的验证码\"; return; }\n    $(\"ptGo\").disabled = true;\n    $(\"ptMsg\").textContent = \"正在登录…\";\n    try{\n      const r = await fetch(\"/api/ptlogin\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify(savedCred ? {uuid:capUuid, captcha:cv} : {username:u, password:pw, uuid:capUuid, captcha:cv})});\n      const j = await r.json();\n      if (!j.ok){\n        $(\"ptMsg\").textContent = j.error || \"登录失败\";\n        $(\"ptGo\").disabled = false;\n        loadCap();\n        return;\n      }\n      try{ if(!savedCred){ localStorage.setItem(\"pt_u\", u); localStorage.setItem(\"pt_p\", pw); } if (j.token) localStorage.setItem(\"pt_token\", j.token); }catch(e){}\n      $(\"ptMsg\").textContent = \"登录成功，正在查课程…\";\n      wrap.remove();\n      if (mode === \"query\") queryCourses(o, kindName); else quickOrder(o, kindName);\n    }catch(e){\n      $(\"ptMsg\").textContent = \"登录失败：\" + e.message;\n      $(\"ptGo\").disabled = false;\n    }\n  };\n}\n\nfunction renderPick(o, kindName, courses, user, pass){\n  const projName = String(o.name || \"\").replace(o.channel || \"\", \"\").trim() || kindName;\n  const out = $(\"qOut\");\n  out.innerHTML = \"\";\n  const box = document.createElement(\"div\");\n  box.className = \"pick\";\n  box.innerHTML = '<div class=\"pick-h\">课程 ' + courses.length + ' 门 · 项目：' + esc(projName) + ' ¥' + esc(o.price) + '</div>'\n    + '<div class=\"pick-sub\">勾选要刷的课程（标「已下过」的不能重复下单）</div>'\n    + '<input class=\"pick-s\" id=\"qFilter\" placeholder=\"搜索课程名\" autocomplete=\"off\">'\n    + '<div class=\"pick-l\" id=\"qList\"></div>'\n    + '<div class=\"pick-f\"><span id=\"qSelN\">已选 0 门</span><button class=\"btn primary\" id=\"qSubmit\">提交</button></div>';\n  out.appendChild(box);\n\n  const listEl = box.querySelector(\"#qList\");\n  const sel = new Set();\n  const setN = () => { box.querySelector(\"#qSelN\").textContent = \"已选 \" + sel.size + \" 门\"; };\n  const draw = (kw) => {\n    const k = String(kw || \"\").toLowerCase();\n    listEl.innerHTML = \"\";\n    courses.filter(c => !k || c.name.toLowerCase().includes(k)).forEach(c => {\n      const row = document.createElement(\"label\");\n      row.className = \"pick-row\" + (c.ordered ? \" done\" : \"\");\n      row.innerHTML = '<input type=\"checkbox\"' + (c.ordered ? \" disabled\" : \"\") + (sel.has(c.id) ? \" checked\" : \"\")\n        + '><span>' + esc(c.name) + (c.ordered ? ' <i>已下过</i>' : \"\") + '</span>';\n      const cb = row.querySelector(\"input\");\n      cb.onchange = () => { if (cb.checked) sel.add(c.id); else sel.delete(c.id); setN(); };\n      listEl.appendChild(row);\n    });\n  };\n  draw(\"\");\n  box.querySelector(\"#qFilter\").oninput = (e) => draw(e.target.value);\n  box.querySelector(\"#qSubmit\").onclick = async () => {\n    if (!sel.size){ qmsg(\"至少勾一门课。\", true); return; }\n    const picked = courses.filter(c => sel.has(c.id)).map(c => ({ id: c.id, name: c.name }));\n    if (!confirm(\"确认提交 \" + picked.length + \" 门课？\\n\\n\" + picked.map(c => \"· \" + c.name).join(\"\\n\")\n      + \"\\n\\n账号：\" + user + \"\\n项目：\" + projName + \"\\n\\n点「确定」立即提交并扣费。\")) return;\n    qmsg(\"正在提交…\");\n    try{\n      const r = await fetch(\"/api/qorder\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify({platform:o.cid, account:user, password:pass, courses:picked, pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n      const j = await r.json();\n      if (j.ok){\n        const d = (j.body && j.body.data) || {};\n        rememberCourse(picked[0].name);\n        const fail = (d.failMessages && d.failMessages.length) ? (\"，原因：\" + d.failMessages.join(\"；\")) : \"\";\n        qmsg(\"提交完成：成功 \" + (d.successCount != null ? d.successCount : \"-\") + \" 门，失败 \"\n          + (d.failCount != null ? d.failCount : \"-\") + \" 门\" + fail + \"。\");\n      } else {\n        qmsg(\"提交失败：\" + (j.error || (j.body && j.body.msg) || \"未知原因\"), true);\n      }\n    }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n  };\n}\n\nasync function legacyOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  const course = ($(\"qCourse\") ? $(\"qCourse\").value.trim() : \"\");\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n  const kc = course || plain || o.name;\n  if (!confirm(`确认下单？\\n\\n项目：${kindName}\\n商品：${o.channel||\"\"}${plain}\\n课程：${course || \"未填，按商品名提交\"}\\n价格：¥${o.price}\\n账号：${user}\\n\\n点「确定」立即提交，会从平台余额扣费。`)) return;\n  qmsg(\"正在提交…\");\n  try{\n    const r = await fetch(\"/api/call\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n      body:JSON.stringify({act:\"add\", params:{username:user, password:pass, classid:o.cid, kcname:kc}})});\n    const j = await r.json();\n    const body = j.body || j;\n    if (body && String(body.code) === \"1\"){\n      const d = body.data || {};\n      rememberCourse(kc);\n      qmsg(`下单成功，订单号 ${d.id || d.orderid || d.oid || \"见订单查询\"}。想看进度就问我「查订单」。`);\n    } else {\n      qmsg(\"下单失败：\" + ((body && body.msg) || j.error || \"未知原因\"), true);\n    }\n  }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n}\ntry{\n  const sp = localStorage.getItem(\"kiss_plat\"), su = localStorage.getItem(\"kiss_user\");\n  if (sp && $(\"qPlat\") && !$(\"qPlat\").value) $(\"qPlat\").value = sp;\n  if (su && $(\"qUser\") && !$(\"qUser\").value) $(\"qUser\").value = su;\n}catch(e){}\nconst COMMON_COURSES = [\n  [\"形势与政策\",\"形势与政策\"], [\"习概\",\"习近平新时代中国特色社会主义思想概论\"],\n  [\"毛概\",\"毛泽东思想和中国特色社会主义理论体系概论\"], [\"马原\",\"马克思主义基本原理\"],\n  [\"近代史\",\"中国近现代史纲要\"], [\"思修\",\"思想道德与法治\"],\n  [\"大英\",\"大学英语\"], [\"高数\",\"高等数学\"], [\"线代\",\"线性代数\"], [\"概率论\",\"概率论与数理统计\"],\n];\nfunction renderChips(){\n  const box = $(\"qChips\");\n  if (!box) return;\n  let recent = [];\n  try{ recent = JSON.parse(localStorage.getItem(\"kiss_courses\") || \"[]\"); }catch(e){}\n  const mine = recent.slice(0, 2).map(v => [String(v).length > 6 ? String(v).slice(0, 6) + \"…\" : v, v]);\n  const list = [...mine, ...COMMON_COURSES].slice(0, 12);\n  box.innerHTML = \"\";\n  list.forEach(([label, val]) => {\n    const b = document.createElement(\"button\");\n    b.type = \"button\"; b.textContent = label; b.title = val;\n    b.onclick = () => { $(\"qCourse\").value = val; };\n    box.appendChild(b);\n  });\n}\nfunction rememberCourse(name){\n  try{\n    let arr = JSON.parse(localStorage.getItem(\"kiss_courses\") || \"[]\");\n    arr = [name, ...arr.filter(x => x !== name)].slice(0,3);\n    localStorage.setItem(\"kiss_courses\", JSON.stringify(arr));\n    renderChips();\n  }catch(e){}\n}\nrenderChips();\n/* 页面版本自检：服务端已更新就自动刷新一次，避免一直看到旧界面 */\n(function(){\n  try{\n    var cur = \"__BUILD__\";\n    fetch(\"/api/build?_=\" + Date.now(), {cache:\"no-store\"})\n      .then(function(r){ return r.json(); })\n      .then(function(j){\n        if (!j || !j.build) return;\n        if (j.build === cur){ try{ sessionStorage.removeItem(\"kiss_reloaded\"); }catch(e){} return; }\n        if (sessionStorage.getItem(\"kiss_reloaded\")) return;\n        try{ sessionStorage.setItem(\"kiss_reloaded\", \"1\"); }catch(e){}\n        var u = location.pathname + location.search;\n        u += (u.indexOf(\"?\") >= 0 ? \"&\" : \"?\") + \"_r=\" + Date.now();\n        location.replace(u);\n      })\n      .catch(function(){});\n  }catch(e){}\n})();\n\nif ($(\"qGo\")) $(\"qGo\").onclick = quickQuery;\nif ($(\"qBarEdit\")) $(\"qBarEdit\").onclick = function(){\n  qCompact(false);\n  try{ $(\"qUser\").focus(); }catch(e){}\n};\n[\"qPlat\",\"qUser\",\"qPass\"].forEach(id => {\n  const el = $(id);\n  if (el) el.addEventListener(\"keydown\", e => { if (e.key === \"Enter\"){ e.preventDefault(); quickQuery(); } });\n});\n</script>\n<script>if(\"serviceWorker\" in navigator){window.addEventListener(\"load\",function(){navigator.serviceWorker.register(\"/sw.js\").catch(function(){})})}</script>\n</body>\n</html>\n";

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
  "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9fyIgwjQYIl68+n5dYEAVwoYY4lE/KjRx5xz3kVKSuxSiR21/8477zz88MOrV6/euXOnbdtaB5FIZMSIEd/5zneuvvpqAFBKdeqPGGPStvuXDzr/oiseuPeO4l5l0rZDwbbG45gTimRccgYAIBXwEH//7aYVK1tCQaHam41LrvxR//JB0ra56FxpHbd79NFH58+fv2HDhqamJm0z57x3795jx4695pprJk6cmFO7yLmS8pzzLnrhmcc3rl8TCASVokCAPz2/7qwzSwN+TpLyEvbIT7eiFKCfffhRrHp72udlRISItm1dcuWPdcV1qoqOOr3tttu++c1v/v3vf9+xY0dBQUGfPn169epVWloqhFizZs0tt9wyZcqUmpoaxlhXL4RxrpSaesHl/QZUmJmMnoSTUr2+rBH4nkEtEgHH15c1Sqn0NJ6ZyfQbUDH1gsuVUl3bM62M2trab3/72zNmzFi8eHE8Hi8rKystLS0rKysuLk6lUgsXLpw2bdovf/lL/XSdvBD9sIh4yZU/tm0LEYnI52XV29MffhRDP3NwqA46+REHIgHBG8uaiAAIENDMZPr0KT/2a5N0QCK7sJ6JUEpdf/31d9555zXXXLNgwYKZM2d6PJ54PE5Etm0TUTAYLC0tffPNN88999zq6mrd0+99UwSi4l5l44+bmEzGGWNKkd/H/72yNb47g20zq4AGi+/O/Htlq9/HlSLGWDIZH3/cxOJeZUDU6aXX3k9NTc3kyZM/+OCDhx56aP78+dOnT29paelwSBljxcXFgUBgzpw5119/vX6WzvpgjIiO/dqkPn3KzUwGAYGACN5Y1gQEiPlxPPIjDsYQknLdx3GPB4mICR6Px84+d3okUqirO7uwHs3ecccdDzzwwF//+td77rnnjDPOuOGGG5555plgMNjRsyilLMsqKyvbsmXLhRdemE6n9Su4140Rieh735/h8XgVEREaBu6oM6ur0+hFHUVFL1ZXp3fUmYaBRKiIPB7v974/o20+Pgvd4GUymWnTpjU0NLz55pvXXHPNmWeeef/9999+++3xeFx7GB3y7d+//2OPPXb77bfrcezedqFSKhIpPPvc6fF4jAlORB4Prvs4DskDthLl85IHcShF4OOfbEls35H2etpWQhiG58jRR3ctrJ24pUuXzpkz57vf/e7FF1+s30jTNHVH3tramu3lmaZZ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";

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
  if (!token) return { ok: false, no_token: true, need_login: true, error: "还没登录平台后台" };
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
    return { ok: false, need_login: true, error: "登录已失效，需要重新登录平台" };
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
          background_color: "#0F1B2D",
          theme_color: "#0F1B2D",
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
