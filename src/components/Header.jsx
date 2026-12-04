function Header({ title = "Dashboard", subtitle = "" }) {
  return (
    <header className="header">
      <div className="header-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-info">
        <span>Controle financeiro</span>
      </div>
    </header>
  );
}

export default Header;
