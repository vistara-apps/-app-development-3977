import React, { createContext, useContext, useState } from 'react'
import { supabase } from '../lib/supabase'
import { generateResume } from '../lib/openai'
import { generatePDF } from '../lib/pdfGenerator'

const ResumeContext = createContext({})

export const useResume = () => {
  const context = useContext(ResumeContext)
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider')
  }
  return context
}

export const ResumeProvider = ({ children }) => {
  const [currentResume, setCurrentResume] = useState(null)
  const [userResumes, setUserResumes] = useState([])
  const [loading, setLoading] = useState(false)

  const createResume = async (jobHistory, templateName = 'professional', userId = null) => {
    setLoading(true)
    try {
      const generatedText = await generateResume(jobHistory, templateName)
      
      const resumeData = {
        generated_text: generatedText,
        template_name: templateName,
        user_id: userId,
        created_at: new Date().toISOString(),
        download_count: 0,
      }

      if (userId) {
        const { data, error } = await supabase
          .from('resumes')
          .insert([resumeData])
          .select()
          .single()

        if (error) throw error
        setCurrentResume(data)
        return data
      } else {
        // For anonymous users, just set local state
        const localResume = {
          ...resumeData,
          id: Date.now(),
        }
        setCurrentResume(localResume)
        return localResume
      }
    } catch (error) {
      console.error('Error creating resume:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const downloadResume = async (resume, filename = 'resume.pdf') => {
    try {
      await generatePDF(resume.generated_text, filename)
      
      // Increment download count if user is logged in
      if (resume.user_id) {
        await supabase
          .from('resumes')
          .update({ download_count: (resume.download_count || 0) + 1 })
          .eq('id', resume.id)
      }
      
      return true
    } catch (error) {
      console.error('Error downloading resume:', error)
      throw error
    }
  }

  const fetchUserResumes = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setUserResumes(data || [])
      return data
    } catch (error) {
      console.error('Error fetching user resumes:', error)
      throw error
    }
  }

  const saveEmailLead = async (email, source = 'homepage') => {
    try {
      const { error } = await supabase
        .from('leads')
        .insert([{
          email,
          source,
          created_at: new Date().toISOString(),
        }])

      if (error) throw error
      return true
    } catch (error) {
      console.error('Error saving email lead:', error)
      return false
    }
  }

  const value = {
    currentResume,
    userResumes,
    loading,
    createResume,
    downloadResume,
    fetchUserResumes,
    saveEmailLead,
    setCurrentResume,
  }

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  )
}