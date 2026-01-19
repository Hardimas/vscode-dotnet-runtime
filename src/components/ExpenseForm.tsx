'use client'

import { useState, useEffect } from 'react'
import { DollarSign, Calendar, FileText } from 'lucide-react'

interface Trip {
  id: string
  title: string
  destination: string
}

export function ExpenseForm() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    date: '',
    tripId: '',
    userId: 'user-1', // TODO: Get from authentication
  })

  useEffect(() => {
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    try {
      const response = await fetch('/api/trips')
      if (response.ok) {
        const data = await response.json()
        setTrips(data.filter((trip: any) => trip.status === 'approved'))
      }
    } catch (error) {
      console.error('Error fetching trips:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/expenses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert('Pengeluaran berhasil diajukan!')
        setFormData({
          description: '',
          amount: '',
          category: '',
          date: '',
          tripId: '',
          userId: 'user-1',
        })
      } else {
        alert('Gagal mengajukan pengeluaran')
      }
    } catch (error) {
      console.error('Error submitting expense:', error)
      alert('Terjadi kesalahan saat mengajukan pengeluaran')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Ajukan Pengeluaran
        </h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="tripId" className="block text-sm font-medium text-gray-700">
              Perjalanan Terkait
            </label>
            <select
              name="tripId"
              id="tripId"
              required
              value={formData.tripId}
              onChange={handleChange}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">Pilih perjalanan</option>
              {trips.map((trip) => (
                <option key={trip.id} value={trip.id}>
                  {trip.title} - {trip.destination}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              <FileText className="inline h-4 w-4 mr-1" />
              Deskripsi Pengeluaran
            </label>
            <textarea
              name="description"
              id="description"
              rows={3}
              required
              value={formData.description}
              onChange={handleChange}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Jelaskan detail pengeluaran..."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
                <DollarSign className="inline h-4 w-4 mr-1" />
                Jumlah (Rp)
              </label>
              <input
                type="number"
                name="amount"
                id="amount"
                required
                value={formData.amount}
                onChange={handleChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="100000"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                Kategori
              </label>
              <select
                name="category"
                id="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Pilih kategori</option>
                <option value="transportation">Transportasi</option>
                <option value="accommodation">Akomodasi</option>
                <option value="meals">Makanan</option>
                <option value="supplies">Perlengkapan</option>
                <option value="other">Lainnya</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">
              <Calendar className="inline h-4 w-4 mr-1" />
              Tanggal Pengeluaran
            </label>
            <input
              type="date"
              name="date"
              id="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Ajukan Pengeluaran
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}