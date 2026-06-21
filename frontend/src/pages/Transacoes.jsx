import { useEffect, useState } from 'react'
import api from '../services/api'

export default function Transacoes() {
  const [transacoes, setTransacoes] = useState([])
  const [categorias, setCategorias] = useState([])
  const [form, setForm] = useState({
    descricao: '', valor: '', tipo: 'DESPESA', data: '', categoriaId: ''
  })

  function carregar() {
    api.get('/transacoes').then(res => setTransacoes(res.data))
    api.get('/categorias').then(res => setCategorias(res.data))
  }

  useEffect(() => { carregar() }, [])

  function handleSubmit(e) {
    e.preventDefault()
    api.post('/transacoes', {
      descricao: form.descricao,
      valor: parseFloat(form.valor),
      tipo: form.tipo,
      data: form.data,
      categoria: { id: form.categoriaId }
    }).then(() => {
      setForm({ descricao: '', valor: '', tipo: 'DESPESA', data: '', categoriaId: '' })
      carregar()
    })
  }

  function deletar(id) {
    api.delete(`/transacoes/${id}`).then(carregar)
  }

  return (
    <div>
      <h2>Transações</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Descrição"
          value={form.descricao}
          onChange={e => setForm({ ...form, descricao: e.target.value })}
          required
        />
        <input
          type="number" step="0.01"
          placeholder="Valor"
          value={form.valor}
          onChange={e => setForm({ ...form, valor: e.target.value })}
          required
        />
        <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
          <option value="RECEITA">Receita</option>
          <option value="DESPESA">Despesa</option>
        </select>
        <input
          type="date"
          value={form.data}
          onChange={e => setForm({ ...form, data: e.target.value })}
          required
        />
        <select
          value={form.categoriaId}
          onChange={e => setForm({ ...form, categoriaId: e.target.value })}
          required
        >
          <option value="">Categoria</option>
          {categorias.map(c => (
            <option key={c.id} value={c.id}>{c.nome}</option>
          ))}
        </select>
        <button type="submit">Adicionar</button>
      </form>

      <table>
        <thead>
          <tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Tipo</th><th>Valor</th><th></th></tr>
        </thead>
        <tbody>
          {transacoes.map(t => (
            <tr key={t.id}>
              <td>{t.data}</td>
              <td>{t.descricao}</td>
              <td>{t.categoria?.nome}</td>
              <td>{t.tipo}</td>
              <td>R$ {Number(t.valor).toFixed(2)}</td>
              <td><button onClick={() => deletar(t.id)}>Excluir</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
