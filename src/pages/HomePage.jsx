import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles, FileText, Download } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import PricingCard from '../components/PricingCard'
import { useResume } from '../contexts/ResumeContext'

const HomePage = () => {
  const navigate = useNavigate()
  const { saveEmailLead } = useResume()
  const [email, setEmail] = useState('')

  const handleStartFree = () => {
    navigate('/builder')
  }

  const handleEmailSubmit = async (e) => {
    e.preventDefault()
    if (email) {
      await saveEmailLead(email, 'homepage')
      navigate('/builder')
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-2 bg-surface/80 rounded-full px-4 py-2 text-sm text-text-secondary mb-6">
              <Sparkles size={16} className="text-accent" />
              <span>Powered by AI</span>
            </div>
            
            <h1 className="text-5xl font-bold text-surface mb-6 leading-tight">
              Build your resume in minutes
            </h1>
            
            <p className="text-xl text-surface/80 mb-8 max-w-2xl mx-auto">
              Build your resume in a few practical and can it to find your job positions and track them for results.
            </p>
          </div>

          {/* Quick Start Form */}
          <Card className="max-w-md mx-auto">
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="text-left">
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Start Free
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>
              
              <Button type="submit" className="w-full">
                Start Free
              </Button>
              
              <p className="text-xs text-text-secondary text-center">
                You can try it for 1 free result.
              </p>
            </form>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-surface/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                AI-Powered Generation
              </h3>
              <p className="text-text-secondary">
                Transform your job history into a professional resume with advanced AI technology.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FileText className="text-accent" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                ATS-Friendly Templates
              </h3>
              <p className="text-text-secondary">
                Choose from professional templates designed to pass applicant tracking systems.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Download className="text-blue-500" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Instant PDF Download
              </h3>
              <p className="text-text-secondary">
                Download your polished resume as a PDF, ready for job applications.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-surface mb-4">
              Choose Your Plan
            </h2>
            <p className="text-surface/80">
              Start free or upgrade for unlimited access
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <PricingCard
              title="Limited"
              price="0"
              features={[
                "Job History Text",
                "1 free resume",
                "Basic template"
              ]}
              buttonText="Start Free"
              buttonVariant="outline"
              onSelect={handleStartFree}
            />

            <PricingCard
              title="PRO"
              price="5"
              period="month"
              features={[
                "Free Unlimited",
                "Submit file",
                "Premium templates",
                "Priority support"
              ]}
              buttonText="Upgrade to Pro"
              popular={true}
              onSelect={() => navigate('/builder?plan=pro')}
            />

            <PricingCard
              title="PRO"
              price="29"
              period="year"
              features={[
                "Unlimited resumes",
                "All templates",
                "Priority support",
                "Advanced customization"
              ]}
              buttonText="Best Value"
              buttonVariant="outline"
              onSelect={() => navigate('/builder?plan=yearly')}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-surface/30 border-t border-surface/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-surface/60">
            © 2024 ResumAI. Craft your professional resume in minutes.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage