import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateResume(jobHistory, templateStyle = 'professional') {
  try {
    const prompt = `
You are a professional resume writer. Create an ATS-friendly resume based on the following job history.

Job History:
${jobHistory}

Requirements:
- Format as a professional resume
- Use clear section headers: PROFESSIONAL SUMMARY, EXPERIENCE, SKILLS, EDUCATION
- Make it ATS-friendly with standard formatting
- Quantify achievements where possible
- Use action verbs
- Keep it concise and relevant
- Template style: ${templateStyle}

Return only the formatted resume content in HTML format with inline CSS for styling.
`

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2000,
      temperature: 0.7,
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('Error generating resume:', error)
    throw new Error('Failed to generate resume. Please try again.')
  }
}