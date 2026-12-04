
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Wallet,
  ReceiptText,
  House,
  ChartNoAxesCombined,
} from "lucide-react";

// Dados fictícios para desenvolvimento
const despesas = [
  {
    id: 1,
    descricao: "Supermercado",
    categoria: "Alimentação",
    valor: 350,
    data: "02/12/2026",
  },
  {
    id: 2,
    descricao: "Conta de energia",
    categoria: "Moradia",
    valor: 180,
    data: "01/12/2026",
  },
  {
    id: 3,
    descricao: "Combustível",
    categoria: "Transporte",
    valor: 120,
    data: "30/11/2026",
  },
  {
    id: 4,
    descricao: "Internet",
    categoria: "Moradia",
    valor: 100,
    data: "29/11/2026",
  },
  {
    id: 5,
    descricao: "Restaurante",
    categoria: "Alimentação",
    valor: 85,
    data: "28/11/2026",
  },
];

const dadosCategorias = [
  { nome: "Moradia", valor: 1500, cor: "#253B32" },
  { nome: "Alimentação", valor: 1000, cor: "#78917F" },
  { nome: "Transporte", valor: 600, cor: "#B7C9B9" },
  { nome: "Outros", valor: 350, cor: "#DCE6DD" },
];

const totalDespesas = 3450;
const quantidadeDespesas = 24;

const formatarMoeda = (valor) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
};

function Dashboard() {
  const maiorCategoria = dadosCategorias.reduce(
    (maior, atual) =>
      atual.valor > maior.valor ? atual : maior,
    null
  );

  const mediaDespesas =
    quantidadeDespesas > 0
      ? totalDespesas / quantidadeDespesas
      : 0;

  const indicadores = [
    {
      titulo: "Total de despesas",
      valor: formatarMoeda(totalDespesas),
      descricao: "No mês atual",
      icone: Wallet,
    },
    {
      titulo: "Quantidade de despesas",
      valor: quantidadeDespesas,
      descricao: "Registros no mês",
      icone: ReceiptText,
    },
    {
      titulo: "Maior categoria",
      valor: maiorCategoria?.nome ?? "Nenhuma",
      descricao: formatarMoeda(maiorCategoria?.valor ?? 0),
      icone: House,
    },
    {
      titulo: "Média por despesa",
      valor: formatarMoeda(mediaDespesas),
      descricao: "No mês atual",
      icone: ChartNoAxesCombined,
    },
  ];

  return (
    <div className="dashboard">
      {/* Indicadores */}
      <section className="dashboard-stats">
        {indicadores.map((item) => {
          const Icon = item.icone;

          return (
            <div className="stat-card" key={item.titulo}>
              <div className="stat-card-top">
                <span>{item.titulo}</span>
                <Icon size={20} />
              </div>

              <h2>{item.valor}</h2>

              <p>{item.descricao}</p>
            </div>
          );
        })}
      </section>

      {/* Gráfico e despesas recentes */}
      <section className="dashboard-content">
        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h3>Despesas por categoria</h3>
              <p>Distribuição dos gastos no mês</p>
            </div>

            <span className="period-label">Este mês</span>
          </div>

          <div className="chart-container">
            <div className="chart-visual">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={dadosCategorias}
                    dataKey="valor"
                    nameKey="nome"
                    innerRadius="62%"
                    outerRadius="85%"
                    paddingAngle={3}
                    stroke="none"
                  >
                    {dadosCategorias.map((item) => (
                      <Cell key={item.nome} fill={item.cor} />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(valor) => formatarMoeda(valor)}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-legend">
              {dadosCategorias.map((item) => (
                <div className="legend-item" key={item.nome}>
                  <span
                    className="legend-color"
                    style={{ backgroundColor: item.cor }}
                  />

                  <span className="legend-name">
                    {item.nome}
                  </span>

                  <strong>{formatarMoeda(item.valor)}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h3>Despesas recentes</h3>
              <p>Últimos registros adicionados</p>
            </div>
          </div>

          <div className="recent-expenses">
            {despesas.map((despesa) => (
              <div className="expense-item" key={despesa.id}>
                <div className="expense-info">
                  <strong>{despesa.descricao}</strong>
                  <span>
                    {despesa.categoria} · {despesa.data}
                  </span>
                </div>

                <strong className="expense-value">
                  {formatarMoeda(despesa.valor)}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
