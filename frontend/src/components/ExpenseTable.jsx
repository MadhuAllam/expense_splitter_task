export default function ExpenseTable({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="card">
        <h2>Expenses</h2>
        <p>No expenses yet.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Expenses</h2>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
            <th>Paid By</th>
            <th>Split Between</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(exp => (
            <tr key={exp.id}>
              <td>{exp.description}</td>
              <td>{exp.amount.toFixed(2)}</td>
              <td>{exp.paid_by}</td>
              <td>{exp.split_between.join(', ')}</td>
              <td className="actions">
                <button onClick={() => onEdit(exp.id)}>Edit</button>
                <button className="delete-btn" onClick={() => onDelete(exp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
