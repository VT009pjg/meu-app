import './style.css'

function Botao() {
  return (
  <button className="botao"> Cadastrar </button>
  )
}

function App() {

  return (
    <div className="pagina-principal">
      <h1 className="titulo-principal"> Olá, Mundo! </h1>
      <Botao />
    </div>
  )
}

export default App
