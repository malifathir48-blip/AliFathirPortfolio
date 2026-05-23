// =========================================
// LOADER INTRO
// =========================================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
      }, 800);
    }, 1800);
  }
});

// =========================================
// TYPING TEXT EFFECT (BUG FIXED)
// =========================================
const typing = document.getElementById("typing");
if (typing) {
  const words = ["MEP Designer", "BIM Modeler", "Drafter", "3D Designer", "Revit Specialist"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      typing.textContent = currentWord.substring(0, charIndex);
      charIndex--;
    } else {
      typing.textContent = currentWord.substring(0, charIndex);
      charIndex++;
    }

    // Selesai ngetik satu kata penuh
    if (!isDeleting && charIndex > currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }

    // Selesai menghapus kata
    if (isDeleting && charIndex < 0) {
      isDeleting = false;
      charIndex = 0;
      wordIndex = (wordIndex + 1) % words.length; // Otomatis balik ke 0 jika sudah kata terakhir
    }

    setTimeout(typeEffect, isDeleting ? 55 : 110);
  }

  typeEffect();
}

// =========================================
// HIGH-PERFORMANCE SCROLL HANDLER (THROTTLED)
// =========================================
const header = document.getElementById("header");
const carousel = document.getElementById("carousel");
const rightBtn = document.getElementById("rightBtn");
const leftBtn = document.getElementById("leftBtn");
const revealElements = document.querySelectorAll(".card, .service-card, .stat-card, .quote-box, .contact-frame");
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll("nav a");

let lastScroll = 0;
let isScrolling = false;

function handleScrollFunctions() {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  if (header) {
    // 1. Hide/Show Header
    if (currentScroll > lastScroll && currentScroll > 120) {
      header.classList.add("hide");
    } else {
      header.classList.remove("hide");
    }

    // 2. Transisi Background Header (Menggunakan Class, Bukan Inline Style)
    if (currentScroll > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  // 3. Scroll Reveal Animation
  revealElements.forEach(el => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - 100) {
      el.classList.add("show");
    }
  });

  // 4. Active Nav Link Dynamic Tracking
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (currentScroll >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active-link");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active-link");
    }
  });

  lastScroll = currentScroll <= 0 ? 0 : currentScroll;
  isScrolling = false;
}

// Mengoptimalkan performa event scroll menggunakan RequestAnimationFrame
window.addEventListener("scroll", () => {
  if (!isScrolling) {
    window.requestAnimationFrame(handleScrollFunctions);
    isScrolling = true;
  }
});

// Jalankan sekali saat start untuk render reveal awal
handleScrollFunctions();

// =========================================
// PREMIUM CAROUSEL
// =========================================
if (carousel && rightBtn && leftBtn) {
  rightBtn.addEventListener("click", () => {
    carousel.scrollBy({ left: 420, behavior: "smooth" });
  });

  leftBtn.addEventListener("click", () => {
    carousel.scrollBy({ left: -420, behavior: "smooth" });
  });
}

// =========================================
// LOGO REPLAY INTRO
// =========================================
const logoBtn = document.getElementById("logoBtn");
if (logoBtn) {
  logoBtn.addEventListener("click", () => {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.style.display = "flex";
      loader.style.opacity = "1";

      const logo = loader.querySelector("img");
      logo.style.animation = "none";
      
      setTimeout(() => {
        logo.style.animation = "logo 2.5s ease forwards";
      }, 20);

      setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
          loader.style.display = "none";
        }, 800);
      }, 1800);
    }
  });
}

// =========================================
// MOBILE MENU NAVIGATION
// =========================================
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Mencegah event bubbling
    mobileNav.classList.toggle("active");
  });

  // Klik di luar menu mobile otomatis menutup menu
  document.addEventListener("click", (e) => {
    if (!mobileNav.contains(e.target) && !menuBtn.contains(e.target)) {
      mobileNav.classList.remove("active");
    }
  });
}

// Auto close saat link diklik
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (mobileNav) mobileNav.classList.remove("active");
  });
});

// =========================================
// PARALLAX HERO EFFECT
// =========================================
const heroImage = document.querySelector(".hero-image img");
window.addEventListener("mousemove", (e) => {
  if (heroImage && window.innerWidth > 768) {
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;
    heroImage.style.transform = `translate(${x}px, ${y}px)`;
  }
});

// =========================================
// SMOOTH BUTTON GLOW (EFFICIENT CSS ALTERNATIVE)
// =========================================
// Catatan: Efek glow ini sebenarnya jauh lebih enteng jika dipindahkan langsung ke CSS (:hover)
const buttons = document.querySelectorAll(".primary-btn, .see-more, .contact-btn");
buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.boxShadow = "0 0 25px rgba(0,212,255,.35)";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.boxShadow = "none";
  });
});function scrollToProject(name) {
  const card = document.querySelector(`[data-project="${name}"]`);

  if (!card) return;

  card.scrollIntoView({
    behavior: "smooth",
    inline: "center",
    block: "nearest"
  });

  document.querySelectorAll(".card").forEach(c => {
    c.classList.remove("active-glow");
  });

  card.classList.add("active-glow");
}