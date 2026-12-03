import "./style.css";
import { fazerLogin, limparToken, obterToken, verificarSaude } from "./api.js";
import { telaDoacoes, telaNovaDoacao } from "./pages/doacoes.js";
import { telaDoadores } from "./pages/doadores.js";

const app = document.querySelector("#app");

const rotas = {
  "#/doadores": telaDoadores,
  "#/doacoes/nova": telaNovaDoacao,
  "#/doacoes": telaDoacoes,
};

function renderizarSair() {
  let btnSair = document.querySelector("#btn-sair");
  if (!btnSair) {
    btnSair = document.createElement("button");
    btnSair.id = "btn-sair";
    btnSair.type = "button";
    btnSair.textContent = "Sair";
    btnSair.addEventListener("click", () => {
      limparToken();
      navegar();
    });
    const nav = document.querySelector("nav");
    if (nav) nav.appendChild(btnSair);
    else document.body.prepend(btnSair);
  }
  btnSair.style.display = obterToken() ? "inline-block" : "none";
}

function renderizarLogin() {
  app.innerHTML = `
    <section class="login-box">
      <h2>Entrar no ConectaDoa</h2>
      <form id="form-login">
        <label>
          E-mail
          <input type="email" name="email" value="voluntario@exemplo.com" required />
        </label>
        <label>
          Senha
          <input type="password" name="senha" placeholder="Digite sua senha" required />
        </label>
        <button type="submit">Entrar</button>
        <p id="erro-login" role="alert"></p>
      </form>
    </section>
  `;

  const form = document.querySelector("#form-login");
  const erroEl = document.querySelector("#erro-login");

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    erroEl.textContent = "";

    const dados = new FormData(form);
    const email = dados.get("email");
    const senha = dados.get("senha");

    try {
      await fazerLogin(email, senha);
      navegar();
    } catch (err) {
      erroEl.textContent = err.message || "Falha ao entrar";
    }
  });
}

function navegar() {
  renderizarSair();

  if (!obterToken()) {
    renderizarLogin();
    return;
  }

  const rota = rotas[location.hash] ? location.hash : "#/doadores";
  for (const link of document.querySelectorAll("nav a")) {
    if (link.getAttribute("href") === rota) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  rotas[rota](app);
}

window.addEventListener("hashchange", navegar);
navegar();

const statusApi = document.querySelector("#status-api");
verificarSaude()
  .then((saude) => {
    statusApi.textContent = `${saude.status}, banco: ${saude.banco}`;
  })
  .catch(() => {
    statusApi.textContent = "fora do ar";
  });