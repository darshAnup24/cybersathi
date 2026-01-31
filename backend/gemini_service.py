import google.generativeai as genai
import os
import base64
import json
from typing import Dict, List
from models import RiskLevel, RedFlag, MessageAnalysisResponse
import logging

logger = logging.getLogger(__name__)

class GeminiService:
    def __init__(self, api_key: str):
        genai.configure(api_key=api_key)
        self.text_model = genai.GenerativeModel('gemini-1.5-flash')
        self.image_model = genai.GenerativeModel('gemini-1.5-flash')  # Will use for text-to-image prompts
        
    async def analyze_message(self, message_text: str, language: str = "en") -> MessageAnalysisResponse:
        """Analyze a message for scam indicators using Gemini AI"""
        try:
            prompt = f"""
You are a cyber security expert specializing in identifying scam messages in India.

Analyze this message for scam indicators:
"{message_text}"

Provide your analysis in the following JSON format:
{{
    "risk_level": "low" | "suspicious" | "high",
    "explanation": "A brief 2-3 sentence explanation in simple {language} language",
    "red_flags": [
        {{
            "flag": "Brief red flag title",
            "description": "Short description"
        }}
    ],
    "recommendations": [
        "Action item 1",
        "Action item 2",
        "Action item 3"
    ],
    "consequences": [
        "Step 1: What happens if user responds",
        "Step 2: How scammer hooks them",
        "Step 3: How account gets compromised",
        "Step 4: Final consequence"
    ]
}}

Consider these Indian scam patterns:
- OTP requests from "banks"
- Fake delivery notifications
- KYC update threats
- Prize/lottery winnings
- Job offers with upfront fees
- Investment schemes with guaranteed returns
- Urgent account blocking threats

Use simple, non-technical language. Be factual, not alarmist.
"""
            
            response = self.text_model.generate_content(prompt)
            result_text = response.text
            
            # Clean up the response to extract JSON
            if '```json' in result_text:
                result_text = result_text.split('```json')[1].split('```')[0]
            elif '```' in result_text:
                result_text = result_text.split('```')[1].split('```')[0]
            
            result_text = result_text.strip()
            result = json.loads(result_text)
            
            # Convert to response model
            red_flags = [RedFlag(**flag) for flag in result.get('red_flags', [])]
            
            return MessageAnalysisResponse(
                risk_level=RiskLevel(result.get('risk_level', 'suspicious')),
                explanation=result.get('explanation', 'Unable to analyze message.'),
                red_flags=red_flags,
                recommendations=result.get('recommendations', []),
                consequences=result.get('consequences', [])
            )
            
        except Exception as e:
            logger.error(f"Error analyzing message: {str(e)}")
            # Return a default safe response
            return MessageAnalysisResponse(
                risk_level=RiskLevel.SUSPICIOUS,
                explanation="Unable to analyze this message. Please be cautious and verify the sender through official channels.",
                red_flags=[],
                recommendations=[
                    "Do not reply to this message",
                    "Do not share any personal information",
                    "Verify through official channels"
                ],
                consequences=[]
            )
    
    async def generate_share_image(self, scam_type: str, warning_message: str) -> str:
        """Generate a warning image using Gemini Imagen (Nano Banana)"""
        try:
            prompt = f"""
Create a simple, clear warning poster for mobile sharing:
- Scam Type: {scam_type}
- Warning Message: {warning_message}
- Style: Clean, professional, mobile-friendly design
- Colors: Red and yellow warning colors
- Include warning triangle icon
- Text should be large and readable on mobile
- Minimalist design, no complex imagery
- Indian context
"""
            
            result = self.image_model.generate_images(
                prompt=prompt,
                number_of_images=1,
                aspect_ratio="1:1",
                safety_filter_level="block_some"
            )
            
            if result.images:
                # Convert to base64
                image_bytes = result.images[0]._pil_image.tobytes()
                image_base64 = base64.b64encode(image_bytes).decode('utf-8')
                return f"data:image/png;base64,{image_base64}"
            else:
                return ""
                
        except Exception as e:
            logger.error(f"Error generating image: {str(e)}")
            return ""
    
    async def generate_share_text(self, scam_type: str, language: str = "en") -> str:
        """Generate shareable warning text"""
        try:
            prompt = f"""
Create a short, shareable warning message about {scam_type} scams in {language} language.

Requirements:
- Maximum 280 characters
- Simple language
- Factual, not alarmist
- Include key warning
- Mention it's shared via Cyber Scam Alert app

Format:
⚠️ Scam Alert: [Brief warning]. [Key action]. Stay safe! - Shared via Cyber Scam Alert
"""
            
            response = self.text_model.generate_content(prompt)
            return response.text.strip()
            
        except Exception as e:
            logger.error(f"Error generating share text: {str(e)}")
            return f"⚠️ Scam Alert: Be aware of {scam_type} scams. Do not share sensitive information. Stay safe! - Shared via Cyber Scam Alert"
