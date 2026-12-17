const API = "https://api.frankfurter.dev/v1";

const form = document.getElementById("form");
const campoValor = document.getElementById("valor");
const selectDe = document.getElementById("de");
const selectPara = document.getElementById("para");
const resultado = document.getElementById("resultado");

let consultaAtual = 0; // evita que uma resposta antiga sobrescreva uma mais nova

// Nomes das moedas em português (se o navegador suportar)
let nomesPt = null;
try {
  nomesPt = new Intl.DisplayNames(["pt-BR"], { type: "currency" });
} catch {
  nomesPt = null;
}

function nomeMoeda(codigo, nomeApi) {
  try {
    const nome = nomesPt && nomesPt.of(codigo);
    if (nome && nome !== codigo) return nome.charAt(0).toUpperCase() + nome.slice(1);
  } catch {
    // usa o nome que veio da API
  }
  return nomeApi;
}

function formatarMoeda(valor, moeda) {
  try {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: moeda });
  } catch {
    return valor.toFixed(2) + " " + moeda;
  }
}

function formatarData(iso) {
  return iso.split("-").reverse().join("/");
}

function mostrarErro(mensagem) {
  resultado.innerHTML = `<p class="erro">${mensagem}</p>`;
}

async function carregarMoedas() {
  resultado.innerHTML = `<p class="carregando">Carregando moedas...</p>`;
  try {
    const resposta = await fetch(`${API}/currencies`);
    if (!resposta.ok) throw new Error();
    const moedas = await resposta.json();

    const opcoes = Object.entries(moedas)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([codigo, nome]) => `<option value="${codigo}">${codigo} - ${nomeMoeda(codigo, nome)}</option>`)
      .join("");

    selectDe.innerHTML = opcoes;
    selectPara.innerHTML = opcoes;
    selectDe.value = "USD";
    selectPara.value = "BRL";

    await converter();
  } catch {
    mostrarErro("Não foi possível carregar a lista de moedas. Verifique sua conexão e recarregue a página.");
  }
}

async function converter(evento) {
  if (evento) evento.preventDefault();

  const valor = parseFloat(campoValor.value);
  const de = selectDe.value;
  const para = selectPara.value;

  if (!de || !para) return;

  if (isNaN(valor) || valor < 0) {
    mostrarErro("Digite um valor válido.");
    return;
  }

  if (de === para) {
    mostrarResultado(valor, valor, de, para, 1, null);
    return;
  }

  const consulta = ++consultaAtual;
  resultado.innerHTML = `<p class="carregando">Consultando cotação...</p>`;

  try {
    const resposta = await fetch(`${API}/latest?base=${de}&symbols=${para}`);
    if (!resposta.ok) throw new Error();
    const dados = await resposta.json();
    if (consulta !== consultaAtual) return;

    const taxa = dados.rates[para];
    mostrarResultado(valor, valor * taxa, de, para, taxa, dados.date);
  } catch {
    if (consulta !== consultaAtual) return;
    mostrarErro("Erro ao consultar a cotação. Tente novamente em instantes.");
  }
}

function mostrarResultado(valor, convertido, de, para, taxa, data) {
  const taxaTexto = taxa.toLocaleString("pt-BR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  const textoData = data ? ` · cotação de ${formatarData(data)}` : "";

  resultado.innerHTML = `
    <div class="caixa">
      <p class="origem">${formatarMoeda(valor, de)} =</p>
      <p class="grande">${formatarMoeda(convertido, para)}</p>
      <p class="detalhe">1 ${de} = ${taxaTexto} ${para}${textoData}</p>
    </div>`;
}

/* ---------- Eventos ---------- */

form.addEventListener("submit", converter);
selectDe.addEventListener("change", () => converter());
selectPara.addEventListener("change", () => converter());

document.getElementById("inverter").addEventListener("click", () => {
  const temp = selectDe.value;
  selectDe.value = selectPara.value;
  selectPara.value = temp;
  converter();
});

/* ---------- Início ---------- */

document.querySelectorAll(".estrelas").forEach((el) => {
  el.innerHTML = "<span>✦</span>".repeat(12);
});

carregarMoedas();