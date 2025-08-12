import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyChAzP4gvWTZ5DCy-T09KrKGAUsBeqMO04';

class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    this.genAI = new GoogleGenerativeAI(API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async analyzeLabReport(reportContent: string): Promise<string> {
    try {
      const prompt = `
        As a medical AI assistant, please provide a comprehensive analysis of this laboratory report. Structure your response professionally:

        ## Executive Summary
        Provide a clear overview of the patient's overall health status based on the laboratory findings.

        ## Detailed Analysis
        ### Key Findings
        - Analyze each significant laboratory value
        - Compare results to normal reference ranges
        - Identify any abnormal or concerning values

        ### Clinical Significance
        - Explain what abnormal values may indicate
        - Discuss potential health implications
        - Note any patterns or correlations between different markers

        ## Risk Assessment
        - Categorize findings by urgency (immediate attention, routine follow-up, monitoring)
        - Highlight any critical values requiring immediate medical attention

        ## Recommendations
        ### Immediate Actions
        - List any urgent steps that should be taken
        
        ### Follow-up Care
        - Suggest appropriate medical consultations
        - Recommend additional testing if needed
        
        ### Lifestyle Considerations
        - Provide relevant dietary, exercise, or lifestyle recommendations

        ## Questions for Healthcare Provider
        Prepare a list of specific questions the patient should ask their healthcare provider.

        **Important Disclaimer**: This analysis is for educational purposes only and should not replace professional medical advice. Always consult with qualified healthcare professionals for medical decisions.

        Lab Report:
        ${reportContent}
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error analyzing lab report:', error);
      throw new Error('Unable to process the laboratory report at this time. Please try again or contact support if the issue persists.');
    }
  }

  async chatAboutReport(message: string, reportContext?: string): Promise<string> {
    try {
      const prompt = `
        You are a professional medical AI assistant designed to help patients understand their laboratory results and health information.

        ${reportContext ? `Context: The user has uploaded a laboratory report with the following content: ${reportContext}` : ''}
        
        Patient Question: ${message}

        Please provide a clear, professional response that:
        - Uses accessible language while maintaining medical accuracy
        - Provides educational information relevant to their question
        - References their specific lab results when applicable
        - Emphasizes the importance of consulting with healthcare professionals
        - Maintains appropriate boundaries as an AI assistant

        Always conclude with a reminder that this information is educational and not a substitute for professional medical advice.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error in chat:', error);
      throw new Error('I apologize, but I\'m experiencing technical difficulties. Please try your question again.');
    }
  }
}

export const geminiService = new GeminiService();