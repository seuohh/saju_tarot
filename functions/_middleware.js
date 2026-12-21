// Cloudflare Pages 미들웨어 — 커스텀 도메인 임시 비공개.
// 아래 도메인으로 들어오는 모든 요청(페이지·이미지·API 포함)에 503 점검 화면을 돌려준다.
// 503 + Retry-After는 "일시적 중단" 신호라 검색엔진 색인이 지워지지 않는다.
// 다시 공개하려면 이 파일을 삭제하고 배포하면 된다.
const HIDDEN_HOSTS = new Set(["saju-tarot.com", "www.saju-tarot.com"]);

const MAINTENANCE_HTML = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>서비스 점검 중</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
    background:#0B0A08;color:#EDE6D4;font-family:"Malgun Gothic",sans-serif;text-align:center;padding:24px;box-sizing:border-box;}
  h1{font-size:24px;margin:0 0 10px;}
  p{margin:0;color:#B3A991;font-size:15px;line-height:1.6;}
</style>
</head>
<body>
  <div>
    <h1>🔮 서비스 점검 중입니다</h1>
    <p>더 나은 서비스를 위해 잠시 점검하고 있습니다.<br>We are temporarily offline for maintenance.</p>
  </div>
</body>
</html>`;

export async function onRequest(context) {
  const host = new URL(context.request.url).hostname.toLowerCase();
  if (HIDDEN_HOSTS.has(host)) {
    return new Response(MAINTENANCE_HTML, {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Retry-After": "86400",
      },
    });
  }
  return context.next();
}
