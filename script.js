async function loadHint() {
  try {
    const res = await fetch("hints.json", { cache: "no-store" });
    const data = await res.json();

    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const key = `${yyyy}-${mm}-${dd}`;

    document.getElementById("hint").textContent =
      data[key] || "오늘의 힌트가 아직 등록되지 않았습니다!";

    // 링크 (본인 주소로 변경)
    document.getElementById("youtube").href = "https://youtube.com/channel/UCzsbOBza2PvGhchGJ1fraXA?si=ZT--__O0gUKqS42G";
    document.getElementById("instagram").href = "https://www.instagram.com/mandoobrain/";
  } catch (err) {
    document.getElementById("hint").textContent = "힌트 로딩에 실패했습니다.";
    console.error(err);
  }
}

loadHint();

// 매 분 확인해서 08:00이 되면 새로고침
setInterval(() => {
  const now = new Date();
  if (now.getHours() === 8 && now.getMinutes() === 0) {
    loadHint();
  }
}, 60000);
