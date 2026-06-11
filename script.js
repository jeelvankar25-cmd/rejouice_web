function loco() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("main"),
    smooth: true,
  });
  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.querySelector("main").style.transform
      ? "transform"
      : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  ScrollTrigger.refresh();
}

function nav_animation() {
  let navH5 = document.querySelectorAll("nav h5 a");
  gsap.to(navH5, {
    color: "black",
    fontWeight: "500",
    scrollTrigger: {
      trigger: navH5,
      scroller: "main",
      // markers: true,
      start: "top -20%",
      scrub: 1,
    },
  });

  let i = document.querySelectorAll("i#menu2");
  console.log(i);
  gsap.to(i, {
    color: "black",
    fontWeight: "500",
    scrollTrigger: {
      trigger: i,
      scroller: "main",
      // markers: true,
      start: "top -20%",
      scrub: 1,
    },
  });
}

// function page1_cursor() {
//   let page1 = document.querySelector("#page1");
//   let nav = document.querySelector("nav");
//   let play = document.querySelector(".play");
//   nav.addEventListener("mouseenter", function () {
//     gsap.to(play, {
//       opacity: 1,
//       scale: 1,
//     });
//   });
//   page1.addEventListener("mouseenter", function () {
//     gsap.to(play, {
//       opacity: 1,
//       scale: 1,
//     });
//   });
//   nav.addEventListener("mousemove", function (info) {
//     gsap.to(play, {
//       left: info.x,
//       top: info.y,
//     });
//   });
//   page1.addEventListener("mousemove", function (info) {
//     gsap.to(play, {
//       left: info.x,
//       top: info.y,
//     });
//   });
//   nav.addEventListener("mouseleave", function () {
//     gsap.to(play, {
//       opacity: 0,
//       scale: 0,
//     });
//   });
//   page1.addEventListener("mouseleave", function () {
//     gsap.to(play, {
//       opacity: 0,
//       scale: 0,
//     });
//   });
// }

function page2_text_animation() {
  let clutter = "";
  document
    .querySelector("#page2>p")
    .textContent.split(" ")
    .forEach(function (dets) {
      clutter += `<span> ${dets} </span>`;
      document.querySelector("#page2>p").innerHTML = clutter;
    });

  gsap.to("#page2>p>span", {
    color: "black",
    stagger: 0.2,
    scrollTrigger: {
      trigger: "#page2>p>span",
      scroller: "main",
      // markers: true,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.5,
    },
  });
}

function video_anim() {
  gsap.to(".video-container video", {
    width: "100%",
    scrollTrigger: {
      trigger: ".video-container video",
      scroller: "main",
      // markers: true,
      start: "top 80%",
      scrub: 1,
    },
  });
}

function swiperJS() {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: true,
    },
  });
}

loco();
nav_animation();
page2_text_animation();
video_anim();
// page1_cursor();
swiperJS();


let tl = gsap.timeline();
tl.from(".loader h2",{
  x:40,
  opacity: 0,
  stagger: .1,
  duration: 1
})
tl.to(".loader h2",{
  x:-20,
  opacity: 0,
  stagger: .1,
  duration: 1
})
tl.to(".loader",{
  opacity: 0,
})
tl.from(".page1-overlay svg path",{
  y:100,
  opacity: 0,
  stagger: -.1,
  duration: .4,
  delay: -.6
})
tl.to(".loader",{
  display: "none"
})