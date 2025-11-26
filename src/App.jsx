import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./pages/paginaInicial";
import Vitrine from "./pages/vitrine";
import Detalhes from "./pages/detalhes";
import Sobre from "./pages/sobre";
const App = () => {
  return (
    <div>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vitrine" element={<Vitrine />} />
        <Route path="/livro/:id" element={<Detalhes />} /> 
        <Route path='/sobre' element={<Sobre/>}></Route>
      </Routes>
    </BrowserRouter>
    </div>
  )
}
export default App