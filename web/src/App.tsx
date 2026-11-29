import { useEffect, useState } from 'react'
import InvoiceTable from './InvoiceTable.tsx'
import type { Invoice } from './invoiceType.ts'

export default function App() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    async function getInvoices() {
      try {
        const response = await fetch('/api/invoices')
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data: Invoice[] = await response.json()
        setInvoices(data)
      } catch {
        setError('Falha ao buscar a lista de faturas.')
      } finally {
        setLoading(false)
      }
    }

    getInvoices()
  }, [])

  return (
    <main>
      <h1>Faturas</h1>
      {loading ? (
        <p>Carregando faturas...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <InvoiceTable datas={invoices} />
      )}
    </main>
  )
}
