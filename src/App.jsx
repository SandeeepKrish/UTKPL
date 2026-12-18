import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import SectionTitle from './components/SectionTitle'
import CoilBackground from './components/CoilBackground'
import ProductTabs from './components/ProductTabs'
import PropertiesForm from './components/PropertiesForm'
import IntroPanel from './components/IntroPanel'
import RfqPanel from './components/RfqPanel'
import UnderDevelopment from './components/UnderDevelopment'
import Footer from './components/Footer'

const STORAGE_KEY = 'utkpl_rfq_items_v1'

function loadStoredRfq() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('Products')
  const [category, setCategory] = useState('Quick Disconnects')
  const [values, setValues] = useState({})
  const [extra, setExtra] = useState('')
  const [rfq, setRfq] = useState(loadStoredRfq)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const [isExporting, setIsExporting] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rfq))
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [rfq])

  const categoryCounts = useMemo(() => {
    const counts = {}
    for (const item of rfq) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [rfq])

  const handleChange = (name, v) => {
    setError('')
    setValues((s) => ({ ...s, [name]: v }))
  }

  const handleExtraChange = (text) => {
    setError('')
    setExtra(text)
  }

  const runExport = async (itemsToExport, successMessage) => {
    setIsExporting(true)
    setError('')
    try {
      const { exportRfqToExcel } = await import('./utils/exportRfqExcel')
      const fileName = await exportRfqToExcel(itemsToExport)
      setStatus(successMessage || `Downloaded ${fileName}.`)
    } catch (err) {
      setError(err?.message || 'Failed to generate Excel file.')
    } finally {
      setIsExporting(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const cleanedValues = {}
    for (const [key, val] of Object.entries(values)) {
      const trimmed = typeof val === 'string' ? val.trim() : val
      if (trimmed) cleanedValues[key] = trimmed
    }
    const trimmedDesc = extra.trim()

    if (Object.keys(cleanedValues).length === 0 && !trimmedDesc) {
      setError(
        'Please fill in at least one property field or describe what you want in Description / Additional Features.',
      )
      return
    }

    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      category,
      values: cleanedValues,
      description: trimmedDesc,
      createdAt: new Date().toISOString(),
    }

    const nextRfq = [...rfq, newItem]
    setRfq(nextRfq)
    setValues({})
    setExtra('')

    await runExport(
      nextRfq,
      `Added "${category}" to your RFQ and downloaded the Excel workbook (${nextRfq.length} item${nextRfq.length > 1 ? 's' : ''}).`,
    )
  }

  const handleRemoveItem = (id) => {
    setRfq((prev) => prev.filter((item) => item.id !== id))
    setStatus('')
  }

  const handleClearRfq = () => {
    setRfq([])
    setStatus('')
    setError('')
  }

  const scrollToRfq = () => {
    setActiveTab('Products')
    setTimeout(() => {
      document.getElementById('rfq-section')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        rfqCount={rfq.length}
        onRfqClick={scrollToRfq}
      />
      <main className="relative mx-auto mt-12 w-full max-w-[960px] px-4 md:px-0">
        <CoilBackground />
        {activeTab === 'Products' ? (
          <>
            <SectionTitle>Build a Solution</SectionTitle>
            <div className="relative mt-16 grid gap-10 md:grid-cols-[1fr_390px] md:pl-3">
              <div className="relative z-10">
                <ProductTabs active={category} counts={categoryCounts} onChange={setCategory} />
                <PropertiesForm
                  category={category}
                  values={values}
                  error={error}
                  isExporting={isExporting}
                  onChange={handleChange}
                  onSubmit={handleSubmit}
                />
              </div>
              <IntroPanel value={extra} onChange={handleExtraChange} />
            </div>
            {status && (
              <p role="status" className="relative z-10 mt-6 text-[12px] font-semibold text-lime">
                {status}
              </p>
            )}
            <RfqPanel
              items={rfq}
              isExporting={isExporting}
              onDownload={() => runExport(rfq)}
              onRemove={handleRemoveItem}
              onClear={handleClearRfq}
            />
          </>
        ) : (
          <>
            <SectionTitle>UTKPL</SectionTitle>
            <UnderDevelopment tab={activeTab} onBack={() => setActiveTab('Products')} />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
