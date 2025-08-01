import './App.css'
import NavBar from './components/NavBar/NavBar'
import ItemListContainer from './components/ItemListContainer/ItemListContainer'

function App() {
  const mostrarMensajeBienvenida = () => {
    return 'Bienvenid@ a ViveVerde. Elegí tus plantas favoritas 🌿'
  }

  return (
    <div className="app">
      <h1 className="main-title">ViveVerde: plantas que llenan tu hogar de vida</h1>

      <NavBar />

      <main>
        <ItemListContainer greeting={mostrarMensajeBienvenida()} />
      </main>
    </div>
  )
}

export default App