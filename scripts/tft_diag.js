// 天府通小天福利诊断 v2 (临时, 抓完即删)
// 1) 把 shequ.cdtft.cn integral-task 请求头存本机 BoxJS tft_headers (签到脚本要用, 不要外发)
// 2) 把 queryBubble / queryTaskList 明文响应存 tft_bubble / tft_tasks (可发给 Atlas 分析)
try {
  const url = $request.url;
  if (typeof $response !== "undefined" && $response) {
    if (url.indexOf("/api/open/queryBubble") > -1) $prefs.setValueForKey($response.body || "", "tft_bubble");
    if (url.indexOf("/api/task/queryTaskList") > -1) $prefs.setValueForKey($response.body || "", "tft_tasks");
  } else if (url.indexOf("shequ.cdtft.cn") > -1 && url.indexOf("integral-task") > -1) {
    const h = $request.headers || {};
    const keep = {};
    ["token","Authorization","userId","qrUserId","deviceNumber","clientType","currentVersionName","mobilePhoneModel","systemVersion","User-Agent","Origin","Referer"].forEach(k => { if (h[k]) keep[k] = h[k]; });
    if (keep.token) {
      $prefs.setValueForKey(JSON.stringify(keep), "tft_headers");
      $notify("天府通诊断", "请求头已保存", "再去 BoxJS 复制 tft_bubble 和 tft_tasks 发给 Atlas");
    }
  }
} catch (e) {}
$done({});
