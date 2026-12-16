function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <div>
          <p className="eyebrow">Primeira aplicação React</p>
          <h1>Catálogo de produtos</h1>
          <p className="header-description">
            Componentes reutilizáveis, props, estados, eventos e listas em um
            único projeto.
          </p>
        </div>

        <span className="react-badge" aria-label="Projeto desenvolvido com React">
          ⚛ React
        </span>
      </div>
    </header>
  );
}

export default Header;
