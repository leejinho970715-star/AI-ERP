const status = document.querySelector("#connection");
const login = document.querySelector("#login");

try {
  const response = await fetch("./erp-host.json", { cache: "no-store" });
  if (!response.ok) throw new Error("Missing server configuration");
  const { origin } = await response.json();
  if (origin) {
    const target = new URL(origin);
    if (target.protocol !== "https:" || target.username || target.password ||
        target.pathname !== "/" || target.search || target.hash ||
        target.hostname === location.hostname) throw new Error("Invalid server origin");
    login.href = target.origin;
    login.hidden = false;
    status.textContent = "연결된 ERP 운영 서버에서 로그인하세요.";
  }
} catch {
  status.textContent = "운영 서버 연결 정보를 확인하지 못했습니다.";
}
