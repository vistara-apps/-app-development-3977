import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Download, Plus } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { useAuth } from '../contexts/AuthContext'
import { useResume } from '../contexts/ResumeContext'

const Dashboard = () => {
  const navigate = useNavigate()
  const { user, isProUser } = useAuth()
  const { userResumes, fetchUserResumes, downloadResume } = useResume()

  useEffect(() => {
    if (!user) {
      navigate('/')
      return
    }
    
    fetchUserResumes(user.id)
  }, [user])

  const handleDownload = async (resume) => {
    try {
      await downloadResume(resume, `resume_${resume.id}.pdf`)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
            <p className="text-text-secondary mt-2">
              Manage your resumes and account settings
            </p>
          </div>
          
          <Button onClick={() => navigate('/builder')}>
            <Plus size={16} className="mr-2" />
            Create New Resume
          </Button>
        </div>

        {/* Account Status */}
        <Card className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-text-primary">
                Account Status
              </h3>
              <p className="text-text-secondary">
                {isProUser() ? 'Pro Account - Unlimited resumes' : 'Free Account - Limited to 1 resume'}
              </p>
            </div>
            
            {!isProUser() && (
              <Button variant="outline">
                Upgrade to Pro
              </Button>
            )}
          </div>
        </Card>

        {/* Resume List */}
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-6">
            Your Resumes ({userResumes.length})
          </h2>
          
          {userResumes.length === 0 ? (
            <Card className="text-center py-12">
              <FileText size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                No resumes yet
              </h3>
              <p className="text-text-secondary mb-6">
                Create your first AI-powered resume to get started
              </p>
              <Button onClick={() => navigate('/builder')}>
                Create Your First Resume
              </Button>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userResumes.map((resume) => (
                <Card key={resume.id}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="text-primary" size={20} />
                      </div>
                      <div>
                        <h4 className="font-medium text-text-primary">
                          {resume.template_name || 'Professional'} Resume
                        </h4>
                        <p className="text-sm text-text-secondary">
                          {new Date(resume.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm text-text-secondary">
                      Downloaded {resume.download_count || 0} times
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => handleDownload(resume)}
                    >
                      <Download size={14} className="mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard