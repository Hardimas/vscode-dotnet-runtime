'use client'

import { useState, useEffect } from 'react'
import { DollarSign, Calendar, Clock, CheckCircle, XCircle } from 'lucide-react'

interface Expense {
  id: string
  description: string
  amount: number
  category: string
  date: string
  status: string
  trip: {
    title: string
    destination: string
  }
  user: {
    name: string
    email: string
  }
}

export function ExpenseList() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchExpenses()
  }, [])

  const fetchExpenses = async () => {
    try {
      const response = await fetch('/api/expenses')
      if (response.ok) {
        const data = await response.json()
        setExpenses(data)
      }
    } catch (error) {
      console.error('Error fetching expenses:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <Clock className="h-5 w-5 text-yellow-500" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return 'Disetujui'
      case 'rejected':
        return 'Ditolak'
      default:
        return 'Menunggu'
    }
  }

  const getCategoryText = (category: string) => {
    const categories = {
      transportation: 'Transportasi',
      accommodation: 'Akomodasi',
      meals: 'Makanan',
      supplies: 'Perlengkapan',
      other: 'Lainnya',
    }
    return categories[category as keyof typeof categories] || category
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Daftar Pengeluaran
        </h3>
        <div className="space-y-4">
          {expenses.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              Belum ada pengeluaran yang diajukan
            </p>
          ) : (
            expenses.map((expense) => (
              <div key={expense.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900">
                      {expense.description}
                    </h4>
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="h-4 w-4 mr-1" />
                        {formatCurrency(expense.amount)}
                      </div>
                      <div className="text-sm text-gray-600">
                        Kategori: {getCategoryText(expense.category)}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(expense.date).toLocaleDateString('id-ID')}
                      </div>
                      <div className="text-sm text-gray-600">
                        Perjalanan: {expense.trip.title} - {expense.trip.destination}
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 flex flex-col items-end">
                    <div className="flex items-center">
                      {getStatusIcon(expense.status)}
                      <span className="ml-1 text-sm text-gray-600">
                        {getStatusText(expense.status)}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {expense.user.name}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}