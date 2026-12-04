import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Wallet } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    if (!email.trim() || !senha.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    login();
    navigate("/", { replace: true });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="auth-logo-icon">
            <Wallet size={25} />
          </div>

          <h1>Controle Financeiro</h1>
          <p>Organize suas finanças com simplicidade.</p>
        </div>

        <div className="auth-heading">
          <h2>Bem-vindo de volta</h2>
          <p>Entre com seus dados para continuar.</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">

          <div className="auth-field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-button">
            Entrar
          </button>

        </form>

        <div className="auth-footer">
          <p>
            Ainda não possui uma conta?{" "}
            <Link to="/cadastro">Criar conta</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
