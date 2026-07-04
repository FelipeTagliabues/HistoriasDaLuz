import './home.styles.css';
import novoDesing from '../../assets/novo_desing.svg';

export function Home() {
  return (
    <main className="main">
      <img
        className="novo_desing"
        src={novoDesing}
        alt="Selo que indica que o design do site foi desenvolvido no ano de 2025"
      />

      <h1>Histórias da <span>Luz</span></h1>

      <p>
        Encontre, em cada santo, um brilho de fé que pode tocar o seu coração.
        No Histórias da Luz, você acessa caminhos de oração, testemunhos de santidade e
        graças alcançadas.
      </p>

      <nav className="botao_inferior">
        <a className="botao" href="/explore-mais">Explore Mais Aqui!</a>
        <a className="botao" href="/opiniao">Deixe sua Opinião</a>
      </nav>
    </main>
  );
}