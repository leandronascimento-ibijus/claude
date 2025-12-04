// ============================================================
// TABELAS DO SIMPLES NACIONAL - ANEXOS I a V
// ============================================================

const anexos = {
  I: {
    nome: "Anexo I - Comércio",
    faixas: [
      { faixa: "1ª", rbt12Min: 0, rbt12Max: 180000.00, aliquotaNominal: 0.04, parcelaDeduzir: 0 },
      { faixa: "2ª", rbt12Min: 180000.01, rbt12Max: 360000.00, aliquotaNominal: 0.073, parcelaDeduzir: 5940 },
      { faixa: "3ª", rbt12Min: 360000.01, rbt12Max: 720000.00, aliquotaNominal: 0.095, parcelaDeduzir: 13860 },
      { faixa: "4ª", rbt12Min: 720000.01, rbt12Max: 1800000.00, aliquotaNominal: 0.107, parcelaDeduzir: 22500 },
      { faixa: "5ª", rbt12Min: 1800000.01, rbt12Max: 3600000.00, aliquotaNominal: 0.143, parcelaDeduzir: 87300 },
      { faixa: "6ª", rbt12Min: 3600000.01, rbt12Max: 4800000.00, aliquotaNominal: 0.19, parcelaDeduzir: 378000 },
    ],
    distribuicao: [
      { faixa: "1ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1274, PIS: 0.0276, CPP: 0.415, ICMS: 0.34, ISS: 0, IPI: 0 },
      { faixa: "2ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1274, PIS: 0.0276, CPP: 0.415, ICMS: 0.34, ISS: 0, IPI: 0 },
      { faixa: "3ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1274, PIS: 0.0276, CPP: 0.42, ICMS: 0.335, ISS: 0, IPI: 0 },
      { faixa: "4ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1274, PIS: 0.0276, CPP: 0.42, ICMS: 0.335, ISS: 0, IPI: 0 },
      { faixa: "5ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1274, PIS: 0.0276, CPP: 0.42, ICMS: 0.335, ISS: 0, IPI: 0 },
      { faixa: "6ª", IRPJ: 0.135, CSLL: 0.10, Cofins: 0.2827, PIS: 0.0613, CPP: 0.421, ICMS: 0.0, ISS: 0, IPI: 0 },
    ]
  },
  II: {
    nome: "Anexo II - Indústria",
    faixas: [
      { faixa: "1ª", rbt12Min: 0, rbt12Max: 180000.00, aliquotaNominal: 0.045, parcelaDeduzir: 0 },
      { faixa: "2ª", rbt12Min: 180000.01, rbt12Max: 360000.00, aliquotaNominal: 0.078, parcelaDeduzir: 5940 },
      { faixa: "3ª", rbt12Min: 360000.01, rbt12Max: 720000.00, aliquotaNominal: 0.10, parcelaDeduzir: 13860 },
      { faixa: "4ª", rbt12Min: 720000.01, rbt12Max: 1800000.00, aliquotaNominal: 0.112, parcelaDeduzir: 22500 },
      { faixa: "5ª", rbt12Min: 1800000.01, rbt12Max: 3600000.00, aliquotaNominal: 0.147, parcelaDeduzir: 85500 },
      { faixa: "6ª", rbt12Min: 3600000.01, rbt12Max: 4800000.00, aliquotaNominal: 0.30, parcelaDeduzir: 720000 },
    ],
    distribuicao: [
      { faixa: "1ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1151, PIS: 0.0249, CPP: 0.375, IPI: 0.075, ICMS: 0.32, ISS: 0 },
      { faixa: "2ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1151, PIS: 0.0249, CPP: 0.375, IPI: 0.075, ICMS: 0.32, ISS: 0 },
      { faixa: "3ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1151, PIS: 0.0249, CPP: 0.375, IPI: 0.075, ICMS: 0.32, ISS: 0 },
      { faixa: "4ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1151, PIS: 0.0249, CPP: 0.375, IPI: 0.075, ICMS: 0.32, ISS: 0 },
      { faixa: "5ª", IRPJ: 0.055, CSLL: 0.035, Cofins: 0.1151, PIS: 0.0249, CPP: 0.375, IPI: 0.075, ICMS: 0.32, ISS: 0 },
      { faixa: "6ª", IRPJ: 0.085, CSLL: 0.075, Cofins: 0.2096, PIS: 0.0454, CPP: 0.235, IPI: 0.35, ICMS: 0.0, ISS: 0 },
    ]
  },
  III: {
    nome: "Anexo III - Serviços (Fator R ≥ 28%)",
    faixas: [
      { faixa: "1ª", rbt12Min: 0, rbt12Max: 180000.00, aliquotaNominal: 0.06, parcelaDeduzir: 0 },
      { faixa: "2ª", rbt12Min: 180000.01, rbt12Max: 360000.00, aliquotaNominal: 0.112, parcelaDeduzir: 9360 },
      { faixa: "3ª", rbt12Min: 360000.01, rbt12Max: 720000.00, aliquotaNominal: 0.135, parcelaDeduzir: 17640 },
      { faixa: "4ª", rbt12Min: 720000.01, rbt12Max: 1800000.00, aliquotaNominal: 0.16, parcelaDeduzir: 35640 },
      { faixa: "5ª", rbt12Min: 1800000.01, rbt12Max: 3600000.00, aliquotaNominal: 0.21, parcelaDeduzir: 125640 },
      { faixa: "6ª", rbt12Min: 3600000.01, rbt12Max: 4800000.00, aliquotaNominal: 0.33, parcelaDeduzir: 648000 },
    ],
    distribuicao: [
      { faixa: "1ª", IRPJ: 0.04, CSLL: 0.035, Cofins: 0.1282, PIS: 0.0278, CPP: 0.434, ISS: 0.335, ICMS: 0, IPI: 0 },
      { faixa: "2ª", IRPJ: 0.04, CSLL: 0.035, Cofins: 0.1405, PIS: 0.0305, CPP: 0.434, ISS: 0.32, ICMS: 0, IPI: 0 },
      { faixa: "3ª", IRPJ: 0.04, CSLL: 0.035, Cofins: 0.1364, PIS: 0.0296, CPP: 0.434, ISS: 0.325, ICMS: 0, IPI: 0 },
      { faixa: "4ª", IRPJ: 0.04, CSLL: 0.035, Cofins: 0.1364, PIS: 0.0296, CPP: 0.434, ISS: 0.325, ICMS: 0, IPI: 0 },
      { faixa: "5ª", IRPJ: 0.04, CSLL: 0.035, Cofins: 0.1282, PIS: 0.0278, CPP: 0.434, ISS: 0.335, ICMS: 0, IPI: 0 },
      { faixa: "6ª", IRPJ: 0.35, CSLL: 0.15, Cofins: 0.1603, PIS: 0.0347, CPP: 0.305, ISS: 0.0, ICMS: 0, IPI: 0 },
    ]
  },
  IV: {
    nome: "Anexo IV - Serviços",
    faixas: [
      { faixa: "1ª", rbt12Min: 0, rbt12Max: 180000.00, aliquotaNominal: 0.045, parcelaDeduzir: 0 },
      { faixa: "2ª", rbt12Min: 180000.01, rbt12Max: 360000.00, aliquotaNominal: 0.09, parcelaDeduzir: 8100 },
      { faixa: "3ª", rbt12Min: 360000.01, rbt12Max: 720000.00, aliquotaNominal: 0.102, parcelaDeduzir: 12420 },
      { faixa: "4ª", rbt12Min: 720000.01, rbt12Max: 1800000.00, aliquotaNominal: 0.14, parcelaDeduzir: 39600 },
      { faixa: "5ª", rbt12Min: 1800000.01, rbt12Max: 3600000.00, aliquotaNominal: 0.22, parcelaDeduzir: 183600 },
      { faixa: "6ª", rbt12Min: 3600000.01, rbt12Max: 4800000.00, aliquotaNominal: 0.33, parcelaDeduzir: 540000 },
    ],
    distribuicao: [
      { faixa: "1ª", IRPJ: 0.22, CSLL: 0.207, Cofins: 0.1715, PIS: 0.0375, ISS: 0.364, CPP: 0, ICMS: 0, IPI: 0 },
      { faixa: "2ª", IRPJ: 0.215, CSLL: 0.203, Cofins: 0.168, PIS: 0.037, ISS: 0.377, CPP: 0, ICMS: 0, IPI: 0 },
      { faixa: "3ª", IRPJ: 0.215, CSLL: 0.203, Cofins: 0.168, PIS: 0.037, ISS: 0.377, CPP: 0, ICMS: 0, IPI: 0 },
      { faixa: "4ª", IRPJ: 0.215, CSLL: 0.203, Cofins: 0.168, PIS: 0.037, ISS: 0.377, CPP: 0, ICMS: 0, IPI: 0 },
      { faixa: "5ª", IRPJ: 0.215, CSLL: 0.203, Cofins: 0.168, PIS: 0.037, ISS: 0.377, CPP: 0, ICMS: 0, IPI: 0 },
      { faixa: "6ª", IRPJ: 0.33, CSLL: 0.22, Cofins: 0.19, PIS: 0.04, ISS: 0.22, CPP: 0, ICMS: 0, IPI: 0 },
    ]
  },
  V: {
    nome: "Anexo V - Serviços (Fator R < 28%)",
    faixas: [
      { faixa: "1ª", rbt12Min: 0, rbt12Max: 180000.00, aliquotaNominal: 0.155, parcelaDeduzir: 0 },
      { faixa: "2ª", rbt12Min: 180000.01, rbt12Max: 360000.00, aliquotaNominal: 0.18, parcelaDeduzir: 4500 },
      { faixa: "3ª", rbt12Min: 360000.01, rbt12Max: 720000.00, aliquotaNominal: 0.195, parcelaDeduzir: 9900 },
      { faixa: "4ª", rbt12Min: 720000.01, rbt12Max: 1800000.00, aliquotaNominal: 0.205, parcelaDeduzir: 17100 },
      { faixa: "5ª", rbt12Min: 1800000.01, rbt12Max: 3600000.00, aliquotaNominal: 0.23, parcelaDeduzir: 62100 },
      { faixa: "6ª", rbt12Min: 3600000.01, rbt12Max: 4800000.00, aliquotaNominal: 0.305, parcelaDeduzir: 540000 },
    ],
    distribuicao: [
      { faixa: "1ª", IRPJ: 0.108, CSLL: 0.127, Cofins: 0.1901, PIS: 0.0413, CPP: 0.434, ISS: 0.0996, ICMS: 0, IPI: 0 },
      { faixa: "2ª", IRPJ: 0.108, CSLL: 0.127, Cofins: 0.1901, PIS: 0.0413, CPP: 0.434, ISS: 0.0996, ICMS: 0, IPI: 0 },
      { faixa: "3ª", IRPJ: 0.108, CSLL: 0.127, Cofins: 0.1901, PIS: 0.0413, CPP: 0.434, ISS: 0.0996, ICMS: 0, IPI: 0 },
      { faixa: "4ª", IRPJ: 0.108, CSLL: 0.127, Cofins: 0.1901, PIS: 0.0413, CPP: 0.434, ISS: 0.0996, ICMS: 0, IPI: 0 },
      { faixa: "5ª", IRPJ: 0.108, CSLL: 0.127, Cofins: 0.1901, PIS: 0.0413, CPP: 0.434, ISS: 0.0996, ICMS: 0, IPI: 0 },
      { faixa: "6ª", IRPJ: 0.35, CSLL: 0.35, Cofins: 0.17, PIS: 0.0375, CPP: 0.075, ISS: 0.0175, ICMS: 0, IPI: 0 },
    ]
  }
};

// ============================================================
// FUNÇÕES UTILITÁRIAS
// ============================================================

/**
 * Converte string com vírgula ou ponto para número
 * Aceita formatos: "1.234,56" ou "1234.56" ou "1234,56"
 */
function parseValor(valor) {
  if (typeof valor === 'number') return valor;
  if (!valor) return 0;

  // Remove espaços
  valor = valor.toString().trim();

  // Se tem vírgula e ponto, assume formato brasileiro (1.234,56)
  if (valor.includes('.') && valor.includes(',')) {
    valor = valor.replace(/\./g, '').replace(',', '.');
  }
  // Se tem apenas vírgula, substitui por ponto
  else if (valor.includes(',')) {
    valor = valor.replace(',', '.');
  }

  return parseFloat(valor) || 0;
}

/**
 * Formata número para moeda brasileira
 */
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

/**
 * Formata número como percentual
 */
function formatarPercentual(valor, casasDecimais = 2) {
  return (valor * 100).toFixed(casasDecimais) + '%';
}

// ============================================================
// FUNÇÕES DE CÁLCULO
// ============================================================

/**
 * Encontra a faixa do Simples Nacional baseada no RBT12
 */
function encontrarFaixa(anexoKey, rbt12) {
  const anexo = anexos[anexoKey];
  if (!anexo) return null;

  for (let faixa of anexo.faixas) {
    if (rbt12 >= faixa.rbt12Min && rbt12 <= faixa.rbt12Max) {
      return faixa;
    }
  }

  return null;
}

/**
 * Encontra a distribuição de tributos para uma faixa específica
 */
function encontrarDistribuicao(anexoKey, faixaNome) {
  const anexo = anexos[anexoKey];
  if (!anexo) return null;

  return anexo.distribuicao.find(d => d.faixa === faixaNome);
}

/**
 * Calcula a alíquota efetiva do Simples Nacional
 * Fórmula: ((RBT12 × Alíquota Nominal) - Parcela a Deduzir) / RBT12
 */
function calcularAliquotaEfetiva(rbt12, aliquotaNominal, parcelaDeduzir) {
  if (rbt12 === 0) return 0;
  return ((rbt12 * aliquotaNominal) - parcelaDeduzir) / rbt12;
}

/**
 * Calcula o valor do DAS mensal
 * Fórmula: Alíquota Efetiva × Receita do Mês
 */
function calcularDAS(aliquotaEfetiva, receitaMes) {
  return aliquotaEfetiva * receitaMes;
}

/**
 * Calcula a distribuição do DAS por tributo
 */
function calcularDistribuicaoTributos(das, distribuicao) {
  const tributos = ['IRPJ', 'CSLL', 'Cofins', 'PIS', 'CPP', 'ISS', 'ICMS', 'IPI'];
  const resultado = {};

  tributos.forEach(tributo => {
    const percentual = distribuicao[tributo] || 0;
    resultado[tributo] = {
      percentual: percentual,
      valor: das * percentual
    };
  });

  return resultado;
}

/**
 * Calcula o Fator-R
 * Fórmula: Folha 12 meses / RBT12
 */
function calcularFatorR(folha12m, rbt12) {
  if (rbt12 === 0) return 0;
  return folha12m / rbt12;
}

/**
 * Calcula ISS fora do DAS
 */
function calcularIssFora(receitaMes, aliquotaIssFora) {
  return receitaMes * (aliquotaIssFora / 100);
}

/**
 * Calcula encargos sobre folha
 * Carga = 20% CPP + RAT + Terceiros
 */
function calcularEncargosFolha(folhaMes, rat, terceiros) {
  const cargaTotal = 0.20 + (rat / 100) + (terceiros / 100);
  const encargos = folhaMes * cargaTotal;

  return {
    cargaTotal: cargaTotal,
    encargos: encargos
  };
}

// ============================================================
// FUNÇÃO PRINCIPAL DE CÁLCULO
// ============================================================

function calcularSimplesNacional() {
  try {
    // Obter valores dos inputs
    const anexoKey = document.getElementById('anexo').value;
    const rbt12 = parseValor(document.getElementById('rbt12').value);
    const receitaMes = parseValor(document.getElementById('receitaMes').value);
    const folha12m = parseValor(document.getElementById('folha12m').value);
    const aliquotaIssFora = parseValor(document.getElementById('aliquotaIssFora').value);
    const rat = parseValor(document.getElementById('rat').value);
    const terceiros = parseValor(document.getElementById('terceiros').value);
    const folhaMes = parseValor(document.getElementById('folhaMes').value);

    // Validações básicas
    if (!anexoKey) {
      alert('Por favor, selecione um Anexo.');
      return;
    }

    if (rbt12 === 0 || receitaMes === 0) {
      alert('Por favor, preencha RBT12 e Receita do mês.');
      return;
    }

    if (rbt12 > 4800000) {
      alert('RBT12 acima do limite do Simples Nacional (R$ 4.800.000,00). A empresa não pode optar pelo Simples.');
      return;
    }

    // Encontrar faixa
    const faixa = encontrarFaixa(anexoKey, rbt12);
    if (!faixa) {
      alert('Não foi possível determinar a faixa para o RBT12 informado.');
      return;
    }

    // Calcular alíquota efetiva e DAS
    const aliquotaEfetiva = calcularAliquotaEfetiva(rbt12, faixa.aliquotaNominal, faixa.parcelaDeduzir);
    const das = calcularDAS(aliquotaEfetiva, receitaMes);

    // Obter distribuição de tributos
    const distribuicao = encontrarDistribuicao(anexoKey, faixa.faixa);
    const tributos = calcularDistribuicaoTributos(das, distribuicao);

    // Calcular Fator-R
    const fatorR = calcularFatorR(folha12m, rbt12);

    // Calcular ISS fora do DAS
    const issFora = calcularIssFora(receitaMes, aliquotaIssFora);

    // Calcular encargos sobre folha
    const encargosFolha = calcularEncargosFolha(folhaMes, rat, terceiros);

    // Calcular custo total e carga efetiva total
    const custoTotal = das + issFora + encargosFolha.encargos;
    const cargaEfetivaTotal = custoTotal / receitaMes;

    // Exibir resultados
    exibirResultados({
      anexoKey,
      faixa,
      aliquotaEfetiva,
      das,
      tributos,
      fatorR,
      rbt12,
      issFora,
      aliquotaIssFora,
      encargosFolha,
      custoTotal,
      cargaEfetivaTotal
    });

  } catch (error) {
    console.error('Erro ao calcular:', error);
    alert('Erro ao realizar o cálculo. Verifique os dados informados.');
  }
}

// ============================================================
// FUNÇÃO PARA EXIBIR RESULTADOS
// ============================================================

function exibirResultados(dados) {
  // Mostrar área de resultados
  document.getElementById('resultados').style.display = 'block';

  // Bloco 2: Resultado do DAS
  document.getElementById('resultado-anexo').textContent = anexos[dados.anexoKey].nome;
  document.getElementById('resultado-faixa').textContent = dados.faixa.faixa;
  document.getElementById('resultado-aliquota-nominal').textContent = formatarPercentual(dados.faixa.aliquotaNominal);
  document.getElementById('resultado-parcela-deduzir').textContent = formatarMoeda(dados.faixa.parcelaDeduzir);
  document.getElementById('resultado-aliquota-efetiva').textContent = formatarPercentual(dados.aliquotaEfetiva);
  document.getElementById('resultado-das').textContent = formatarMoeda(dados.das);

  // Bloco 3: Distribuição por tributo
  const tbody = document.querySelector('#tabela-distribuicao tbody');
  tbody.innerHTML = '';

  const tributos = ['IRPJ', 'CSLL', 'Cofins', 'PIS', 'CPP', 'ISS', 'ICMS', 'IPI'];
  tributos.forEach(tributo => {
    const dadosTributo = dados.tributos[tributo];
    if (dadosTributo.percentual > 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${tributo}</td>
        <td>${formatarPercentual(dadosTributo.percentual)}</td>
        <td>${formatarMoeda(dadosTributo.valor)}</td>
      `;
      tbody.appendChild(tr);
    }
  });

  // Bloco 4: Fator-R
  if (dados.fatorR > 0) {
    document.getElementById('resultado-fator-r').textContent = formatarPercentual(dados.fatorR);

    const alertaFatorR = document.getElementById('alerta-fator-r');
    if (dados.fatorR >= 0.28) {
      alertaFatorR.className = 'alert success';
      alertaFatorR.innerHTML = `<strong>✓ Fator-R ≥ 28%:</strong> Atividade de serviços pode ser tributada no <strong>Anexo III</strong> (se o CNAE permitir), que geralmente oferece alíquotas mais vantajosas.`;
    } else {
      alertaFatorR.className = 'alert warning';
      alertaFatorR.innerHTML = `<strong>⚠ Fator-R < 28%:</strong> Tendência de tributação no <strong>Anexo V</strong> (se for serviço intelectual). Considere aumentar a folha de pagamento para atingir 28% e migrar para o Anexo III.`;
    }
  } else {
    document.getElementById('resultado-fator-r').textContent = '—';
    document.getElementById('alerta-fator-r').innerHTML = '';
  }

  // Bloco 5: ISS fora do DAS
  const alertaSublimite = document.getElementById('alerta-sublimite');
  if (dados.rbt12 > 3600000) {
    alertaSublimite.style.display = 'block';
    alertaSublimite.className = 'alert warning';
    alertaSublimite.innerHTML = `<strong>⚠ Atenção:</strong> RBT12 acima do sublimite de R$ 3.600.000,00. Verifique a necessidade de recolher ISS e/ou ICMS fora do DAS conforme legislação municipal/estadual.`;
  } else {
    alertaSublimite.style.display = 'none';
  }

  if (dados.issFora > 0) {
    document.getElementById('resultado-iss-fora').textContent = formatarMoeda(dados.issFora) + ` (${dados.aliquotaIssFora}%)`;
  } else {
    document.getElementById('resultado-iss-fora').textContent = 'R$ 0,00';
  }

  // Bloco 6: Encargos sobre folha
  document.getElementById('resultado-carga-folha').textContent = formatarPercentual(dados.encargosFolha.cargaTotal) +
    ` (20% CPP + ${dados.encargosFolha.cargaTotal > 0.20 ? formatarPercentual((dados.encargosFolha.cargaTotal - 0.20)) : '0%'})`;
  document.getElementById('resultado-encargos-mes').textContent = formatarMoeda(dados.encargosFolha.encargos);

  // Bloco 7: Resumo Final
  document.getElementById('resultado-custo-total').textContent = formatarMoeda(dados.custoTotal);
  document.getElementById('resultado-carga-efetiva-total').textContent = formatarPercentual(dados.cargaEfetivaTotal);

  // Scroll suave até os resultados
  document.getElementById('resultados').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================================
// EVENT LISTENERS
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('calculadoraForm');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    calcularSimplesNacional();
  });

  // Máscaras de formatação automática (opcional)
  const camposMoeda = ['rbt12', 'receitaMes', 'folha12m', 'folhaMes'];
  camposMoeda.forEach(id => {
    const campo = document.getElementById(id);
    campo.addEventListener('blur', function() {
      if (this.value) {
        const valor = parseValor(this.value);
        if (valor > 0) {
          this.value = valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
      }
    });
  });
});
