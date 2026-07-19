/**
 * tiktok-hover.js — RAW1ST TikTok hover-to-play cards
 *
 * แต่ละคลิปแสดงเป็น "ปกคลิป" (thumbnail) นิ่งๆ ก่อน
 * เมื่อเอาเมาส์ไปชี้ (hover) จะโหลดวิดีโอจริงมาเล่นแทนที่ปกทันที
 * เอาเมาส์ออกก็จะหยุดเล่นและกลับไปโชว์ปกเหมือนเดิม
 *
 * ปกคลิปดึงมาสดจาก TikTok oEmbed ทุกครั้งที่โหลดหน้า เพราะลิงก์รูปปก
 * ของ TikTok เป็น signed URL ที่หมดอายุได้ ถ้าฝังลิงก์ตายตัวไว้จะพังในไม่ช้า
 *
 * วิธีเพิ่มคลิปใหม่: คัดลอกการ์ด .tiktok-hover-card หนึ่งใบใน showcase.html
 * แล้วแก้ data-video-id / data-video-url / ลิงก์ href ให้ตรงกับคลิปใหม่
 */

(function () {
  const cards = document.querySelectorAll(".tiktok-hover-card");
  if (!cards.length) return;

  cards.forEach((card) => {
    const videoId = card.dataset.videoId;
    const videoUrl = card.dataset.videoUrl;
    const poster = card.querySelector(".tiktok-hover-poster");
    const frame = card.querySelector(".tiktok-hover-frame");
    let iframe = null;
    let hoverTimer = null;

    if (poster && videoUrl) {
      fetch("https://www.tiktok.com/oembed?url=" + encodeURIComponent(videoUrl))
        .then((res) => res.json())
        .then((data) => {
          if (data.thumbnail_url) poster.src = data.thumbnail_url;
          if (data.title) poster.alt = data.title;
        })
        .catch(() => {
          /* เน็ตล่ม/โดนบล็อก — เก็บปกว่างไว้ ผู้ใช้ยังกดลิงก์ "ดูบน TikTok" ได้ */
        });
    }

    function play() {
      if (iframe || !videoId) return;
      iframe = document.createElement("iframe");
      iframe.src = "https://www.tiktok.com/embed/v2/" + videoId + "?autoplay=1&muted=1&controls=0";
      iframe.allow = "autoplay; encrypted-media; picture-in-picture";
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("loading", "lazy");
      frame.appendChild(iframe);
      card.classList.add("is-playing");
    }

    function stop() {
      clearTimeout(hoverTimer);
      card.classList.remove("is-playing");
      if (iframe) {
        iframe.remove();
        iframe = null;
      }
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
