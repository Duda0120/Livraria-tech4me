import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../App.css";

export default function Detalhes() {
  const { id } = useParams();
  const [livro, setLivro] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/livros/${id}`)
      .then(res => res.json())
      .then(data => setLivro(data))
      .catch(() => setLivro(undefined));
  }, [id]);
  if (livro === null) {
    return <p>Carregando...</p>;
  }
  if (!livro) {
    return <p>Livro não encontrado.</p>;
  }
  return (
    <div className="detalhesContainer">
      <Link to="/vitrine">Voltar para vitrine</Link>

      <img src={livro.imagem} alt={livro.nome} className="imagemDetalhes" />
      <h1 className="h1Detalhes">{livro.nome}</h1>

      <button
        onClick={() => alert("Livro adicionado à sua lista de compras!")}
        className="btnComprar"
      >
        R${livro.valor}
      </button>

      <p className="pDetalhes">{livro.descricao}</p>
    </div>
  );
}