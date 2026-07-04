import { useState } from 'react';
import './header.styles.css';
import logo from '../../assets/logo.svg';

export function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="header">
      <img className="img_logo" src={logo} alt="Logo do site Histórias da Luz" />

      <button
        className="botao_menu"
        aria-label="Abrir menu"
        aria-expanded={menuAberto}
        onClick={() => setMenuAberto(!menuAberto)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`nave_cabecalho ${menuAberto ? 'aberto' : ''}`}>
        <a href="/" onClick={() => setMenuAberto(false)}>Início</a>
        <a href="#" onClick={() => setMenuAberto(false)}>Orações</a>
        <a href="#" onClick={() => setMenuAberto(false)}>Galeria</a>
        <a className="compartilhar compartilhar_mobile" href="#">Compartilhar</a>
      </nav>

      <a className="compartilhar compartilhar_desktop" href="#">Compartilhar</a>
    </header>
  );
}