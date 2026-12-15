// Mesma lógica de src/pyramid.js, executada no navegador para a demonstração.
const CENARIOS = [
  { id: "regra-desconto", titulo: "Regra de desconto progressivo", camada: "unitário",
    motivo: "Regra pura, sem banco nem rede. Teste unitário roda em milissegundos e aponta a regra exata que quebrou." },
  { id: "validacao-formulario", titulo: "Validação de campo de formulário", camada: "unitário",
    motivo: "Entrada e saída bem definidas. Casos de borda cabem em testes unitários rápidos." },
  { id: "consulta-banco", titulo: "Consulta com junção e filtro no banco", camada: "integração",
    motivo: "O risco está na consulta real e no esquema. Teste de integração com banco de teste pega o que o unitário não vê." },
  { id: "webhook-assinatura", titulo: "Recebimento de webhook com assinatura", camada: "integração",
    motivo: "Envolve formato externo, assinatura e persistência. Integração valida o contrato inteiro sem depender do provedor." },
  { id: "fluxo-compra", titulo: "Fluxo completo de compra até a confirmação", camada: "ponta a ponta",
    motivo: "Valor está no caminho inteiro do usuário. Poucos testes de ponta a ponta, só nos fluxos críticos." },
  { id: "login-sessao", titulo: "Entrada com sessão e redirecionamento", camada: "ponta a ponta",
    motivo: "Depende de navegador, cookie e rotas. Um teste de ponta a ponta bem escolhido cobre o caminho feliz." },
];

function avaliarSuite(unitarios, integracao, e2e) {
  const total = unitarios + integracao + e2e;
  if (total === 0) return { total, percentuais: [0, 0, 0], veredito: "sem testes",
    detalhe: "Nenhum teste informado. Comece pela lógica pura, que é a camada mais barata de cobrir." };
  const pct = (n) => Math.round((n / total) * 100);
  const percentuais = [pct(unitarios), pct(integracao), pct(e2e)];
  let veredito, detalhe;
  if (percentuais[2] > 30) { veredito = "pirâmide invertida";
    detalhe = "Testes de ponta a ponta acima de 30% deixam a suíte lenta e instável. Desça as regras para testes unitários."; }
  else if (percentuais[0] >= 60 && percentuais[2] <= 15) { veredito = "equilibrada";
    detalhe = "Base larga de testes unitários e poucos testes de ponta a ponta. Retorno rápido e manutenção sob controle."; }
  else if (percentuais[0] < 40) { veredito = "base estreita";
    detalhe = "Poucos testes unitários para o tamanho da suíte. Extraia a lógica pura da interface e cubra as regras ali."; }
  else { veredito = "aceitável";
    detalhe = "Distribuição razoável. Observe o tempo da suíte: se crescer, mova casos para a camada de baixo."; }
  return { total, percentuais, veredito, detalhe };
}

const caixaCenarios = document.getElementById("cenarios");
const resultadoCenario = document.getElementById("resultado-cenario");
for (const cenario of CENARIOS) {
  const botao = document.createElement("button");
  botao.className = "cenario";
  botao.textContent = cenario.titulo;
  botao.addEventListener("click", () => {
    document.querySelectorAll(".cenario").forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    resultadoCenario.innerHTML = "";
    const linha = document.createElement("div");
    linha.className = "linha-log ok";
    linha.innerHTML = '<span class="ponto"></span>';
    const texto = document.createElement("span");
    texto.textContent = `Camada recomendada: teste ${cenario.camada}. ${cenario.motivo}`;
    linha.appendChild(texto);
    resultadoCenario.appendChild(linha);
  });
  caixaCenarios.appendChild(botao);
}

const rotulos = ["Unitários", "Integração", "Ponta a ponta"];
function atualizarSuite() {
  const valores = ["q-unitarios", "q-integracao", "q-e2e"].map((id) =>
    Math.max(0, Math.floor(Number(document.getElementById(id).value) || 0)));
  const r = avaliarSuite(...valores);
  const barras = document.getElementById("barras");
  barras.innerHTML = "";
  r.percentuais.forEach((pct, i) => {
    const linha = document.createElement("div");
    linha.className = "barra-linha";
    linha.innerHTML = `<span>${rotulos[i]}</span><div class="barra"><div style="width:${pct}%"></div></div><span>${pct}%</span>`;
    barras.appendChild(linha);
  });
  const resultado = document.getElementById("resultado-suite");
  resultado.innerHTML = "";
  const linha = document.createElement("div");
  linha.className = "linha-log " + (r.veredito === "equilibrada" ? "ok" : "bloqueada");
  linha.innerHTML = '<span class="ponto"></span>';
  const texto = document.createElement("span");
  texto.textContent = `Veredito: ${r.veredito} (${r.total} testes). ${r.detalhe}`;
  linha.appendChild(texto);
  resultado.appendChild(linha);
}
["q-unitarios", "q-integracao", "q-e2e"].forEach((id) =>
  document.getElementById(id).addEventListener("input", atualizarSuite));
atualizarSuite();
