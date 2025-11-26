import Duda from "../images/Duda.jpg"
import Carol from "../images/Carol.jpg"
import { Link } from "react-router-dom";
export default function Sobre() {
  return (
    <div className="sobreContainer">
    <Link to={"/vitrine"} className='btnVitrine'>Voltar para vitrine</Link>
            <h1>Sobre a Techflix</h1>

            <div className="cards-sobre">

                <div className="card-sobre">
                    <img src={Duda} alt="Duda" />
                    <p>re-usamos alguns projetos passados no código desse - Duda</p>
                </div>

                <div className="card-sobre">
                    <img src={Carol} alt="Carol" />
                    <p>Demos o nosso melhor e tivemos muito esforço nesse projeto. - Carol</p>
                </div>
            </div>
        </div>
  )
}
