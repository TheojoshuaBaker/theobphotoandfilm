// Theo B. — Film & Photo Portfolio
// Clean standalone vanilla JS: collage cross-fade, Stills filter + Lightbox, Films filter + inline player, Inquiry form.

const STILLS_DATA = {
  events: [
    { src: "img/events/engagement-3.jpg", alt: "A proposal beside a lake at sunset", focus: "60% 60%", wide: true },
    { src: "img/events/engagement-5.jpg", alt: "Newly engaged couple by a lake at sunset", focus: "45% 55%" },
    { src: "img/events/engagement-12.jpg", alt: "Person laughing during a proposal at night", focus: "55% 40%" },
    { src: "img/events/engagement-10.jpg", alt: "Newly engaged couple embracing at night", focus: "50% 40%", wide: true },
    { src: "img/events/event-6.jpg", alt: "Singers and a guitarist performing on stage", focus: "50% 40%", wide: true },
    { src: "img/events/grad-event.jpg", alt: "Graduate celebrating with guests", focus: "50% 45%", wide: true },
    { src: "img/events/event-2.jpg", alt: "Friends smiling together at an autumn event", focus: "50% 40%", wide: true },
    { src: "img/events/events-again.jpg", alt: "Candid moment from an outdoor gathering", focus: "50% 50%", wide: true },
    { src: "img/events/engagement-6.jpg", alt: "Clasped hands with an engagement ring at night", focus: "55% 50%" },
    { src: "img/events/event-9.jpg", alt: "Friends laughing at a Christmas gathering", focus: "45% 45%" },
    { src: "img/events/engagement-11.jpg", alt: "Close-up of an engagement ring in warm evening light", focus: "50% 50%" },
    { src: "img/events/engagement-1.jpg", alt: "Engagement celebration portrait", focus: "50% 45%" },
    { src: "img/events/event-1.jpg", alt: "Two friends smiling in front of autumn decorations", focus: "55% 50%" },
    { src: "img/events/event-4.jpg", alt: "Styling and candid moments at an outdoor event", focus: "72% 45%" },
    { src: "img/events/event-7.jpg", alt: "Volunteers serving food at an outdoor cookout", focus: "45% 40%" },
    { src: "img/events/event-10.jpg", alt: "Guests serving themselves at a Christmas buffet", focus: "50% 40%", wide: true },
    { src: "img/events/engagement-4.jpg", alt: "Evening engagement celebration", focus: "50% 45%" },
    { src: "img/events/event-5.jpg", alt: "Crowd at an outdoor community event", focus: "50% 55%", wide: true },
  ],
  portraits: [
    // Batch 1: Yellow Backdrop Studio Shoot
    { src: "img/portraits/portrait-1.jpg", alt: "Studio portrait adjusting collar against a yellow backdrop", focus: "50% 18%", wide: true },
    { src: "img/portraits/portrait-2.jpg", alt: "Smiling portrait looking over one shoulder against a yellow backdrop", focus: "50% 18%" },
    { src: "img/portraits/portrait-3.jpg", alt: "Seated studio portrait resting chin on hand against a yellow backdrop", focus: "50% 22%" },
    { src: "img/portraits/portrait-4.jpg", alt: "Smiling portrait with clasped hands against a yellow backdrop", focus: "50% 18%", wide: true },
    { src: "img/portraits/emem-25.jpg", alt: "Studio portrait looking down against a yellow backdrop", focus: "50% 18%" },
    { src: "img/portraits/emem-30.jpg", alt: "Seated studio portrait facing camera against a yellow backdrop", focus: "50% 20%" },
    { src: "img/portraits/emem-31.jpg", alt: "Full seated portrait in studio against a yellow backdrop", focus: "50% 20%", wide: true },

    // Batch 2: Graduation Shoot
    { src: "img/portraits/grad-portrait.jpg", alt: "Graduate in a gown outside a glass building", focus: "50% 30%" },
    { src: "img/portraits/grad-glass-walk.jpg", alt: "Graduate walking beside a reflective glass building", focus: "50% 45%" },
    { src: "img/portraits/engagement-portrait.jpg", alt: "Graduate holding out a cap beneath a tall golden tower", focus: "50% 45%" },

    // Batch 3: Outdoor Sunset / Red Top Shoot
    { src: "img/portraits/theorosa-72.jpg", alt: "Smiling person in a red top in tall grass at sunset", focus: "50% 22%" },
    { src: "img/portraits/theorosa-51.jpg", alt: "Close-up golden hour portrait at sunset", focus: "50% 35%", wide: true },

    // Batch 4: Warm Brown Moody Studio Shoot
    { src: "img/portraits/portrait-again.jpg", alt: "Studio portrait with motion blur and warm low light", focus: "50% 28%" },
    { src: "img/headshots/headshot-brown-studio.jpg", alt: "Seated portrait in warm, low studio light", focus: "50% 22%" },
  ],
  headshots: [
    // Batch 1: Clean Natural & Studio Headshots
    { src: "img/headshots/headshot-1.jpg", alt: "Headshot of a smiling person in a denim shirt", focus: "50% 12%" },
    { src: "img/headshots/headshot-2.jpg", alt: "Headshot of a smiling person with short hair", focus: "50% 12%" },
    { src: "img/headshots/headshot-3.jpg", alt: "Headshot of a smiling person with a white beard", focus: "50% 12%" },
    { src: "img/headshots/headshot-4.jpg", alt: "Headshot of a person in a navy top", focus: "50% 12%" },

    // Batch 2: Leather Chair Editorial Headshots
    { src: "img/headshots/mlk-1.jpg", alt: "Editorial headshot seated in a leather chair", focus: "50% 15%" },
    { src: "img/headshots/mlk-2.jpg", alt: "Studio headshot seated in a leather chair", focus: "50% 15%" },
    { src: "img/headshots/mlk-3.jpg", alt: "Creative studio headshot in a leather chair", focus: "50% 15%" },

    // Batch 3: Warm Studio Headshots
    { src: "img/headshots/headshot-brown-studio.jpg", alt: "Headshot in warm, low studio light against a brown backdrop", focus: "50% 20%" },
    { src: "img/portraits/portrait-2.jpg", alt: "Smiling headshot against a yellow backdrop", focus: "50% 18%" },
  ],
  creative: [
    { src: "img/creative/creative-1.jpg", alt: "Boxer resting on a chair with red gloves", focus: "50% 15%" },
    { src: "img/creative/creative-2.jpg", alt: "Boxer throwing a punch in red gloves", focus: "50% 28%", wide: true },
    { src: "img/creative/creative-3.jpg", alt: "Friends laughing as they walk, with motion blur", focus: "50% 40%" },
    { src: "img/creative/creative-4.jpg", alt: "Friends in matching tees in golden hour light", focus: "50% 45%", wide: true },
  ],
};

const FILMS_DATA = [
  {
    title: "HIGHLIGHTS REEL // 2026 YEAR RECAP",
    categories: ["all"],
    subtitle: "Highlights Reel",
    duration: "1:04",
    thumbVideo: "video/films/year-recap.mp4#t=15.2",
    focus: "66% 48%",
    cropBars: true,
    alt: "2026 Year Recap highlight frame",
    type: "video",
    src: "video/films/year-recap.mp4",
    backup: "https://drive.google.com/file/d/1jpc3RZswiu2p3olw39oXbU4yhhIJRAk8/preview",
  },
  {
    title: "WEDDING FILM // SARAH & MBURU PT. 1",
    categories: ["all", "weddings"],
    subtitle: "Weddings",
    duration: "6:44",
    thumb: "img/films/sarah-mburu-1.jpg",
    focus: "50% 35%",
    alt: "Bride and groom embracing beneath wedding veil",
    type: "video",
    src: "https://dcdn-global.content.vidflow.co/40f37cd4/studio/qpip4qmk/videos/h3tgqh2u-ev0wh6ad/u/Sarahs_Wedding_Part_1_main.mp4",
    backup: "https://drive.google.com/file/d/1ORy7f5Y0pF4mEd9WBypCAvrDZLElQYNB/preview",
  },
  {
    title: "WEDDING FILM // SARAH & MBURU PT. 2",
    categories: ["all", "weddings"],
    subtitle: "Weddings",
    duration: "5:10",
    thumb: "img/films/sarah-mburu-2.jpg",
    focus: "50% 32%",
    alt: "Bride and groom surrounded by wedding party in golden autumn light",
    type: "video",
    src: "https://dcdn-global.content.vidflow.co/40f37cd4/studio/qpip4qmk/videos/hkfrqwba-bnxsmwr6/u/Sarah_Wedding_Part_2_main.mp4",
    backup: "https://drive.google.com/file/d/1NiYvH5Lo1qVZSiZZLZ2s1GbGTP0tiR5H/preview",
  },
  {
    title: "DOCUMENTARY FILM // A FRIEND'S HOUSE",
    categories: ["all", "documentaries"],
    subtitle: "Documentary",
    duration: "6:15",
    thumbVideo: "video/films/year-recap.mp4#t=46.7",
    focus: "50% 25%",
    cropClass: "crop-caption",
    alt: "Person in red sweater speaking outdoors in A Friend's House documentary",
    type: "iframe",
    src: "https://drive.google.com/file/d/1VDw-MRWHuN_8UuwwzD3OHqotitKtmHSj/preview",
    backup: "https://drive.google.com/file/d/1eeo6QbmGl3PDV39PcSNy4RY8Sp8Y7rST/preview",
  },
  {
    title: "COMEDY MOCKUMENTARY // CANDID COUCH",
    categories: ["all", "documentaries"],
    subtitle: "Mockumentary",
    duration: "1:55",
    thumb: "img/films/candid-couch.jpg",
    focus: "50% 18%",
    cropClass: "crop-caption",
    alt: "Backlit golden flare portrait from Candid Couch mockumentary",
    type: "iframe",
    src: "https://drive.google.com/file/d/1XoL-_ImGVOLfPWClOl_5ed4OaEdjcYrI/preview",
    backup: "https://drive.google.com/file/d/1XoL-_ImGVOLfPWClOl_5ed4OaEdjcYrI/preview",
  },
  {
    title: "CINEMATIC VLOG // FALL RETREAT",
    categories: ["all"],
    subtitle: "Event Film",
    duration: "0:30",
    thumbVideo: "video/films/woods-retreat.mp4#t=6.2",
    focus: "50% 45%",
    alt: "Hikers walking through sunlit autumn woods",
    type: "video",
    src: "video/films/woods-retreat.mp4",
    backup: "https://drive.google.com/file/d/1mIa4w_11pUy8p8-b9CazXQOsDrn1OC8m/preview",
  },
  {
    title: "SOCIAL MEDIA INTERVIEW // MORE OF YOU PROMO",
    categories: ["all", "social"],
    subtitle: "Social Content",
    duration: "1:15",
    tall: true,
    thumbVideo: "video/films/year-recap.mp4#t=60.8",
    focus: "55% 28%",
    alt: "Social media interview in warm indoor lighting",
    type: "iframe",
    src: "https://drive.google.com/file/d/17fT9L0w_WXnVoabKhSMq0LHU5thdxVof/preview",
    backup: "https://drive.google.com/file/d/1xYuAMOgZSmptOwnZBwcR9a7cpOz90Eo5/preview",
  },
  {
    title: "CHURCH SOCIAL CONTENT // WORSHIP CLIP",
    categories: ["all", "social"],
    subtitle: "Social Content",
    duration: "0:38",
    tall: true,
    thumb: "img/films/worship-clip.jpg",
    focus: "50% 25%",
    alt: "Worship singer performing King of Glory on stage",
    type: "iframe",
    src: "https://drive.google.com/file/d/1R2woJqTvghjEy-3QW1L5NwqWhFiZZsoK/preview",
    backup: "https://drive.google.com/file/d/1R2woJqTvghjEy-3QW1L5NwqWhFiZZsoK/preview",
  },
  {
    title: "SOCIAL MEDIA PROMO // FORTIFY GLOBAL: HOMESICK?",
    categories: ["social"],
    subtitle: "Social Content",
    duration: "0:18",
    tall: true,
    thumb: "img/films/homesick.jpg",
    focus: "50% 34%",
    alt: "Person in navy shirt speaking to camera for Fortify Global Homesick promo",
    type: "iframe",
    src: "https://drive.google.com/file/d/1E9F0JfUFnLzXFJ1PwJlhP34sJjvFXf_K/preview",
    backup: "https://drive.google.com/file/d/1E9F0JfUFnLzXFJ1PwJlhP34sJjvFXf_K/preview",
  },
  {
    title: "SOCIAL MEDIA PROMO // FORTIFY GLOBAL: INTERNATIONAL STUDENTS",
    categories: ["social"],
    subtitle: "Social Content",
    duration: "0:33",
    tall: true,
    thumb: "img/films/fortify-global.jpg",
    focus: "50% 36%",
    alt: "Person leaning on balcony rail speaking to camera for Fortify Global",
    type: "iframe",
    src: "https://drive.google.com/file/d/1klcSjubDT4HAyZcpCD_XhW4ZjO-i89Sm/preview",
    backup: "https://drive.google.com/file/d/1klcSjubDT4HAyZcpCD_XhW4ZjO-i89Sm/preview",
  },
  {
    title: "EVENT SOCIAL RECAP // FC 27 TOURNAMENT",
    categories: ["social"],
    subtitle: "Social Content",
    duration: "0:24",
    tall: true,
    thumb: "img/films/fc-27.jpg",
    focus: "50% 38%",
    alt: "Person holding a game controller in a sports lounge for FC 27 Tournament",
    type: "iframe",
    src: "https://drive.google.com/file/d/1u3yR6EN6gcefjaU0YmJYIG1NTEWDc5Jf/preview",
    backup: "https://drive.google.com/file/d/1u3yR6EN6gcefjaU0YmJYIG1NTEWDc5Jf/preview",
  },
  {
    title: "COMEDY IMPROV PROMO // THE 66 KICKS",
    categories: ["social"],
    subtitle: "Social Content",
    duration: "0:36",
    tall: true,
    thumb: "img/films/the-66-kicks.jpg",
    focus: "55% 22%",
    alt: "The 66 Kicks improv performers on stage under dramatic lighting",
    type: "iframe",
    src: "https://drive.google.com/file/d/1eC3JUOCvqYDJ0d_zK59Vop1qWremgi_u/preview",
    backup: "https://drive.google.com/file/d/1eC3JUOCvqYDJ0d_zK59Vop1qWremgi_u/preview",
  },
];

// Hero Collage Cycling Pools (4 rich photos per tile for periodic & hover-ripple transitions)
const COLLAGE_POOLS = [
  [
    { src: "img/events/engagement-10.jpg", alt: "Newly engaged couple embracing at night", focus: "50% 40%" },
    { src: "img/events/engagement-3.jpg", alt: "A proposal beside a lake at sunset", focus: "60% 55%" },
    { src: "img/creative/creative-2.jpg", alt: "Boxer throwing a punch in red gloves", focus: "50% 28%" },
    { src: "img/events/event-2.jpg", alt: "Friends smiling at an autumn event", focus: "50% 40%" },
  ],
  [
    { src: "img/events/event-7.jpg", alt: "Volunteers serving food at an outdoor cookout", focus: "45% 40%" },
    { src: "img/portraits/grad-portrait.jpg", alt: "Graduate in a gown outside a glass building", focus: "50% 35%" },
    { src: "img/headshots/mlk-1.jpg", alt: "Editorial headshot in a leather chair", focus: "50% 15%" },
    { src: "img/portraits/grad-glass-walk.jpg", alt: "Graduate walking beside a reflective glass building", focus: "50% 45%" },
  ],
  [
    { src: "img/portraits/portrait-2.jpg", alt: "Smiling portrait against a yellow backdrop", focus: "50% 20%" },
    { src: "img/headshots/headshot-1.jpg", alt: "Headshot of a smiling person in denim", focus: "50% 12%" },
    { src: "img/headshots/headshot-brown-studio.jpg", alt: "Headshot in warm, low studio light", focus: "50% 20%" },
    { src: "img/portraits/emem-30.jpg", alt: "Seated studio portrait against a yellow backdrop", focus: "50% 20%" },
  ],
  [
    { src: "img/portraits/theorosa-72.jpg", alt: "Smiling person in a red top in tall grass at sunset", focus: "50% 22%" },
    { src: "img/events/engagement-5.jpg", alt: "Newly engaged couple by a lake at sunset", focus: "45% 55%" },
    { src: "img/portraits/portrait-1.jpg", alt: "Studio portrait against a yellow backdrop", focus: "50% 20%" },
    { src: "img/portraits/portrait-again.jpg", alt: "Studio portrait with warm motion blur", focus: "50% 28%" },
  ],
  [
    { src: "img/events/event-4.jpg", alt: "Candid outdoor community event moment", focus: "72% 45%" },
    { src: "img/events/event-6.jpg", alt: "Singers and guitarist performing on stage", focus: "50% 40%" },
    { src: "img/creative/creative-4.jpg", alt: "Friends in golden light", focus: "50% 45%" },
    { src: "img/events/event-9.jpg", alt: "Friends laughing at a Christmas gathering", focus: "45% 45%" },
  ],
];

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initHeroMotion();
  initStills();
  initFilms();
  initTestimonials();
  initLightbox();
  initInquiryForm();
});

function initMobileNav() {
  const btn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("mobile-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isOpen));
    nav.hidden = isOpen;
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", "false");
      nav.hidden = true;
    });
  });
}

function initHeroMotion() {
  const video = document.getElementById("hero-video");
  const toggleBtn = document.getElementById("motion-toggle");
  const slotEls = Array.from(document.querySelectorAll("#collage .collage-slot"));
  const slots = slotEls.map((el) => el.querySelector("img"));
  const slotIndices = slots.map(() => 0);
  const lastSwapped = slots.map(() => 0);
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let nextSlot = 0;

  if (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const tryPlayHero = () => {
      if (paused) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            window.removeEventListener("touchstart", tryPlayHero);
            window.removeEventListener("pointerdown", tryPlayHero);
            window.removeEventListener("scroll", tryPlayHero);
            window.removeEventListener("click", tryPlayHero);
          })
          .catch(() => {});
      }
    };

    if (paused) {
      video.pause();
      if (toggleBtn) {
        toggleBtn.textContent = "Play";
        toggleBtn.setAttribute("aria-pressed", "true");
      }
    } else {
      tryPlayHero();
      video.addEventListener("loadedmetadata", tryPlayHero, { once: true });
      video.addEventListener("canplay", tryPlayHero, { once: true });
      window.addEventListener("pageshow", tryPlayHero);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) tryPlayHero();
      });
      // Fallback for iOS Low Power Mode: start immediately on first touch or scroll
      window.addEventListener("touchstart", tryPlayHero, { passive: true });
      window.addEventListener("pointerdown", tryPlayHero, { passive: true });
      window.addEventListener("scroll", tryPlayHero, { passive: true });
      window.addEventListener("click", tryPlayHero, { passive: true });
    }
  }

  const swapTile = (i, originX = 50, originY = 50, withRipple = false) => {
    const pool = COLLAGE_POOLS[i];
    const img = slots[i];
    const slotEl = slotEls[i];
    if (!pool || pool.length < 2 || !img || !slotEl) return;

    const now = Date.now();
    if (withRipple && now - lastSwapped[i] < 800) return;
    lastSwapped[i] = now;

    if (withRipple) {
      const wave = document.createElement("span");
      wave.className = "collage-ripple";
      wave.style.setProperty("--rx", `${originX}%`);
      wave.style.setProperty("--ry", `${originY}%`);
      slotEl.appendChild(wave);
      slotEl.classList.add("is-rippling");
      window.setTimeout(() => {
        wave.remove();
        slotEl.classList.remove("is-rippling");
      }, 740);
    }

    slotIndices[i] = (slotIndices[i] + 1) % pool.length;
    const item = pool[slotIndices[i]];

    img.style.opacity = "0.18";
    window.setTimeout(() => {
      img.src = item.src;
      img.alt = item.alt;
      img.style.objectPosition = item.focus;
      img.style.opacity = "1";
    }, 240);
  };

  // Interactive hover ripple: hovering any tile swaps it and cascades a smooth wave across neighboring tiles
  let lastCascade = 0;
  slotEls.forEach((slotEl, idx) => {
    slotEl.addEventListener("mouseenter", (e) => {
      const rect = slotEl.getBoundingClientRect();
      const ox = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const oy = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      swapTile(idx, ox, oy, true);

      const now = Date.now();
      if (now - lastCascade < 1100) return;
      lastCascade = now;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const neighbors = slotEls
        .map((other, j) => {
          const r = other.getBoundingClientRect();
          const dx = r.left + r.width / 2 - cx;
          const dy = r.top + r.height / 2 - cy;
          return { j, dist: Math.hypot(dx, dy) };
        })
        .filter((n) => n.j !== idx)
        .sort((a, b) => a.dist - b.dist);

      neighbors.forEach((n, step) => {
        window.setTimeout(() => swapTile(n.j, 50, 50, true), (step + 1) * 130);
      });
    });

    slotEl.addEventListener("click", () => swapTile(idx, 50, 50, true));
  });

  const swapNextTile = () => {
    if (paused || slots.length === 0) return;
    const i = nextSlot % slots.length;
    nextSlot += 1;
    swapTile(i, 50, 50, false);
  };

  window.setTimeout(swapNextTile, 1200);
  window.setInterval(swapNextTile, 1650);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      paused = !paused;
      toggleBtn.textContent = paused ? "Play" : "Pause";
      toggleBtn.setAttribute("aria-pressed", String(paused));
      if (video) {
        if (paused) video.pause();
        else video.play().catch(() => {});
      }
    });
  }
}

let activeGalleryList = [];
let lightboxIndex = 0;

function initStills() {
  const tabs = document.querySelectorAll("[data-stills-filter]");
  const overview = document.getElementById("stills-overview");
  const gallery = document.getElementById("stills-gallery-container");

  const setFilter = (filter) => {
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.stillsFilter === filter;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    if (filter === "all") {
      overview.hidden = false;
      gallery.hidden = true;
      gallery.innerHTML = "";
      return;
    }

    const items = STILLS_DATA[filter] || [];
    activeGalleryList = items;
    overview.hidden = true;
    gallery.hidden = false;
    gallery.innerHTML = items
      .map(
        (item, idx) => `
          <button
            type="button"
            class="gallery-item${item.wide ? " is-wide" : ""}"
            data-lightbox-index="${idx}"
            aria-label="Open photo: ${escapeHtml(item.alt)}"
          >
            <img
              src="${item.src}"
              alt="${escapeHtml(item.alt)}"
              style="object-position: ${item.focus || "50% 50%"}"
              loading="${idx < 6 ? "eager" : "lazy"}"
              decoding="async"
            />
          </button>
        `
      )
      .join("");

    gallery.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.dataset.lightboxIndex));
      });
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => setFilter(tab.dataset.stillsFilter));
  });

  document.querySelectorAll("[data-open-filter]").forEach((card) => {
    card.addEventListener("click", () => {
      setFilter(card.dataset.openFilter);
      const photoSec = document.getElementById("photo");
      if (photoSec) photoSec.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function initFilms() {
  const grid = document.getElementById("films-grid");
  const tabs = document.querySelectorAll("[data-film-filter]");
  if (!grid) return;

  grid.innerHTML = FILMS_DATA.map(
    (film, idx) => `
      <article
        class="film-card${film.tall ? " is-tall" : ""}"
        data-film-cats="${film.categories.join(" ")}"
      >
        <div class="film-frame" data-film-index="${idx}">
          <button type="button" class="film-play" aria-label="Play ${escapeHtml(film.title)}">
            ${
              film.thumbVideo
                ? `<video class="film-thumb${film.cropBars ? " crop-bars" : ""}${film.cropClass ? " " + film.cropClass : ""}" src="${film.thumbVideo}" style="object-position: ${film.focus || "50% 50%"}" muted playsinline preload="metadata" aria-hidden="true"></video>`
                : `<img src="${film.thumb}" alt="${escapeHtml(film.alt)}" class="film-thumb${film.cropBars ? " crop-bars" : ""}${film.cropClass ? " " + film.cropClass : ""}" style="object-position: ${film.focus || "50% 50%"}" loading="eager" decoding="async" />`
            }
            <div class="film-scrim" aria-hidden="true"></div>
            <span class="play-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </span>
            <span class="duration-pill">${film.duration}</span>
          </button>
        </div>
        <div class="film-meta">
          <h3 class="film-title font-cinematic">${escapeHtml(film.title)}</h3>
          <span class="film-sub">${escapeHtml(film.subtitle)}</span>
        </div>
      </article>
    `
  ).join("");

  grid.querySelectorAll(".film-frame").forEach((frame) => {
    const playBtn = frame.querySelector(".film-play");
    const film = FILMS_DATA[Number(frame.dataset.filmIndex)];
    if (!playBtn || !film) return;

    playBtn.addEventListener("click", () => {
      if (film.type === "iframe") {
        frame.innerHTML = `<iframe class="film-player" src="${film.src}" title="${escapeHtml(film.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
      } else {
        const video = document.createElement("video");
        video.className = "film-player";
        video.src = film.src;
        video.controls = true;
        video.playsInline = true;
        video.autoplay = true;
        video.setAttribute("aria-label", film.title);
        video.addEventListener("error", () => {
          if (film.backup) {
            frame.innerHTML = `<iframe class="film-player" src="${film.backup}" title="${escapeHtml(film.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
          }
        });
        frame.innerHTML = "";
        frame.appendChild(video);
      }
    });
  });

  const applyFilmFilter = (filter) => {
    tabs.forEach((t) => {
      const isMatch = t.dataset.filmFilter === filter;
      t.classList.toggle("active", isMatch);
      t.setAttribute("aria-selected", String(isMatch));
    });

    grid.querySelectorAll(".film-card").forEach((card) => {
      const cats = (card.dataset.filmCats || "").split(" ");
      card.hidden = !cats.includes(filter);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => applyFilmFilter(tab.dataset.filmFilter));
  });

  applyFilmFilter("all");
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!lb) return;

  const close = () => {
    lb.hidden = true;
    document.body.style.overflow = "";
  };

  closeBtn.addEventListener("click", close);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });
  prevBtn.addEventListener("click", () => openLightbox(lightboxIndex - 1));
  nextBtn.addEventListener("click", () => openLightbox(lightboxIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
  });
}

function openLightbox(index) {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const altEl = document.getElementById("lightbox-alt");
  const counterEl = document.getElementById("lightbox-counter");
  if (!lb || !activeGalleryList.length) return;

  lightboxIndex = (index + activeGalleryList.length) % activeGalleryList.length;
  const item = activeGalleryList[lightboxIndex];
  img.src = item.src;
  img.alt = item.alt;
  altEl.textContent = item.alt;
  counterEl.textContent = `${lightboxIndex + 1} / ${activeGalleryList.length}`;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}

function initTestimonials() {
  const videos = document.querySelectorAll(".testimonial-video");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  videos.forEach((vid) => {
    vid.muted = true;
    vid.defaultMuted = true;
    vid.playsInline = true;
    vid.setAttribute("muted", "");
    vid.setAttribute("playsinline", "");
    vid.setAttribute("webkit-playsinline", "");

    const loopStart = parseFloat(vid.dataset.loopStart || "0");
    const loopEnd = parseFloat(vid.dataset.loopEnd || "0");

    if (loopEnd > loopStart) {
      vid.addEventListener("loadedmetadata", () => {
        if (vid.currentTime < loopStart || vid.currentTime >= loopEnd) {
          try {
            vid.currentTime = loopStart;
          } catch {}
        }
      });
      vid.addEventListener("timeupdate", () => {
        if (vid.currentTime >= loopEnd) {
          try {
            vid.currentTime = loopStart;
          } catch {}
        }
      });
    }

    if (reducedMotion) {
      vid.pause();
      return;
    }

    const tryPlay = () => {
      const p = vid.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          window.removeEventListener("touchstart", tryPlay);
          window.removeEventListener("scroll", tryPlay);
        }).catch(() => {});
      }
    };

    tryPlay();
    vid.addEventListener("canplay", tryPlay, { once: true });
    window.addEventListener("touchstart", tryPlay, { passive: true });
    window.addEventListener("scroll", tryPlay, { passive: true });
  });

  document.querySelectorAll("[data-open-film-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const filter = link.dataset.openFilmFilter;
      const tab = document.querySelector(`[data-film-filter="${filter}"]`);
      if (tab) tab.click();
    });
  });
}

function initInquiryForm() {
  const form = document.getElementById("inquiry-form");
  const budgetSelect = document.getElementById("budget");
  const customField = document.getElementById("custom-budget-field");
  const customInput = document.getElementById("custom-budget");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  if (!form || !budgetSelect) return;

  const syncBudget = () => {
    const isCustom = budgetSelect.value === "custom";
    customField.hidden = !isCustom;
    customInput.required = isCustom;
    if (!isCustom) customInput.value = "";
  };

  budgetSelect.addEventListener("change", syncBudget);
  syncBudget();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.textContent = "";

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
        statusEl.textContent =
          "Inquiry validated! On your live site, submissions go straight to theojoshuabaker@gmail.com.";
      } else {
        const res = await fetch("https://formsubmit.co/ajax/theojoshuabaker@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          statusEl.textContent = "Thank you! Your inquiry has been sent — Theo will be in touch soon.";
          form.reset();
          syncBudget();
        } else {
          statusEl.textContent =
            "Could not submit online right now — please email theojoshuabaker@gmail.com directly.";
        }
      }
    } catch {
      statusEl.textContent =
        "Could not submit online right now — please email theojoshuabaker@gmail.com directly.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Inquiry";
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
