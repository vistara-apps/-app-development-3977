import React, { useState } from 'react'
import { useResume } from '../contexts/ResumeContext'
import Input from './ui/Input'
import Button from './ui/Button'

const EmailCapture = ({ onSubmit, buttonText = "Get Resume" }) => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const { saveEmailLead } = useResume()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return

    setLoading(true)
    try {
      await saveEmailLead(email, 'download')
      onSubmit(email)
    } catch (error) {
      console.error('Error saving email:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        type="email"
        placeholder="Enter your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Button type="submit" loading={loading} className="w-full">
        {buttonText}
      </Button>
    </form>
  )
}

export default EmailCapture