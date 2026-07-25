import { useState, useEffect } from 'react'

const emptyForm = { description: '', amount: '', paid_by: '', split_between: '' }

export default function ExpenseForm({ editingExpense, onSubmit, onCancel, error }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (editingExpense) {
      setForm({
        description: editingExpense.description || '',
        amount: editingExpense.amount,
        paid_by: editingExpense.paid_by,
        split_between: editingExpense.split_between.join(', '),
      })
    } else {
      setForm(emptyForm)
    }
  }, [editingExpense])

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      description: form.description.trim(),
      amount: Number(form.amount),
      paid_by: form.paid_by.trim(),
      split_between: form.split_between
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
    }
    onSubmit(payload, () => setForm(emptyForm))
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{editingExpense ? 'Edit Expense' : 'Add Expense'}</h2>

      <label>Description</label>
      <input
        type="text"
        placeholder="e.g. Dinner"
        value={form.description}
        onChange={handleChange('description')}
      />

      <label>Amount</label>
      <input
        type="number"
        step="0.01"
        placeholder="e.g. 1200"
        value={form.amount}
        onChange={handleChange('amount')}
        required
      />

      <label>Paid By</label>
      <input
        type="text"
        placeholder="e.g. Alice"
        value={form.paid_by}
        onChange={handleChange('paid_by')}
        required
      />

      <label>Split Between (comma separated names)</label>
      <input
        type="text"
        placeholder="e.g. Alice, Bob, Charlie"
        value={form.split_between}
        onChange={handleChange('split_between')}
        required
      />

      <div className="form-actions">
        <button type="submit">{editingExpense ? 'Update Expense' : 'Add Expense'}</button>
        {editingExpense && (
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      {error && <p className="error">{error}</p>}
    </form>
  )
}
