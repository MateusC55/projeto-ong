// Funções de apoio usadas por todas as telas.

// Cria um elemento HTML com texto puro (evita XSS).
export function el(tag, atributos = {}, ...filhos) {
  const elemento = document.createElement(tag);
  for (const [nome, valor] of Object.entries(atributos)) {
    if (nome.startsWith("on")) {
      elemento.addEventListener(nome.slice(2), valor);
    } else if (valor !== false && valor !== null && valor !== undefined) {
      elemento.setAttribute(nome, valor === true ? "" : String(valor));
    }
  }
  elemento.append(...filhos.filter((filho) => filho !== null && filho !== undefined));
  return elemento;
}

// Mostra uma mensagem de sucesso ou de erro em uma caixa da tela
export function mostrarMensagem(caixa, texto, tipo = "sucesso") {
  caixa.textContent = texto;
  caixa.className = `mensagem ${tipo}`;
  caixa.hidden = false;
}

// Esconde a caixa de mensagem
export function esconderMensagem(caixa) {
  caixa.hidden = true;
}

// Item de lista para os estados "carregando" e "vazio"
export function estado(texto) {
  return el("li", { class: "estado" }, texto);
}

// "2026-10-22" vira "22/10/2026"
export function formatarData(data) {
  const [ano, mes, dia] = String(data).slice(0, 10).split("-");
  return `${dia}/${mes}/${ano}`;
}

// Data de hoje no fuso do computador (AAAA-MM-DD) para input type="date"
export function hoje() {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${agora.getFullYear()}-${mes}-${dia}`;
}