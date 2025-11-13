const display = document.getElementById("display");
const padrao = document.getElementById("padrao");
const cientifica = document.getElementById("cientifica");
const padraoBtn = document.getElementById("padraoBtn");
const cientificaBtn = document.getElementById("cientificaBtn");

function adicionar(valor) {
  display.value += valor;
}

function limpar() {
  display.value = "";
}

function apagar() {
  display.value = display.value.slice(0, -1);
}

function calcular() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Erro";
  }
}
padraoBtn.addEventListener("click", () => {
  padrao.classList.remove("oculto");
  cientifica.classList.add("oculto");
  padraoBtn.classList.add("ativo");
  cientificaBtn.classList.remove("ativo");
});

cientificaBtn.addEventListener("click", () => {
  cientifica.classList.remove("oculto");
  padrao.classList.add("oculto");
  cientificaBtn.classList.add("ativo");
  padraoBtn.classList.remove("ativo");
});

function funcao(tipo) {
  try {
    let valor = parseFloat(display.value);

    switch (tipo) {
      case "sin":
        display.value = Math.sin(valor * Math.PI / 180).toFixed(5);
        break;
      case "cos":
        display.value = Math.cos(valor * Math.PI / 180).toFixed(5);
        break;
      case "tan":
        display.value = Math.tan(valor * Math.PI / 180).toFixed(5);
        break;
      case "sqrt":
        display.value = Math.sqrt(valor).toFixed(5);
        break;
      case "pow":
        display.value = Math.pow(valor, 2);
        break;
      case "log":
        display.value = Math.log10(valor).toFixed(5);
        break;
      case "pi":
        display.value += Math.PI.toFixed(5);
        break;
      case "exp":
        display.value += Math.E.toFixed(5);
        break;
      default:
        break;
    }
  } catch {
    display.value = "Erro";
  }
}
