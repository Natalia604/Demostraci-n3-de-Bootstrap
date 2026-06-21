function saludar(){
    alert (" Estoy separando javascrip del html ")
}
function ModoOscuro(){
let  navabar=document.getElementById("menu");
console.log(navabar);
navabar.classList.remove("navbar-light");
navabar.classList.remove("bg-dark");

navabar.classList.add("navbar-dark");
navabar.classList.add("bg-dark");
document.body.style.backgroundColor="#73005e"
}
function ModoClaro(){
   let  navabar=document.getElementById("menu");
console.log(navabar);
navabar.classList.remove("navbar-dark");
navabar.classList.remove("bg-dark");

navabar.classList.add("navbar-light");
navabar.classList.add("bg-light");
document.body.style.backgroundColor="#3333337e"
} 

