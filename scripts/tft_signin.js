// 天府通小天积分每日签到 (QX)
// 前置: 诊断重写抓过一次小天福利页, 请求头存在 BoxJS tft_headers
// 流程: queryBubble 查状态 -> 未签到则 taskTrigger 触发 -> 再查确认
const BASE = "https://shequ.cdtft.cn/gateway-customer/integral-task";
const raw = $prefs.valueForKey("tft_headers");
if (!raw) { $notify("天府通签到", "还没抓到登录信息", "先开诊断重写进一次小天福利页"); $done(); }
const saved = JSON.parse(raw);
const headers = Object.assign({}, saved, {
  "encrypt": "no", "os": "ios", "clientType": saved.clientType || "1",
  "Content-Type": "application/json", "Accept": "application/json, text/plain, */*",
  "X-Requested-With": "XMLHttpRequest"
});
delete headers.Host;
function req(method, path, body) {
  return new Promise((resolve) => {
    $task.fetch({ url: BASE + path, method, headers, body: body ? JSON.stringify(body) : undefined })
      .then(r => { let j = null; try { j = JSON.parse(r.body); } catch (e) {} resolve({ status: r.statusCode, json: j, body: r.body }); })
      .catch(e => resolve({ status: 0, json: null, body: String(e) }));
  });
}
(async () => {
  const bubble = await req("GET", "/api/open/queryBubble");
  const sign = bubble.json && bubble.json.data && bubble.json.data.signInResponse;
  if (!sign) {
    $notify("天府通签到", "查状态失败", "HTTP " + bubble.status + " " + String(bubble.body).slice(0, 120));
    $done(); return;
  }
  if (sign.isComplete) {
    $notify("天府通签到", "今日已签到", "明日 +" + sign.bubbleValue + " 小天积分");
    $done(); return;
  }
  const trig = await req("POST", "/api/task/taskTrigger/" + sign.taskId, {});
  const after = await req("GET", "/api/open/queryBubble");
  const sign2 = after.json && after.json.data && after.json.data.signInResponse;
  if (sign2 && sign2.isComplete) {
    $notify("天府通签到", "签到成功 ✅", "+" + sign.bubbleValue + " 小天积分");
  } else {
    $notify("天府通签到", "触发未生效", "HTTP " + trig.status + " " + String(trig.body).slice(0, 160));
  }
  $done();
})();
