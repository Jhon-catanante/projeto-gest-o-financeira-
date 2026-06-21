import { useEffect, useState } from 'react'
import api from '../services/api'

export default function Categorias() {
  const [categorias, setCategorias] = useState([])
  const [form, setForm] = useState({ nome: '', tipo: 'DESPESA', cor: '#4F46E5' })

  function carregar() {
    api.get('/categorias').then(res => setCategorias(res.data))
  }

  useEffect(() => { carregar() }, [])

  function handleSubmit(e) {
    e.preventDefault()
    api.post('/categorias', form).then(() => {
      setForm({ nome: '', tipo: 'DESPESA', cor: '#4F46E5' })
      carregar()
    })
  }

  function deletar(id) {
    api.delete(`/categorias/${id}`).then(carregar)
  }

  return (
    <div>
      <h2>Categorias</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Nome"
          value={form.nome}
          onChange={e => setForm({ ...form, nome: e.target.value })}
          required
        />
        <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
          <option value="RECEITA">Receita</option>
          <option value="DESPESA">Despesa</option>
        </select>
        <input
          type="color"
          value={form.cor}
          onChange={e => setForm({ ...form, cor: e.target.value })}
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul className="lista-categorias">
        {categorias.map(c => (
          <li key={c.id}>
            <span className="dot" style={{ background: c.cor }} />
            {c.nome} — {c.tipo}
            <button onClick={() => deletar(c.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
