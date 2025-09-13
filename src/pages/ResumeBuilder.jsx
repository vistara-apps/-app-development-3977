import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, FileText, Download, ArrowLeft } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Textarea from '../components/ui/Textarea'
import Modal from '../components/ui/Modal'
import EmailCapture from '../components/EmailCapture'
import { useResume } from '../contexts/ResumeContext'
import { useAuth } from '../contexts/AuthContext'

const ResumeBuilder = () => {
  const navigate = useNavigate()
  const { user, isProUser } = useAuth()
  const { createResume, downloadResume, currentResume, loading } = useResume()
  
  const [step, setStep] = useState('input') // input, preview, download
  const [jobHistory, setJobHistory] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('professional')
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [error, setError] = useState('')

  const templates = [
    { id: 'professional', name: 'Professional', description: 'Clean and modern' },
    { id: 'creative', name: 'Creative', description: 'Bold and colorful' },
    { id: 'minimal', name: 'Minimal', description: 'Simple and elegant' },
  ]

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type === 'text/plain') {
      const reader = new FileReader()
      reader.onload = (e) => {
        setJobHistory(e.target.result)
      }
      reader.readAsText(file)
    }
  }

  const handleGenerateResume = async () => {
    if (!jobHistory.trim()) {
      setError('Please enter your job history')
      return
    }

    setError('')
    try {
      await createResume(jobHistory, selectedTemplate, user?.id)
      setStep('preview')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDownload = async (email = null) => {
    try {
      await downloadResume(currentResume, `resume_${Date.now()}.pdf`)
      setShowEmailModal(false)
      setStep('download')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDownloadClick = () => {
    if (user || isProUser()) {
      handleDownload()
    } else {
      setShowEmailModal(true)
    }
  }

  const resetBuilder = () => {
    setStep('input')
    setJobHistory('')
    setError('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Home
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Input */}
          <div>
            <Card>
              <h2 className="text-2xl font-bold text-text-primary mb-6">
                Create Your Resume
              </h2>

              {step === 'input' && (
                <div className="space-y-6">
                  {/* Job History Input */}
                  <div>
                    <Textarea
                      label="Job History"
                      placeholder="Paste your job history, work experience, skills, and any other relevant information here..."
                      value={jobHistory}
                      onChange={(e) => setJobHistory(e.target.value)}
                      className="h-64"
                      error={error}
                    />
                    
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Or upload a text file
                      </label>
                      <div className="flex items-center space-x-4">
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            accept=".txt"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                          <div className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                            <Upload size={16} />
                            <span className="text-sm">Upload File</span>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Template Selection */}
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-3">
                      Choose Template
                    </label>
                    <div className="grid grid-cols-1 gap-3">
                      {templates.map((template) => (
                        <div
                          key={template.id}
                          className={`p-3 border rounded-md cursor-pointer transition-colors ${
                            selectedTemplate === template.id
                              ? 'border-primary bg-primary/5'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedTemplate(template.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium text-text-primary">
                                {template.name}
                              </h4>
                              <p className="text-sm text-text-secondary">
                                {template.description}
                              </p>
                            </div>
                            <div className={`w-4 h-4 rounded-full border-2 ${
                              selectedTemplate === template.id
                                ? 'border-primary bg-primary'
                                : 'border-gray-300'
                            }`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleGenerateResume}
                    loading={loading}
                    className="w-full"
                    disabled={!jobHistory.trim()}
                  >
                    <Sparkles size={16} className="mr-2" />
                    Generate Resume
                  </Button>
                </div>
              )}

              {step === 'preview' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-text-primary">
                      Resume Preview
                    </h3>
                    <Button variant="outline" size="sm" onClick={resetBuilder}>
                      Create New
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <Button onClick={handleDownloadClick} className="w-full">
                      <Download size={16} className="mr-2" />
                      Download PDF
                    </Button>
                    
                    {!user && !isProUser() && (
                      <div className="text-center p-4 bg-blue-50 rounded-md">
                        <p className="text-sm text-blue-800">
                          Want unlimited resumes? 
                          <Button variant="outline" size="sm" className="ml-2">
                            Upgrade to Pro
                          </Button>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {step === 'download' && (
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                    <Download className="text-accent" size={24} />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      Resume Downloaded!
                    </h3>
                    <p className="text-text-secondary">
                      Your professional resume has been downloaded successfully.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Button onClick={resetBuilder} className="w-full">
                      Create Another Resume
                    </Button>
                    <Button variant="outline" onClick={() => navigate('/')} className="w-full">
                      Back to Home
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Right Panel - Preview */}
          <div>
            <Card className="sticky top-8">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Live Preview
              </h3>
              
              {currentResume ? (
                <div 
                  className="border rounded-md p-4 bg-white text-sm overflow-auto max-h-96"
                  dangerouslySetInnerHTML={{ __html: currentResume.generated_text }}
                />
              ) : (
                <div className="border-2 border-dashed border-gray-200 rounded-md p-8 text-center">
                  <FileText size={48} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-text-secondary">
                    Your resume preview will appear here
                  </p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>

      {/* Email Capture Modal */}
      <Modal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        title="Download Your Resume"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">
            Enter your email to download your resume and get updates on new features.
          </p>
          <EmailCapture 
            onSubmit={handleDownload}
            buttonText="Download Resume"
          />
        </div>
      </Modal>
    </div>
  )
}

export default ResumeBuilder