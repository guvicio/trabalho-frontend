import { useState } from "react";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Receipt,
} from "lucide-react";

// Dados fictícios para desenvolvimento
const despesasIniciais = [
  {
    id: 1,
    descricao: "Supermercado",
    categoria: "Alimentação",
    valor: 350,
    data: "2026-12-02",
  },
  {
    id: 2,
    descricao: "Conta de energia",
    categoria: "Moradia",
    valor: 180,
    data: "2026-12-01",
  },
  {
    id: 3,
    descricao: "Combustível",
    categoria: "Transporte",
    valor: 120,
    data: "2026-11-30",
  },
  {
    id: 4,
    descricao: "Internet",
    categoria: "Moradia",
    valor: 100,
    data: "2026-11-29",
  },
  {
    id: 5,
    descricao: "Restaurante",
    categoria: "Alimentação",
    valor: 85,
    data: "2026-11-28",
  },
];

const categorias = [
  "Alimentação",
  "Moradia",
  "Transporte",
  "Saúde",
  "Educação",
  "Lazer",
  "Outros",
];

const formularioInicial = {
  descricao: "",
  categoria: "Alimentação",
  valor: "",
  data: "",
};

function formatarMoeda(valor) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

function formatarData(data) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function Expenses() {
  const [despesas, setDespesas] = useState(despesasIniciais);
  const [busca, setBusca] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [despesaEditando, setDespesaEditando] = useState(null);
  const [formulario, setFormulario] = useState({ ...formularioInicial });

  const despesasFiltradas = despesas.filter((despesa) =>
    despesa.descricao.toLowerCase().includes(busca.toLowerCase()) ||
    despesa.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  const totalDespesas = despesas.reduce(
    (total, despesa) => total + despesa.valor,
    0
  );

  function fecharModal() {
    setModalAberto(false);
    setDespesaEditando(null);
    setFormulario({ ...formularioInicial });
  }

  function abrirCadastro() {
    setDespesaEditando(null);
    setFormulario({ ...formularioInicial });
    setModalAberto(true);
  }

  function abrirEdicao(despesa) {
    setDespesaEditando(despesa.id);

    setFormulario({
      descricao: despesa.descricao,
      categoria: despesa.categoria,
      valor: String(despesa.valor),
      data: despesa.data,
    });

    setModalAberto(true);
  }

  function atualizarFormulario(evento) {
    const { name, value } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function salvarDespesa(evento) {
    evento.preventDefault();

    const descricao = formulario.descricao.trim();
    const valor = Number(formulario.valor);

    if (!descricao || !Number.isFinite(valor) || valor <= 0) {
      window.alert("Informe uma descrição e um valor válido.");
      return;
    }

    const novaDespesa = {
      id: despesaEditando ?? Date.now(),
      descricao,
      categoria: formulario.categoria,
      valor,
      data: formulario.data,
    };

    if (despesaEditando !== null) {
      setDespesas((anteriores) =>
        anteriores.map((despesa) =>
          despesa.id === despesaEditando ? novaDespesa : despesa
        )
      );
    } else {
      setDespesas((anteriores) => [novaDespesa, ...anteriores]);
    }

    fecharModal();
  }

  function excluirDespesa(id) {
    const confirmar = window.confirm(
      "Deseja realmente excluir esta despesa?"
    );

    if (confirmar) {
      setDespesas((anteriores) =>
        anteriores.filter((despesa) => despesa.id !== id)
      );
    }
  }

  return (
    <div className="expenses-page">
      <section className="expenses-summary">
        <div className="expenses-summary-icon">
          <Receipt size={22} />
        </div>

        <div>
          <span>Total de despesas</span>
          <h2>{despesas.length}</h2>
        </div>

        <div className="expenses-summary-divider" />

        <div>
          <span>Valor total registrado</span>
          <h2>{formatarMoeda(totalDespesas)}</h2>
        </div>
      </section>

      <section className="expenses-list-section">
        <div className="expenses-toolbar">
          <div>
            <h2>Suas despesas</h2>
            <p>Consulte e organize seus registros financeiros.</p>
          </div>

          <button
            type="button"
            className="expense-add-button"
            onClick={abrirCadastro}
          >
            <Plus size={18} />
            Nova despesa
          </button>
        </div>

        <div className="expenses-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Buscar por descrição ou categoria..."
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
          />
        </div>

        <div className="expenses-table-container">
          <table className="expenses-table">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Data</th>
                <th>Valor</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {despesasFiltradas.length > 0 ? (
                despesasFiltradas.map((despesa) => (
                  <tr key={despesa.id}>
                    <td className="expense-description">
                      {despesa.descricao}
                    </td>

                    <td>
                      <span className="expense-category">
                        {despesa.categoria}
                      </span>
                    </td>

                    <td>{formatarData(despesa.data)}</td>

                    <td className="expense-value">
                      {formatarMoeda(despesa.valor)}
                    </td>

                    <td>
                      <div className="expense-actions">
                        <button
                          type="button"
                          className="expense-action-button"
                          title="Editar despesa"
                          aria-label={`Editar ${despesa.descricao}`}
                          onClick={() => abrirEdicao(despesa)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className="expense-action-button delete"
                          title="Excluir despesa"
                          aria-label={`Excluir ${despesa.descricao}`}
                          onClick={() => excluirDespesa(despesa.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="expenses-empty">
                    Nenhuma despesa encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {modalAberto && (
        <div
          className="expense-modal-overlay"
          onClick={fecharModal}
        >
          <div
            className="expense-modal"
            onClick={(evento) => evento.stopPropagation()}
          >
            <div className="expense-modal-header">
              <div>
                <h2>
                  {despesaEditando !== null
                    ? "Editar despesa"
                    : "Nova despesa"}
                </h2>

                <p>Preencha as informações abaixo.</p>
              </div>

              <button
                type="button"
                className="expense-close-button"
                onClick={fecharModal}
                aria-label="Fechar formulário"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={salvarDespesa}>
              <div className="expense-form-group">
                <label htmlFor="descricao">Descrição</label>

                <input
                  id="descricao"
                  name="descricao"
                  type="text"
                  placeholder="Ex.: Compra no supermercado"
                  value={formulario.descricao}
                  onChange={atualizarFormulario}
                  required
                  maxLength={100}
                />
              </div>

              <div className="expense-form-group">
                <label htmlFor="categoria">Categoria</label>

                <select
                  id="categoria"
                  name="categoria"
                  value={formulario.categoria}
                  onChange={atualizarFormulario}
                  required
                >
                  {categorias.map((categoria) => (
                    <option key={categoria} value={categoria}>
                      {categoria}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-row">
                <div className="expense-form-group">
                  <label htmlFor="valor">Valor (R$)</label>

                  <input
                    id="valor"
                    name="valor"
                    type="number"
                    placeholder="0,00"
                    value={formulario.valor}
                    onChange={atualizarFormulario}
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>

                <div className="expense-form-group">
                  <label htmlFor="data">Data</label>

                  <input
                    id="data"
                    name="data"
                    type="date"
                    value={formulario.data}
                    onChange={atualizarFormulario}
                    required
                  />
                </div>
              </div>

              <div className="expense-modal-actions">
                <button
                  type="button"
                  className="expense-cancel-button"
                  onClick={fecharModal}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="expense-save-button"
                >
                  {despesaEditando !== null
                    ? "Salvar alterações"
                    : "Cadastrar despesa"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Expenses;
