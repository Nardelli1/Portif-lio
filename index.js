function darkmode() {
  document.body.classList.toggle("dark-mode");
  const Dark = document.body.classList.contains("dark-mode");
  localStorage.setItem("tema", Dark ? "escuro" : "claro");
}

window.onload = () => {
  if (localStorage.getItem("tema") === "escuro") {
    document.body.classList.add("dark-mode");
    document.getElementById("checkbox").checked = true;
  }
};

var i = 0;
var txt = 'Olá, sou aluno do segundo ano do ensino médio técnico do COTEMIG, e aspirante a programador';
var speed = 25;

function typeWriter() {
  if (i === 0) document.getElementById("demo").innerHTML = "";
  if (i < txt.length) {
    document.getElementById("demo").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

// HTML
const htmlSkill = document.getElementById("html");
const dialogHTML = document.getElementById("dialogHTML");
const closeHTML = document.getElementById("closeHTML");

htmlSkill.addEventListener('click', () => {
  console.log("Painel HTML clicado!");
  dialogHTML.showModal();
});

closeHTML.addEventListener('click', () => {
  console.log("Painel HTML fechado!");
  dialogHTML.close();
});


// MySQL
const mysqlSkill = document.getElementById("mysql");
const dialogMYSQL = document.getElementById("dialogMYSQL");
const closeMYSQL = document.getElementById("closeMYSQL");

mysqlSkill.addEventListener('click', () => {
  console.log("Painel MySQL clicado!");
  dialogMYSQL.showModal();
});

closeMYSQL.addEventListener('click', () => {
  console.log("Painel MySQL fechado!");
  dialogMYSQL.close();
});


// C#
const csharpSkill = document.getElementById("csharp");
const dialogCsharp = document.getElementById("dialogCsharp");
const closeCsharp = document.getElementById("closeCsharp");

csharpSkill.addEventListener('click', () => {
  console.log("Painel C# clicado!");
  dialogCsharp.showModal();
});

closeCsharp.addEventListener('click', () => {
  console.log("Painel C# fechado!");
  dialogCsharp.close();
});


// CSS
const cssSkill = document.getElementById("css");
const dialogCSS = document.getElementById("dialogCSS");
const closeCSS = document.getElementById("closeCSS");

cssSkill.addEventListener('click', () => {
  console.log("Painel CSS clicado!");
  dialogCSS.showModal();
});

closeCSS.addEventListener('click', () => {
  console.log("Painel CSS fechado!");
  dialogCSS.close();
});


// Gestão Criativa
const gestaoSkill = document.getElementById("gestao");
const dialogGestao = document.getElementById("dialogGestao");
const closeGestao = document.getElementById("closeGestao");

gestaoSkill.addEventListener('click', () => {
  console.log("Painel Gestão clicado!");
  dialogGestao.showModal();
});

closeGestao.addEventListener('click', () => {
  console.log("Painel Gestão fechado!");
  dialogGestao.close();
});


// Comunicação
const comunicacaoSkill = document.getElementById("comunicacao");
const dialogComunicacao = document.getElementById("dialogComunicacao");
const closeComunicacao = document.getElementById("closeComunicacao");

comunicacaoSkill.addEventListener('click', () => {
  console.log("Painel Comunicação clicado!");
  dialogComunicacao.showModal();
});

closeComunicacao.addEventListener('click', () => {
  console.log("Painel Comunicação fechado!");
  dialogComunicacao.close();
});

const slider = document.getElementById("slider");
const slides = document.getElementsByClassName("slide");
const btnAnterior = document.getElementById("anterior");
const btnProximo = document.getElementById("proximo");

let indice = 0;

function mostrarSlide() {
  slider.style.transform = "translateX(" + (-indice * 100) + "%)";
}

btnProximo.addEventListener("click", function() {
  indice++;
  if (indice >= slides.length) indice = 0;
  mostrarSlide();
});

btnAnterior.addEventListener("click", function() {
  indice--;
  if (indice < 0) indice = slides.length - 1;
  mostrarSlide();
});


function mascara_telefone ()
{
  //limitador
  let tel = document.getElementById("telefone").value
  console.log(tel)
  tel=tel.slice(0,14) //(pode limitar a quantidade de char na entrada pelo java script)
  console.log(tel)
  document.getElementById("telefone").value=tel
  tel=document.getElementById("telefone").value.slice(0,10)
  console.log(tel)
  //máscara
  let tel_formatado = document.getElementById("telefone").value
  if (tel_formatado[0]!="(")
  {
      if(tel_formatado[0]!=undefined)
      {
          document.getElementById("telefone").value="("+tel_formatado[0];
      }
  }
  if (tel_formatado[3]!=")")
  {
      if(tel_formatado[3]!=undefined)
      {
          document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
      }
  }
  if (tel_formatado[9]!="-")
  {
      if(tel_formatado[9]!=undefined)
      {
          document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
      }
  }
  localStorage.setItem("telefone-env", tel_formatado)
}