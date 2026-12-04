
import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Users as UsersIcon,
  UserRound,
} from "lucide-react";

const usuariosIniciais = [
  {
    id: 1,
    nome: "Ana Oliveira",
    email: "ana@email.com",
    perfil: "Administrador",
    status: "Ativo",
  },
  {
    id: 2,
    nome: "Carlos Santos",
    email: "carlos@email.com",
    perfil: "Usuário",
    status: "Ativo",
  },
  {
    id: 3,
    nome: "Mariana Costa",
    email: "mariana@email.com",
    perfil: "Usuário",
    status: "Ativo",
  },
  {
    id: 4,
    nome: "Pedro Almeida",
    email: "pedro@email.com",
    perfil: "Usuário",
    status: "Inativo",
  },
];

const formularioInicial = {
  nome: "",
  email: "",
  perfil: "Usuário",
  status: "Ativo",
};

function Users() {
  const [usuarios, setUsuarios] = useState(usuariosIniciais);
  const [busca, setBusca] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [formulario, setFormulario] = useState(formularioInicial);

  const usuariosFiltrados = usuarios.filter((usuario) =>
    usuario.nome.toLowerCase().includes(busca.toLowerCase()) ||
    usuario.email.toLowerCase().includes(busca.toLowerCase())
  );

  const usuariosAtivos = usuarios.filter(
    (usuario) => usuario.status === "Ativo"
  ).length;

  function fecharModal() {
    setModalAberto(false);
    setUsuarioEditando(null);
    setFormulario(formularioInicial);
  }

  function abrirCadastro() {
    setUsuarioEditando(null);
    setFormulario(formularioInicial);
    setModalAberto(true);
  }

  function abrirEdicao(usuario) {
    setUsuarioEditando(usuario.id);

    setFormulario({
      nome: usuario.nome,
      email: usuario.email,
      perfil: usuario.perfil,
      status: usuario.status,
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

  function salvarUsuario(evento) {
    evento.preventDefault();

    const nomeNormalizado = formulario.nome.trim();
    const emailNormalizado = formulario.email.trim().toLowerCase();

    if (!nomeNormalizado || !emailNormalizado) {
      alert("Preencha todos os campos.");
      return;
    }

    const emailExistente = usuarios.some(
      (usuario) =>
        usuario.email.toLowerCase() === emailNormalizado &&
        usuario.id !== usuarioEditando
    );

    if (emailExistente) {
      alert("Este e-mail já está cadastrado.");
      return;
    }

    const usuarioAtualizado = {
      id: usuarioEditando ?? Date.now(),
      nome: nomeNormalizado,
      email: emailNormalizado,
      perfil: formulario.perfil,
      status: formulario.status,
    };

    if (usuarioEditando !== null) {
      setUsuarios((anteriores) =>
        anteriores.map((usuario) =>
          usuario.id === usuarioEditando
            ? usuarioAtualizado
            : usuario
        )
      );
    } else {
      setUsuarios((anteriores) => [
        ...anteriores,
        usuarioAtualizado,
      ]);
    }

    fecharModal();
  }

  function excluirUsuario(id) {
    const confirmar = window.confirm(
      "Deseja realmente excluir este usuário?"
    );

    if (confirmar) {
      setUsuarios((anteriores) =>
        anteriores.filter((usuario) => usuario.id !== id)
      );
    }
  }

  return (
    <div className="users-page">

      {/* Indicadores */}
      <section className="users-summary">

        <div className="users-summary-icon">
          <UsersIcon size={22} />
        </div>

        <div className="users-summary-item">
          <span>Total de usuários</span>
          <h2>{usuarios.length}</h2>
        </div>

        <div className="users-summary-divider" />

        <div className="users-summary-item">
          <span>Usuários ativos</span>
          <h2>{usuariosAtivos}</h2>
        </div>

      </section>

      {/* Lista de usuários */}
      <section className="users-list-section">

        <div className="users-toolbar">

          <div>
            <h2>Usuários cadastrados</h2>
            <p>Gerencie as contas registradas no sistema.</p>
          </div>

          <button
            type="button"
            className="user-add-button"
            onClick={abrirCadastro}
          >
            <Plus size={18} />
            Novo usuário
          </button>

        </div>

        {/* Pesquisa */}
        <div className="users-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Buscar por nome ou e-mail..."
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
          />
        </div>

        {/* Tabela */}
        <div className="users-table-container">

          <table className="users-table">

            <thead>
              <tr>
                <th>Usuário</th>
                <th>E-mail</th>
                <th>Perfil</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>

              {usuariosFiltrados.length > 0 ? (

                usuariosFiltrados.map((usuario) => (

                  <tr key={usuario.id}>

                    <td>
                      <div className="user-name-cell">
                        <div className="user-avatar">
                          <UserRound size={18} />
                        </div>

                        <span>{usuario.nome}</span>
                      </div>
                    </td>

                    <td>{usuario.email}</td>

                    <td>
                      <span className="user-profile">
                        {usuario.perfil}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`user-status ${
                          usuario.status === "Ativo"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {usuario.status}
                      </span>
                    </td>

                    <td>
                      <div className="user-actions">

                        <button
                          type="button"
                          className="user-action-button"
                          title="Editar usuário"
                          aria-label={`Editar ${usuario.nome}`}
                          onClick={() => abrirEdicao(usuario)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className="user-action-button delete"
                          title="Excluir usuário"
                          aria-label={`Excluir ${usuario.nome}`}
                          onClick={() => excluirUsuario(usuario.id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="5" className="users-empty">
                    Nenhum usuário encontrado.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* Modal de cadastro e edição */}
      {modalAberto && (

        <div
          className="user-modal-overlay"
          onClick={fecharModal}
        >

          <div
            className="user-modal"
            onClick={(evento) => evento.stopPropagation()}
          >

            <div className="user-modal-header">

              <div>
                <h2>
                  {usuarioEditando !== null
                    ? "Editar usuário"
                    : "Novo usuário"}
                </h2>

                <p>Preencha as informações da conta.</p>
              </div>

              <button
                type="button"
                className="user-close-button"
                aria-label="Fechar modal"
                onClick={fecharModal}
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={salvarUsuario}>

              <div className="user-form-group">
                <label htmlFor="nome">Nome completo</label>

                <input
                  id="nome"
                  name="nome"
                  type="text"
                  placeholder="Digite o nome do usuário"
                  value={formulario.nome}
                  onChange={atualizarFormulario}
                  maxLength={100}
                  required
                />
              </div>

              <div className="user-form-group">
                <label htmlFor="email">E-mail</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="exemplo@email.com"
                  value={formulario.email}
                  onChange={atualizarFormulario}
                  maxLength={150}
                  required
                />
              </div>

              <div className="user-form-row">

                <div className="user-form-group">
                  <label htmlFor="perfil">Perfil</label>

                  <select
                    id="perfil"
                    name="perfil"
                    value={formulario.perfil}
                    onChange={atualizarFormulario}
                  >
                    <option value="Usuário">Usuário</option>
                    <option value="Administrador">
                      Administrador
                    </option>
                  </select>
                </div>

                <div className="user-form-group">
                  <label htmlFor="status">Status</label>

                  <select
                    id="status"
                    name="status"
                    value={formulario.status}
                    onChange={atualizarFormulario}
                  >
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                </div>

              </div>

              <div className="user-modal-actions">

                <button
                  type="button"
                  className="user-cancel-button"
                  onClick={fecharModal}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="user-save-button"
                >
                  {usuarioEditando !== null
                    ? "Salvar alterações"
                    : "Cadastrar usuário"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Users;
