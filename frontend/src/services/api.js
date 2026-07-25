import axios from 'axios'

const API_BASE = 'http://localhost:3001'

export const getExpenses = () => axios.get(`${API_BASE}/expenses`).then(res => res.data)

export const getExpense = (id) => axios.get(`${API_BASE}/expenses/${id}`).then(res => res.data)

export const createExpense = (payload) =>
  axios.post(`${API_BASE}/expenses`, payload).then(res => res.data)

export const updateExpense = (id, payload) =>
  axios.put(`${API_BASE}/expenses/${id}`, payload).then(res => res.data)

export const deleteExpense = (id) =>
  axios.delete(`${API_BASE}/expenses/${id}`).then(res => res.data)

export const getBalances = () => axios.get(`${API_BASE}/balances`).then(res => res.data)
