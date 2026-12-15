// Lógica pura da pirâmide de testes, separada da interface.
// Classifica um cenário na camada certa e avalia o equilíbrio de uma suíte.

const CENARIOS = [
  { id: "regra-desconto", titulo: "Regra de desconto progressivo", camada: "unitario",
    motivo: "Regra pura, sem banco nem rede. Teste unitário roda em milissegundos e aponta a regra exata que quebrou." },
  { id: "validacao-formulario", titulo: "Validação de campo de formulário", camada: "unitario",
    motivo: "Entrada e saída bem definidas. Casos de borda cabem em testes unitários rápidos." },
  { id: "consulta-banco", titulo: "Consulta com junção e filtro no banco", camada: "integracao",
    motivo: "O risco está na consulta real e no esquema. Teste de integração com banco de teste pega o que o unitário não vê." },
  { id: "webhook-assinatura", titulo: "Recebimento de webhook com assinatura", camada: "integracao",
    motivo: "Envolve formato externo, assinatura e persistência. Integração valida o contrato inteiro sem depender do provedor." },
  { id: "fluxo-compra", titulo: "Fluxo completo de compra até a confirmação", camada: "e2e",
    motivo: "Valor está no caminho inteiro do usuário. Poucos testes de ponta a ponta, só nos fluxos críticos." },
  { id: "login-sessao", titulo: "Entrada com sessão e redirecionamento", camada: "e2e",
    motivo: "Depende de navegador, cookie e rotas. Um teste de ponta a ponta bem escolhido cobre o caminho feliz." },
];

export function cenarios() {
  return CENARIOS.map((c) => ({ ...c }));
}

export function classificar(id) {
  const cenario = CENARIOS.find((c) => c.id === id);
  if (!cenario) throw new Error(`Cenário desconhecido: ${id}`);
  return { ...cenario };
}

// Avalia o equilíbrio: referência prática de 70% unitário, 20% integração, 10% ponta a ponta.
export function avaliarSuite({ unitarios = 0, integracao = 0, e2e = 0 } = {}) {
  const contagens = { unitarios, integracao, e2e };
  for (const [nome, valor] of Object.entries(contagens)) {
    if (!Number.isInteger(valor) || valor < 0) {
      throw new Error(`Quantidade inválida em ${nome}: ${valor}`);
    }
  }
  const total = unitarios + integracao + e2e;
  if (total === 0) {
    return { total: 0, percentuais: { unitarios: 0, integracao: 0, e2e: 0 },
      veredito: "sem testes", detalhe: "Nenhum teste informado. Comece pela lógica pura, que é a camada mais barata de cobrir." };
  }
  const pct = (n) => Math.round((n / total) * 100);
  const percentuais = { unitarios: pct(unitarios), integracao: pct(integracao), e2e: pct(e2e) };
  let veredito, detalhe;
  if (percentuais.e2e > 30) {
    veredito = "pirâmide invertida";
    detalhe = "Testes de ponta a ponta acima de 30% deixam a suíte lenta e instável. Desça as regras para testes unitários.";
  } else if (percentuais.unitarios >= 60 && percentuais.e2e <= 15) {
    veredito = "equilibrada";
    detalhe = "Base larga de testes unitários e poucos testes de ponta a ponta. Retorno rápido e manutenção sob controle.";
  } else if (percentuais.unitarios < 40) {
    veredito = "base estreita";
    detalhe = "Poucos testes unitários para o tamanho da suíte. Extraia a lógica pura da interface e cubra as regras ali.";
  } else {
    veredito = "aceitável";
    detalhe = "Distribuição razoável. Observe o tempo da suíte: se crescer, mova casos para a camada de baixo.";
  }
  return { total, percentuais, veredito, detalhe };
}
