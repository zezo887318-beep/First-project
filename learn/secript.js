let stuatButton = document.getElementById("ii");
let stuatPage = document.getElementById("stuat");
let styLeink = document.getElementById("sta");
let stybutton = document.getElementById("i");
let body = document.getElementById("body2");
let text = document.getElementById("sta");
function changeStuat() {
    if (stuatPage.textContent === "مشغول") {
        stuatPage.textContent = "متاح حاليا";
        stuatButton.textContent = "تحويل الحاله الي مشغول";
        stuatPage.classList.remove("busy")
        text.classList.remove("busy")
       
    }
    else {

     stuatPage.textContent = "مشغول";
     stuatButton.textContent ="تحويل الحاله الي متاح";
      stuatPage.classList.add("busy")
      text.classList.add("busy")
    }
}
stuatButton.addEventListener("click", changeStuat);
function changeStyle() {
    if (body.classList.contains("body")) {
        body.classList.remove("body");
        stybutton.textContent = "الوضع اليلي";

    }
    else{
        body.classList.add("body");
        stybutton.textContent = "الوضع الابيض";
    }
}
stybutton.addEventListener("click", changeStyle);