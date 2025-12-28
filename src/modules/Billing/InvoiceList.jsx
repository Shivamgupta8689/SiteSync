import { Link } from 'react-router-dom'
import { Plus, Receipt, FileText, CheckCircle, Clock, XCircle } from 'lucide-react'

export default function InvoiceList({ user }) {
  const invoices = [
    {
      id: 1,
      invoiceNumber: 'INV-2024-001',
      client: 'ABC Construction Ltd.',
      date: '2024-12-10',
      amount: 2500000,
      gst: 18,
      total: 2950000,
      status: 'paid',
      project: 'Residential Complex A'
    },
    {
      id: 2,
      invoiceNumber: 'INV-2024-002',
      client: 'XYZ Developers',
      date: '2024-12-08',
      amount: 1800000,
      gst: 18,
      total: 2124000,
      status: 'sent',
      project: 'Commercial Tower B'
    },
    {
      id: 3,
      invoiceNumber: 'INV-2024-003',
      client: 'PQR Builders',
      date: '2024-12-05',
      amount: 950000,
      gst: 18,
      total: 1121000,
      status: 'draft',
      project: 'Warehouse Project C'
    },
    {
      id: 4,
      invoiceNumber: 'INV-2024-004',
      client: 'DEF Infrastructure',
      date: '2024-11-28',
      amount: 3200000,
      gst: 18,
      total: 3776000,
      status: 'paid',
      project: 'Apartment Complex D'
    },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="text-green-600" size={18} />
      case 'sent':
        return <Clock className="text-yellow-600" size={18} />
      case 'draft':
        return <FileText className="text-gray-600" size={18} />
      default:
        return null
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-header">Invoices</h1>
            <p className="section-subtitle">Manage billing and invoicing</p>
          </div>
          <Link
            to="/invoices/create"
            className="btn-primary flex items-center gap-2 shadow-lg"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">New Invoice</span>
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl text-sm font-semibold whitespace-nowrap shadow-lg shadow-primary-500/30">
            All
          </button>
          <button className="px-5 py-2.5 bg-white text-gray-700 rounded-xl text-sm font-semibold whitespace-nowrap border-2 border-gray-200 hover:border-gray-300 transition-colors shadow-sm">
            Draft
          </button>
          <button className="px-5 py-2.5 bg-white text-gray-700 rounded-xl text-sm font-semibold whitespace-nowrap border-2 border-gray-200 hover:border-gray-300 transition-colors shadow-sm">
            Sent
          </button>
          <button className="px-5 py-2.5 bg-white text-gray-700 rounded-xl text-sm font-semibold whitespace-nowrap border-2 border-gray-200 hover:border-gray-300 transition-colors shadow-sm">
            Paid
          </button>
        </div>

        {/* Invoice Cards */}
        <div className="space-y-4">
          {invoices.map((invoice) => (
            <Link
              key={invoice.id}
              to={`/invoices/${invoice.id}`}
              className="block card transform hover:scale-[1.01] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="p-3 bg-gradient-to-br from-primary-100 to-blue-100 rounded-xl">
                      <Receipt className="text-primary-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{invoice.invoiceNumber}</h3>
                      <p className="text-sm text-gray-600 font-medium">{invoice.client}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 ml-16 font-medium">{invoice.project}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {getStatusIcon(invoice.status)}
                  <span className={invoice.status === 'paid' ? 'status-approved' : invoice.status === 'sent' ? 'status-pending' : 'status-pending'}>
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-gray-100">
                <div>
                  <p className="text-xs text-gray-600 mb-1.5 font-semibold uppercase tracking-wide">Date</p>
                  <p className="text-sm font-bold text-gray-900">{invoice.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-600 mb-1.5 font-semibold uppercase tracking-wide">Total Amount</p>
                  <p className="text-lg font-bold text-primary-600">{formatCurrency(invoice.total)}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t-2 border-gray-100 text-xs text-gray-600 font-semibold">
                Base: {formatCurrency(invoice.amount)} • GST ({invoice.gst}%): {formatCurrency(invoice.total - invoice.amount)}
              </div>
            </Link>
          ))}
        </div>

        {invoices.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-gray-500 mb-4">No invoices found</p>
            <Link to="/invoices/create" className="btn-primary inline-flex items-center gap-2">
              <Plus size={20} />
              Create First Invoice
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

