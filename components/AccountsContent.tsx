'use client'

import { useState } from "react"

const AccountsContent = () => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    value: "",
    acquisitionDate: "",
    growthRate: "",
    notes: "",
  })
  const [message, setMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const form = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        form.append(key, value)
      })

      const res = await fetch("/api/add-asset", {
        method: "POST",
        body: form,
      })

      const data = await res.json()
      if (res.ok) {
        setMessage("✅ Asset added successfully!")
        setFormData({
          name: "",
          type: "",
          value: "",
          acquisitionDate: "",
          growthRate: "",
          notes: "",
        })
      } else {
        setMessage(`❌ Error: ${data.error}`)
      }
    } catch (err) {
      console.error("Submit error:", err)
      setMessage("❌ Failed to add asset.")
    }
  }

  return (
    <div className="py-2 px-12 h-[calc(100vh-5rem)]">
      <h1 className="text-2xl font-bold mb-4">Accounts</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        
        {/* Asset Type */}
        <div>
          <label className="block font-medium mb-1">Asset Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="border px-2 py-1 w-full"
            required
          >
            <option value="">-- Select Type --</option>
            <option value="liquid">Liquid Asset</option>
            <option value="investment">Investment</option>
            <option value="physical">Physical Asset</option>
          </select>
        </div>

        {/* Asset Name */}
        <div>
          <label className="block font-medium mb-1">Asset Name</label>
          <select
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border px-2 py-1 w-full"
            required
          >
            <option value="">-- Select Name --</option>
            {/* Liquid */}
            <optgroup label="Liquid Assets">
              <option value="cash">Cash</option>
              <option value="Savings Account">Savings Account</option>
            </optgroup>
            {/* Investments */}
            <optgroup label="Investments">
              <option value="stocks">Stocks</option>
              <option value="Mutual Funds">Mutual Funds</option>
              <option value="Real Estate Investments">Real Estate Investments</option>
              <option value="Cryptocurrencies">Cryptocurrencies</option>
            </optgroup>
            {/* Physical */}
            <optgroup label="Physical Assets">
              <option value="Primary Residence">Primary Residence</option>
              <option value="Vehicles">Vehicles</option>
              <option value="Valuable Collectibles">Valuable Collectibles</option>
              <option value="Jewelry">Jewelry</option>
              <option value="Business Ownership">Business Ownership</option>
            </optgroup>
          </select>
        </div>

        {/* Value */}
        <div>
          <label className="block font-medium mb-1">Value</label>
          <input
            type="number"
            name="value"
            value={formData.value}
            onChange={handleChange}
            className="border px-2 py-1 w-full"
            required
          />
        </div>

        {/* Acquisition Date */}
        <div>
          <label className="block font-medium mb-1">Acquisition Date</label>
          <input
            type="date"
            name="acquisitionDate"
            value={formData.acquisitionDate}
            onChange={handleChange}
            className="border px-2 py-1 w-full"
          />
        </div>

        {/* Growth Rate */}
        <div>
          <label className="block font-medium mb-1">Growth Rate (%)</label>
          <input
            type="number"
            step="0.01"
            name="growthRate"
            value={formData.growthRate}
            onChange={handleChange}
            className="border px-2 py-1 w-full"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block font-medium mb-1">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="border px-2 py-1 w-full"
            rows={3}
          />
        </div>

        {/* Submit */}
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Asset
        </button>
      </form>

      {message && <p className="mt-4">{message}</p>}
    </div>
  )
}

export default AccountsContent 
