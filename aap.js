// DOM Practice
// console.log(document.children);

// let headingE = document.getElementById("heading");

// let para = document.getElementById("para1");
// console.log(headingE.innerText); // ye element ka sirf text get krega
// // Well Come Behisht

// // console.log(headingE); // ye full element get krega
// console.log(headingE.innerHTML); // ye element kay inside ka data get krega
// //  // Well <u> Come</u> Behisht
// console.log(para.innerHTML);

// let input = document.querySelector("#Behisht"); // by id
// let classInput = document.querySelector(".Behisht1"); // by Class

// console.log(input);
// console.log(classInput);

/* let inputName = document.querySelector("#name");
let inputEmail = document.querySelector("#email");
console.log(inputName);
console.log(inputName.placeholder);
console.log(inputName.type);
inputName.placeholder = "Noman"; // value update
console.log(inputName.placeholder);

console.log(inputEmail);
console.log(inputEmail.placeholder);
console.log(inputEmail.type);
inputEmail.placeholder = "uddinsyed"; // value update
console.log(inputEmail.placeholder);
inputEmail.type = "password"; // type update
console.log(inputEmail.type);

let naam = document.getElementById("naam").value= "Qadri"; //1st method value update
console.log(naam);
naam.value = "Qadri"; // 2nd Methhod value update
console.log(naam.value); */

/*let allLi = document.querySelectorAll("li");
console.log(allLi); // ye eik node list ban jati hai array ki tarah
console.log(allLi[3].innerHTML);// sirf eik value get krni ho to
allLi[2].innerHTML = "noman"; // agr sirf 1 item ki value change krni ho to node list ki

allLi.forEach((list, index) => {
  console.log(list.innerHTML);
});*/
// Events

/*let save = document.getElementById("pas");
let button = document.getElementById("btn");
function showPas() {
  if (button.innerHTML === "Show") {
    save.type = "text"; // password ki type text kr di
    button.innerHTML = "Hide"; // innerHTML kay text ko change kr diya
  } else {
    button.innerHTML === "Hide";
    save.type = "password";
    button.innerHTML = "Show";
  }
}*/
/*let save = document.getElementById("pas");

let button = document.querySelector("#btn");
button.addEventListener("click", () => {
  if (button.innerHTML === "Show") {
    save.type = "text"; // password ki type text kr di
    button.innerHTML = "Hide"; // innerHTML kay text ko change kr diya
  } else {
    button.innerHTML === "Hide";
    save.type = "password";
    button.innerHTML = "Show";
  }
});
*/
// text swipe

/*let btn1 = document.querySelector("button");*/

/*let heading = document.querySelector("h1");
let para1 = document.querySelector("p");

btn1.addEventListener("click", () => {
  let headingData = heading.innerHTML;
  let paraData = para1.innerHTML;
  heading.innerHTML = paraData;
  para1.innerHTML = headingData;
  console.log(headingData, paraData);
}); */

/*let heading = document.querySelector("h1");
let para1 = document.querySelector("p");

btn1.addEventListener("click", () => {
  heading.style.color = "purple";
  para1.style.color = "blue";
  heading.style.backgroundColor = "green";
  para1.style.fontSize = "30px";
});*/

//  classList Methods

// let btnAdd = document.querySelector("#btnadd");
// let btnRemove = document.querySelector("#btnremove");
// let btnToggle = document.querySelector("#btntoggle");
// let pairEl = document.querySelectorAll("p,h3");

// let elements = document.querySelector("p");

// btnAdd.addEventListener("click", () => {
//   elements.classList.add("active");
// });

// btnRemove.addEventListener("click", () => {
//   elements.classList.remove("active");
// });

// btnToggle.addEventListener("click", () => {
//   pairEl.forEach((el) => {
//     el.classList.toggle("active");
//   });
// });

/* textarea counter start

 let elMain = document.querySelector("#text");
let elCount = document.querySelector("#counter");

elMain.addEventListener("keyup", () => {
  elCount.innerHTML = elMain.value.length;
});
*/

// Colour changer
/*let body = document.querySelector("body");
let btnChanger = document.querySelector("button");

btnChanger.addEventListener("click", () => {
  let red = Math.floor(Math.random() * 255);
  let green = Math.floor(Math.random() * 255);
  let blue = Math.floor(Math.random() * 255);

  body.style.background = `rgb(${red},${green},${blue})`;
});     */

//  (Dark/ Light Theme)
/*
let darkBtn = document.querySelector("#dark");
let lightBtn = document.querySelector("#light");

darkBtn.addEventListener("click", () => {
  document.body.style.background = "black";
  document.body.style.color = "white";
});
lightBtn.addEventListener("click", () => {
  document.body.style.background = "white";
  document.body.style.color = "black";
});
*/
//  Class Toggle (Dark/ Light Theme)
// let btnTheme = document.querySelector(".theme");
// document.body;
// btnTheme.addEventListener("click", () => {

//   document.body.classList.toggle("dark");
//   btnTheme.innerText = document.body.classList.contains("dark")
//     ? "Light Mode"
//     : "Dark Mode";
// });

// Events mouse/ Keyboard
/*
let divMain = document.querySelector(".main");

// mouseenter
divMain.addEventListener("mouseenter", () => {
  divMain.style.background = "green";
});

// mouseleave
divMain.addEventListener("mouseleave", () => {
  divMain.style.background = "blue";
});
// contextmenu
divMain.addEventListener("contextmenu", () => {
  divMain.style.background = "red";
});
// dblclick
divMain.addEventListener("dblclick", () => {
  divMain.style.background = "silver";
});

// mousemove
let elMouse = document.querySelector(".mouse");

elMouse.addEventListener("mousemove", () => {
  elMouse.style.background = "violet";
});

elMouse.addEventListener("mouseleave", () => {
  elMouse.style.background = "yellow";
});

// keydown

let elKey = document.querySelector(".text");

document.addEventListener("keydown", () => {
  elKey.style.textTransform = "lowercase";
});
// keyup
document.addEventListener("keyup", () => {
  elKey.style.textTransform = "uppercase";
}); */

// Event objects
// let elObject = document.querySelector(".object");
// elObject.addEventListener("click", (e) => {
//   console.log(e);
//   console.log(e.type);
//   console.log(e.clientX);
//   console.log(e.clientY);
//   console.log(e.target);
//   console.log(e.currentTarget);
// });
// Event delegation
// let eldelegation = document.querySelector(".delegation");
// eldelegation.addEventListener("click", (e) => {
//   console.log(e.target.tagName);

//   if (e.target.tagName === "BUTTON") {
//     console.log(e);
//   }
//   if (e.target.tagName === "H3") {
//     console.log(e);
//   }
//   if (e.target.tagName === "P") {
//     console.log("Noman", e);
//   }
// });

//  Event Bubbling with stopPropagation
/*
let developer = document.querySelector(".developerCard");
developer.addEventListener("click", (e) => {
  console.log(e);
});

let stackButton = document.querySelector("button");
stackButton.addEventListener("click", (e) => {
  e.stopPropagation();
  console.log("Full Stack Developer");
});
*/
/* Create LightBox */
/*
whiteMdlDiv = document.querySelector(".whiteMdl img");
modelElementDiv = document.querySelector(".modelElement"); // yaha div ko select kiya
let elLightBox = document.querySelector("#imageBox");
clsBtn = document.querySelector(".whiteMdl span"); // yaha image ko close krnay kay liye select kiya hai

elLightBox.addEventListener("click", (e) => {
  // console.log(e.target);
  // console.log(e.target.tagName);

  if (e.target.tagName == "IMG") {
    // console.log(e.target.src);
    let clickImg = e.target.src; // yaha if pr jo image click hoga us ko target kr kay src laga diya
    modelElementDiv.classList.add("showModelElement"); // yaha class add huie hai jo css mai hai block wali
    whiteMdlDiv.src = clickImg; // yaha img walay khali div mai click wala jaey image ajaey  ga
  }
});
clsBtn.addEventListener("click", () => {
  // yaha close kiya gaya hai image ko
  modelElementDiv.classList.remove("showModelElement"); // classList remove
  whiteMdlDiv.src = ""; // image walay path ko khali kr diya hai
}); */

//
//  Traversing Concepts

/*
let mainEle = document.querySelector("#main");
console.log(mainEle.children);
console.log(mainEle.children.length);

console.log(mainEle.children[2]);
console.log(mainEle.children[1].innerHTML);
mainEle.children[2].style.color = "blue";
for (let v of mainEle.children) {
  // sab child ko eik sath get krna for of loop kay through
  console.log(v);
  console.log(v.innerHTML);
}
// agr for Each lagana hai to array.from laganay pare ga
Array.from(mainEle.children).forEach((list) => {
  console.log(list);
});
// firstElementChild
let firstChild = mainEle.firstElementChild;
console.log(firstChild);
firstChild.style.background = "red";
firstChild.style.fontSize = "40px";
firstChild.innerHTML = "My Name Syed Nauman Uddin";
// lasttElementChild

let lastChild = mainEle.lastElementChild;
console.log(lastChild);
lastChild.style.background = "blue";
lastChild.style.fontSize = "20px";
lastChild.style.borderRadius = "18px";
// parent element
let chldBtn = document.querySelector(".buttonChld");
let btnChild = chldBtn.parentElement;
console.log(btnChild);
// Elementclosest
console.log(chldBtn.closest("#main"));
console.log(chldBtn.closest("#main").parentElement);
// nextElementSibling
console.log(chldBtn.nextElementSibling);
// previousElementSibling
console.log(chldBtn.previousElementSibling);
*/
