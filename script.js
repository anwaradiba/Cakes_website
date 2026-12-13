let btn = document.getElementById("few");
let btn_new = document.getElementById("few-all");
let btn1 = document.getElementById("dream");
let btn2 = document.getElementById("happy");
let hide =  document.getElementById("hidden");
let hambutton = document.getElementById("ham");
let close = document.getElementById("close");

btn.addEventListener("click", () => {
  btn1.style.display = "none";
  btn2.style.display = "none";
  btn.style.display = "none";
  btn_new.style.opacity = 1;
});

btn_new.addEventListener("click", () => {
  btn1.style.display = "block";
  btn2.style.display = "block";
  btn.style.display = "block";
  btn_new.style.opacity = 0;
});
hambutton.addEventListener("click", () => {
    hide.classList.toggle("active");
    hambutton.style.opacity = 0;
    close.style.opacity = 1;
});


close.addEventListener("click", () => {
    hide.classList.remove("active");
    hambutton.style.opacity = 1;  
});