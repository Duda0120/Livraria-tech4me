import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Card from "../components/card";
import "../App.css";
export default function Vitrine() {
    const [filmes, setFilmes] = useState([]);
      useEffect(() => {
        fetch("http://localhost:3001/livros")
          .then(resposta => resposta.json())
          .then(data => setFilmes(data));
      }, []);
  return (



    <div className="vitrinecontainer">
        <Link to={'/sobre'}>Página sobre</Link>
      <h1>Livros à venda:</h1>

      <div className="containerLivros">
        {filmes.map(livro => (
          <Card
            key={livro.id}
            id={livro.id}
            imagem={livro.imagem}
            nome={livro.nome}
            valor={livro.valor}
          />
        ))}
      </div>
    </div>
  )
}
