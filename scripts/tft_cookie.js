// 天府通请求头自动更新 (QX 重写, 只匹配 queryBubble)
// 每次打开小天福利页自动刷新 BoxJS tft_headers, 值没变不打扰
try {
  const h = $request.headers || {};
  const keep = {};
  ["token","Authorization","userId","qrUserId","deviceNumber","clientType","currentVersionName","mobilePhoneModel","systemVersion","User-Agent","Origin","Referer"].forEach(k => { if (h[k]) keep[k] = h[k]; });
  if (keep.token) {
    const old = $prefs.valueForKey("tft_headers");
    const val = JSON.stringify(keep);
    if (old !== val) {
      $prefs.setValueForKey(val, "tft_headers");
      $notify("天府通签到", "登录信息已更新 ✅", old ? "请求头已刷新" : "首次抓取成功");
    }
  }
} catch (e) {}
$done({});
