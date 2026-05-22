//darkMode
let changeMode=document.getElementById("theme-toggle-button")
if(localStorage.getItem('mode')==='dark')
{
    document.documentElement.classList.add('dark')
}
else
{
    document.documentElement.classList.remove('dark')
}
changeMode.addEventListener("click",function()
{
    document.documentElement.classList.toggle("dark")
    let isDark=document.documentElement.classList.contains("dark")
    changeMode.setAttribute('aria-pressed',isDark)
    localStorage.setItem("mode",isDark ? 'dark' : 'light')
})


//scroll
let sections = document.querySelectorAll("section")
let navLinks = document.querySelectorAll(".nav-links a")
let navbarHeight = document.getElementById("header").offsetHeight;

window.addEventListener("scroll",function()
{
    let currentSection = ""
    for(let i=0 ; i<sections.length ; i++)
    {
    let sectionTop = sections[i].offsetTop - navbarHeight - 20 ;
    if(window.scrollY >= sectionTop)
    {
     currentSection = sections[i].getAttribute("id");
    }
    }
        for (let j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("text-primary", "font-bold", "border-b-2", "border-primary");
        navLinks[j].classList.add("text-slate-600", "dark:text-slate-300");

        if (navLinks[j].getAttribute("href") === `#${currentSection}`) {
            navLinks[j].classList.remove("text-slate-600", "dark:text-slate-300");
            navLinks[j].classList.add("text-primary", "font-bold", "border-b-2", "border-primary");
        }
    }
})


//Navs & Tabs 
let filterBtns = document.querySelectorAll(".portfolio-filter");
let items = document.querySelectorAll(".portfolio-item");

for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
        for (let j = 0; j < filterBtns.length; j++) {
            filterBtns[j].classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");
            filterBtns[j].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300");
            filterBtns[j].setAttribute("aria-pressed", "false");
        }
        this.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        this.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300");
        this.setAttribute("aria-pressed", "true");
        let filter = this.dataset.filter;
        for (let k = 0; k < items.length; k++) {
            let category = items[k].dataset.category;
            if (filter === "all" || category === filter) {
                items[k].style.display = "block";
            } else {
                items[k].style.display = "none";
            }
        }
    });
}


let nextBtn = document.getElementById("next-testimonial");
let prevBtn = document.getElementById("prev-testimonial");
let cards = document.querySelectorAll(".testimonial-card");
let carousel = document.getElementById("testimonials-carousel");
let dots = document.querySelectorAll(".carousel-indicator");
let currentIndex = 0;
let visibleCards = 3;
let maxIndex = cards.length - visibleCards; 

function goToCard(index) {
    currentIndex = index;
    const cardWidth = 100 / visibleCards;
    carousel.style.transform = `translateX(${currentIndex * cardWidth}%)`;

    // شيل اللون من كل الـ dots
// شيل اللون من كل الـ dots
for (let i = 0; i < dots.length; i++) {
    dots[i].style.backgroundColor = "";
    dots[i].classList.remove("w-5");
    dots[i].classList.add("w-3", "h-3"); // ✅ ارتفاع ثابت
    dots[i].setAttribute("aria-selected", "false");
}

// حط اللون على الـ dot المتفعل
dots[currentIndex].style.backgroundColor = "var(--color-accent)";
dots[currentIndex].classList.remove("w-3");
dots[currentIndex].classList.add("w-5", "h-3"); // ✅ عرض أكبر وارتفاع ثابت
dots[currentIndex].setAttribute("aria-selected", "true");
}

nextBtn.addEventListener("click", function () {
    if (currentIndex < maxIndex) {
        goToCard(currentIndex + 1);
    } else {
        goToCard(0);
    }
});

prevBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
        goToCard(currentIndex - 1);
    } else {
        goToCard(maxIndex);
    }
});

for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener("click", function () {
        goToCard(parseInt(this.dataset.index));
    });
}
goToCard(0);




//Scroll to Top Button
let scrollToTopBtn = document.getElementById("scroll-to-top")

window.addEventListener("scroll",function()
{
    if(window.scrollY>300)
    {
     scrollToTopBtn.classList.remove("opacity-0" , "invisible")
     scrollToTopBtn.classList.add("opacity-100" , "visible")
    }
    else
    {
     scrollToTopBtn.classList.add("opacity-0" , "invisible")
     scrollToTopBtn.classList.remove("opacity-100" , "visible")
    }
})
scrollToTopBtn.addEventListener("click",function()
{
    window.scrollTo({ top: 0, behavior: "smooth" });
})


let sidebar = document.getElementById("settings-sidebar")
let closeBtn = document.getElementById("close-settings")
let resetBtn = document.getElementById("reset-settings")
let gearBtn = document.getElementById("settings-toggle")

gearBtn.addEventListener("click",function()
{
  sidebar.classList.remove("translate-x-full")
  sidebar.setAttribute("aria-hidden", "false");
})
closeBtn.addEventListener("click",function()
{
  sidebar.classList.add("translate-x-full")
  sidebar.setAttribute("aria-hidden", "true");
})


let themes = [
  { name: "موف",        primary: "#7C3AED", secondary: "#6D28D9", accent: "#8B5CF6" },
  { name: "أزرق فاتح",  primary: "#38BDF8", secondary: "#0EA5E9", accent: "#7DD3FC" },
  { name: "أخضر",       primary: "#22C55E", secondary: "#16A34A", accent: "#4ADE80" },
  { name: "أحمر كورال", primary: "#F43F5E", secondary: "#E11D48", accent: "#FB7185" },
  { name: "أزرق غامق",  primary: "#3B82F6", secondary: "#2563EB", accent: "#60A5FA" },
  { name: "برتقالي",    primary: "#F97316", secondary: "#EA580C", accent: "#FB923C" },
  { name: "فوشيا",      primary: "#EC4899", secondary: "#DB2777", accent: "#F472B6" },
];

let colorsGrid = document.getElementById("theme-colors-grid");

for (let index = 0; index < themes.length; index++) {
  let theme = themes[index];
  let btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", `ثيم ${theme.name}`);
  
  btn.className = "w-12 h-12 rounded-full border-none transition-all duration-200 cursor-pointer mx-auto block relative";
  btn.style.backgroundColor = theme.primary;
  
  btn.innerHTML = `<span class="check-icon flex items-center justify-center w-full h-full text-white opacity-0 pointer-events-none">
    <i class="fa-solid fa-check text-sm"></i>
  </span>`;

  btn.addEventListener("click", () => applyTheme(index));
  colorsGrid.appendChild(btn);
}

function applyTheme(index) {
  let theme = themes[index];
  document.documentElement.style.setProperty("--color-primary", theme.primary);
  document.documentElement.style.setProperty("--color-secondary", theme.secondary);
  document.documentElement.style.setProperty("--color-accent", theme.accent);

let btns = colorsGrid.querySelectorAll("button");
for (let i = 0; i < btns.length; i++) {
  let check = btns[i].querySelector(".check-icon");
  if (i === index) {
    btns[i].style.outline = `3px solid ${themes[i].primary}`;
    btns[i].style.outlineOffset = "3px";
    check.style.opacity = "1";
  } else {
    btns[i].style.outline = "";
    btns[i].style.outlineOffset = "";
    check.style.opacity = "0";
  }
}
  localStorage.setItem("selectedTheme", index);
}

let fontBtns = document.querySelectorAll(".font-option");

for (let i = 0; i < fontBtns.length; i++) {
  fontBtns[i].addEventListener("click", function() {
    let font = fontBtns[i].dataset.font;
    applyFont(font);
  });
}

function applyFont(font) {
  document.body.className = document.body.className.replace(/font-\w+/g, "").trim();
  document.body.classList.add(`font-${font}`);
for (let i = 0; i < fontBtns.length; i++) {
  const isActive = fontBtns[i].dataset.font === font;
  fontBtns[i].classList.toggle("active", isActive);
  fontBtns[i].classList.toggle("border-primary", isActive);
  fontBtns[i].setAttribute("aria-checked", isActive ? "true" : "false");
}
  localStorage.setItem("selectedFont", font);
}


resetBtn.addEventListener("click", function(){
  localStorage.removeItem("selectedTheme");
  localStorage.removeItem("selectedFont");
  applyTheme(0);
  applyFont("tajawal");
    sidebar.classList.add("translate-x-full")
  sidebar.setAttribute("aria-hidden", "true");
});

let savedTheme = localStorage.getItem("selectedTheme");
let savedFont = localStorage.getItem("selectedFont");

if (savedTheme !== null) applyTheme(Number(savedTheme));
if (savedFont) applyFont(savedFont);


