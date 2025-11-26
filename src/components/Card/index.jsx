import { Link } from "react-router-dom";
import "./index.css"

export default function Card({ id, imagem, nome, valor }) {
  return (
    <div className="card">
      <Link to={`/livro/${id}`} className="cardlivro">
      <img src={imagem} alt={nome} />

      <div className="informação">
        <h2>{nome}</h2>
        <p>{valor}R$</p>
      </div>
    </Link>
    </div>
  );
}