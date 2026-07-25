import { useEffect, useState } from 'react'
import ExpenseForm from './components/ExpenseForm.jsx'
import ExpenseTable from './components/ExpenseTable.jsx'
import BalanceSummary from './components/BalanceSummary.jsx'
import * as api from './services/api.js'

function App() {
  const [expenses, setExpenses] = useState([])
  const [balances, setBalances] = useState(null)
  const [editingExpense, setEditingExpense] = useState(null)
  const [error, setError] = useState('')

  const refreshAll = async () => {
    const [exp, bal] = await Promise.all([api.getExpenses(), api.getBalances()])
    setExpenses(exp)
    setBalances(bal)
  }

  useEffect(() => {
    refreshAll()
  }, [])

  const handleSubmit = async (payload, resetForm) => {
    setError('')
    try {
      if (editingExpense) {
        await api.updateExpense(editingExpense.id, payload)
      } else {
        await api.createExpense(payload)
      }
      setEditingExpense(null)
      resetForm()
      await refreshAll()
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong')
    }
  }

  const handleEdit = async (id) => {
    const exp = await api.getExpense(id)
    setEditingExpense(exp)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancel = () => {
    setEditingExpense(null)
    setError('')
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this expense?')) return
    await api.deleteExpense(id)
    if (editingExpense?.id === id) setEditingExpense(null)
    await refreshAll()
  }

  return (
    <div className="container">
      <h1>Expense Splitter</h1>
      <ExpenseForm
        editingExpense={editingExpense}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        error={error}
      />
      <ExpenseTable expenses={expenses} onEdit={handleEdit} onDelete={handleDelete} />
      <BalanceSummary balances={balances} />
    </div>
  )
}

export default App
