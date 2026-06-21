import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Transacoes from './pages/Transacoes.jsx'
import Categorias from './pages/Categorias.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <nav className="sidebar">
          <h1>💰 Financeiro</h1>
          <Link to="/">Dashboard</Link>
          <Link to="/transacoes">Transações</Link>
          <Link to="/categorias">Categorias</Link>
        </nav>
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transacoes" element={<Transacoes />} />
            <Route path="/categorias" element={<Categorias />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
