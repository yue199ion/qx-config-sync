// 天府通小天福利接口诊断 (临时, 抓完即删)
// 只记录请求的方法/域名/路径/请求头名与长度/Body键名, 不记录任何凭证值, 数据只存本机 BoxJS tft_diag_log
const KEY = "tft_diag_log";
function load() { try { return JSON.parse($prefs.valueForKey(KEY) || "[]"); } catch (e) { return []; } }
function save(a) { $prefs.setValueForKey(JSON.stringify(a.slice(-120)), KEY); }
function maskKeys(obj) {
  if (!obj || typeof obj !== "object") return typeof obj;
  const o = {};
  for (const k in obj) { const v = obj[k]; o[k] = (v && typeof v === "object") ? maskKeys(v) : (typeof v + ":" + String(v).length); }
  return o;
}
try {
  const url = $request.url;
  const u = url.match(/^https?:\/\/([^\/]+)(\/[^?]*)/) || [];
  const log = load();
  if (typeof $response !== "undefined" && $response) {
    // 响应: 只记状态码和 body 是否 JSON 及顶层键名
    let keys = "";
    try { keys = Object.keys(JSON.parse($response.body || "{}")).join(","); } catch (e) { keys = "非JSON:" + ($response.body || "").length; }
    log.push({ t: Date.now(), kind: "resp", host: u[1], path: u[2], status: $response.statusCode, keys });
  } else {
    const headers = {};
    for (const k in ($request.headers || {})) headers[k] = String($request.headers[k]).length;
    let bodyInfo = "";
    if ($request.body) {
      try { bodyInfo = JSON.stringify(maskKeys(JSON.parse($request.body))); }
      catch (e) { bodyInfo = "非JSON:" + $request.body.length; }
    }
    log.push({ t: Date.now(), kind: "req", method: $request.method, host: u[1], path: u[2], headers, body: bodyInfo });
  }
  save(log);
} catch (e) {}
$done({});
