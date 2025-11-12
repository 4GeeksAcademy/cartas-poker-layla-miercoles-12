/*import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");
};
*/

import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
 renderCard();
};

const palos = ['♦', '♥', '♠', '♣'];
const numeros = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];


//funcion valor palos
const randomValue = arr => {
  const randomNumber = Math.floor(Math.random() * arr.length);
  return arr[randomNumber];
};


//funcion dos
function renderCard() {
  const palo = randomValue(palos);
  const numero = randomValue(numeros);

  const card = document.getElementById("card");


  card.className = "card";

  // rojo
  if (palo === "♥" || palo === "♦") {
    card.classList.add("red");
  }

  // ponerlo dentro
  card.innerHTML = `
    <span class="corner top">${palo}</span>
    <span class="value">${numero}</span>
    <span class="corner bottom">${palo}</span>
  `;
}


/* window.onload = function () {
const excuse = `${who[randomNumber(who)]} ${action[randomNumber(action)]} ${what[randomNumber(what)]} ${when[randomNumber(when)]}.`;
document.getElementById("excuse").innerHTML = excuse;
console.log(excuse);
};
*/