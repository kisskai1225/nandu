// 本文件由 generate.py 生成，别手改；改 worker.template.js 和 chat.html
const CHAT_HTML = "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\" />\n<meta http-equiv=\"Cache-Control\" content=\"no-cache, no-store, must-revalidate\" />\n<meta http-equiv=\"Pragma\" content=\"no-cache\" />\n<meta http-equiv=\"Expires\" content=\"0\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, viewport-fit=cover\" />\n<meta name=\"theme-color\" content=\"#f5f7fa\" />\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\" />\n<meta name=\"mobile-web-app-capable\" content=\"yes\" />\n<meta name=\"apple-mobile-web-app-title\" content=\"Kiss\" />\n<link rel=\"icon\" href=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23FFE24D'/%3E%3Ccircle cx='24' cy='27' r='8' fill='%23fff' stroke='%233B2F1A' stroke-width='2'/%3E%3Ccircle cx='40' cy='27' r='8' fill='%23fff' stroke='%233B2F1A' stroke-width='2'/%3E%3Ccircle cx='24' cy='27' r='3' fill='%231F1F1F'/%3E%3Ccircle cx='40' cy='27' r='3' fill='%231F1F1F'/%3E%3Cpath d='M20 40 Q32 51 44 40' fill='none' stroke='%233B2F1A' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E\" />\n<title>Kiss</title>\n<style>\n  :root{\n    --bg:#f5f7fa; --card:#fff; --line:#e6ecf4; --text:#1f2b3d; --sub:#6b7c93;\n    --accent:#2992ff; --accent-soft:#eaf4ff; --ok:#0aa06e; --warn:#c98700; --err:#e04a4a;\n    --radius:14px; --shadow:0 1px 2px rgba(16,42,80,.04), 0 8px 24px rgba(16,42,80,.06);\n  }\n  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n  html,body{height:100%}\n  body{\n    margin:0;background:var(--bg);color:var(--text);display:flex;flex-direction:column;\n    font:15px/1.65 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",sans-serif;\n  }\n  button{font-family:inherit;cursor:pointer}\n\n  .top{\n    flex:none;display:flex;align-items:center;gap:10px;height:56px;padding:0 16px;\n    background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:10;\n  }\n  .logo{width:28px;height:28px;border-radius:9px;overflow:hidden;flex:none;background:#ffe14d;box-shadow:0 1px 3px rgba(0,0,0,.12)}\n  .logo svg{display:block;width:100%;height:100%}\n  .brand{font-weight:650;font-size:15px;white-space:nowrap}\n  .build{font-size:10px;line-height:1;color:#9aa9bd;background:#f2f5f9;border-radius:5px;padding:3px 5px;letter-spacing:.2px;white-space:nowrap;font-weight:400}\n  .spacer{flex:1}\n  .pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;background:#f2f5f9;color:var(--sub);white-space:nowrap}\n  .pill i{width:6px;height:6px;border-radius:50%;background:#b9c6d6;display:block}\n  .pill.on{background:#e8f8f1;color:#0a7f59}.pill.on i{background:var(--ok)}\n  .pill.off{background:#fdeeee;color:#b93c3c}.pill.off i{background:var(--err)}\n  .iconbtn{border:1px solid var(--line);background:#fff;border-radius:9px;height:32px;padding:0 10px;font-size:13px;color:var(--text);white-space:nowrap}\n  .iconbtn:hover{border-color:#c9d8ea}\n\n  .chat{flex:1;overflow-y:auto;padding:18px 16px 130px;scroll-behavior:smooth}\n  .inner{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n\n  .welcome{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:18px;box-shadow:var(--shadow)}\n  .welcome h1{margin:0 0 6px;font-size:17px}\n  .welcome p{margin:0;color:var(--sub);font-size:13px;line-height:1.7}\n  .qp{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\n  .qp button{border:1px dashed #cfdcec;background:#fbfdff;color:var(--text);border-radius:999px;padding:7px 13px;font-size:13px}\n  .qp button:hover{border-color:var(--accent);color:var(--accent)}\n\n  .row{display:flex;gap:10px;max-width:100%}\n  .row.me{justify-content:flex-end}\n  .avatar{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#2992ff,#6bb8ff);flex:none;margin-top:2px}\n  .bubble{background:#fff;border:1px solid var(--line);border-radius:14px;padding:11px 14px;box-shadow:var(--shadow);white-space:pre-wrap;word-break:break-word;max-width:calc(100% - 40px)}\n  .me .bubble{background:var(--accent);color:#fff;border-color:var(--accent);border-bottom-right-radius:5px}\n  .bot .bubble{border-bottom-left-radius:5px}\n\n  .step{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--sub);padding-left:38px}\n  .step b{font-weight:500;color:var(--text)}\n  .step details summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px}\n  .step details summary::-webkit-details-marker{display:none}\n  .step pre{background:#0f1a2b;color:#cfe1f7;border-radius:10px;padding:10px;font:11.5px/1.6 \"SF Mono\",Consolas,monospace;overflow:auto;max-height:200px;white-space:pre-wrap;word-break:break-all;margin:8px 0 0}\n  .dot{width:6px;height:6px;border-radius:50%;background:var(--ok);flex:none}\n  .dot.bad{background:var(--err)}\n\n  .pending{border:1px solid #ffdca8;background:#fffbf2;border-radius:14px;padding:14px;margin-left:38px}\n  .pending h4{margin:0 0 4px;font-size:14px;color:#8a5a00}\n  .pending .desc{font-size:12.5px;color:#96703a;margin-bottom:10px}\n  .pending .kv{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:5px 0;border-bottom:1px dashed #f0e2c6}\n  .pending .kv:last-of-type{border-bottom:0}\n  .pending .kv span:first-child{color:var(--sub)}\n  .pending .acts{display:flex;gap:10px;margin-top:12px}\n  .btn{border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 16px;font-size:13.5px}\n  .btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}\n  .btn.danger{background:#e04a4a;border-color:#e04a4a;color:#fff;font-weight:600}\n  .btn:disabled{opacity:.5;cursor:not-allowed}\n\n  .composer{\n    position:fixed;left:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(245,247,250,0),var(--bg) 28%);\n    padding:14px 16px calc(14px + env(safe-area-inset-bottom));z-index:9;\n  }\n  .box{max-width:760px;margin:0 auto;background:#fff;border:1px solid var(--line);border-radius:16px;\n       box-shadow:0 8px 28px rgba(16,42,80,.10);padding:8px 8px 8px 14px;display:flex;gap:8px;align-items:flex-end}\n  textarea{flex:1;border:0;outline:none;resize:none;font:inherit;line-height:1.6;max-height:130px;padding:8px 0;background:transparent}\n  .send{border:0;background:var(--accent);color:#fff;border-radius:11px;width:40px;height:40px;font-size:16px;flex:none}\n  .send:disabled{opacity:.45}\n  .tip{max-width:760px;margin:6px auto 0;text-align:center;font-size:11.5px;color:#9aabc0}\n\n  .modal{position:fixed;inset:0;background:rgba(15,26,43,.42);display:none;align-items:center;justify-content:center;padding:16px;z-index:50}\n  .modal.open{display:flex}\n  .modal .panel{background:#fff;border-radius:16px;width:100%;max-width:560px;max-height:88vh;overflow:auto;padding:20px}\n  .modal h3{margin:0 0 4px;font-size:16px}\n  .modal .sub{color:var(--sub);font-size:12.5px;margin-bottom:14px}\n  label.f{display:block;margin-top:12px}\n  label.f span{display:block;font-size:12px;color:var(--sub);margin-bottom:5px}\n  input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;font:inherit;outline:none;background:#fbfdff}\n  input:focus{border-color:var(--accent);background:#fff}\n  .foot{display:flex;justify-content:flex-end;gap:10px;margin-top:18px}\n  .note{margin-top:12px;font-size:12px;color:var(--sub);line-height:1.7;background:#f7fafd;border:1px solid var(--line);border-radius:10px;padding:10px 12px}\n  .errbox{border:1px solid #ffd2d2;background:#fff5f5;color:#b13232;border-radius:10px;padding:10px 12px;font-size:13px;margin-top:12px}\n  .grow{flex:1}\n  @media(max-width:600px){\n    .top{padding:0 12px;gap:8px}\n    .brand{font-size:14px}\n    .chat{padding:14px 12px 124px}\n    .composer{padding:12px 12px calc(12px + env(safe-area-inset-bottom))}\n    .step{padding-left:0}\n    .pending{margin-left:0}\n    .pill{font-size:11px;padding:3px 8px}\n    .iconbtn{font-size:12px;padding:0 8px}\n    #pill{display:none}\n    #btnReset{padding:0 7px}\n  }\n  details.quick{max-width:760px;margin:0 auto 14px;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:12px 14px}\n  details.quick summary{cursor:pointer;font-size:13.5px;font-weight:600;list-style:none;color:var(--text);display:flex;align-items:center;gap:6px}\n  details.quick summary::-webkit-details-marker{display:none}\n  details.quick summary::before{content:\"+\";color:var(--accent);font-weight:700}\n  details.quick[open] summary::before{content:\"\\2212\"}\n  details.quick summary span{font-weight:400;color:var(--sub);font-size:12px}\n  .qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}\n  .qgrid label{display:block;font-size:11.5px;color:var(--sub)}\n  .qgrid label.wide{grid-column:1/-1}\n  .sheet{position:fixed;inset:0;z-index:60;background:rgba(15,23,42,.45);display:flex;align-items:flex-end}\n  .sheet-box{width:100%;max-height:88vh;overflow:auto;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(16,42,80,.2)}\n  .sheet-h{display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:600;margin-bottom:4px}\n  .sheet-h span{font-size:13px;font-weight:400;color:var(--sub);padding:4px 6px}\n  .sheet .lg{display:block;margin-top:10px;font-size:11.5px;color:var(--sub)}\n  .sheet .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:10px;font:inherit;font-size:14px;outline:none;background:#fbfdff}\n  .sheet .lg input:focus{border-color:var(--accent);background:#fff}\n  .sheet .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .sheet .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0}\n  .sheet .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:34px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .sheet .btn{width:100%;margin-top:12px}\n  .sheet .btn.ghost{margin-top:8px;background:#fff;color:var(--text);border:1px solid #cfdcec;box-shadow:none;font-weight:600;font-size:14px}\n  .pick{border:1px solid var(--line);border-radius:12px;padding:10px;background:#fbfdff}\n  .pick-h{font-size:13px;font-weight:600;margin-bottom:2px}\n  .pick-sub{font-size:11.5px;color:var(--sub);margin-bottom:8px}\n  .pick .lg{display:block;margin-top:9px;font-size:11.5px;color:var(--sub)}\n  .pick .lg input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick .lg input:focus{border-color:var(--accent)}\n  .caprow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}\n  .caprow input{flex:1 1 100%;width:100%!important;min-width:0;margin-top:0!important}\n  .caprow img{width:100%!important;max-width:100%;height:auto!important;min-height:32px;flex:none;display:block;border:1px solid var(--line);border-radius:8px;background:#fff;object-fit:contain;padding:2px 0}\n  .pick-s{width:100%;border:1px solid var(--line);border-radius:8px;padding:7px 10px;font:inherit;font-size:13px;outline:none;background:#fff}\n  .pick-l{max-height:260px;overflow:auto;margin-top:8px;border:1px solid var(--line);border-radius:8px;background:#fff}\n  .pick-row{display:flex;align-items:flex-start;gap:8px;padding:9px 10px;border-bottom:1px solid #f0f4f9;font-size:13px;line-height:1.5}\n  .pick-row:last-child{border-bottom:0}\n  .pick-row input[type=checkbox]{width:16px!important;height:16px!important;margin:3px 0 0!important;flex:none;appearance:auto;-webkit-appearance:checkbox}\n  .pick-row>span{flex:1;min-width:0;display:block;word-break:break-word}\n  .pick-row i{white-space:nowrap}\n  .pick-row i{font-style:normal;color:var(--sub);font-size:11.5px}\n  .pick-row.done{opacity:.55}\n  .pick-f{display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12.5px;color:var(--sub)}\n  .pick-f .btn{padding:7px 16px;font-size:13px}\n  .qchips{display:flex;gap:6px;margin-top:8px;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}\n  .qchips::-webkit-scrollbar{display:none}\n  .qchips button{flex:none;border:1px dashed #cfdcec;background:#fbfdff;border-radius:999px;padding:4px 10px;font-size:12px;color:var(--sub);white-space:nowrap}\n  .qchips button:active{border-color:var(--accent);color:var(--accent)}\n  .qgrid input{width:100%;margin-top:4px;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;outline:none;background:#fbfdff}\n  .qgrid input:focus{border-color:var(--accent);background:#fff}\n  #qGo{display:block;width:100%;margin-top:10px}\n  #qOut{margin-top:10px;display:flex;flex-direction:column;gap:6px}\n  #qOut .qp{margin-top:2px}\n  .qopt{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:10px;padding:8px 10px}\n  .qopt .qi{flex:1;min-width:0}\n  .qopt .qi b{display:block;font-size:13px;color:var(--text);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt .qi em{display:block;font-style:normal;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .qopt button{flex:none;border:1px solid var(--accent);background:#eaf4ff;color:var(--accent);border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600}\n  .qopt button.sub{border-color:#cfdcec;background:#fff;color:#4a5b73}\n  .qnote{margin-top:10px;font-size:11.5px;line-height:1.55;color:var(--sub);background:#f7fafd;border:1px solid var(--line);border-radius:8px;padding:7px 9px}\n  .qnote b{color:var(--text);font-weight:600}\n  .qmsg{font-size:12.5px;color:var(--sub);padding:2px 0;line-height:1.6}\n  .capTip{font-size:11px;color:#9aabc0;margin-top:2px}\n  .qmsg.bad{color:var(--err)}\n  @media(max-width:600px){.qgrid{grid-template-columns:1fr 1fr}}\n</style>\n</head>\n<body>\n<div class=\"top\">\n  <span class=\"logo\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"64\" height=\"64\" fill=\"#FFE24D\"/><g fill=\"#E7C93B\"><ellipse cx=\"10\" cy=\"13\" rx=\"4.4\" ry=\"3.4\"/><ellipse cx=\"53\" cy=\"11\" rx=\"3.4\" ry=\"2.8\"/><ellipse cx=\"7\" cy=\"34\" rx=\"3\" ry=\"3.8\"/><ellipse cx=\"57\" cy=\"36\" rx=\"3.6\" ry=\"2.8\"/><ellipse cx=\"12\" cy=\"54\" rx=\"3.4\" ry=\"2.8\"/><ellipse cx=\"52\" cy=\"56\" rx=\"3.8\" ry=\"2.8\"/><ellipse cx=\"32\" cy=\"6\" rx=\"3\" ry=\"2.4\"/><ellipse cx=\"31\" cy=\"59\" rx=\"3.4\" ry=\"2.6\"/></g><circle cx=\"24\" cy=\"27\" r=\"8.6\" fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.5\"/><circle cx=\"40\" cy=\"27\" r=\"8.6\" fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.5\"/><circle cx=\"24.6\" cy=\"27.4\" r=\"4.3\" fill=\"#5BC8F5\"/><circle cx=\"39.4\" cy=\"27.4\" r=\"4.3\" fill=\"#5BC8F5\"/><circle cx=\"24.6\" cy=\"27.4\" r=\"2.1\" fill=\"#1F1F1F\"/><circle cx=\"39.4\" cy=\"27.4\" r=\"2.1\" fill=\"#1F1F1F\"/><circle cx=\"23.2\" cy=\"25.8\" r=\"1\" fill=\"#fff\"/><circle cx=\"38\" cy=\"25.8\" r=\"1\" fill=\"#fff\"/><path d=\"M20 39.5 Q32 50.5 44 39.5\" fill=\"none\" stroke=\"#3B2F1A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g fill=\"#fff\" stroke=\"#3B2F1A\" stroke-width=\"1.1\"><rect x=\"26\" y=\"39.8\" width=\"5\" height=\"5.6\" rx=\"1.1\"/><rect x=\"33\" y=\"39.8\" width=\"5\" height=\"5.6\" rx=\"1.1\"/></g></svg></span>\n  <span class=\"brand\">Kiss</span>\n  <span class=\"build\" title=\"页面版本\">__BUILD__</span>\n  <span class=\"pill\" id=\"pill\"><i></i>未配置</span>\n  <span class=\"spacer\"></span>\n  <button class=\"iconbtn\" id=\"btnReset\" title=\"清空对话，重新开始\">新对话</button>\n  <button class=\"iconbtn\" id=\"btnSet\">设置</button>\n</div>\n\n<div class=\"chat\" id=\"chat\">\n  <details class=\"quick\" id=\"quick\" open>\n  <summary>快速下单<span>先选项目，再查课程，勾选下单</span></summary>\n  <div class=\"qgrid\">\n    <label class=\"wide\">平台 / 项目<input id=\"qPlat\" placeholder=\"学习通 / 智慧树 / 国开\" autocomplete=\"off\"></label>\n    <label class=\"wide\">课程名（选填）<input id=\"qCourse\" placeholder=\"如 高等数学，只在查不到课程时才用\" autocomplete=\"off\"></label>\n    <label>账号<input id=\"qUser\" placeholder=\"手机号或学号\" autocomplete=\"off\"></label>\n    <label>密码<input id=\"qPass\" type=\"password\" placeholder=\"平台密码\" autocomplete=\"off\"></label>\n  </div>\n  <div class=\"qnote\">带价格的是<b>项目</b>（服务包/渠道）；项目里具体要刷的课（如高等数学、形势与政策）才是<b>课程</b>。点项目右边的「查课程」就能看到该项目下有哪些课。</div>\n  <div class=\"qchips\" id=\"qChips\"></div>\n  <button class=\"btn primary\" id=\"qGo\">① 查询项目（带价格）</button>\n  <div id=\"qOut\"></div>\n</details>\n  <div class=\"inner\" id=\"inner\">\n    <div class=\"welcome\" id=\"welcome\">\n      <h1>直接说你要办的事</h1>\n      <p>我能查余额、找项目、查课程、下单、查进度、改备注、补刷、暂停。涉及下单这类会扣钱的操作，执行前一定先让你确认。</p>\n      <div class=\"qp\">\n        <button>查一下余额</button>\n        <button>学习通有哪些项目可以下单</button>\n        <button>查一下这个账号有哪些课程</button>\n        <button>查订单 12345 的进度</button>\n      </div>\n    </div>\n  </div>\n</div>\n\n<div class=\"composer\">\n  <div class=\"box\">\n    <textarea id=\"input\" rows=\"1\" placeholder=\"说一句话，比如：学习通刷高等数学\"></textarea>\n    <button class=\"send\" id=\"send\">↑</button>\n  </div>\n  <div class=\"tip\">Enter 发送 · Shift + Enter 换行</div>\n</div>\n\n<div class=\"modal\" id=\"modal\">\n  <div class=\"panel\">\n    <h3>设置</h3>\n    <div class=\"sub\">配置保存在本机服务端，不会上传。</div>\n    <label class=\"f\"><span>UID</span><input id=\"s_uid\" placeholder=\"如 2472\" /></label>\n    <label class=\"f\"><span>平台 API Key（留空不修改）</span><input id=\"s_key\" type=\"password\" placeholder=\"留空则保持不变\" /></label>\n    <label class=\"f\"><span>模型 Base URL</span><input id=\"s_base\" placeholder=\"https://open.bigmodel.cn/api/paas/v4\" /></label>\n    <label class=\"f\"><span>模型名称</span><input id=\"s_model\" placeholder=\"glm-5.3-flash\" /></label>\n    <label class=\"f\"><span>模型 API Key（留空不修改）</span><input id=\"s_llm\" type=\"password\" placeholder=\"智谱开放平台 Key\" /></label>\n    <div id=\"setMsg\"></div>\n    <div class=\"note\">悬浮提示：平台 Key 用于下单接口，模型 Key 用于对话。两个都要填，助手才能干活。</div>\n    <div class=\"foot\">\n      <button class=\"btn\" onclick=\"closeModal()\">取消</button>\n      <button class=\"btn\" id=\"btnTest\">测试</button>\n      <button class=\"btn primary\" id=\"btnSave\">保存</button>\n    </div>\n  </div>\n</div>\n\n<script>\nconst $ = (id) => document.getElementById(id);\nlet CFG = {uid:\"\", has_key:false, has_llm_key:false, model:\"glm-5.3-flash\", llm_base:\"https://open.bigmodel.cn/api/paas/v4\"};\nlet MSGS = [];          // 发给后端的原始消息\nlet BUSY = false;\nlet PENDING = null;\nlet NEED_TOKEN = false;\nconst IS_FILE = location.protocol === \"file:\";\n\n/* 口令验证成功后服务端会下发 Cookie，这里把地址栏里的 ?t= 抹掉，避免口令留在历史记录里。\n   不能用服务端 3xx 跳转——阿里云函数计算的默认域名禁止外部重定向。 */\nif (location.search) {\n  try { history.replaceState(null, \"\", location.pathname); } catch (e) {}\n}\n\nconst esc = (s) => String(s ?? \"\").replace(/[&<>\"]/g, c => ({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\"}[c]));\n\nfunction showFileHint(){\n  if ($(\"fileHint\")) return;\n  const d = document.createElement(\"div\");\n  d.id = \"fileHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.innerHTML = \"<b>你现在打开的是文件，不是网址</b><br>\"\n    + \"手机上跑不了服务，保存和下单都会失败。<br><br>\"\n    + \"正确做法：在<b>电脑</b>上双击启动脚本，手机连<b>同一个 WiFi</b>，\"\n    + \"然后在手机浏览器里输入启动窗口打印的「手机访问」地址（形如 <b>http://192.168.x.x:8765/?t=…</b>）。\";\n  $(\"inner\").prepend(d);\n}\n\nfunction showTokenHint(){\n  if ($(\"tokenHint\")) return;\n  const bad = sessionStorage.getItem(\"tkTried\") === \"1\";\n  sessionStorage.removeItem(\"tkTried\");\n  const d = document.createElement(\"div\");\n  d.id = \"tokenHint\";\n  d.className = \"errbox\";\n  d.style.marginBottom = \"4px\";\n  d.style.boxSizing = \"border-box\";\n  d.style.minWidth = \"0\";\n  d.style.overflow = \"hidden\";\n  d.innerHTML = (bad ? \"<b>口令不对</b><br>再试一次，注意区分大小写。\" : \"<b>这台设备还没有访问权限</b><br>输入访问口令即可进入，一次输入记住 30 天。\")\n    + '<div style=\"margin-top:10px\">'\n    + '<input id=\"tkIn\" placeholder=\"访问口令\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" style=\"display:block;width:100%;box-sizing:border-box;padding:10px 11px;border:1px solid #ffd2d2;border-radius:8px;font-size:14px;background:#fff;color:#b13232;outline:none\" />'\n    + '<button id=\"tkGo\" style=\"display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:10px 16px;border:0;border-radius:8px;background:#e04a4a;color:#fff;font-size:14px;font-weight:600\">进入</button>'\n    + \"</div>\";\n  $(\"inner\").prepend(d);\n  const go = () => {\n    const v = ($(\"tkIn\").value || \"\").trim();\n    if (!v) return;\n    sessionStorage.setItem(\"tkTried\", \"1\");\n    location.replace(\"/?t=\" + encodeURIComponent(v));\n  };\n  $(\"tkGo\").onclick = go;\n  $(\"tkIn\").addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\") go(); });\n  setTimeout(() => { try { $(\"tkIn\").focus(); } catch (e) {} }, 100);\n}\n\nasync function loadCfg(){\n  if (IS_FILE){ showFileHint(); return; }\n  try{\n    const r = await fetch(\"/api/config\", {cache:\"no-store\"});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); return; }\n    CFG = await r.json();\n    NEED_TOKEN = false;\n    const h = $(\"tokenHint\"); if (h) h.remove();\n  }catch(e){}\n  const ok = CFG.has_key && CFG.has_llm_key;\n  const p = $(\"pill\");\n  if (ok){ p.className=\"pill on\"; p.innerHTML=\"<i></i>\"+esc(CFG.model); }\n  else { p.className=\"pill off\"; p.innerHTML=\"<i></i>待配置\"; }\n}\nloadCfg();\n\n/* ---------- 渲染 ---------- */\nfunction addUser(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row me\";\n  el.innerHTML = `<div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addBot(text){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\";\n  el.innerHTML = `<span class=\"avatar\"></span><div class=\"bubble\">${esc(text)}</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction addStep(label, ok, body){\n  const el = document.createElement(\"div\");\n  el.className = \"step\";\n  const json = typeof body === \"string\" ? body : JSON.stringify(body, null, 2);\n  el.innerHTML = `<details><summary><span class=\"dot ${ok?\"\":\"bad\"}\"></span>调用 <b>${esc(label)}</b> · ${ok?\"成功\":\"失败\"}</summary>\n    <pre>${esc(json ?? \"\")}</pre></details>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n}\nfunction addTyping(){\n  const el = document.createElement(\"div\");\n  el.className = \"row bot\"; el.id = \"typing\";\n  el.innerHTML = `<span class=\"avatar\"></span><div class=\"bubble\" style=\"color:#9aabc0\">正在处理…</div>`;\n  $(\"inner\").appendChild(el);\n  scrollDown();\n  return el;\n}\nfunction scrollDown(){ const c=$(\"chat\"); c.scrollTop = c.scrollHeight; }\n\nfunction renderPending(p){\n  clearPending();\n  PENDING = p;\n  const keys = {username:\"账号\", password:\"密码\", classid:\"课程ID\", shuliang:\"数量\", beizhu:\"备注\", id:\"订单ID\", oid:\"订单ID\", pwd:\"新密码\", ids:\"订单ID列表\"};\n  const rows = Object.entries(p.args || {}).filter(([k,v])=>v!==\"\"&&v!=null).map(([k,v]) =>\n    `<div class=\"kv\"><span>${esc(keys[k]||k)}</span><b>${esc(v)}</b></div>`).join(\"\") || `<div class=\"kv\"><span>参数</span><b>无</b></div>`;\n  const el = document.createElement(\"div\");\n  el.className = \"pending\"; el.id = \"pending\";\n  el.innerHTML = `<h4>需要你确认：${esc(p.label)}</h4>\n    <div class=\"desc\">确认后立即提交，可能产生费用或改变订单状态。</div>\n    ${rows}\n    <div class=\"acts\">\n      <button class=\"btn\" id=\"pNo\">取消</button>\n      <button class=\"btn danger\" id=\"pYes\">确认执行</button>\n    </div>`;\n  $(\"inner\").appendChild(el);\n  $(\"pNo\").onclick = () => confirmAction(false);\n  $(\"pYes\").onclick = () => confirmAction(true);\n  scrollDown();\n}\nfunction clearPending(){\n  const el = $(\"pending\");\n  if (el) el.remove();\n  PENDING = null;\n}\n\n/* ---------- 交互 ---------- */\n/* 历史太长会让每次请求的 token 暴涨，按 user 边界裁掉最早的部分。\n   必须从 user 开始切，否则会留下没有归属的 tool 回执。 */\nfunction trimMsgs(){\n  const MAX = 40;\n  if (MSGS.length <= MAX) return;\n  let start = MSGS.length - MAX;\n  while (start < MSGS.length && MSGS[start].role !== \"user\") start++;\n  MSGS = MSGS.slice(start);\n}\n\nasync function callApi(url, body, ms){\n  const ctrl = new AbortController();\n  const timer = setTimeout(() => ctrl.abort(), ms);\n  try{\n    const r = await fetch(url, {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify(body), signal: ctrl.signal});\n    if (r.status === 401){\n      NEED_TOKEN = true; showTokenHint();\n      throw new Error(\"缺少访问口令\");\n    }\n    return await r.json();\n  } finally { clearTimeout(timer); }\n}\n\nasync function send(text){\n  if (BUSY || !text.trim()) return;\n  if (IS_FILE){\n    addBot(\"这是本地文件，没有服务可以连，发不出去。请按顶部红框里的方式，用网址打开。\");\n    return;\n  }\n  // 有未处理的确认卡时继续发消息，会让历史里出现「有 tool_call 但无回执」的残缺序列，\n  // 模型侧直接 400，且卡片会变成点不动的僵尸。\n  if (PENDING){\n    addBot(\"上面还有一张操作确认卡没处理，先点「确认执行」或「取消」，再来跟我说话。\");\n    return;\n  }\n  const w = $(\"welcome\"); if (w) w.remove();\n  BUSY = true; $(\"send\").disabled = true;\n\n  addUser(text);\n  MSGS.push({role:\"user\", content:text});\n  trimMsgs();\n  $(\"input\").value = \"\"; autoGrow();\n\n  const typing = addTyping();\n  try{\n    // 工具调用可能连续跑几轮，给 150 秒；超时明确告知，而不是让用户干等\n    const j = await callApi(\"/api/chat\", {messages: MSGS}, 150000);\n    typing.remove();\n    if (!j.ok){ MSGS.pop(); addBot(j.error || \"出错了\"); return; }\n    MSGS = j.messages;\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"我连着查了好几步还没得出结论。把需求说得再具体一点，或者拆成两步问，比如先问「有哪些课」再问「下单」。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    MSGS.pop();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"模型那边太久没回（超过 150 秒），已中断。稍后重试，或者把问题拆小一点。\");\n    else addBot(\"请求失败：\" + e.message);\n  } finally {\n    BUSY = false; $(\"send\").disabled = false;\n    loadCfg();\n  }\n}\n\nasync function confirmAction(approve){\n  if (!PENDING || BUSY) return;\n  const p = PENDING;\n  BUSY = true;\n  document.querySelectorAll(\"#pending .btn\").forEach(b => b.disabled = true);\n  clearPending();\n  const typing = addTyping();\n  try{\n    const j = await callApi(\"/api/chat/confirm\", {messages: MSGS, pending: p, approve}, 150000);\n    typing.remove();\n    if (!j.ok){\n      addBot((j.error || \"执行失败\") + \"\\n\\n这张卡已经作废，结果不确定。先别重复操作，用「查进度」确认一下订单状态。\");\n      return;\n    }\n    MSGS = j.messages;\n    addStep(p.label + (approve ? \"（已确认）\" : \"（已取消）\"), approve ? !!j.executed?.result?.ok : false, j.executed?.result?.body ?? j.executed?.result?.error);\n    (j.trace || []).forEach(t => addStep(t.label || t.name, !!t.ok, t.body ?? t.error));\n    const last = [...MSGS].reverse().find(m => m.role === \"assistant\" && m.content && !m.tool_calls);\n    if (last && last.content) addBot(last.content);\n    if (j.exhausted) addBot(\"工具调用步数到上限了。换个说法或拆成两步再问。\");\n    if (j.pending) renderPending(j.pending);\n  }catch(e){\n    typing.remove();\n    if (NEED_TOKEN) { /* 顶部已提示口令，不再刷屏 */ }\n    else if (e.name === \"AbortError\") addBot(\"确认请求超时（150 秒）。下单接口可能已经执行，先别重复点，用「查进度」核对订单状态。\");\n    else addBot(\"执行结果未知（网络或服务异常）：\" + e.message + \"\\n\\n先别重复点，用「查进度」确认订单状态。\");\n  } finally {\n    BUSY = false;\n    loadCfg();\n  }\n}\n\n$(\"send\").onclick = () => send($(\"input\").value);\n$(\"input\").addEventListener(\"keydown\", e => {\n  // 中文输入法选词时按 Enter 也会触发 keydown，不加这两个判断会误发半截拼音\n  if (e.key === \"Enter\" && !e.shiftKey && !e.isComposing && e.keyCode !== 229){\n    e.preventDefault(); send($(\"input\").value);\n  }\n});\nfunction autoGrow(){\n  const t = $(\"input\"); t.style.height = \"auto\";\n  t.style.height = Math.min(t.scrollHeight, 130) + \"px\";\n}\n$(\"input\").addEventListener(\"input\", autoGrow);\n\n/* 输入框长高时同步底部留白，否则会盖住最后一条消息 */\nconst composerEl = document.querySelector(\".composer\");\nfunction syncPad(){\n  $(\"chat\").style.paddingBottom = (composerEl.offsetHeight + 20) + \"px\";\n}\nif (window.ResizeObserver) new ResizeObserver(syncPad).observe(composerEl);\nwindow.addEventListener(\"resize\", syncPad);\ndocument.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => { $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus(); });\n\n/* 历史一旦被弄脏（例如某次响应残缺），后面怎么问都会 400，必须能一键重开 */\nconst WELCOME_HTML = $(\"welcome\").outerHTML;\nfunction bindQuick(){\n  document.querySelectorAll(\".qp button\").forEach(b => b.onclick = () => {\n    $(\"input\").value = b.textContent; autoGrow(); $(\"input\").focus();\n  });\n}\nfunction resetChat(){\n  MSGS = []; PENDING = null;\n  $(\"inner\").innerHTML = WELCOME_HTML;\n  bindQuick();\n  $(\"input\").value = \"\"; autoGrow(); $(\"input\").focus();\n  loadCfg();\n}\n$(\"btnReset\").onclick = resetChat;\n\n/* ---------- 设置 ---------- */\nfunction openModal(){\n  $(\"s_uid\").value = CFG.uid || \"\";\n  $(\"s_key\").value = \"\"; $(\"s_llm\").value = \"\";\n  $(\"s_base\").value = CFG.llm_base || \"https://open.bigmodel.cn/api/paas/v4\";\n  $(\"s_model\").value = CFG.model || \"glm-5.3-flash\";\n  $(\"setMsg\").innerHTML = CFG.readonly\n    ? `<div class=\"note\" style=\"margin-top:12px\">这个部署的配置写在服务器环境变量里（UID / KEY / LLM_KEY），页面上改不了。要改请到 Cloudflare 后台的 Variables，保存后重新部署。</div>`\n    : \"\";\n  $(\"modal\").classList.add(\"open\");\n}\nfunction closeModal(){ $(\"modal\").classList.remove(\"open\"); }\n$(\"btnSet\").onclick = openModal;\n\nasync function saveCfg(silent){\n  if (IS_FILE){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\"><b>这是本地文件，没有服务，存不了。</b><br>手机上请用电脑启动后打印的「手机访问」地址打开，电脑上请用 http://127.0.0.1:8765。</div>`;\n    return false;\n  }\n  if (CFG.readonly){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这个部署的配置写在服务器环境变量里，页面上改不了。到 Cloudflare 后台的 Variables 里改 UID / KEY / LLM_KEY，保存后重新部署。</div>`;\n    return false;\n  }\n  const payload = {uid:$(\"s_uid\").value.trim(), key:$(\"s_key\").value.trim(),\n    llm_base:$(\"s_base\").value.trim(), model:$(\"s_model\").value.trim(), llm_key:$(\"s_llm\").value.trim()};\n  let r;\n  try{\n    r = await fetch(\"/api/config\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body: JSON.stringify(payload)});\n  }catch(e){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">连不上服务：${esc(e.message)}<br>确认电脑上的启动窗口还开着，并且手机和电脑连的是同一个 WiFi。</div>`;\n    return false;\n  }\n  if (r.status === 401){\n    NEED_TOKEN = true; showTokenHint();\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">这台设备没有访问口令，保存不了。请用带 <b>?t=…</b> 的完整链接打开一次。</div>`;\n    return false;\n  }\n  if (!r.ok){\n    $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存失败（HTTP ${r.status}），请确认服务还在运行。</div>`;\n    return false;\n  }\n  try{ CFG = await r.json(); }\n  catch(e){ $(\"setMsg\").innerHTML = `<div class=\"errbox\">保存返回内容异常，请检查服务日志。</div>`; return false; }\n  $(\"setMsg\").innerHTML = `<div class=\"note\" style=\"margin-top:12px\">已保存</div>`;\n  loadCfg();\n  if (!silent) setTimeout(closeModal, 600);\n  return true;\n}\n$(\"btnSave\").onclick = () => saveCfg(false);\n$(\"btnTest\").onclick = async () => {\n  if (!(await saveCfg(true))) return;\n  const box = $(\"setMsg\");\n  box.innerHTML = `<div class=\"note\" style=\"margin-top:12px\">正在测试…</div>`;\n  try{\n    const r = await fetch(\"/api/chat\", {method:\"POST\", headers:{\"Content-Type\":\"application/json\"},\n      body: JSON.stringify({messages:[{role:\"user\", content:\"查一下余额\"}]})});\n    const j = await r.json();\n    if (!j.ok){ box.innerHTML = `<div class=\"errbox\">${esc(j.error)}</div>`; return; }\n    const last = [...(j.messages||[])].reverse().find(m => m.role === \"assistant\" && m.content);\n    box.innerHTML = `<div class=\"note\" style=\"margin-top:12px;color:#0a6e4f;background:#f2fdf8;border-color:#bfe8d6\">\n      连接成功。助手回复：${esc((last && last.content) || \"（无内容）\")}</div>`;\n  }catch(e){ box.innerHTML = `<div class=\"errbox\">${esc(e.message)}</div>`; }\n};\n$(\"modal\").addEventListener(\"click\", e => { if (e.target === $(\"modal\")) closeModal(); });\nautoGrow();\nsyncPad();\n\n/* ---------- 快速下单：不经模型，直接查库下单 ---------- */\nfunction qmsg(t, bad){ $(\"qOut\").innerHTML = `<div class=\"qmsg ${bad?\"bad\":\"\"}\">${esc(t)}</div>`; }\nasync function quickQuery(){\n  const plat = $(\"qPlat\").value.trim();\n  if (!plat){ $(\"qPlat\").focus(); return; }\n  try{ localStorage.setItem(\"kiss_plat\", plat); localStorage.setItem(\"kiss_user\", $(\"qUser\").value.trim()); }catch(e){}\n  $(\"qGo\").disabled = true;\n  qmsg(\"正在查这个平台有哪些项目…\");\n  try{\n    const r = await fetch(\"/api/classes\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({platform:plat})});\n    if (r.status === 401){ NEED_TOKEN = true; showTokenHint(); qmsg(\"需要访问口令\", true); return; }\n    const j = await r.json();\n    if (!j.ok){ qmsg(j.error || \"查询失败\", true); return; }\n    const out = $(\"qOut\");\n    if (j.platforms && !j.groups){\n      qmsg(`没找到「${plat}」的项目，换个说法试试，或者点下面这些：`);\n      const box = document.createElement(\"div\");\n      box.className = \"qp\";\n      (j.platforms || []).slice(0, 8).forEach(p => {\n        const b = document.createElement(\"button\");\n        b.textContent = p.platform;\n        b.onclick = () => { $(\"qPlat\").value = p.platform; quickQuery(); };\n        box.appendChild(b);\n      });\n      out.appendChild(box);\n      return;\n    }\n    if (!j.groups || !j.groups.length){ qmsg(\"这个平台暂时没有可下单的项目。\", true); return; }\n    out.innerHTML = \"\";\n    const head = document.createElement(\"div\");\n    head.className = \"qmsg\";\n    head.textContent = \"以下是可下单的项目（带价格）。点「查课程」看这个项目能刷哪些课，点「下单」直接去刷。\";\n    out.appendChild(head);\n    let n = 0;\n    j.groups.forEach(g => {\n      g.options.forEach(o => {\n        n++;\n        const row = document.createElement(\"div\");\n        row.className = \"qopt\";\n        const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n        row.innerHTML = `<div class=\"qi\"><b>${esc(plain || o.name || \"项目\")}</b><em>¥${esc(o.price)} · 项目：${esc(g.kind_name)}${o.channel ? \" · \" + esc(o.channel) : \"\"}</em></div>`;\n        const bq = document.createElement(\"button\");\n        bq.className = \"sub\";\n        bq.textContent = \"查课程\";\n        bq.onclick = () => queryCourses(o, g.kind_name);\n        const btn = document.createElement(\"button\");\n        btn.textContent = \"下单\";\n        btn.onclick = () => quickOrder(o, g.kind_name);\n        row.appendChild(bq);\n        row.appendChild(btn);\n        out.appendChild(row);\n      });\n    });\n    const tip = document.createElement(\"div\");\n    tip.className = \"qmsg\";\n    tip.textContent = `共 ${n} 个项目可选，价格是单价。项目里能刷的课要点「查课程」才看得到；填了账号密码才能查。`;\n    out.appendChild(tip);\n  }catch(e){ qmsg(\"连不上服务：\" + e.message, true); }\n  finally { $(\"qGo\").disabled = false; }\n}\n/* 查课程失败时按原因给具体提示，别把平台原话直接丢给用户 */\nfunction qcErrTip(j){\n  const b = j.body || {};\n  const dm = b.data || {};\n  const raw = String(b.msg || dm.msg || j.error || \"\").trim();\n  if (/密码错误|账号冻结|账号或密码|密码不正确|登录失败/.test(raw)) {\n    return \"平台账号登录失败：\" + raw + \"。请核对这个平台的账号和密码，密码结尾不要带英文句点。\";\n  }\n  if (/验证码/.test(raw)) return \"验证码不对或已过期，换一张再试。\";\n  if (/冻结|封禁|异常/.test(raw)) return \"账号被平台判定异常：\" + raw + \"。先在这个平台的 App 里登录一次，确认账号正常。\";\n  if (/不支持|渠道/.test(raw)) return \"这个项目不支持查课程：\" + raw + \"。可以换个项目，或直接按课程名提交。\";\n  if (/发生错误/.test(raw)) return \"这个项目查不到课程（平台返回：发生错误）。可能是该项目不支持按账号查课，换个项目试试。\";\n  if (raw) return \"查课程失败：\" + raw;\n  return \"查课程失败，平台没有返回原因。\";\n}\n\n/* 统一查课入口：成功就渲染课程勾选，需要登录就弹登录框 */\nasync function loadCourses(o, kindName, user, pass, mode){\n  const r = await fetch(\"/api/qcourse\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n    body:JSON.stringify({platform:o.cid, account:user, password:pass, school:\"\", pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n  const j = await r.json();\n  if (j.ok && j.courses && j.courses.length){ renderPick(o, kindName, j.courses, user, pass); return \"picked\"; }\n  if (j.need_login || j.no_token){ try{ localStorage.removeItem(\"pt_token\"); }catch(e){} renderLogin(o, kindName, user, pass, mode); return \"login\"; }\n  if (!j.ok){ qmsg(qcErrTip(j), true); return \"fail\"; }\n  return \"empty\";\n}\n\n/* 「查课程」：只看这个项目下有哪些课，不提交、不扣费 */\nasync function queryCourses(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){\n    $(\"qUser\").focus();\n    qmsg(\"先在上面填账号和密码（这个项目对应平台的账号），才能查它有哪些课程。\", true);\n    return;\n  }\n  qmsg(\"正在查「\" + kindName + \"」这个项目的课程…\");\n  try{ await loadCourses(o, kindName, user, pass, \"query\"); }\n  catch(e){ qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"，检查网络后重试。\", true); }\n}\n\n/* 「下单」：先查课，勾选后走平台后台批量下单；查不到再让用户决定是否按课程名提交 */\nasync function quickOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  qmsg(\"正在查你账号里的课程…\");\n  let st;\n  try{ st = await loadCourses(o, kindName, user, pass); }\n  catch(e){\n    qmsg(\"连不上服务器：\" + (e && e.message ? e.message : \"网络异常\") + \"。检查网络后重试。\", true);\n    return;\n  }\n  if (st === \"picked\" || st === \"login\") return;\n  if (st === \"fail\"){\n    const again = document.createElement(\"button\");\n    again.className = \"btn\";\n    again.style.marginTop = \"8px\";\n    again.style.width = \"100%\";\n    again.textContent = \"仍按课程名提交（不查课，可能刷错课）\";\n    again.onclick = () => { again.disabled = true; legacyOrder(o, kindName); };\n    $(\"qOut\").appendChild(again);\n    return;\n  }\n  legacyOrder(o, kindName);\n}\n\n\n/* 平台后台登录浮层：账号 + 密码 + 验证码，登录后自动重试查课 */\nfunction renderLogin(o, kindName, user, pass, mode){\n  const prev = document.getElementById(\"ptSheet\");\n  if (prev) prev.remove();\n  const wrap = document.createElement(\"div\");\n  wrap.className = \"sheet\";\n  wrap.id = \"ptSheet\";\n  wrap.innerHTML = '<div class=\"sheet-box\">'\n    + '<div class=\"sheet-h\">登录平台<span id=\"ptClose\">关闭</span></div>'\n    + '<div class=\"qmsg\" id=\"ptTip\">填你在这个刷课平台（nanduwk.com）的账号和密码，跟学习通无关。账号密码会记在这台手机上，验证码填一次就够，之后不用再登。</div>'\n    + '<div id=\"ptCred\" style=\"display:none\">'\n    + '<label class=\"lg\">平台账号<input id=\"ptU\" placeholder=\"手机号 / 用户名\" autocomplete=\"off\"></label>'\n    + '<label class=\"lg\">平台密码<input id=\"ptP\" type=\"password\" placeholder=\"登录密码\"></label>'\n    + '</div>'\n    + '<div class=\"qmsg\" id=\"ptWho\" style=\"display:none\"></div>'\n    + '<label class=\"lg\">验证码<div class=\"caprow\"><input id=\"ptC\" placeholder=\"右侧 4 位字符\" autocomplete=\"off\"><img id=\"ptImg\" alt=\"验证码\" title=\"点击换一张\"></div></label>'\n    + '<div class=\"qmsg\" id=\"ptMsg\"></div><div class=\"capTip\">看不清？点图片换一张，长按可放大</div>'\n    + '<div class=\"qmsg\" id=\"ptSwitch\" style=\"display:none\"><a href=\"javascript:void 0\" id=\"ptSwitchA\">换个账号登录</a></div>'\n    + '<button class=\"btn primary\" id=\"ptGo\">登录并查询</button>'\n    + '<button class=\"btn ghost\" id=\"ptSkip\">不登录，直接下单（按课程名匹配）</button>'\n    + '</div>';\n  document.body.appendChild(wrap);\n\n  let capUuid = \"\";\n  let savedCred = false;\n  const loadCap = async () => {\n    try{\n      const r = await fetch(\"/api/ptcaptcha\");\n      const j = await r.json();\n      if (j.ok){ $(\"ptImg\").src = j.image; capUuid = j.uuid; }\n      else { $(\"ptMsg\").textContent = (j.error || \"验证码加载失败\") + \"，点这里换一张\"; $(\"ptMsg\").onclick = loadCap; }\n    }catch(e){}\n  };\n  loadCap();\n  $(\"ptImg\").onclick = loadCap;\n  fetch(\"/api/ptstatus\").then(r => r.json()).then(s => {\n    if (!s || !s.saved) return;\n    savedCred = true;\n    $(\"ptCred\").style.display = \"none\";\n    $(\"ptWho\").style.display = \"block\";\n    $(\"ptWho\").textContent = \"账号 \" + (s.account || \"云端已记住\") + \"，密码云端已存，只需填右边验证码。\";\n    try{ $(\"ptTip\").textContent = \"账号密码云端已存，这次只需填右边 4 位验证码，填完就不用再登了。\"; }catch(e){}\n    const a = $(\"ptSwitch\");\n    if (a) a.style.display = \"inline\";\n  }).catch(() => {});\n  $(\"ptImg\").onerror = () => { $(\"ptMsg\").textContent = \"验证码没加载出来，点图片重试\"; };\n  try{\n    const su = localStorage.getItem(\"pt_u\"), sp = localStorage.getItem(\"pt_p\");\n    if (su && !$(\"ptU\").value) $(\"ptU\").value = su;\n    if (sp && !$(\"ptP\").value) $(\"ptP\").value = sp;\n    if (su) $(\"ptC\").focus();\n  }catch(e){}\n  const sw = $(\"ptSwitchA\");\n  if (sw) sw.onclick = () => {\n    savedCred = false;\n    $(\"ptCred\").style.display = \"block\";\n    $(\"ptWho\").style.display = \"none\";\n    $(\"ptSwitch\").style.display = \"none\";\n    $(\"ptU\").focus();\n  };\n  $(\"ptClose\").onclick = () => wrap.remove();\n  if (mode === \"query\"){\n    $(\"ptSkip\").style.display = \"none\";\n    $(\"ptTip\").textContent = \"填一次验证码就能看这个项目下有哪些课程。账号密码云端已存，跟学习通登录无关。\";\n  } else {\n    $(\"ptSkip\").onclick = () => { wrap.remove(); legacyOrder(o, kindName); };\n  }\n  wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };\n\n  $(\"ptGo\").onclick = async () => {\n    const u = $(\"ptU\").value.trim(), pw = $(\"ptP\").value, cv = $(\"ptC\").value.trim();\n    if (!savedCred && (!u || !pw)){ $(\"ptMsg\").textContent = \"账号和密码都要填\"; return; }\n    if (!cv){ $(\"ptMsg\").textContent = \"请填右边的验证码\"; return; }\n    $(\"ptGo\").disabled = true;\n    $(\"ptMsg\").textContent = \"正在登录…\";\n    try{\n      const r = await fetch(\"/api/ptlogin\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify(savedCred ? {uuid:capUuid, captcha:cv} : {username:u, password:pw, uuid:capUuid, captcha:cv})});\n      const j = await r.json();\n      if (!j.ok){\n        $(\"ptMsg\").textContent = j.error || \"登录失败\";\n        $(\"ptGo\").disabled = false;\n        loadCap();\n        return;\n      }\n      try{ if(!savedCred){ localStorage.setItem(\"pt_u\", u); localStorage.setItem(\"pt_p\", pw); } if (j.token) localStorage.setItem(\"pt_token\", j.token); }catch(e){}\n      $(\"ptMsg\").textContent = \"登录成功，正在查课程…\";\n      wrap.remove();\n      if (mode === \"query\") queryCourses(o, kindName); else quickOrder(o, kindName);\n    }catch(e){\n      $(\"ptMsg\").textContent = \"登录失败：\" + e.message;\n      $(\"ptGo\").disabled = false;\n    }\n  };\n}\n\nfunction renderPick(o, kindName, courses, user, pass){\n  const projName = String(o.name || \"\").replace(o.channel || \"\", \"\").trim() || kindName;\n  const out = $(\"qOut\");\n  out.innerHTML = \"\";\n  const box = document.createElement(\"div\");\n  box.className = \"pick\";\n  box.innerHTML = '<div class=\"pick-h\">课程 ' + courses.length + ' 门 · 项目：' + esc(projName) + ' ¥' + esc(o.price) + '</div>'\n    + '<div class=\"pick-sub\">勾选要刷的课程（标「已下过」的不能重复下单）</div>'\n    + '<input class=\"pick-s\" id=\"qFilter\" placeholder=\"搜索课程名\" autocomplete=\"off\">'\n    + '<div class=\"pick-l\" id=\"qList\"></div>'\n    + '<div class=\"pick-f\"><span id=\"qSelN\">已选 0 门</span><button class=\"btn primary\" id=\"qSubmit\">提交</button></div>';\n  out.appendChild(box);\n\n  const listEl = box.querySelector(\"#qList\");\n  const sel = new Set();\n  const setN = () => { box.querySelector(\"#qSelN\").textContent = \"已选 \" + sel.size + \" 门\"; };\n  const draw = (kw) => {\n    const k = String(kw || \"\").toLowerCase();\n    listEl.innerHTML = \"\";\n    courses.filter(c => !k || c.name.toLowerCase().includes(k)).forEach(c => {\n      const row = document.createElement(\"label\");\n      row.className = \"pick-row\" + (c.ordered ? \" done\" : \"\");\n      row.innerHTML = '<input type=\"checkbox\"' + (c.ordered ? \" disabled\" : \"\") + (sel.has(c.id) ? \" checked\" : \"\")\n        + '><span>' + esc(c.name) + (c.ordered ? ' <i>已下过</i>' : \"\") + '</span>';\n      const cb = row.querySelector(\"input\");\n      cb.onchange = () => { if (cb.checked) sel.add(c.id); else sel.delete(c.id); setN(); };\n      listEl.appendChild(row);\n    });\n  };\n  draw(\"\");\n  box.querySelector(\"#qFilter\").oninput = (e) => draw(e.target.value);\n  box.querySelector(\"#qSubmit\").onclick = async () => {\n    if (!sel.size){ qmsg(\"至少勾一门课。\", true); return; }\n    const picked = courses.filter(c => sel.has(c.id)).map(c => ({ id: c.id, name: c.name }));\n    if (!confirm(\"确认提交 \" + picked.length + \" 门课？\\n\\n\" + picked.map(c => \"· \" + c.name).join(\"\\n\")\n      + \"\\n\\n账号：\" + user + \"\\n项目：\" + projName + \"\\n\\n点「确定」立即提交并扣费。\")) return;\n    qmsg(\"正在提交…\");\n    try{\n      const r = await fetch(\"/api/qorder\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n        body:JSON.stringify({platform:o.cid, account:user, password:pass, courses:picked, pt_token:localStorage.getItem(\"pt_token\")||\"\"})});\n      const j = await r.json();\n      if (j.ok){\n        const d = (j.body && j.body.data) || {};\n        rememberCourse(picked[0].name);\n        const fail = (d.failMessages && d.failMessages.length) ? (\"，原因：\" + d.failMessages.join(\"；\")) : \"\";\n        qmsg(\"提交完成：成功 \" + (d.successCount != null ? d.successCount : \"-\") + \" 门，失败 \"\n          + (d.failCount != null ? d.failCount : \"-\") + \" 门\" + fail + \"。\");\n      } else {\n        qmsg(\"提交失败：\" + (j.error || (j.body && j.body.msg) || \"未知原因\"), true);\n      }\n    }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n  };\n}\n\nasync function legacyOrder(o, kindName){\n  const user = $(\"qUser\").value.trim(), pass = $(\"qPass\").value;\n  const course = ($(\"qCourse\") ? $(\"qCourse\").value.trim() : \"\");\n  if (!user || !pass){ qmsg(\"先把账号和密码填上，再点下单。\", true); return; }\n  const plain = String(o.name || \"\").replace(o.channel || \"\", \"\").trim();\n  const kc = course || plain || o.name;\n  if (!confirm(`确认下单？\\n\\n项目：${kindName}\\n商品：${o.channel||\"\"}${plain}\\n课程：${course || \"未填，按商品名提交\"}\\n价格：¥${o.price}\\n账号：${user}\\n\\n点「确定」立即提交，会从平台余额扣费。`)) return;\n  qmsg(\"正在提交…\");\n  try{\n    const r = await fetch(\"/api/call\", {method:\"POST\",headers:{\"Content-Type\":\"application/json\"},\n      body:JSON.stringify({act:\"add\", params:{username:user, password:pass, classid:o.cid, kcname:kc}})});\n    const j = await r.json();\n    const body = j.body || j;\n    if (body && String(body.code) === \"1\"){\n      const d = body.data || {};\n      rememberCourse(kc);\n      qmsg(`下单成功，订单号 ${d.id || d.orderid || d.oid || \"见订单查询\"}。想看进度就问我「查订单」。`);\n    } else {\n      qmsg(\"下单失败：\" + ((body && body.msg) || j.error || \"未知原因\"), true);\n    }\n  }catch(e){ qmsg(\"提交失败：\" + e.message, true); }\n}\ntry{\n  const sp = localStorage.getItem(\"kiss_plat\"), su = localStorage.getItem(\"kiss_user\");\n  if (sp && $(\"qPlat\") && !$(\"qPlat\").value) $(\"qPlat\").value = sp;\n  if (su && $(\"qUser\") && !$(\"qUser\").value) $(\"qUser\").value = su;\n}catch(e){}\nconst COMMON_COURSES = [\n  [\"形势与政策\",\"形势与政策\"], [\"习概\",\"习近平新时代中国特色社会主义思想概论\"],\n  [\"毛概\",\"毛泽东思想和中国特色社会主义理论体系概论\"], [\"马原\",\"马克思主义基本原理\"],\n  [\"近代史\",\"中国近现代史纲要\"], [\"思修\",\"思想道德与法治\"],\n  [\"大英\",\"大学英语\"], [\"高数\",\"高等数学\"], [\"线代\",\"线性代数\"], [\"概率论\",\"概率论与数理统计\"],\n];\nfunction renderChips(){\n  const box = $(\"qChips\");\n  if (!box) return;\n  let recent = [];\n  try{ recent = JSON.parse(localStorage.getItem(\"kiss_courses\") || \"[]\"); }catch(e){}\n  const mine = recent.slice(0, 2).map(v => [String(v).length > 6 ? String(v).slice(0, 6) + \"…\" : v, v]);\n  const list = [...mine, ...COMMON_COURSES].slice(0, 12);\n  box.innerHTML = \"\";\n  list.forEach(([label, val]) => {\n    const b = document.createElement(\"button\");\n    b.type = \"button\"; b.textContent = label; b.title = val;\n    b.onclick = () => { $(\"qCourse\").value = val; };\n    box.appendChild(b);\n  });\n}\nfunction rememberCourse(name){\n  try{\n    let arr = JSON.parse(localStorage.getItem(\"kiss_courses\") || \"[]\");\n    arr = [name, ...arr.filter(x => x !== name)].slice(0,3);\n    localStorage.setItem(\"kiss_courses\", JSON.stringify(arr));\n    renderChips();\n  }catch(e){}\n}\nrenderChips();\n/* 页面版本自检：服务端已更新就自动刷新一次，避免一直看到旧界面 */\n(function(){\n  try{\n    var cur = \"__BUILD__\";\n    fetch(\"/api/build?_=\" + Date.now(), {cache:\"no-store\"})\n      .then(function(r){ return r.json(); })\n      .then(function(j){\n        if (!j || !j.build) return;\n        if (j.build === cur){ try{ sessionStorage.removeItem(\"kiss_reloaded\"); }catch(e){} return; }\n        if (sessionStorage.getItem(\"kiss_reloaded\")) return;\n        try{ sessionStorage.setItem(\"kiss_reloaded\", \"1\"); }catch(e){}\n        var u = location.pathname + location.search;\n        u += (u.indexOf(\"?\") >= 0 ? \"&\" : \"?\") + \"_r=\" + Date.now();\n        location.replace(u);\n      })\n      .catch(function(){});\n  }catch(e){}\n})();\n\nif ($(\"qGo\")) $(\"qGo\").onclick = quickQuery;\n[\"qPlat\",\"qUser\",\"qPass\"].forEach(id => {\n  const el = $(id);\n  if (el) el.addEventListener(\"keydown\", e => { if (e.key === \"Enter\"){ e.preventDefault(); quickQuery(); } });\n});\n</script>\n</body>\n</html>\n";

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
