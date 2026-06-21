import { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import api from '../services/api'

export default function Dashboard() {
  const [resumo, setResumo] = useState(null)

  useEffect(() => {
    api.get('/dashboard/resumo').then(res => setResumo(res.data))
  }, [])

  if (!resumo) return <p>Carregando...</p>

  return (
    <div>
      <h2>Resumo do mês</h2>

      <div className="cards">
        <div className="card receita">
          <span>Receitas</span>
          <strong>R$ {resumo.totalReceitas.toFixed(2)}</strong>
        </div>
        <div className="card despesa">
          <span>Despesas</span>
          <strong>R$ {resumo.totalDespesas.toFixed(2)}</strong>
        </div>
        <div className="card saldo">
          <span>Saldo</span>
          <strong>R$ {resumo.saldo.toFixed(2)}</strong>
        </div>
      </div>

      <div className="charts">
        <div>
          <h3>Despesas por categoria</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={resumo.despesasPorCategoria}
                dataKey="total"
                nameKey="nome"
                outerRadius={100}
                label
              >
                {resumo.despesasPorCategoria.map((entry, index) => (
                  <Cell key={index} fill={entry.cor || '#8884d8'} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
