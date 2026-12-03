// 本文件由 generate.py 生成，别手改；改 worker.template.js 和 chat.html
const CHAT_HTML = "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\" />\n<meta http-equiv=\"Cache-Control\" content=\"no-cache, no-store, must-revalidate\" />\n<meta http-equiv=\"Pragma\" content=\"no-cache\" />\n<meta http-equiv=\"Expires\" content=\"0\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, viewport-fit=cover\" />\n<meta name=\"theme-color\" content=\"#f5f7fa\" />\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\" />\n<meta name=\"mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-title\" content=\"Kiss\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/icon-192.png\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"512x512\" href=\"/icon-512.png\" />\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icon-192.png\" />\n<link rel=\"manifest\" href=\"/manifest.json\" />\n<title>Kiss 下单</title>\n<style>\n  :root{\n    --bg:#f5f7fa; --card:#fff; --line:#e6ecf4; --text:#1f2b3d; --sub:#6b7c93;\n    --accent:#2992ff; --accent-soft:#eaf4ff; --ok:#0aa06e; --warn:#c98700; --err:#e04a4a;\n    --radius:14px; --shadow:0 1px 2px rgba(16,42,80,.04), 0 8px 24px rgba(16,42,80,.06);\n  }\n  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n  html,body{height:100%}\n  body{\n    margin:0;background:var(--bg);color:var(--text);display:flex;flex-direction:column;\n    font:15px/1.65 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",sans-serif;\n  }\n  button{font-family:inherit;cursor:pointer}\n\n  .top{\n    flex:none;display:flex;align-items:center;gap:10px;height:56px;padding:0 16px;\n    background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:10;\n  }\n  .logo{width:28px;height:28px;border-radius:9px;overflow:hidden;flex:none;background:#ffe14d;box-shadow:0 1px 3px rgba(0,0,0,.12)}\n  .logo svg{display:block;width:100%;height:100%}\n  .brand{font-weight:650;font-size:15px;white-space:nowrap}\n  .build{font-size:10px;line-height:1;color:#9aa9bd;background:#f2f5f9;border-radius:5px;padding:3px 5px;letter-spacing:.2px;white-space:nowrap;font-weight:400}\n  .spacer{flex:1}\n  .pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;background:#f2f5f9;color:var(--sub);white-space:nowrap}\n  .pill i{width:6px;height:6px;border-radius:50%;background:#b9c6d6;display:block}\n  .pill.on{background:#e8f8f1;color:#0a7f59}.pill.on i{background:var(--ok)}\n  .pill.off{background:#fdeeee;color:#b93c3c}.pill.off i{background:var(--err)}\n  .iconbtn{border:1px solid var(--line);background:#fff;border-radius:9px;height:32px;padding:0 10px;font-size:13px;color:var(--text);white-space:nowrap}\n  .iconbtn:hover{border-color:#c9d8ea}\n\n  .chat{flex:1;overflow-y:auto;padding:18px 16px 130px;scroll-behavior:smooth}\n  .inner{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n\n  .welcome{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:18px;box-shadow:var(--shadow)}\n  .welcome h1{margin:0 0 6px;font-size:17px}\n  .welcome p{margin:0;color:var(--sub);font-size:13px;line-height:1.7}\n  .qp{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\n  .qp button{border:1px dashed #cfdcec;background:#fbfdff;color:var(--text);border-radius:999px;padding:7px 13px;font-size:13px}\n  .qp button:hover{border-color:var(--accent);color:var(--accent)}\n\n  .row{display:flex;gap:10px;max-width:100%}\n  .row.me{justify-content:flex-end}\n  .avatar{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#2992ff,#6bb8ff);flex:none;margin-top:2px}\n  .bubble{background:#fff;border:1px solid var(--line);border-radius:14px;padding:11px 14px;box-shadow:var(--shadow);white-space:pre-wrap;word-break:break-word;max-width:calc(100% - 40px)}\n  .me .bubble{background:var(--accent);color:#fff;border-color:var(--accent);border-bottom-right-radius:5px}\n  .bot .bubble{border-bottom-left-radius:5px}\n\n  .step{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--sub);padding-left:38px}\n  .step b{font-weight:500;color:var(--text)}\n  .step details summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px}\n  .step details summary::-webkit-details-marker{display:none}\n  .step pre{background:#0f1a2b;color:#cfe1f7;border-radius:10px;padding:10px;font:11.5px/1.6 \"SF Mono\",Consolas,monospace;overflow:auto;max-height:200px;white-space:pre-wrap;word-break:break-all;margin:8px 0 0}\n  .dot{width:6px;height:6px;border-radius:50%;background:var(--ok);flex:none}\n  .dot.bad{background:var(--err)}\n\n  .pending{border:1px solid #ffdca8;background:#fffbf2;border-radius:14px;padding:14px;margin-left:38px}\n  .pending h4{margin:0 0 4px;font-size:14px;color:#8a5a00}\n  .pending .desc{font-size:12.5px;color:#96703a;margin-bottom:10px}\n  .pending .kv{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:5px 0;border-bottom:1px dashed #f0e2c6}\n  .pending .kv:last-of-type{border-bottom:0}\n  .pending .kv span:first-child{color:var(--sub)}\n  .pending .acts{display:flex;gap:10px;margin-top:12px}\n  .btn{border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 16px;font-size:13.5px}\n  .btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .btn.danger{background:#e04a4a;border-color:#e04a4a;color:#fff;font-weight:600}\n  .btn:disabled{opacity:.5;cursor:not-allowed}\n\n  .composer{\n    position:fixed;left:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(245,247,250,0),var(--bg) 28%);\n    padding:14px 16px calc(14px + env(safe-area-inset-bottom));z-index:9;\n  }\n  .box{max-width:760px;margin:0 auto;background:#fff;border:1px solid var(--line);border-radius:16px;\n       box-shadow:0 8px 28px rgba(16,42,80,.10);padding:8px 8px 8px 14px;display:flex;gap:8px;align-items:flex-end}\n  textarea{flex:1;border:0;outline:none;resize:none;font:inherit;line-height:1.6;max-height:130px;padding:8px 0;background:transparent}\n  .send{border:0;background:var(--accent);color:#fff;border-radius:11px;width:40px;height:40px;font-size:16px;flex:none}\n  .send:disabled{opacity:.45}\n  .tip{max-width:760px;margin:6px auto 0;text-align:center;font-size:11.5px;color:#9aabc0}\n\n  .modal{position:fixed;inset:0;background:rgba(15,26,43,.42);display:none;align-items:center;justify-content:center;padding:16px;z-index:50}\n  .modal.open{display:flex}\n  .modal .panel{background:#fff;border-radius:16px;width:100%;max-width:560px;max-height:88vh;overflow:auto;padding:20px}\n  .modal h3{margin:0 0 4px;font-size:16px}\n  .modal .sub{color:var(--sub);font-size:12.5px;margin-bottom:14px}\n  label.f{display:block;margin-top:12px}\n  label.f span{display:block;font-size:12px;color:var(--sub);margin-bottom:5px}\n  input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;font:inherit;outline:none;background:#fbfdff}\n  input:focus{border-color:var(--accent);background:#fff}\n  .foot{display:flex;justify-content:flex-end;gap:10px;margin-top:18px}\n  .note{margin-top:12px;font-size:12px;color:var(--sub);line-height:1.7;background:#f7fafd;border:1px solid var(--line);border-radius:10px;padding:10px 12px}\n  .errbox{border:1px solid #ffd2d2;background:#fff5f5;color:#b13232;border-radius:10px;padding:10px 12px;font-size:13px;margin-top:12px}\n  .grow{flex:1}\n  @media(max-width:600px){\n    .top{padding:0 12px;gap:8px}\n    .brand{font-size:14px}\n    .chat{padding:14px 12px 124px}\n    .composer{padding:12px 12px calc(12px + env(safe-area-inset-bottom))}\n    .step{padding-left:0}\n    .pending{margin-left:0}\n    .pill{font-size:11px;padding:3px 8px}\n    .iconbtn{font-size:12px;padding:0 8px}\n    #pill{display:none}\n    #btnReset{padding:0 7px}\n  }\n  details.quick{max-width:760px;margin:0 auto 14px;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:12px 14px}\n  details.quick summary{cursor:pointer;font-size:13.5px;font-weight:600;list-style:none;color:var(--text);display:flex;align-items:center;gap:6px}\n  details.quick summary::-webkit-details-marker{display:none}\n  details.quick summary::before{content:\"+\";color:var(--accent);font-weight:700}\n  details.quick[open] summary::before{content:\"\\2212\"}\n  details.quick summary span{font-weight:400;color:var(--sub);font-size:12px}\n  .qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}\n  .qgrid label{display:block;font-size:11.5px;color:var(--sub)}\n  .qgrid label.wide{grid-column:1/-1}\n  .sheet{position:fixed;inset:0;z-index:60;background:rgba(15,23,42,.45);display:flex;align-items:flex-end}\n  .sheet-box{width:100%;max-height:88vh;overflow:auto;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(16,42,80,.2)}\n  .sheet-h{display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:600;margin-bottom:4px}\n  .sheet-h span{font-size:13px;font-weight:400;color:var(--sub);padding:4px 6px}\n  .sheet .lg{display:block;margin-top:10px;font-size:11.5px;color:var(--sub)}\n  .sheet .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:14px;outline:none;background:#fbfdff}\n  .sheet .lg input:focus{border-color:var(--accent);background:#fff}\n  .sheet .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .sheet .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0}\n  .sheet .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:34px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .sheet .btn{width:100%;margin-top:12px}\n  .sheet .btn.ghost{margin-top:8px;background:#fff;color:var(--text);border:1px solid #cfdcec;box-shadow:none;font-weight:600;font-size:14px}\n  .pick{border:1px solid var(--line);border-radius:12px;padding:10px;background:#fbfdff}\n  .pick-h{font-size:13px;font-weight:600;margin-bottom:2px}\n  .pick-sub{font-size:11.5px;color:var(--sub);margin-bottom:8px}\n  .pick .lg{display:block;margin-top:9px;font-size:11.5px;color:var(--sub)}\n  .pick .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick .lg input:focus{border-color:var(--accent)}\n  .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0!important}\n  .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:32px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .pick-s{width:100%;border:1px solid var(--line);border-radius:8px;padding:7px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick-l{max-height:260px;overflow:auto;margin-top:8px;border:1px solid var(--line);border-radius:8px;background:#fff}\n  .pick-row{display:flex;align-items:flex-start;gap:8px;padding:9px 10px;border-bottom:1px solid #f0f4f9;font-size:13px;line-height:1.5}\n  .pick-row:last-child{border-bottom:0}\n  .pick-row input[type=checkbox]{width:16px!important;height:16px!important;margin:3px 0 0!important;flex:none;appearance:auto;-webkit-appearance:checkbox}\n  .pick-row>span{flex:1;min-width:0;display:block;word-break:break-word}\n  .pick-row i{white-space:nowrap}\n  .pick-row i{font-style:normal;color:var(--sub);font-size:11.5px}\n  .pick-row.done{opacity:.55}\n  .pick-f{display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12.5px;color:var(--sub)}\n  .pick-f .btn{padding:7px 16px;font-size:13px}\n  .qchips{display:flex;gap:6px;margin-top:8px;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}\n  .qchips::-webkit-scrollbar{display:none}\n  .qchips button{flex:none;border:1px dashed #cfdcec;background:#fbfdff;border-radius:999px;padding:4px 10px;font-size:12px;color:var(--sub);white-space:nowrap}\n  .qchips button:active{border-color:var(--accent);color:var(--accent)}\n  .qgrid input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fbfdff}\n  .qgrid input:focus{border-color:var(--accent);background:#fff}\n  #qGo{display:block;width:100%;margin-top:10px}\n  #qOut{margin-top:10px;display:flex;flex-direction:column;gap:6px}\n  #qOut .qp{margin-top:2px}\n  .qopt{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:10px;padding:8px 10px}\n  .qopt .qi{flex:1;min-width:0}\n  .qopt .qi b{display:block;font-size:13px;color:var(--text);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt .qi em{display:block;font-style:normal;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt button{flex:none;border:1px solid var(--accent);background:#eaf4ff;color:var(--accent);border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600}\n  .qopt button.sub{border-color:#cfdcec;background:#fff;color:#4a5b73}\n  .qnote{margin-top:10px;font-size:11.5px;line-height:1.55;color:var(--sub);background:#f7fafd;border:1px solid var(--line);border-radius:8px;padding:7px 9px}\n  .qnote b{color:var(--text);font-weight:600}\n  .qmsg{font-size:12.5px;color:var(--sub);padding:2px 0;line-height:1.6}\n  .capTip{font-size:11px;color:#9aabc0;margin-top:2px}\n  .qmsg.bad{color:var(--err)}\n  @media(max-width:600px){.qgrid{grid-template-columns:1fr 1fr}}\n</style>\n</head>\n<body>\n<div class=\"top\">\n  <span class=\"logo\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"64\" height=\"64\" fill=\"#FFE24D\"/><g fill=\"#E7C93B\"><ellipse cx=\"10\" cy=\"13\" rx=\"4.4\" ry=\"3.4\"/><ellipse cx=\"53\" cy=\"11\" rx=\"3.4\" ry=\"2.8\"/><ellipse cx=\"7\" cy=\"34\" rx=\"3\" ry=\"3.8\"/><ellipse cx=\"57\" cy=\"36\" rx=\"3.6\" ry=\"2.8\"/><ellipse cx=\"12\" cy=\"54\" rx=\"3.4\" ry=\"2.8\"/><ellipse cx=\"52\" cy=\"56\" rx=\"3.8\" ry=\"2.8\"/><ellipse cx=\"32\" cy=\"6\" rx=\"3\" ry=\"2.4\"/><ellipse cx=\"31\" cy=\"59\" rx=\"3.4\" ry=\"2.6\"/></g><circle cx=\"24\" cy=\"27\" r=\"8.6\" fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.5\"/><circle cx=\"40\" cy=\"27\" r=\"8.6\" fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.5\"/><circle cx=\"24.6\" cy=\"27.4\" r=\"4.3\" fill=\"#5BC8F5\"/><circle cx=\"39.4\" cy=\"27.4\" r=\"4.3\" fill=\"#5BC8F5\"/><circle cx=\"24.6\" cy=\"27.4\" r=\"2.1\" fill=\"#1F1F1F\"/><circle cx=\"39.4\" cy=\"27.4\" r=\"2.1\" fill=\"#1F1F1F\"/><circle cx=\"23.2\" cy=\"25.8\" r=\"1\" fill=\"#fff\"/><circle cx=\"38\" cy=\"25.8\" r=\"1\" fill=\"#fff\"/><path d=\"M20 39.5 Q32 50.5 44 39.5\" fill=\"none\" stroke=\"#3B2F1A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.1\"><rect x=\"26\" y=\"39.8\" width=\"5\" height=\"5.6\" rx=\"1.1\"/><rect x=\"33\" y=\"39.8\" width=\"5\" height=\"5.6\" rx=\"1.1\"/></g></svg></span>\n  <span class=\"brand\">Kiss</span>\n  <span class=\"build\" title=\"页面版本\">__BUILD__</span>\n  <span class=\"pill\" id=\"pill\"><i></i>未配置</span>\n  <span class=\"spacer\"></span>\n  <button class=\"iconbtn\" id=\"btnReset\" title=\"清空对话，重新开始\">新对话</button>\n  <button class=\"iconbtn\" id=\"btnSet\">设置</button>\n</div>\n\n<div class=\"chat\" id=\"chat\">\n  <details class=\"quick\" id=\"quick\" open>\n  <summary>快速下单<span>先选项目，再查课程，勾选下单</span></summary>\n  <div class=\"qgrid\">\n    <label class=\"wide\">平台 / 项目<input id=\"qPlat\" placeholder=\"学习通 / 智慧树 / 国开\" autocomplete=\"off\"></label>\n    <label class=\"wide\">课程名（选填）<input id=\"qCourse\" placeholder=\"如 高等数学，只在查不到课程时才用\" autocomplete=\"off\"></label>\n    <label>账号<input id=\"qUser\" placeholder=\"手机号或学号\" autocomplete=\"off\"></label>\n    <label>密码<input id=\"qPass\" type=\"password\" placeholder=\"平台密码\" autocomplete=\"off\"></label>\n  </div>\n  <div class=\"qnote\">带价格的是<b>项目</b>（服务包/渠道）；项目里具体要刷的课（如高等数学、形势与政策）才是<b>课程</b>。点项目右边的「查课程」就能看到该项目下有哪些课。</div>\n  <div class=\"qchips\" id=\"qChips\"></div>\n  <button class=\"btn primary\" id=\"qGo\">① 查询项目（带价格）</button>\n  <div id=\"qOut\"></div>\n</details>\n  <div class=\"inner\" id=\"inner\">\n    <div class=\"welcome\" id=\"welcome\">\n      <h1>直接说你要办的事</h1>\n      <p>我能查余额、找项目、查课程、下单、查进度、改备注、补刷、暂停。涉及下单这类会扣钱的操作，执行前一定先让你确认。</p>\n      <div class=\"qp\">\n        <button>查一下余额</button>\n        <button>学习通有哪些项目可以下单</button>\n        <button>查一下这个账号有哪些课程</button>\n        <button>查订单 12345 的进度</button>\n      </div>\n    </div>\n  </div>\n</div>\n\n<div class=\"composer\">\n  <div class=\"box\">\n    <textarea id=\"input\" rows=\"1\" placeholder=\"说一句话，比如：学习通刷高等数学\"></textarea>\n    <button class=\"send\" id=\"send\">↑</button>\n  </div>\n  <div class=\"tip\">Enter 发送 · Shift + Enter 换行</div>\n</div>\n\n<div class=\"modal\" id=\"modal\">\n  <div class=\"panel\">\n    <h3>设置</h3>\n    <div class=\"sub\">配置保存在本机服务端，不会上传。</div>\n    <label class=\"f\"><span>UID</span><input id=\"s_uid\" placeholder=\"如 2472\" /></label>\n    <label class=\"f\"><span>平台 API Key（留空不修改）</span><input id=\"s_key\" type=\"password\" placeholder=\"留空则保持不变\" /></label>\n    <label class=\"f\"><span>模型 Base URL</span><input id=\"s_base\" placeholder=\"https://open.bigmodel.cn/api/paas/v4\" /></label>\n    <label class=\"f\"><span>模型名称</span><input id=\"s_model\" placeholder=\"glm-5.3-flash\" /></label>\n    <label class=\"f\"><span>模型 API Key（留空不修改）</span><input id=\"s_llm\" type=\"password\" placeholder=\"智谱开放平台 Key\" /></label>\n    <div id=\"setMsg\"></div>\n    <div class=\"note\">悬浮提示：平台 Key 用于下单接口，模型 Key 用于对话。两个都要填，助手才能干活。</div>\n    <div class=\"foot\">\n      <button class=\"btn\" onclick=\"closeModal()\">取消</button>\n      <button class=\"btn\" id=\"btnTest\">测试</button>\n      <button class=\"btn primary\" id=\"btnSave\">保存</button>\n    </div>\n  </div>\n</div>\n\n<script>\nconst $ = (id) => document.getElementById(id);\nlet CFG = {uid:\"\", has_key:false, has_llm_key:false, model:\"glm-5.3-flash\", llm_base:\"https://open.bigmodel.cn/api/paas/v4\"};\nlet MSGS = [];          // 发给后端的原始消息\nlet BUSY = false;\nlet PENDING = null;\nlet NEED_TOKEN = false;\nconst IS_FILE = location.protocol === \"file:\";\n\n/* 口令验证成功后服务端会下发 Cookie，这里把地址栏里的 ?t= 抹掉，避免口令留在历史记录里。\n   不能用服务端 3xx 跳转——阿里云函数计算的默认域名禁止外部重定向。 */\nif (location.search) {\n  try { history.replaceState(null, \"\", location.pathname); } catch (e) {}\n}\n\nconst esc = (s) => String(s ?? \"\").replace(/[&<>\"]/g, c => ({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\"}[c]));\n\nfunction showFileHint(){\n  if ($(\"fileHint\")) return;\n  const d = document.createElement(\"div\");\n  d.id = \"fileHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.innerHTML = \"<b>你现在打开的是文件，不是网址</b><br>\"\n    + \"手机上跑不了服务，保存和下单都会失败。<br><br>\"\n    + \"正确做法：在<b>电脑</b>上双击启动脚本，手机连<b>同一个 WiFi</b>，\"\n    + \"然后在手机浏览器里输入启动窗口打印的「手机访问」地址（形如 <b>http://192.168.x.x:8765/?t=…</b>）。\";\n  $(\"inner\").prepend(d);\n}\n\nfunction showTokenHint(){\n  if ($(\"tokenHint\")) return;\n  const bad = sessionStorage.getItem(\"tkTried\") === \"1\";\n  sessionStorage.removeItem(\"tkTried\");\n  const d = document.createElement(\"div\");\n  d.id = \"tokenHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.style.boxSizing = \"border-box\";\n  d.style.minWidth = \"0\";\n  d.style.overflow = \"hidden\";\n  d.innerHTML = (bad ? \"<b>口令不对</b><br>再试一次，注意区分大小写。\" : \"<b>这台设备还没有访问权限</b><br>输入访问口令即可进入，一次输入记住 30 天。\")\n    + '<div style=\"margin-top:10px\">'\n    + '<input id=\"tkIn\" placeholder=\"访问口令\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" style=\"display:block;width:100%;box-sizing:border-box;padding:10px 11px;border:1px solid #ffd2d2;border-radius:8px;font-size:14px;background:#fff;color:#b13232;outline:none\" />'\n    + '<button id=\"tkGo\" style=\"display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:10px 16px;border:0;border-radius:8px;background:#e04a4a;color:#fff;font-size:14px;font-weight:600\">进入</button>'\n    + \"</div>\";\n  $(\"inner\").prepend(d);\n  const go = () => {\n    const v = ($(\"tkIn\").value || \"\").trim();\n    if (!v) return;\n    sessionStorage.setItem(\"tkTried\", \"1\");\n    location.replace(\"/?t=\" + encodeURIComponent(v));\n  };\n  $(\"tkGo\").onclick = go;\n  $(\"tkIn\").addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\") go(); });\n  setTimeout(() => { try { $(\"tkIn\").focus(); } catch (e) {} }, 100);\n}\n\nasync function loadCfg(){\n  if (IS_FILE){ showFileHint(); return; }\n  try{\n    const r = await fetch(\"/api/config\", {cache:\"no-store\"});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); return; }\n    CFG = await r.json();\n    NEED_TOKEN = false;\n    const h = $(\"tokenHint\"); if (h) h.remove();\n  }catch(e){}\n  const ok = CFG.has_key && CFG.has_llm_key;\n  const p = $(\"pill\");\n  if (ok){ p.className=\"pill on\"; p.innerHTML=\"<i></i>\"+esc(CFG.model); }\n  else { p.className=\"pill off\"; p.innerHTML=\"<i></i>待配置\"; }\n}\nloadCfg();\n\n/* ---------- 渲染 ---------- */\nfunction addUser(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row me\";\n  el.innerHTML = `<div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addBot(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\";\n  el.innerHTML = `<span class=\"avatar\"></span><div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addStep(label, ok, body){\n  const el = document.createElement(\"div\");\n  el.className = \"step\";\n  const json = typeof body === \"string\" ? body : JSON.stringify(body, null, 2);\n  el.innerHTML = `<details><summary><span class=\"dot ${ok?\"\":\"bad\"}\"></span>调用 <b>${esc(label)}</b> · ${ok?\"成功\":\"失败\"}</summary>\n    <pre>${esc(json ?? \"\")}</pre></details>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n}\nfunction addTyping(){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\"; el.id = \"typing\";\n  el.innerHTML = `<span class=\"avatar\"></span><div class=\"bubble\" style=\"color:#9aabc0\">正在处理…</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction scrollDown(){ const c=$(\"chat\"); c.scrollTop = c.scrollHeight; }\n\nfunction renderPending(p){\n  clearPending();\n  PENDING = p;\n  const keys = {username:\"账号\", password:\"密码\", classid:\"课程ID\", shuliang:\"数量\", beizhu:\"备注\", id:\"订单ID\", oid:\"订单ID\", pwd:\"新密码\", ids:\"订单ID列表\"};\n  const rows = Object.entries(p.args || {}).filter(([k,v])=>v!==\"\"&&v!=null).map(([k,v]) =>\n    `<div class=\"kv\"><span>${esc(keys[k]||k)}</span><b>${esc(v)}</b></div>`).join(\"\") || `<div class=\"kv\"><span>参数</span><b>无</b></div>`;\n  const el = document.createElement(\"div\");\n  el.className = \"pending\"; el.id = \"pending\";\n  el.innerHTML = `<h4>需要你确认：${esc(p.label)}</h4>\n    <div class=\"desc\">确认后立即提交，可能产生费用或改变订单状态。</div>\n    ${rows}\n    <div class=\"acts\">\n      <button class=\"btn\" id=\"pNo\">取消</button>\n      <button class=\"btn danger\" id=\"pYes\">确认执行</button>\n    </div>`;\n  $(\"inner\").appendChild(el);\n  $(\"pNo\").onclick = () => confirmAction(false);\n  $(\"pYes\").onclick = () => confirmAction(true);\n  scrollDown();\n}\nfunction clearPending(){\n  const el = $(\"pending\");\n  if (el) el.remove();\n  PENDING = null;\n}\n\n/* ---------- 交互 ---------- */\n/* 历史太长会让每次请求的 token 暴涨，按 user 边界裁掉最早的部分。\n   必须从 user 开始切，否则会留下没有归属的 tool 回执。 */\nfunction trimMsgs(){\n  const MAX = 40;\n  if (MSGS.length <= MAX) return;\n  let start = MSGS.length - MAX;\n  while (start < MSGS.length && MSGS[start].role !== \"user\") start++;\n  MSGS = MSGS.slice(start);\n}\n\nasync function callApi(url, body, ms){\n  const ctrl = new AbortController();\n  const timer = setTimeout(() => ctrl.abort(), ms);\n  try{\n    const r = await fetch(url, {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify(body), signal: ctrl.signal});\n    if (r.status === 401){\n      NEED_TOKEN = true; showTokenHint();\n      throw new Error(\"缺少访问口令\");\n    }\n    return await r.json();\n  } finally { clearTimeout(timer); }\n}\n\nasync function send(text){\n  if (BUSY || !text.trim()) return;\n  if (IS_FILE){\n    addBot(\"这是本地文件，没有服务可以连，发不出去。请按顶部红框里的方式，用网址打开。\");\n    return;\n  }\n  // 有未处理的确认卡时继续发消息，会让历史里出现「有 tool_call 但无回执」的残缺序列，\n  // 模型侧直接 400，且卡片会变成点不动的僵尸。\n  if (PENDING){\n    addBot(\"上面还有一张操作确认卡没处理，先点「确认执行」或「取消」，再来跟我说话。\");\n    return;\n  }\n  const w = $(\"welcome\"); if (w) w.remove();\n  BUSY = true; $(\"send\").disabled = true;\n\n  addUser(text);\n  MSGS.push({role:\"user\", content:text});\n  trimMsgs();\n  $(\"input\").value = \"\"; autoGrow();\n\n  const typing = addTyping();\n  try{\n    // 工具调用可能连续跑几轮，给 150 秒；超时明确告知，而不是让用户干等\n    const j = await callApi(\"/api/chat\", {messages: MSGS}, 150000);\n    typing.remove();\n    if (!j.ok){ MSGS.pop(); addBot(j.error || \"出错了\"); return; }\n    MSGS = j.messages;\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"我连着查了好几步还没得出结论。把需求说得再具体一点，或者拆成两步问，比如先问「有哪些课」再问「下单」。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    MSGS.pop();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"模型那边太久没回（超过 150 秒），已中断。稍后重试，或者把问题拆小一点。\");\n    else addBot(\"请求失败：\" + e.message);\n  } finally {\n    BUSY = false; $(\"send\").disabled = false;\n    loadCfg();\n  }\n}\n\nasync function confirmAction(approve){\n  if (!PENDING || BUSY) return;\n  const p = PENDING;\n  BUSY = true;\n  document.querySelectorAll(\"#pending .btn\").forEach(b => b.disabled = true);\n  clearPending();\n  const typing = addTyping();\n  try{\n    const j = await callApi(\"/api/chat/confirm\", {messages: MSGS, pending: p, approve}, 150000);\n    typing.remove();\n    if (!j.ok){\n      addBot((j.error || \"执行失败\") + \"\\n\\n这张卡已经作废，结果不确定。先别重复操作，用「查进度」确认一下订单状态。\");\n      return;\n    }\n    MSGS = j.messages;\n    addStep(p.label + (approve ? \"（已确认）\" : \"（已取消）\"), approve ? !!j.executed?.result?.ok : false, j.executed?.result?.body ?? j.executed?.result?.error);\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"工具调用步数到上限了。换个说法或拆成两步再问。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"确认请求超时（150 秒）。下单接口可能已经执行，先别重复点，用「查进度」核对订单状态。\");\n    else addBot(\"执行结果未知（网络或服务异常）：\" + e.message + \"\\n\\n先别重复点，用「查进度」确认订单状态。\");\n  } finally {\n    BUSY = false;\n    loadCfg();\n  }\n}\n\n$(\"send\").onclick = () => send($(\"input\").value);\n$(\"input\").addEventListener(\"keydown\", e => {\n  // 中文输入法选词时按 Enter 也会触发 keydown，不加这两个判断会误发半截拼音\n  if (e.key === \"Enter\" && !e.shiftKey && !e.isComposing && e.keyCode !== 229){\n    e.preventDefault(); send($(\"input\").value);\n  }\n});\nfunction autoGrow(){\n  const t = $(\"input\"); t.style.height = \"auto\";\n  t.style.height = Math.min(t.scrollHeight, 130) + \"px\";\n}\n$(\"input\").addEventListener(\"input\", autoGrow);\n\n/* 输入框长高时同步底部留白，否则会盖住最后一条消息 */\nconst composerEl = document.querySelector(\".composer\");\nfunction syncPad(){\n  $(\"chat\").style.paddingBottom = (composerEl.offsetHeight + 20) + \"px\";\n}\nif (window.ResizeObserver) new ResizeObserver(syncPad).observe(composerEl);\nwindow.addEventListener(\"resize\", syncPad);\ndocument.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => { $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus(); });\n\n/* 历史一旦被弄脏（例如某次响应残缺），后面怎么问都会 400，必须能一键重开 */\nconst WELCOME_HTML = $(\"welcome\").outerHTML;\nfunction bindQuick(){\n  document.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => {\n    $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus();\n  });\n}\nfunction resetChat(){\n  MSGS = []; PENDING = null;\n  $(\"inner\").innerHTML = WELCOME_HTML;\n  bindQuick();\n  $(\"input\").value = \"\"; autoGrow(); $(\"input\").focus();\n  loadCfg();\n}\n$(\"btnReset\").onclick = resetChat;\n\n/* ---------- 设置 ---------- */\nfunction openModal(){\n  $(\"s_uid\").value = CFG.uid || \"\";\n  $(\"s_key\").value = \"\"; $(\"s_llm\").value = \"\";\n  $(\"s_base\").value = CFG.llm_base || \"https://open.bigmodel.cn/api/paas/v4\";\n  $(\"s_model\").value = CFG.model || \"glm-5.3-flash\";\n  $(\"setMsg\").innerHTML = CFG.readonly\n    ? `<div class=\"note\" style=\"margin-top:12px\">这个部署的配置写在服务器环境变量里（UID / KEY / LLM_KEY），页面上改不了。要改请到 Cloudflare 后台的 Variables，保存后重新部署。</div>`\n    : \"\";\n  $(\"modal\").classList.add(\"open\");\n}\nfunction closeModal(){ $(\"modal\").classList.remove(\"open\"); }\n$(\"btnSet\").onclick = openModal;\n\nasync function saveCfg(silent){\n  if (IS_FILE){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\"><b>这是本地文件，没有服务，存不了。</b><br>手机上请用电脑启动后打印的「手机访问」地址打开，电脑上请用 http://127.0.0.1:8765。</div>`;\n    return false;\n  }\n  if (CFG.readonly){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这个部署的配置写在服务器环境变量里，页面上改不了。到 Cloudflare 后台的 Variables 里改 UID / KEY / LLM_KEY，保存后重新部署。</div>`;\n    return false;\n  }\n  const payload = {uid:$(\"s_uid\").value.trim(), key:$(\"s_key\").value.trim(),\n    llm_base:$(\"s_base\").value.trim(), model:$(\"s_model\").value.trim(), llm_key:$(\"s_llm\").value.trim()};\n  let r;\n  try{\n    r = await fetch(\"/api/config\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body: JSON.stringify(payload)});\n  }catch(e){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">连不上服务：${esc(e.message)}<br>确认电脑上的启动窗口还开着，并且手机和电脑连的是同一个 WiFi。</div>`;\n    return false;\n  }\n  if (r.status === 401){\n    NEED_TOKEN = true; showTokenHint();\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这台设备没有访问口令，保存不了。请用带 <b>?t=…</b> 的完整链接打开一次。</div>`;\n    return false;\n  }\n  if (!r.ok){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存失败（HTTP ${r.status}），请确认服务还在运行。</div>`;\n    return false;\n  }\n  try{ CFG = await r.json(); }\n  catch(e){ $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存返回内容异常，请检查服务日志。</div>`; return false; }\n  $(\"setMsg\").innerHTML = `<div class=\"note\" style=\"margin-top:12px\">已保存</div>`;\n  loadCfg();\n  if (!silent) setTimeout(closeModal, 600);\n  return true;\n}\n$(\"btnSave\").onclick = () => saveCfg(false);\n$(\"btnTest\").onclick = async () => {\n  if (!(await saveCfg(true))) return;\n  const box = $(\"setMsg\");\n  box.innerHTML = `<div class=\"note\" style=\"margin-top:12px\">正在测试…</div>`;\n  try{\n    const r = await fetch(\"/api/chat\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify({messages:[{role:\"user\", content:\"查一下余额\"}]})});\n    const j = await r.json();\n    if (!j.ok){ box.innerHTML = `<div class=\"errbox\">${esc(j.error)}</div>`; return; }\n    const last = [...(j.messages||[])].reverse().find(m => m.role === \"assistant\" && m.content);\n    box.innerHTML = `<div class=\"note\" style=\"margin-top:12px;color:#0a6e4f;background:#f2fdf8;border-color:#bfe8d6\">\n      连接成功。助手回复：${esc((last && last.content) || \"（无内容）\")}</div>`;\n  }catch(e){ box.innerHTML = `<div class=\"errbox\">${esc(e.message)}</div>`; }\n};\n$(\"modal\").addEventListener(\"click\", e => { if (e.target === $(\"modal\")) closeModal(); });\nautoGrow();\nsyncPad();\n\n/* ---------- 快速下单：不经模型，直接查库下单 ---------- */\nfunction qmsg(t, bad){ $(\"qOut\").innerHTML = `<div class=\"qmsg ${bad?\"bad\":\"\"}\">${esc(t)}</div>`; }\nasync function quickQuery(){\n  const plat = $(\"qPlat\").value.trim();\n  if (!plat){ $(\"qPlat\").focus(); return; }\n  try{ localStorage.setItem(\"kiss_plat\", plat); localStorage.setItem(\"kiss_user\", $(\"qUser\").value.trim()); }catch(e){}\n  $(\"qGo\").disabled = true;\n  qmsg(\"正在查这个平台有哪些项目…\");\n  try{\n    const r = await fetch(\"/api/classes\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({platform:plat})});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); qmsg(\"需要访问口令\", true); return; }\n    const j = await r.json();\n    if (!j.ok){ qmsg(j.error || \"查询失败\", true); return; }\n    const out = $(\"qOut\");\n    if (j.platforms && !j.groups){\n      qmsg(`没找到「${plat}」的项目，换个说法试试，或者点下面这些：`);\n      const box = document.createElement(\"div\");\n      box.className = \"qp\";\n      (j.platforms || []).slice(0, 8).forEach(p => {\n        const b = document.createElement(\"button\");\n        b.textContent = p.platform;\n        b.onclick = () => { $(\"qPlat\").value = p.platform; quickQuery(); };\n        box.appendChild(b);\n      });\n      out.appendChild(box);\n      return;\n    }\n    if (!j.groups || !j.groups.length){ qmsg(\"这个平台暂时没有可下单的项目。\", true); return; }\n    out.innerHTML = \"\";\n    const head = document.createElement(\"div\");\n    head.className = \"qmsg\";\n    head.textContent = \"以下是可下单的项目（带价格）。点「查课程」看这个项目能刷哪些课，点「下单」直接去刷。\";\n    out.appendChild(head);\n    let n = 0;\n    j.groups.forEach(g => {\n      g.options.forEach(o => {\n        n++;\n        const row = document.createElement(\"div\");\n        row.className = \"qopt\";\n        const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n        row.innerHTML = `<div class=\"qi\"><b>${esc(plain || o.name || \"项目\")}</b><em>¥${esc(o.price)} · 项目：${esc(g.kind_name)}${o.channel ? \" · \" + esc(o.channel) : \"\"}</em></div>`;\n        const bq = document.createElement(\"button\");\n        bq.className = \"sub\";\n        bq.textContent = \"查课程\";\n        bq.onclick = () => queryCourses(o, g.kind_name);\n        const btn = document.createElement(\"button\");\n        btn.textContent = \"下单\";\n        btn.onclick = () => quickOrder(o, g.kind_name);\n        row.appendChild(bq);\n        row.appendChild(btn);\n        out.appendChild(row);\n      });\n    });\n    const tip = document.createElement(\"div\");\n    tip.className = \"qmsg\";\n    tip.textContent = `共 ${n} 个项目可选，价格是单价。项目里能刷的课要点「查课程」才看得到；填了账号密码才能查。`;\n    out.appendChild(tip);\n  }catch(e){ qmsg(\"连不上服务：\" + e.message, true); }\n  finally { $(\"qGo\").disabled = false; }\n}\n/* 查课程失败时按原因给具体提示，别把平台原话直接丢给用户 */\nfunction qcErrTip(j){\n  const b = j.body || {};\n  const dm = b.data || {};\n  const raw = String(b.msg || dm.msg || j.error || \"\").trim();\n  if (/密码错误|账号冻结|账号或密码|密码不正确|登录失败/.test(raw)) {\n    return \"平台账号登录失败：\" + raw + \"。请核对这个平台的账号和密码，密码结尾不要带英文句点。\";\n  }\n  if (/验证码/.test(raw)) return \"验证码不对或已过期，换一张再试。\";\n  if (/冻结|封禁|异常/.test(raw)) return \"账号被平台判定异常：\" + raw + \"。先在这个平台的 App 里登录一次，确认账号正常。\";\n  if (/不支持|渠道/.test(raw)) return \"这个项目不支持查课程：\" + raw + \"。可以换个项目，或直接按课程名提交。\";\n  if (/发生错误/.test(raw)) return \"这个项目查不到课程（平台返回：发生错误）。可能是该项目不支持按账号查课，换个项目试试。\";\n  if (raw) return \"查课程失败：\" + raw;\n  return \"查课程失败，平台没有返回原因。\";\n}\n\n/* 统一查课入口：成功就渲染课程勾选，需要登录就弹登录框 */\nasync function loadCourses(o, kindName, user, pass, mode){\n  const r = await fetch(\"/api/qcourse\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n    body:JSON.stringify({platform:o.cid, account:user, password:pass, school:\"\", pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n  const j = await r.json();\n  if (j.ok && j.courses && j.courses.length){ renderPick(o, kindName, j.courses, user, pass); return \"picked\"; }\n  if (j.need_login || j.no_token){ try{ localStorage.removeItem(\"pt_token\"); }catch(e){} renderLogin(o, kindName, user, pass, mode); return \"login\"; }\n  if (!j.ok){ qmsg(qcErrTip(j), true); return \"fail\"; }\n  return \"empty\";\n}\n\n/* 「查课程」：只看这个项目下有哪些课，不提交、不扣费 */\nasync function queryCourses(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){\n    $(\"qUser\").focus();\n    qmsg(\"先在上面填账号和密码（这个项目对应平台的账号），才能查它有哪些课程。\", true);\n    return;\n  }\n  qmsg(\"正在查「\" + kindName + \"」这个项目的课程…\");\n  try{ await loadCourses(o, kindName, user, pass, \"query\"); }\n  catch(e){ qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"，检查网络后重试。\", true); }\n}\n\n/* 「下单」：先查课，勾选后走平台后台批量下单；查不到再让用户决定是否按课程名提交 */\nasync function quickOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  qmsg(\"正在查你账号里的课程…\");\n  let st;\n  try{ st = await loadCourses(o, kindName, user, pass); }\n  catch(e){\n    qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"。检查网络后重试。\", true);\n    return;\n  }\n  if (st === \"picked\" || st === \"login\") return;\n  if (st === \"fail\"){\n    const again = document.createElement(\"button\");\n    again.className = \"btn\";\n    again.style.marginTop = \"8px\";\n    again.style.width = \"100%\";\n    again.textContent = \"仍按课程名提交（不查课，可能刷错课）\";\n    again.onclick = () => { again.disabled = true; legacyOrder(o, kindName); };\n    $(\"qOut\").appendChild(again);\n    return;\n  }\n  legacyOrder(o, kindName);\n}\n\n\n/* 平台后台登录浮层：账号 + 密码 + 验证码，登录后自动重试查课 */\nfunction renderLogin(o, kindName, user, pass, mode){\n  const prev = document.getElementById(\"ptSheet\");\n  if (prev) prev.remove();\n  const wrap = document.createElement(\"div\");\n  wrap.className = \"sheet\";\n  wrap.id = \"ptSheet\";\n  wrap.innerHTML = '<div class=\"sheet-box\">'\n    + '<div class=\"sheet-h\">登录平台<span id=\"ptClose\">关闭</span></div>'\n    + '<div class=\"qmsg\" id=\"ptTip\">填你在这个刷课平台（nanduwk.com）的账号和密码，跟学习通无关。账号密码会记在这台手机上，验证码填一次就够，之后不用再登。</div>'\n    + '<div id=\"ptCred\" style=\"display:none\">'\n    + '<label class=\"lg\">平台账号<input id=\"ptU\" placeholder=\"手机号 / 用户名\" autocomplete=\"off\"></label>'\n    + '<label class=\"lg\">平台密码<input id=\"ptP\" type=\"password\" placeholder=\"登录密码\"></label>'\n    + '</div>'\n    + '<div class=\"qmsg\" id=\"ptWho\" style=\"display:none\"></div>'\n    + '<label class=\"lg\">验证码<div class=\"caprow\"><input id=\"ptC\" placeholder=\"右侧 4 位字符\" autocomplete=\"off\"><img id=\"ptImg\" alt=\"验证码\" title=\"点击换一张\"></div></label>'\n    + '<div class=\"qmsg\" id=\"ptMsg\"></div><div class=\"capTip\">看不清？点图片换一张，长按可放大</div>'\n    + '<div class=\"qmsg\" id=\"ptSwitch\" style=\"display:none\"><a href=\"javascript:void 0\" id=\"ptSwitchA\">换个账号登录</a></div>'\n    + '<button class=\"btn primary\" id=\"ptGo\">登录并查询</button>'\n    + '<button class=\"btn ghost\" id=\"ptSkip\">不登录，直接下单（按课程名匹配）</button>'\n    + '</div>';\n  document.body.appendChild(wrap);\n\n  let capUuid = \"\";\n  let savedCred = false;\n  const loadCap = async () => {\n    try{\n      const r = await fetch(\"/api/ptcaptcha\");\n      const j = await r.json();\n      if (j.ok){ $(\"ptImg\").src = j.image; capUuid = j.uuid; }\n      else { $(\"ptMsg\").textContent = (j.error || \"验证码加载失败\") + \"，点这里换一张\"; $(\"ptMsg\").onclick = loadCap; }\n    }catch(e){}\n  };\n  loadCap();\n  $(\"ptImg\").onclick = loadCap;\n  fetch(\"/api/ptstatus\").then(r => r.json()).then(s => {\n    if (!s || !s.saved) return;\n    savedCred = true;\n    $(\"ptCred\").style.display = \"none\";\n    $(\"ptWho\").style.display = \"block\";\n    $(\"ptWho\").textContent = \"账号 \" + (s.account || \"云端已记住\") + \"，密码云端已存，只需填右边验证码。\";\n    try{ $(\"ptTip\").textContent = \"账号密码云端已存，这次只需填右边 4 位验证码，填完就不用再登了。\"; }catch(e){}\n    const a = $(\"ptSwitch\");\n    if (a) a.style.display = \"inline\";\n  }).catch(() => {});\n  $(\"ptImg\").onerror = () => { $(\"ptMsg\").textContent = \"验证码没加载出来，点图片重试\"; };\n  try{\n    const su = localStorage.getItem(\"pt_u\"), sp = localStorage.getItem(\"pt_p\");\n    if (su && !$(\"ptU\").value) $(\"ptU\").value = su;\n    if (sp && !$(\"ptP\").value) $(\"ptP\").value = sp;\n    if (su) $(\"ptC\").focus();\n  }catch(e){}\n  const sw = $(\"ptSwitchA\");\n  if (sw) sw.onclick = () => {\n    savedCred = false;\n    $(\"ptCred\").style.display = \"block\";\n    $(\"ptWho\").style.display = \"none\";\n    $(\"ptSwitch\").style.display = \"none\";\n    $(\"ptU\").focus();\n  };\n  $(\"ptClose\").onclick = () => wrap.remove();\n  if (mode === \"query\"){\n    $(\"ptSkip\").style.display = \"none\";\n    $(\"ptTip\").textContent = \"填一次验证码就能看这个项目下有哪些课程。账号密码云端已存，跟学习通登录无关。\";\n  } else {\n    $(\"ptSkip\").onclick = () => { wrap.remove(); legacyOrder(o, kindName); };\n  }\n  wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };\n\n  $(\"ptGo\").onclick = async () => {\n    const u = $(\"ptU\").value.trim(), pw = $(\"ptP\").value, cv = $(\"ptC\").value.trim();\n    if (!savedCred && (!u || !pw)){ $(\"ptMsg\").textContent = \"账号和密码都要填\"; return; }\n    if (!cv){ $(\"ptMsg\").textContent = \"请填右边的验证码\"; return; }\n    $(\"ptGo\").disabled = true;\n    $(\"ptMsg\").textContent = \"正在登录…\";\n    try{\n      const r = await fetch(\"/api/ptlogin\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify(savedCred ? {uuid:capUuid, captcha:cv} : {username:u, password:pw, uuid:capUuid, captcha:cv})});\n      const j = await r.json();\n      if (!j.ok){\n        $(\"ptMsg\").textContent = j.error || \"登录失败\";\n        $(\"ptGo\").disabled = false;\n        loadCap();\n        return;\n      }\n      try{ if(!savedCred){ localStorage.setItem(\"pt_u\", u); localStorage.setItem(\"pt_p\", pw); } if (j.token) localStorage.setItem(\"pt_token\", j.token); }catch(e){}\n      $(\"ptMsg\").textContent = \"登录成功，正在查课程…\";\n      wrap.remove();\n      if (mode === \"query\") queryCourses(o, kindName); else quickOrder(o, kindName);\n    }catch(e){\n      $(\"ptMsg\").textContent = \"登录失败：\" + e.message;\n      $(\"ptGo\").disabled = false;\n    }\n  };\n}\n\nfunction renderPick(o, kindName, courses, user, pass){\n  const projName = String(o.name || \"\").replace(o.channel || \"\", \"\").trim() || kindName;\n  const out = $(\"qOut\");\n  out.innerHTML = \"\";\n  const box = document.createElement(\"div\");\n  box.className = \"pick\";\n  box.innerHTML = '<div class=\"pick-h\">课程 ' + courses.length + ' 门 · 项目：' + esc(projName) + ' ¥' + esc(o.price) + '</div>'\n    + '<div class=\"pick-sub\">勾选要刷的课程（标「已下过」的不能重复下单）</div>'\n    + '<input class=\"pick-s\" id=\"qFilter\" placeholder=\"搜索课程名\" autocomplete=\"off\">'\n    + '<div class=\"pick-l\" id=\"qList\"></div>'\n    + '<div class=\"pick-f\"><span id=\"qSelN\">已选 0 门</span><button class=\"btn primary\" id=\"qSubmit\">提交</button></div>';\n  out.appendChild(box);\n\n  const listEl = box.querySelector(\"#qList\");\n  const sel = new Set();\n  const setN = () => { box.querySelector(\"#qSelN\").textContent = \"已选 \" + sel.size + \" 门\"; };\n  const draw = (kw) => {\n    const k = String(kw || \"\").toLowerCase();\n    listEl.innerHTML = \"\";\n    courses.filter(c => !k || c.name.toLowerCase().includes(k)).forEach(c => {\n      const row = document.createElement(\"label\");\n      row.className = \"pick-row\" + (c.ordered ? \" done\" : \"\");\n      row.innerHTML = '<input type=\"checkbox\"' + (c.ordered ? \" disabled\" : \"\") + (sel.has(c.id) ? \" checked\" : \"\")\n        + '><span>' + esc(c.name) + (c.ordered ? ' <i>已下过</i>' : \"\") + '</span>';\n      const cb = row.querySelector(\"input\");\n      cb.onchange = () => { if (cb.checked) sel.add(c.id); else sel.delete(c.id); setN(); };\n      listEl.appendChild(row);\n    });\n  };\n  draw(\"\");\n  box.querySelector(\"#qFilter\").oninput = (e) => draw(e.target.value);\n  box.querySelector(\"#qSubmit\").onclick = async () => {\n    if (!sel.size){ qmsg(\"至少勾一门课。\", true); return; }\n    const picked = courses.filter(c => sel.has(c.id)).map(c => ({ id: c.id, name: c.name }));\n    if (!confirm(\"确认提交 \" + picked.length + \" 门课？\\n\\n\" + picked.map(c => \"· \" + c.name).join(\"\\n\")\n      + \"\\n\\n账号：\" + user + \"\\n项目：\" + projName + \"\\n\\n点「确定」立即提交并扣费。\")) return;\n    qmsg(\"正在提交…\");\n    try{\n      const r = await fetch(\"/api/qorder\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify({platform:o.cid, account:user, password:pass, courses:picked, pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n      const j = await r.json();\n      if (j.ok){\n        const d = (j.body && j.body.data) || {};\n        rememberCourse(picked[0].name);\n        const fail = (d.failMessages && d.failMessages.length) ? (\"，原因：\" + d.failMessages.join(\"；\")) : \"\";\n        qmsg(\"提交完成：成功 \" + (d.successCount != null ? d.successCount : \"-\") + \" 门，失败 \"\n          + (d.failCount != null ? d.failCount : \"-\") + \" 门\" + fail + \"。\");\n      } else {\n        qmsg(\"提交失败：\" + (j.error || (j.body && j.body.msg) || \"未知原因\"), true);\n      }\n    }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n  };\n}\n\nasync function legacyOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  const course = ($(\"qCourse\") ? $(\"qCourse\").value.trim() : \"\");\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n  const kc = course || plain || o.name;\n  if (!confirm(`确认下单？\\n\\n项目：${kindName}\\n商品：${o.channel||\"\"}${plain}\\n课程：${course || \"未填，按商品名提交\"}\\n价格：¥${o.price}\\n账号：${user}\\n\\n点「确定」立即提交，会从平台余额扣费。`)) return;\n  qmsg(\"正在提交…\");\n  try{\n    const r = await fetch(\"/api/call\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n      body:JSON.stringify({act:\"add\", params:{username:user, password:pass, classid:o.cid, kcname:kc}})});\n    const j = await r.json();\n    const body = j.body || j;\n    if (body && String(body.code) === \"1\"){\n      const d = body.data || {};\n      rememberCourse(kc);\n      qmsg(`下单成功，订单号 ${d.id || d.orderid || d.oid || \"见订单查询\"}。想看进度就问我「查订单」。`);\n    } else {\n      qmsg(\"下单失败：\" + ((body && body.msg) || j.error || \"未知原因\"), true);\n    }\n  }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n}\ntry{\n  const sp = localStorage.getItem(\"kiss_plat\"), su = localStorage.getItem(\"kiss_user\");\n  if (sp && $(\"qPlat\") && !$(\"qPlat\").value) $(\"qPlat\").value = sp;\n  if (su && $(\"qUser\") && !$(\"qUser\").value) $(\"qUser\").value = su;\n}catch(e){}\nconst COMMON_COURSES = [\n  [\"形势与政策\",\"形势与政策\"], [\"习概\",\"习近平新时代中国特色社会主义思想概论\"],\n  [\"毛概\",\"毛泽东思想和中国特色社会主义理论体系概论\"], [\"马原\",\"马克思主义基本原理\"],\n  [\"近代史\",\"中国近现代史纲要\"], [\"思修\",\"思想道德与法治\"],\n  [\"大英\",\"大学英语\"], [\"高数\",\"高等数学\"], [\"线代\",\"线性代数\"], [\"概率论\",\"概率论与数理统计\"],\n];\nfunction renderChips(){\n  const box = $(\"qChips\");\n  if (!box) return;\n  let recent = [];\n  try{ recent = JSON.parse(localStorage.getItem(\"kiss_courses\") || \"[]\"); }catch(e){}\n  const mine = recent.slice(0, 2).map(v => [String(v).length > 6 ? String(v).slice(0, 6) + \"…\" : v, v]);\n  const list = [...mine, ...COMMON_COURSES].slice(0, 12);\n  box.innerHTML = \"\";\n  list.forEach(([label, val]) => {\n    const b = document.createElement(\"button\");\n    b.type = \"button\"; b.textContent = label; b.title = val;\n    b.onclick = () => { $(\"qCourse\").value = val; };\n    box.appendChild(b);\n  });\n}\nfunction rememberCourse(name){\n  try{\n    let arr = JSON.parse(localStorage.getItem(\"kiss_courses\") || \"[]\");\n    arr = [name, ...arr.filter(x => x !== name)].slice(0,3);\n    localStorage.setItem(\"kiss_courses\", JSON.stringify(arr));\n    renderChips();\n  }catch(e){}\n}\nrenderChips();\n/* 页面版本自检：服务端已更新就自动刷新一次，避免一直看到旧界面 */\n(function(){\n  try{\n    var cur = \"__BUILD__\";\n    fetch(\"/api/build?_=\" + Date.now(), {cache:\"no-store\"})\n      .then(function(r){ return r.json(); })\n      .then(function(j){\n        if (!j || !j.build) return;\n        if (j.build === cur){ try{ sessionStorage.removeItem(\"kiss_reloaded\"); }catch(e){} return; }\n        if (sessionStorage.getItem(\"kiss_reloaded\")) return;\n        try{ sessionStorage.setItem(\"kiss_reloaded\", \"1\"); }catch(e){}\n        var u = location.pathname + location.search;\n        u += (u.indexOf(\"?\") >= 0 ? \"&\" : \"?\") + \"_r=\" + Date.now();\n        location.replace(u);\n      })\n      .catch(function(){});\n  }catch(e){}\n})();\n\nif ($(\"qGo\")) $(\"qGo\").onclick = quickQuery;\n[\"qPlat\",\"qUser\",\"qPass\"].forEach(id => {\n  const el = $(id);\n  if (el) el.addEventListener(\"keydown\", e => { if (e.key === \"Enter\"){ e.preventDefault(); quickQuery(); } });\n});\n</script>\n<script>if(\"serviceWorker\" in navigator){window.addEventListener(\"load\",function(){navigator.serviceWorker.register(\"/sw.js\").catch(function(){})})}</script>\n</body>\n</html>\n";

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
  "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAA2PklEQVR4nO29eZwcVdX//zn3VvU63T1r9pB9IRubICAakOUrqwhEREAFRQQR8FEUeJCwPCKgggugyCI/BQUCiGwiYYsERIEQEhIgZCPLTJJZe7be6t7z+6Oqenom3T09WSYzmXq/XiGku7rqVvf53HvOuefeIvQvApgrgEUagM55XVaOmDFNGeZU1mo2Ec1i8BQChRkYRUAZAAZA/dxejx2DARAD7QTUMriDQB8z8/sk5HJpZVY1bVn5EQCV85lCtrFb6S+DEsA8AhZkbzg2fL/xZOAIJn0cGAeCMYmECLjvM9j5H+6nJnrsFsg2McoxNdY6CcIaEJYQixfYwuL41vfWd31ongQWMPpBCLtbABL2TTAAVI6ePcYSdDJpnArwZ0nIIACAGcwa9rHMTrMo54/H4IW7/jAcRQgikRUHa5UA6DUWeNLQ/HTT5uWbnM8SAIHuI8UuZXcZl3D+1gAQHbP/wWB1IYAzhJCxLoNnBYABEvCMfSjhCkIDIICkKwitVRzAYyB5d+umpW85x3ezp13JrjY4AuZKYJEFANGRs44lKa4AcCyRAGsFx+iRY/QeHq4YAJAkIV2PYCEr/fPWuvcX2u/NNYBFTqe5a9iVBijhDFXlo2fN0UTXCojTQQBrzbbhk9yJa3rBwOBiJ35n21ZICAIDGvpxwXxDy+b3lznHZG1tTzWyB3MNYJGFkQeFYjJ9LZguJyH8rJXr08s+nKxn8CN3aVM9+olsf6Vz/uH69KWeQwFEJKRgrVMg/lVc+W5A3TudWZvbSXbWqgiYT8D1unzM7M8x6DdEcj/WFnJ6/N7ICZIgu5pEOS9DC0GNAPVbesxj59BaVQJkdg/tun5P539KdIPdEcEAs3qPwJe2bFr+L2C+AK7PnnRH2BkBZIeh6OhZVxKJmwhEzMoq0dVxv4Qco+eMlHKNzzTX+AP+9aaULUJQmpkka2XuRFs9+hMiBkjbvx2MjLIiqWRqXNqyJlpWZgqYwjkdnNup9TYyMMCKSBoMZmZ9devm92923tthl2gHBTBPAgtU2ciDqqXI3EdCnOK4O3CC22JoAMLtGYi4xe/3vx0MBZaZQrRlLB3JpNNjMpY1xrLUKMWqBkwmAN+OtdVjz8AWAEsKUS+k3GIaxkaf37/JZxgtmrW/o6NzRiqVPlgzj3COB2wj7sVrYA0QHLfoKaXNb7bXvdPg2mRfW7kDArAvFBk1faoUvkdAYn/WlgWQ0csHcwwf8JnGW9Fo+GVBRjKRTE5IJBIHW0pPAuDr6h2AHr6kx+DB6QhzXVoA0JBCrvMH/O+Eg8EPAaCto+PQZDI5FxCm8zOXIgSLhGGA9VKl02e21X64akdE0EcB2IFH+eiZ+zHJhQSqcVyeYsbv+Gj2yBDw+V4qL4++ksqkq9vaOo+yLGs/BoG6/EP3BryJsL2D3BgPyLq8dicnpVgTDgdfCYfCq+Px1kM6E8kTGBQg6NzAudCpLcclqidWx7ZsXvFeX4PjPhiXra7y0TP3Y8iFRCUZvxMIE/wB8+XySNmiRDI9vq2j80SteVgPo/fmBYYObqbPmQ4mgHRHKBh8PhIOLWvr6JzT2Zk83Tm0l9HAEQFzPcEVQekjQYkGZ58wNmrG/hDGCwTUMOvesjwaEEIQaqsqyx+wtA62xFu/qjWGU9cw18e0mMdeiCsGyRAg4s5oJPKXoN+3obE5fmbGUjN7Hw1YEQnJQD20dVy8duXSUkVQggDsE0XHzpxELN8koLoX43eqNgWCAf8z5eXRxQ2NzfPSGesgp8f3enuPQig4QpBCrK+pqnggkUyOi7e1n+dWDaFgh5kVQQOTOrR144o1pYigt95XADM4OmZGJbF8goh6M37tDGmpqorYL/wBc13dlvobMpnMQQStnNLOnZkN9ti7kQBA0EprNX5rfeN1SuvAyGFVPxEktjlxZAGDJsmsFRFVE8snomNmVAIz3LmGgvRiiHZAERs1+xmSxomsM8V8fg2QEEJsGjG86jdNza3HJJLp4xx3p4hyPTzywgCYIYRpyGXDh1X9f1vrm87OZKwD7c60UFzAFgnTYGU9G69dflJvQXERAdgfjI6cdaUwjJ+xtjL2zF5eFEBSSrF65Ihhd9Zt2fZdpXgyijbUw6MklFMt2jJieOXNTc3x45Mpay5BWwAKdMacIWGY2rKuaq17/+ZiIigkAAlARUbNPFwI+Tq4qN+uARJSiA011RX3bKtvukgzj+o9evfwKBntuD+pYdUVtzTH247PZNTBRTpYO7Amklqrz7TVrngDBWaL87klBMzD5MmT/YLEPTkreQobvxRraqor/7ClvvEqx/h1gYZ5eOwIwo4f2b+tofnaWFn4Fb/f+BcgCpVAOCuqCILEPZMnT/YD87Kv9zhxT+YJYIGq7wxeR8KYYef6C6mMhCCqHTli2B3bGpouAiNUPFL38NhhnPIA1g3N8e9VVsSe85nybSchk69KQDIri4Qxo74zeJ2dDZq3nV32VIQEoMtGzJwupXwXYAPFXR9r1Miaa7ZubbxIaT3BM36PfoABIhA6x44c/pNNddt+yMwjnQxjTzt15hjIUkod0L5lxYfoscSyh7HOAwAWRDeTEH5nljaf8StAiIry2G8bm+LHK80TcvL7Hh67EwJYgxGq3Vp/8YjhNb+BPQLkGwUIYJAQfkF0MwB2bDxLjsE6s72jZx4pDHkKa6tQvl8DQgaC5j81q2AylTnKy/Z49DMCYGUpntTSEj8iFi27lwvGAyRZW0oY8pTY6JlHOq6QzDmRywwGAGaaj8ILDBggEgLbKmLlr8Tj7RcWz8l6eOw2JEGrRDJ9os8wGn2mWFokHgAAdmwbrq0DWQHMk8D1OjZqzgFCiLmsNQr0/gwQVZZH/1jf0HgOvFldjz2LAJgbWuIXVldWPgpwJv9hJFlrCCHmxkbNOQC4XrujgCOAbQQATHwJSFDXzg3d0AAJv99YrJkDlqVneX6/xx6GANasUdna2vrpSFn4EUAUKJdgBRLExJfY/7ZtXth/FlmVY/YbDeAMeweHwrU+sUj0pZZ467lO1O0Zv8eeRgJadySSJ4WCodVEaIZtlz3ceJK2beMM29YXWbDVMlcAgKXVyULIqBPQ9nRrnN7ffD2RTEzSmiq7NjXy8BgIkGxpjR8dDgWeAwRh+1iAAK2EkFFLq5Ptl+YKdzNSgHAGOG8uFe5r5dHYi+0dHSfBrs/2en+PgYIAWKdSmc+EQ6GPBHHcKZ3omcwhMDMIZ9j/XKQFAB0YNXMsMR3BrCnPonYNEPlMuSSVSlUzi3L7Na/39xhQMECitb3jgGAg8JJdlt9zFCDBrImYjgiMmjkWgLbX6WqaS1L6naA2z2waIVIWebm9o+MYR1Re7+8x0JCARiKZPLqsLLy0QIKGAFYkpT+gaS7cA5SgLzgH5Mv/SxC3CkEpS+npBaacPTwGAgqMaCqTrpFSfOyMAj1t2l6E7ti8AEAEPtCx6zzuj4Df9L2TSCbH5x9WPDwGDASAE4nkfqFg8D9OP72dGwRmEPhAACQio2ZPBdF4O/7NW0yEcDDwXjKZPrhIbZCHx0BAAEzpdPqgYMC/AdD5ijOJmQGi8ZFRs6cKwTyDiIIFXBsJ6LRhmq2WsiZ6/r/HIEAzU9hi9gtBdXncIAKYiSgomGcIlphtL3rhnq4NAwQpxScZlYk6a4F325M6PDx2EcwgpJOpfXw+30r3tR6HaAKBJWYLYuxrv7idZ8MAYPrMNelUZgx7no/H4IAIjHQ6PcnnMz9x7LbnrLD9X8a+goHpnN+1YQbB7/OvzVjWGPL8f4/BAQGAZakxgYC/roDdCrYfwzhdECNc+EwMw2c0K8samXtyD48BDAEMzbpKgNLFVikSIyyYaCTyZ4AkwDAg04p1tZcB8hhEaIB8WsN0HqwC9AyEmcFEIwXZD6EueCJmbYDhPZzCY9ChteUHqNimWGX5CoYAJwMkBDWy1oazIZY3AeYxWGCAkLFUuSFlbddr2x/Xyya12Wdyea6Px2CEUDx13+vjjDw8BjtFO29PAB5DGk8AHkMaTwAeQxpPAB5DGk8AHkMaTwAeQxpPAB5DGk8AHkMaTwAeQxpPAB5DGk8AHkMaTwAeQxpPAB5DmkJPffcogiFlyQXiSmlnz2GPgYgngD7CzGhsarY3yM638Z6L816oLAyfz/REMEDpVwEQEaQo3etiMJTauYVofb1m17UBpbqvpWBm+H0+XHbx+QgGA/ZO25R/KHDfe+b5l7Bm7Qb4/T5PBAOQfhMAESGVTiPRkSjecwLZ96UpESkr22HDISJozWhpae56sbdTEbKb5EVjkayBExGUUggE/Pj5/10N0yztq1u3fgNWrFyFYDCwnaA89jz9IgDX+KdOmoDDDz0IrNl+FFkB3Pe3bK3HCy+9BtM0+iwCIQTS6TR8Ph++9fWvwDRNuM9YLoZ7bQKw4G/PIZVOd+vlmRkNTc2oqaosOgJo+6FsSKczBY/x2PP0iwCEEEh0JnD4pw/CXbfdWPLn3nl3OZ567sU++9BSCKQz9gMDH/j9L3DKCcf0uc0/vPqnaG/vQCDoh/1oqS4MKWEYshcBEIQQnvEPcPovBnBGAUspKKUgZeFHC7vvx1vb+2xAucb/6J/uwgnHHYlMJgMqEgcQ0M3Iz7/4Cjz4p0dRMax6O+P32Lvo9yDYkBIEFBWA+76UfQtepRRIpdIQQuCxP/8Oxx39WViW5bg/hdFawzAEtGZ84zs/wIN/eRzVI4cjYxXcUsZjL2GvSYNKKZFKpWAYBh5/6Pc4eu7hsCwLhlH8FrXWTrCscc4F38fDjzyJ6mHVyGQ84x8K7BUCkFIimUzC7/Phib/ejSOPOLRE42cIIZDJWDj7m5dhweNPo7qmd+NXWkMpBS4SU2vNYGYv9TnAGfQCcI0/GAjgyYf/gCMOO7jknt/NFJ113qV44snnbOPvxe0hIsQiZUVdOLtd9t+m0fcMlkf/MagFIKVEIpFEWTiEvz9yDw475EBYlirZ+JPJFM78xiV46ukXSnJ7iAiWZeHFV15HLBYBg0EFaiKYNYgE6hubYHgiGLAMWgFIKdGZSCAWKcNTj96HQw7azzH+4j2za/yJRBLzvvZdPPuPF1E9rKpX42e23aWOziROP/ciZ7Ksd/x+H8LhELT2tlYdiAxKARiGREdHJyrKY3h6wX04aP/ZfXJ7OjsTOP2ci/D8C6+guqZ348+FCCgLh0o+flfFAUTU9QfIKcbLmVZn5//YfuRJf8QgXe2y20Ld2oVs29xmdLWJS+1DdiuDTgCGIdHe3onqqgo8s+B+7D9nRp/cnvb2Dpx29new8OXXUF3dN+Pvb4QQEIKglEY6k0EmnYFlWbYBcdbaAZBtb0QAEaQzUWcaBgzDcCbknI9oDb2TlufWVzEYmYxlty1jQSttP4+iZ7tgt0sIgjQMmIaEYRiQUkIIstvFeyZpMKgEYBt/B4bVVOPZx/6I2TOnwVKluz2tbe340lkX4uVFr6O6unKHjJ8ZaO/o7JML1NcYQEoJrTXa2tthpTMIhkMYMawGY0ePxOhRw1FdVYlYNIJAwA8hBJRSSCZTaG3vQHNzC+obmrCtvgH1DU1obomjszMB1hpCSvj9Pvh8PhBRn42NyJ7dTiSTSHQmIKREdWUFJk8cjzGjR2D4sGpUVlQgHApmy1fS6Qw6OjvR3NKKpqZmbK1vxLb6RjQ2NaOtvQNWOg0QwefzZb+r/nQXB40ADMNAW1s7Ro4Yhuce/yNmTJ9Sks+vlIaUAi3xVpz6lW9j0eI3nZ4/06fru8VwZeEQHrzn9pKD4Otuuh2L//02ysrCvf6w5PSSLS1xBAJ+HHnEoTjhuKNwxGGfwpRJE1BeHi25vUopNDXHsam2DqvXrMeKDz/G8hUf4sNVa7FhUy2UZcHv95csAjfb1plIYurkCfjCMXNxzFFHYM6s6Rg9ckSvv0MubW3t2FrfiPUbNuLDj9Zg2YqPsOKDVViz7hM0N8cRDAZKPtfOMigEYBgGWuJxjB09Es8+9kdMnzqpNOPXtvE3t8RxypnfwuJ/v+30/H0zfhdmhmEYOOaoz5T8I9VUVcKyrF5LOlxXp7WtE1865Qv44aUX4NCDD9j+npRGd/+56/HO7iWEEJBSoqa6EjXVlThgzkzMc47u6Exg7boNuPHW3+LJp55HJFrWa8m5ISWaWuKYNH4fXHH5t3Hm6ScjFo10O0Zre+FP1vvJaVeXh2aPIJFIGSKRMkyeOA7HHHlE9j421W7FS6++jkuvuN715nZ7nDDgBWAYEq2tbRg/dgyeffx+TJk0oSS3R2kNKQQam5px8pe/hTf/uwTVlRU77fMzM+Jt7U6BXvGJMCEImRKMn4iQySgQAffdeQu+cfYZ2WsprSFyAuBSy0Pcnr3Lt7ZFFgwEMHvmNMycPgULHnuq17ZJKdHY3IIzTj0ed912I2qqqwB0rZUgsuML0Zd1Hjn+vvsdEhHGjBqBYz//WUhpu3X9UUg4oAVgGBLJeBv2nTMDzzx6HyZO2AdKKXtJYhHcYrr6hkacPO+b+O+SZaiq2nnjd5FOD1usGpRIl1QNavdyDK0VFvz5dzjhuCNhKQXh9Ja93Wvh81K3v13s70AgkUr1WhoupURzSxxnzTsFf7nv1wAAy7KcOq0da5fbpp7t0k5w3trWvsPn3REGtABa29oxcfJ4/OOJBzBu7Oheq0iBLuPfuq0BJ807H0uWvo+qyvIBm+2RQqKxqRm33HgVTjjuSKQzGfh6Kd5z2d5/p95sOuuGiF5dMjtdPHP6FNzzm5/ZInVcwL63a3sh5r3mDq7e2xkGpADIeXLT+H3G4B9PPdQH49eQUqJuyzaceMb5eG/5SlRWDFzjF0ToSCQwa+Z0XHbReVBaw+zFwNwYoNDoYtcgace1sIPqHXEliAipVArXXnkpwuFQrzEXs718VQjK6w7Zoxw7o2aXEPc0A1IAwlkttu+0yQAAzVxyz7+pdgtOPP08rPhgFSoqygd0SbOQAsnOBL467xT4/T5YlgIZhY2CmbvFAIlkEum0HdAbhoFgIOB8d92/K9e96K3XdyEiJBJJTJs6CSd94ejtrpuvXUSUFYhlKSSSSWilIaSA3+eDz2dCyu2vbynlZNL2zKzYgBSAS27wVgzX+DdsqsWJp5+HD1atQXl5DNYANn7A7s0DwSA+P/fwovEE0GVkixb/B4888QxWfLAKDQ3NSCSTAACfz0SkLIya6ipMGDcGM6ZPwZxZ+2LWjKmoKI9lN4CyLMupZC1scG6u/zOfPii7lrlQB+S2a1t9Ix546DEs/vdb2LR5iz2H4YwaoWAQFeUxjB41AlMmj8ecmdMxZ9a+mDxxXLcYRynV7yUjA1oAXVPshXHdnvUbNuGE08/Dx6vXoSIWHdA9P9BVWFddVYGJ48c6LkH+Y92JvJ/98i5cPf8WQAiYpgFDSgghsmUPWmlYyoKyFMAMfyCAkSOG4YA5M3Hs54/AMUcdgSmTxgOwR4xCOUayl8hh1sxpzrkLt4uI8MFHq3HSvPOxdvU6SL8fhiEhhcymMbVTPm5ZFlhrkJSoKI9h6uQJmPuZT+P/HfM5HHrIAQgGAgiHQv06GzygBdAbWttD87pPNuH4076ONes+QWwQGD9g58UtpRCLRRGLFp7gctcsbNxUh1t/dTci0Qj8fl/eDbfcDoOcxLvWjPqGRvz9uYX421PPo7KqAocctB8u+MZX0NraBiFlXuO2N8UQGDl8WI+6o57H2W277Y57sfbjtRg+eiQymUy2tKGrXfZJ3PYx2yPRkqXv483/vIPb77wPUydPwBlfOgEH7T8bUkonzTrE06DFcIOpDRtrceTxZ2LrtnrEotEB7/ZkcUoRfKbZS27fnlBqbokjmUqhzAlI8/WS+V4zTRN+vx9Edgr0hZf+hYWvLEYsWoZINFJwqxYSBJ/PzkYVMkPXZduytR5GMAituwLd7u1y76MLIQTC4RAikTC0Zqxe+wmu++ntiETKsvVL/TEQ7PkwfCdgAOWxCD73mU8jlUpjTwVSO4TjO6cz9kYBhXBrdqZNmYDDDjkQDRtrs4GvlAKGYRe+Sccd6hlH2NkZBctSEIJQXh5DNFIGyyq+RxFrdr7Twt+qa+jzvnQirM5OtLTEoZTKzl/0bFdu0+yskIZl2X5/MBhAVWUFhBBeLVApkDOWRqMR/Pme2+Dzmbj/j39F1bDqQTEKMOw5gNa2drS1tcNfVZn3OFcAfr8fjzxwB26+7S7888V/YePmOrTE26CdexVSwjAN+EzTrrR0AgrtGBpg98RdM7iF3QsiAKyxraGxq7F5cCcDv3bWafD7fbj7voew8qPVaG6OI51Ow8lgwDAMmKbhVKfK7D3ljhZaa+yJFRODVgBAl3EwM+678xYIIXDv/Q+hqmbgi4CZYZoGGhqbsWFjLaqLbLTlvlZTXYlf3nQNbroujTVrP8GadRuwYeNmrF2/Ees3bMLGTbWo27INjU0tSCQSAAC/349AwA5MtdalbfPCAIjwwYernesXPtT9Dc487SScedpJ2FS7BWvddn2yEWvXbsDGzbXYXLcV2+obsqKVhoFgMACfzwdg+20o+4tBLQCgyzi01rjntz+DEIQ/3PPgoBgJpBRIdHRi8b/fwoH7z3IC3sLHu26D3+fDjOlTMGP6lO3er29owvoNm7Dig1V4e8ky/Oed9/DRqjWIt8QRCAYRCgWzhWuF0KzhDwTw5lvvIpOx7E3AUDwWcF2fMaNGYMyoEdsd09HZidrarfho9VosWfo+/vP2e3hv+UrU1m0DCUKkLJwT/PYfA14AbgqwGLkiuPvXN0EKgd/d/acBLwKtGT6/Hw8//gwu+c43Siqac92O3GIyELK1Q8NqqjCspgqHHLQfzjtnHpRSWL7iIzz9/EtY8MSzWL7iI4TDIfj9ZsEqUK0ZoWAA76/8CK8u/jeOPeqzdgFikclId55AM4M1g53laW6hXDgUwpTJEzBl8gSc9IWjAQB1W7Zh0eL/4NEnnsHCVxajvb0DsVi0X0Uw4IPgUoMit8BKa427bv8/XPydb6BxW0NJtSt7Cq01ysrCePO/S/Dnvz4BKbt2tSuGW0bgrvzabj5A62478O0/ZwZ+8qPv4c2X/4bf//qnKC+Por29s9fZdSLCjbf8Flrb6x5K+R2EU7GaGwR3+fw6G5BrZowcMQxfOeNkPPGXu/Hys3/FCccdhabmln4tkRiQAnC/6DffehfPLXwVQoiSevJcEdx52w245OLzBo0IfnD1T/H2kmXwmWY2M9JXcmvuDadi052IspRCKBTEhed/FYueexjTp05Ce3tHwRSs1hqRSBkWv/EWrrjmJkgpnN+h+Cxywbb1EK1wROHO/h584Bw89ei9uOZH30M83trnXQF3lAEpAPcLbmvvwBlnXoBXF78JwzB6Td0BXSJQWuO3v7gel17yTUcEO16+uztxF9kkEgmc/OVv4qnnXrQNRAgwMyzHQHZ8i3hkBcFsr+GdNHEcnnz4D6iqqii6e7VSChXlMdx+x3246PvXoK2tPZvFUc4IszOztq5LZy/rtEeHG6/5H1xw3llobo7vcCl4XxiQAnAJBvxIWxZOO+tCvPTq6zAMWfJIIBwR/PrW+bj80gvQWN84YEWgtYbf70dbeyfmnXsxzr3g+/jvO+9l91J18+hu3tx2b3SfhUFEME0DmYyFCePGYv6Vl9mjQBGXQ2mNiooofn/vQzj8mNPxxwcXIN7all0TQDk9uWWpbI/e1wXuUnbd4y3X/xjjx41FIpXa7YtiBrQAlNKQPh8srZ2dHBY7I0HfRHD7zT/B/1z27QEvAtM0EA6H8NAjf8dRJ56FY085B7+6634sXbYSiWTS7skdn991SVwDUUqX7DoZhoRmxtlnnorJk8YjkSxuaEppVFWWY/XaT3D+xT/CIUd+EZf/+Ab844VXsbW+IduTbz/x1SXaUgJbO95jxGJRfO2rp6GzrbCLtqsYuM6xg532M5FMpnD6Od/Bgj/fhf939OdK2geIiCBg/4C/vOkaEAn88le/R1VNVUnuVH/j9poVFTForfHqa2/ixZcXoywSxrh9xmDfaZMxc/oUTJk0HvuMHYWRw4ehpqYKsWikm6H0ljkjImilURYO4cjPHop7H3gYwUBF0RlpSykEgwGEQkFs3FyHX991P+78w58wYngNpkyegBnTpmD61EmYMH4Mxo4eheHDqlFRHoPPZ3ZL7fZW9eqOKCccdxRuue33O/2IrN4Y8AIAbAP2mSbSmQzOOOciPPqnO3H8sUeWLgJhn+MXP70aQhB+ftvvUFVdVfQH35O4vWU0UgYSBMtSWLPuE6z88GM89sQz2W1EwuEQKspjGDGsGpMmjsPBB87Byccfg/HjxpRUXs3M+NQBc3DvH/9aUt2ZO7r4fT6EAgFoZrTEW/HaG2/hlUVvAMwQhoFQMIBoNILqygqMHTMKc2ZNx+c/dxiOOeoI28BR+HLuAp5pUyZi5Ihh2FbfANPcfQ8ZHNAuUC5K6+w+//POvRjP/vPlvrlDwg7cbr3xKvz4h99FY0Oj/ayCAfAAl4JBqOM+AEDQ70dFeQxV1ZWorKxAOByCUgpbttXj7XeX48FH/oZLr7gO+x1+PP701yey7kfha9rXHbfPaEjTBBeYIc7Xttzg3DAMRMrCqKqsQFV1JcpjEUhpb2SwavU6PL/wVfzsF3fi2FPOwZe+eiHa2jvsnesKlmLb14tGyjDc2a91d8YBg0YAgN0D+UwTJAhf/tp38fQ/XuqjCOzdBm6+/se46keXoLGhEULIfii6LU7Xqi5Z8MfWeQJNIQg+03RGgnLUVFchmUrjf6//OVpaWrOZpPzY14lFI9nHPfV8V2uNjGVls1L5yJ13sNumnXsxEAz6EYtFUFVVgZrqKjz56N/x1wVPOVmkwuJ0R69IpMxec1Dku9tZBpUAAGckMExIKXHm1y/B359duEMiuGn+j/C/P74UTQ2NELKw4e1utNYYPXI4tNZobGjqtutCb21y6+7dCaZ0JoNwKIiOjk40Njc7xxQQgHNqKSUItF29m9IakbIyVFWUo7G+ER2dCQhBWTH03ja72M0NzhkMGQ5h3fqNvX4nbpOlM7m3OxUw6AQAIDv0GobEWd/4Hv729D93SAT/d+0P8ZOrLrdFsAceaGdIifa2dlxx+YV46em/4Otnn4FYLIqm5hY0N7cglUrnzbC4e4a6rp07weTz+dDSEsc++4zG6FEjnJ60wE+cM9di9diDx906fsK4MXjjxcfx859dgzkzp6MzkURjQxPaOzqzO+71zEoJYWff3NIM+xh7u0OVTOHQT9ubfRX7qt0lsB2dndm9Q3cXgyIIzocrAgD46vmX4cF7f4XTv/iFPgTGtghuuOZ/IITA9T+9HZXVldBa9ctCDBe3fOHgg+bggbt/iS1b6/HSojfwzxcX4a0ly7BxUy06nL1ISdiG5o4O7uoqpW33gy0L48bvgzt+eQMCfn/WTcp7XWf0+GTDJljpDIQg5IYMRPamXqNHjcAPL/02vv/db+Lf/30Xz7+4CIsWv4mPPl6LpqYWKMuyN76VMmfOwrkvzfYSzYyCNCV+eMV3cfIXjobWutc1xu3tnajbUg/T2H0BMDCIBQB0iYCIcPY3L4Pm2zHv1BP6LILrrr4cJAjX3XgbKqsr8q5q2t1orZHJWBgxvAZnf/mLOPvLX0RnZwIfrV6L91euwoer1mDdJxuxbVsjWtvakEgks9uoRKMRjBs7Cp859FP48mknoqqyIrtcsRBunv4/by9FoU0ZspNcWsOQEkcc9ikccdinAACfbNyMFR+ssvf0XPsJNtdtRVNzHB0dnfZTOYkQDAUxvKYKs2ZMw6knHZd3q8ftvwe7IvbDj9dgc+0W+P0+TwDFcHsTv9+Hc791OVhrfPm0k/osgvlXXgYhBK694ReorKyARhH/eTfgujGuTw8QQqEgDpgzEwfMmdntWM0MK2NljbznU+t7mwdwe9nWtna8+MrrCIVCUAUyRu5stLsxFjPDkBLjxo7GuLGjccJxR3U73t51QgMEmIbZbQQqpbLXddv+/uxCJDo7EQoFduuczaAXAJArAj/OveD7UFrjrDNO6YMIJCyl8JMffQ+CBK65/tY9IgK3Pa574ObqNbulxZT1sd31ui7uQ/tcX7wYlqVgmgbu//OjWLv2E1RVV/RqZEQESbnGnLsBV04RnmEg9yt3F+GQ6H3XN+1sZlzf0IQHHnoM4UjvG/fuLHuFAICuLy8YDODr3/4BtNI4+8xTSxSBnXGwlML/XvFdCEG4ev4tqKisAND/IuhqF2Vns3Ppucg8VzS9kclYME0DH6xag5/eekdJu0PnI98GXHbbcr8rZxvGElItbv2QEAI/uPr/sHlzHSoqynf72oBBmQUqhO0/SgSDAZx30RX488N/61N2SDojwVU/uBg333gVmpuas0a4e9utuxWR9d7WLnGU2jb30a6maWDt+g04/avfQVt7R/ZBFvlg5mxuv9ROILddpTTNvYbrAl513a148OG/9YvxA/08Atg3a/X6hbrv78gX4LpDoVAQ5190BbTW+PpXT3dmFIGCER/s9xiMZCqFH3//O9Ba4+prbkK0sqJbD2tZKvuoooITV46/26vhMKMsHO6247J7/7mGDpS2wax9SucZYVqDYadbXffj6edexPeuuA51W7ahrCxc8Du2y7Rlt+JBNyAG7L2HsvsQ9aGDyHXrsjtgGxK1W7biimt+hr88+ndUlMf6bVVY/wmAOfsInN7Wp7jvl8diO+R+aGdP/XA4hG9998dQSuH8c79c8ufdDWqv+sHFGD6sBt+/8oZsO4gI1VUVJS+ysZ8jkP8eNDMCwSAefvxpmKaB/efMwMTxY7MlHz3pigdyH0QBp12A7XLkPEgvJ5Z47Y23cOcf/oS/Pf1PmKbRq/H7/T5s3FSH2+64F4cdciD2nTYZ5bFowRr93NGrhxfUbaFOT7du0+Y6PPTo33HXPX/Ghk21qOynnt+lXwSgtYY/4MfSZStx822/6zUb4L6/fsOmogZU9JpsP6AiFArikh/Ox8oPPy6680I+lNIIh4KYOH4frFq9FqZpIplK4YZbfoNwKFj0XO57H328Dn4nJ5/vPgMBP154+V949p8vo6I8hnFjR2PGvlMwe8Y07DttMiaMG4sRw2tQWRGztzspoe0Zy8LWrfVY+dFqLP7323jxlcVYsvR9pDMZlMeiAIqPru4ineaWVvzgyhsRCAYwcsRwTJ08ATP3nYpZM6baFaljRqG6qhKhULDkZYxNzXGs/2Qj3ln6Pl569XX86/X/oq5uK8Jl4X43fgCg2OjZ+ayLASIhaGtVeez++qaWq+zH/+14zEBESKXSSHR0oLgbguz7wjQQjUR2etURALS0xAEnvdinDbQ0IxyLZn1lZkZraxtQIG2Yc2UAjFBZWa8idntGy7KQSqeRTqWzD7ULhYIoj0VRVVWB6qpKVJbHEItFEQ4H4TPNbBo3kUiiJd6GhqYmbNlaj7ot9WhqboaVzsDn9yMcCoKcY0uFnPW97lMqU6k0VMYCCPD5/YhFy1BZUY7qygpUVlagojyKSFlZdhsWZkYqnUZ7eyeampqxZVsD6rZsQ31DIzo6OkHOYnl3gf4uTDYoQMhYNPyHRCJ5QDpjHVzIfvvNBXKH1VAoCBQtiEX2/R2NA3peFwCqKiuKz78XaUvuj0NEqKqqQKkFKqUsG3RHByEIoWAQ4VCoa5ZXKbTEW9HQ2IQV1ioore3KTWb09IHImZE1DQnTNBEpK3NmeJ25hT5+l26ACgA+00TA5wMJe5pXs0YymcKGTbVYu35j187OzNv7QE7qNrtBlmnak3XOve/JtRl7JAjeE+zK2v/d9YPZtrP9yGIbjulsVOsGxD0/7MqBuxXJ7apdBpkZihm527e5gXvAn/OgbPuv7e7LPYf7Z6Csxdhr5gH2Zvq6vra/6Ap6B17bSmWvmgfw8OgrngA8hjSeADyGNJ4APIY0ngA8hjSeADyGNJ4APIY0ngA8hjSeADyGNJ4APIY0ngA8hjReLVA+yN0ka09vmrircBbR5Cm0G+p4AugBkYCyklCZhPPK4C30srHLl4Xhg+ELeyLogSeAHIgErFQbwjXTUD3lKEhf2CnlHbwjAYHBnEHTun8jvvEtSF94TzdpQOEJwIGERCYRx6j9v4Jpx8+HEfDbr+/hdu0s7vg1UV2Gda/9AWtfvRWGPzyoS5h3JZ4AABBJWMlWVE3+PGZ88SboDJDptNDn5ZMDEuceiDD56G8jk2jChjd/DzNYAdYDY1HKnsQTAADXQPY55FsgArRlgeRe9tWwhpXUGPOp81D33qNgldnBJaJ7F14aFPYyRMNXhkD5GCgLoH58UHO/QQRWAr5QFfxlNdDaEwDgCcCGCMpKwkrGIcQu3Z1gYEEaKtMJK9UGooH5tMz+Zi8b53cMIgFtJVG37HFUTrwWVipjb6JBe0sMALCyEIj5ULv0H0i21noxgIMnAACsFYxADLXvPohwzRSMO/ws6D2zecVuQ5o+bF35Bta8/DMYvjLwrtouYpDjCcCFASH9+PiF+WjdvATDZhwPaTjzAIPVV2YAxABn0LT2NWxe8lewtiDk7n3qymDCE0AWBkhAmEHULXsMW5Y/ARR6vtZggxmsLRiBCMgz/m54AuiGvbuUGSzvsbvZXgCR7fbsbfe1k3gCyMNeGRx6dp+XvWSM9/DYMTwBeAxpPAF4DGk8AXgMaTwBeAxpPAF4DGk8AXgMaTwBeAxpPAF4DGk8AXgMaQSKT5J7E+geg52i9i2Qf+MDAhha6yqQUIDOwBstPAYPBDAMKVqVViO7Xtv+OMFAe5ETmUKIDEB7YXWYx96OEEaSGf5C7zPQLoi5zlnw0XOo0ABBkTaEoEZHQJ5L5DEYEIC2pKSU1qrCMdvcEYBBBGKuE0zoKHASZhCsdCZmSLk1+0EPj4ENAwRBooWZJCBMFLBbJnQIAj50nu+dd5FoJpUeZ5jGJvZGAI9BhJTG5mQ6NYzz27Ym+6n2HwomfGC/tp1tCwIjlbEm+nz+jbu9xR4euwbNIPhMY20mk9nHea1HAOw84Z7wgSCF5Wyvnu6Z5SGAYSlrks8wmgia4WWCPAYBBIYv6F+XSqVn0Pb+P+zkD4MUlgtNtJKZEwU2wdFgCmllBaQUG/eSjXI89m4kwBlTGO1KqbHOIujuATCImDmhiVaKttrlq8C8nvJnghggdCRSMwI+/9soEit4eAwANEDwmeayVDo13AmAe9orExHAvL6tdvkqATvbs8Tp3HseLAGNZDp1SDAYWJUnneThMZBggBAMBt7pSCQOzm+vrEEEBi2BMxMMqfl55918xq1Zo4aItBS0wYkVPDfIYyAiAE4G/P5NVkbNdNyfPLFtl80LAEgKXsRKpQCSyOsGAa3tHYeFw8GXPDfIY4CiAUF+n++NzmRyIkB+5HF/AJKsVCopeBFgC0Aka1dsZOLFRILzu0HMqVTqs6FQaDWgk/CyQR4DEkYsGnmto6PzC06/3cNOWRMJZuLFydoVGwEIAcwVzmcfcx6NmM+90QAZ8bb2Q4Oh4EJAEACvPshjoKABEoYhlqUy6eFa8wiAFbZ36RlEBMZj9j/nCgEs0gBgCPm01qoVEPncIAkwJzqTx0bDZe8AnMpzcg+PPQUDQHl5+XNtbe0nOf/u6aUwIKTWqtUQ8mn7pUVaANDAXKNp03ubATxGQpCjnp5ogAKt7W0HRsrCj9ijhzcKeOxxNEDS7zcXW1YmrDXGOG58z+yPsm0bj9m2PtcAoB2VDLPzRUx3gDU7wXBPJKB1IpE6KRT0rxGEWi8j5DFASFWWlz/XEm/7GqA1gDz2SxKsmZjusP89LDdIWKCA+SJeu+xdrfUi+xlZeUcBABANTS1nV1dV3gNbZV5GyGNPoQAhYtGyB5rj8aPAFMt/GCsSAlrrRfHaZe8C84Vt8938pJUEAER8PQr79wJgZSmemkgmJoZDwcfYjhk8V8ijv9EASZ8p3zZ9RnMymTkW0AqFM5Tk2DZcW0f3gxcoYJ6Mb17xqrbUUyQMWWAUkASt2to7z4mUhd4zJX3guEzeSODRX9jVm0TNNTWVDzc0tlzsuD55jJ8VCUNqSz0V37ziVWCedHt/bP+BBQBAmvlK1jpVZBWYAICtDU2XjRxecy8IrV484NGPMEA0rKbql1u3NX4djKjz+vZpTxBY65RmvtJ+f0G3A3oqRgHzRPuWFR+A+fYiowABzKy5ekt947kjh1ffBCBpX9ATgcduxQJIVFZFfx5vazskY+nZjo0W7P3BfHv7lhUfAPO2y1wW2BFinpg8+V2jPhFcQiRmsP3IlHyZIQUI6fcbr8UiZa9sa2i+1rH/niWoHh67AsUQsjwavlspVdbWkTybUNg2iYRk1itrgokDV68+wAIWaPTooAsZqQSgIqNmHi6EfB2cVVi+4xUgpGnKt2LR8CsNjfHLAPidXKxXMuGxK3CMligWLbs7nc6MSiTTJ6Ow8TMADSKptfpMW+2KN5zjtvNmChmoAuYabbUr3mClryIhJcCFnpwrAW2lM+rgtvbOT48cUT0fRO1OTOBlhzx2Fm0vxCKqrIrdqrUOd9rGbyG/8QNgi4SUrPRVtvHPNVDAFntxU+YawCIrNmr2MySNE1lnLIAKPVhPMYT0+4z/1FRXLNiytfECS+lp1JWa8lwij76iGCSFoIbh1VW/ird1fKozkTy1iNsD2/hNg5X1bLx2+UmuDRe6QG9GKYD5iI5ZUE4wXiGiOayVKjBTDDjukBC0afiw6jtb4m2fTiSSpzqxcZFGe3h0QwMQDAGfz3hjWHXFE1vrm87OZNQBvRi/IiElMy9jWEe1bprXAlzvni8vJfTKdt40OnbmJGL5JgHVdlBcUATacX90LBb5vc8wmhuaWr6lGcPJbocXG3gUwjFUIQBOxmKR+32m0dLQ2HwxM8qLd6JsB71AA5M6tHXjijU9c/75KNEtsU8UGzVjfwjjBQJqehGBkwUSME3zv9WVsSfjbe0HdnZ2nmaLgwHbJ/NcIw8ga/j2ziSBgP/Filj05eZ46xHJZPoEx4Mo0nFmjb8e2jouXrtyaSnGD/TJ+OwTlo+euR9DLiSiGmZVLCYAAFck6Wik7KFgwL8u3tr+uWQqdbRdmK2dY0CFb85jL8VNSUrXDE3TeKs8FlloKR1sibd+XWtUkj3DSyhoq2wRSYOZ6wnq2JbNK94r1fhR+KSFsAOK8tEz92OSCwkliSDrzwmBhrJQ6NlwOLiqta1j/0QyeTRrVObMn7lfCqHoTXsMMhjdJ0mlvXsPgcCJQMD3WiwSWZzKZIa1tbafaGmeUJq77Bg/uJ7YNf7iQW9PdsDAbHVFRk2fKoXvEZDYn7XVmwgAu6eXjhAaw4HAy5FI2bvJdLqmszNxQCqdPtCe0s5dlJYVBQBvhnmQ4dqW6Ppn9rdN+kxjWTAUfDsY8G/u7ExO7OjoPFZp3icnYdKLe8wWCcMA66VKp89sq/1wVV96/p6N7CP2hcpGHlQtReY+EuIU1kq7NUpFPmhPUDhCIGgYhvF+KBh8K+D3b9Ba+ZOp1Lh0xppoWWqM1roGgG+nmuqxh8h2YhYJ0Sil2Ow3zXWBgH+9Ic3WZDo1ItGZOCidyRzAECaVbvgaIJCQgrV+Smnzm+117zTsiPGj+IV6JTuzFh0960oicROByHGJZC/nzgqhayjUkEJsNE1zpT/gX+c3fVuFoIzW7NNa+TKWVbGT7fXoP9iUolVIIymkSIJZJNNWTSqVHpdOp2coZU20l95mvaJSEiJsB7vSYDAz66tbN79/s/PeDpfk76xBETCfgOt1+ZjZn2PQb4jkfqwt2GoumCXKpZsYuppl9whCiEaAlSGNWuc4b3vGgQ0BYKXUCAZ8WusKgHxdv203oy8x+WHbEgkDzOo9Al/asmn5v+yFLdfvVAHmLupRncBj5EGhmExfC6bLSQi/4xYVWmKZD1cMbtuE1+kPdrLFke7v2ofUNyuAyHF3UiD+VVz5bkDdO519DXYLsSutKzsMlY+eNUcTXSsgTgcBrDXnjAh9vSb3+NtjcEA9/i4V7urxBYEBDf24YL6hZfP7y5xjdtkqxF3dvRIwV7rKjI6cdSxJcQWAY4kE7Kpqd30BeZNgHi45G7KRJCHB9j8XstI/b617f6H93lwDWKSwCzvD3WWArl+nASA6Zv+DwepCAGcIIWNgdm6QnZvJisETxNDA8dvd7UtIEgmACFqrOIDHQPLu1k1L33KO72ZPu5LdbXDuWmEGgMrRs8dYgk4mjVMB/iwJGQSALkHAjRnctnmiGPzkTIIx7NJmCNfgAYC1SgD0Ggs8aWh+umnz8k3OZ90gebeV1feXcQlgHuXmaWPD9xtPBo5g0seBcSAYk0iIgPs+u6Mce67/oMYxcsoxNdY6CcIaEJYQixfYwuL41vfWd31ongQW5AbOu695u/sCPXD2Il2k0f3mZOWIGdOUYU5lrWYT0SwGTyFQmIFRBJTBW2Y5mGAAxEA7AbUM7iDQx8z8Pgm5XFqZVU1bVn6E7j17IdvYrfz/eZ4lDdM1MvMAAAAASUVORK5CYII=";
const ICON_512_B64 =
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
    if (path === "/icon-192.png" || path === "/icon-512.png" || path === "/favicon.ico") {
      const b64 = path === "/icon-512.png" ? ICON_512_B64 : ICON_192_B64;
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
