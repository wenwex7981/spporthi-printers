gsap.registerPlugin(ScrollTrigger);

// 1. Hero Parallax
gsap.to(".hero-bg", {
  yPercent: 30,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});

// 2. Hero Title Reveal
gsap.from(".hero-title span", {
  y: 100,
  opacity: 0,
  duration: 1.5,
  stagger: 0.2,
  ease: "power4.out",
  delay: 0.2
});

// 3. Removed problematic JS-based Magnetic Button
// Replaced with robust CSS hover transform on the new .btn-primary-new pills.

// 4. Horizontal Scroll for The Arsenal (Machinery)
const gallery = document.getElementById("machineGallery");
if (gallery) {
  let galleryWidth = gallery.scrollWidth - window.innerWidth;

  if (window.innerWidth > 768) {
    gsap.to(gallery, {
      x: -galleryWidth - 100, // Move left
      ease: "none",
      scrollTrigger: {
        trigger: ".infrastructure",
        start: "top top",
        end: () => "+=" + galleryWidth,
        pin: true,
        scrub: 1,
      }
    });
  }
}

// 5. Masonry Items Fade Up
gsap.utils.toArray('.masonry-item').forEach((item, i) => {
  gsap.from(item, {
    autoAlpha: 0,
    y: 100,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: item,
      start: "top 85%",
    }
  });
});

// 6. Legacy Images Parallax Interaction
gsap.to(".legacy-img-1", {
  yPercent: -10,
  ease: "none",
  scrollTrigger: {
    trigger: ".legacy",
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
});

gsap.to(".legacy-img-2", {
  yPercent: 15,
  ease: "none",
  scrollTrigger: {
    trigger: ".legacy",
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
});

// 7. Mega Footer Text Scroll
gsap.to(".footer-text", {
  xPercent: -30,
  ease: "none",
  scrollTrigger: {
    trigger: ".footer-mega",
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
});
