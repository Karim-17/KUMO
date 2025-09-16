let lastScrollTop = 0;
const header = document.querySelector(".header");
const main = document.querySelector("main");

window.addEventListener("scroll", function () {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  // هل وصلنا لتثبيت الهيدر؟
  if (currentScroll > 0) {
    header.classList.add("fixed");
    main.classList.add("main-padding");
  } else {
    header.classList.remove("fixed");
    main.classList.remove("main-padding");
  }

  // نحدد اتجاه التمرير (تحت أو فوق)
  if (currentScroll > lastScrollTop && currentScroll > 0) {
    // Scroll down => نخفي الهيدر
    header.style.transform = "translateY(-100%)";
  } else if (currentScroll < lastScrollTop) {
    // Scroll up => نرجع الهيدر يظهر
    header.style.transform = "translateY(0)";
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // للـ iOS والـ edge case
});

  let menu = document.querySelector('#menu-icon');
let navmenu = document.querySelector('.navmenu');

menu.onclick = () => {
  menu.classList.toggle('bx-x');   // يبدل بين أيقونة المنيو و X
  navmenu.classList.toggle('open'); // يفتح و يقفل المنيو
};

