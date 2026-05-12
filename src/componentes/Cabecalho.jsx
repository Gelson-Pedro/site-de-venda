function Cabecalho(){
    
    return(

 
    <div className="site-header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="logo-badge">V</div>
          <div>
            <strong className="brand-title">VendaJá</strong>
            <span className="brand-subtitle">Sua loja online</span>
          </div>
        </div>

        <nav className="header-nav">
          <a href="#" className="nav-link">Início</a>
          <a href="#" className="nav-link">Promoções</a>
          <a href="#" className="nav-link">Categorias</a>
          <a href="#" className="nav-link">Contato</a>
        </nav>

        <div className="header-actions">
          <button className="btn-secondary">Entrar</button>
          <button className="btn-primary">Comprar agora</button>
        </div>
      </div>

      <div className="header-banner">
        <div className="banner-copy">
          <span className="banner-pill">Frete grátis acima de R$ 150</span>
          <h1 className="banner-title">As melhores ofertas de tecnologia e casa em um só lugar</h1>
          <p className="banner-text">Encontre produtos selecionados, descontos exclusivos e entrega rápida para transformar seu dia a dia.</p>
        </div>
        <div className="banner-actions">
          <button className="btn-primary">Ver ofertas</button>
          <button className="btn-secondary">Conhecer novidades</button>
        </div>
      </div>
    </div>

    )
}
export default Cabecalho