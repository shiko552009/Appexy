let toggle = document.getElementById(`themeToggle`);
let logo = document.getElementById("logo");

// toggle.onchange = () => {
//   document.getElementById(`Dark`).classList.toggle("dark:text-gray-100");
//   document.getElementById(`Dark`).classList.toggle("dark:bg-gray-900" );
// };
let html = document.documentElement;

toggle.onchange = () => {
  if (toggle.checked) {
    html.classList.add("dark");
    logo.innerHTML = `
    <a href="index.html">
      <img src="images/logo-D.png" class="w-full" alt="logo-D">
    </a>
    `;
    localStorage.setItem("theme", "dark");
  } else {
    html.classList.remove("dark");
    logo.innerHTML = `
    <a href="index.html">
      <img src="images/logo-L.png" class="w-full" alt="logo-L">
    </a>
    `;
    localStorage.setItem("theme", "light");
  }
};
// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
  logo.innerHTML = `
  <a href="index.html">
    <img src="images/logo-D.png" class="w-full" alt="logo-D">
  </a>
  `;
  toggle.checked = true;
} else {
  html.classList.remove("dark");
  logo.innerHTML = `
  <a href="index.html">
    <img src="images/logo-L.png" class="w-full" alt="logo-L">
  </a>
  `;
  toggle.checked = false;
}
// ============================== Plans ==========================
let monthlyBtn = document.getElementById(`monthly-btn`);
let yearlyBtn = document.getElementById(`yearly-btn`);
let monthlyCards = document.getElementById(`monthly`);
let yearlyCards = document.getElementById(`yearly`);


monthlyBtn.onclick = () =>{
  monthlyBtn.classList.add(`bg-blue-600`,`text-white`);
  yearlyBtn.classList.remove(`bg-blue-600`,`text-white`);
  monthlyCards.style.display = `grid`;
  yearlyCards.style.display = `none`;
  localStorage.setItem(`plan`,`monthly`);

};
yearlyBtn.onclick = () =>{
  yearlyBtn.classList.add(`bg-blue-600`,`text-white`);
  monthlyBtn.classList.remove(`bg-blue-600`,`text-white`);
  yearlyCards.style.display = `grid`;
  monthlyCards.style.display = `none`;
  localStorage.setItem(`plan`,`yearly`);
};
// Load saved Plan
if (localStorage.getItem(`plan`) === `monthly`){
  monthlyBtn.classList.add(`bg-blue-600`,`text-white`);
  yearlyBtn.classList.remove(`bg-blue-600`,`text-white`);
  monthlyCards.style.display = `grid`;
  yearlyCards.style.display = `none`;
} else {
  yearlyBtn.classList.add(`bg-blue-600`,`text-white`);
  monthlyBtn.classList.remove(`bg-blue-600`,`text-white`);
  yearlyCards.style.display = `grid`;
  monthlyCards.style.display = `none`;
};