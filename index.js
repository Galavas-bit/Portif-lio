let modht = document.getElementById("bd");
modht.addEventListener("click", ()=>{

document.getElementById("modht").showModal()
}
)



let modc = document.getElementById("bd1");
modc.addEventListener("click", ()=>{

document.getElementById("modc").showModal()

}
)

let modsql = document.getElementById("bd2");
modsql.addEventListener("click", ()=>{

document.getElementById("modsql").showModal()

}
)

let esc = document.getElementById("dark");
esc.addEventListener("click", ()=>{

document.body.classList.toggle("escuro")

}
)

let i = 0;
let txt = 'Sou aluno do 2 ano do ensino médio do COTEMIG, tenho 16 anos e sou programador fullstack, com o objetivo de aprender e me superar todo o dia, com um imenso interesse em TI';
let speed = 50;

function typeWriter() {
  if (i < txt.length) {
    document.getElementById("texti").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}