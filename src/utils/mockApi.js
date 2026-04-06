import { mockTransactions } from '../data/mockData'

function delay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchTransactions() {
  await delay(800)
  const stored = localStorage.getItem('finance_transactions')
  if (stored) {
    return JSON.parse(stored)
  }
  return [...mockTransactions]
}

export async function addTransaction(transaction) {
  await delay(300)
  return transaction
}

export async function updateTransaction(transaction) {
  await delay(300)
  return transaction
}

export async function deleteTransaction(id) {
  await delay(300)
  return id
}
