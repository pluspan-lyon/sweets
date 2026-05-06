const sendBtn = document.getElementById('sendBtn');
const googleReviewBtn = document.getElementById('googleReviewBtn');

const GAS_URL = "https://script.google.com/macros/s/AKfycbxbj1lhRhgu6RcX3xyPua4M88DB_WuS7TEQfbwJqyLBuR9X-O5YI_DVSkNl4FaZt6cXEg/exec";
const SHOP_NAME = "リヨン スイーツ";

function sendToSheet(comment = "") {
  return fetch(GAS_URL, {
    method: "POST",
    body: JSON.stringify({
      shop: SHOP_NAME,
      rating: "未選択",
      comment: comment
    })
  }).catch(error => {
    console.error("送信エラー:", error);
  });
}

if (googleReviewBtn) {
  googleReviewBtn.addEventListener('click', () => {
    sendToSheet("Googleマップ口コミボタンをクリック");
  });
}

if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const comment = document.getElementById('feedback').value.trim();

    if (!comment) {
      alert("ご意見を入力してください。");
      return;
    }

    sendToSheet(comment);

    setTimeout(() => {
      window.location.href = "thanks.html";
    }, 500);
  });
}
