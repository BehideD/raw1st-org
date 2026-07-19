/**
 * facebook-hover.js — RAW1ST Facebook hover-to-play cards
 *
 * ก่อนหน้านี้คลิป Facebook ฝังด้วย XFBML widget (fb-video ของ Facebook SDK)
 * ซึ่งมักโดนบล็อกโดย ad-blocker/privacy extension และ "ไม่รองรับ" ลิงก์ Reel
 * (share/r/...) เลย ทำให้วิดีโอไม่ขึ้นบางอัน/ทุกอัน — เลยเลิกพึ่ง SDK ทั้งชุด
 * แล้วฝัง iframe ของ facebook.com/plugins/video.php ตรงๆ เอง
 *
 * Facebook ไม่มี oEmbed สาธารณะให้ดึง "รูปปกคลิป" จริงมาโชว์ล่วงหน้าแบบ
 * TikTok (ต้องมี App Access Token ฝั่งเซิร์ฟเวอร์) — เลยให้ iframe ของปลั๊กอิน
 * เองเป็นตัวโชว์ปก: ฝัง iframe แบบ autoplay=false ทันทีตั้งแต่โหลดหน้า ซึ่ง
 * Facebook จะเรนเดอร์ปกจริงของคลิป + สัดส่วนที่ถูกต้องของวิดีโอนั้นให้เอง
 * (ไม่ต้องเดา aspect ratio หรือใช้รูปปกปลอม) พอ hover/แตะค่อยสลับ src ไปเป็น
 * autoplay=true ให้เล่นแทน แล้วสลับกลับตอนเอาเมาส์ออก
 *
 * วิธีเพิ่มคลิปใหม่: คัดลอกการ์ด .facebook-hover-card หนึ่งใบใน showcase.html
 * แล้วแก้ data-fb-url / ลิงก์ href ให้ตรงกับคลิปใหม่
 */

(function () {
  const cards = document.querySelectorAll(".facebook-hover-card");
  if (!cards.length) return;

  function fbSrc(fbUrl, autoplay) {
    return (
      "https://www.facebook.com/plugins/video.php?href=" +
      encodeURIComponent(fbUrl) +
      "&show_text=false&autoplay=" +
      (autoplay ? "true" : "false") +
      "&mute=true"
    );
  }

  cards.forEach((card) => {
    const fbUrl = card.dataset.fbUrl;
    const frame = card.querySelector(".fb-hover-frame");
    if (!fbUrl || !frame) return;

    const iframe = document.createElement("iframe");
    iframe.src = fbSrc(fbUrl, false);
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; clipboard-write";
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("loading", "lazy");
    frame.appendChild(iframe);

    let hoverTimer = null;

    function play() {
      clearTimeout(hoverTimer);
      if (card.classList.contains("is-playing")) return;
      iframe.src = fbSrc(fbUrl, true);
      card.classList.add("is-playing");
    }

    function stop() {
      clearTimeout(hoverTimer);
      if (!card.classList.contains("is-playing")) return;
      iframe.src = fbSrc(fbUrl, false);
      card.classList.remove("is-playing");
    }

    card.addEventListener("mouseenter", () => {
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(play, 120);
    });
    card.addEventListener("mouseleave", stop);
    card.addEventListener("focusin", play);
    card.addEventListener("focusout", (e) => {
      if (!card.contains(e.relatedTarget)) stop();
    });

    // มือถือไม่มี hover จริง — แตะครั้งแรกให้เล่นในการ์ดแทน
    card.addEventListener(
      "touchstart",
      () => {
        if (!card.classList.contains("is-playing")) play();
      },
      { passive: true }
    );
  });
})();
