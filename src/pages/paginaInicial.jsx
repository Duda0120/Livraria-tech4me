import Formulario from "../components/formulario"
import logo from "../images/Logo.jpg"
export default function Home () {
  return (
    <div className="containerPaginaInicial">
        <img src={logo} alt="Logo Livraria Tech4me" className="logoPaginaInicial"/>
        <h1>Seja bem vindo à Livraria Tech4me! A maior biblioteca virtual com os melhores preços da atualidade!</h1>
        <p>Mande seu cadastro abaixo:</p>
        <Formulario/>
    </div>
  )
}