from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime
from enum import Enum

class ScamType(str, Enum):
    OTP = "otp"
    DELIVERY = "delivery"
    JOB = "job"
    BANK_KYC = "bank_kyc"
    LOTTERY = "lottery"
    INVESTMENT = "investment"
    ROMANCE = "romance"
    TECH_SUPPORT = "tech_support"
    IMPERSONATION = "impersonation"
    LOAN = "loan"

class ScamSeverity(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"

class RiskLevel(str, Enum):
    LOW = "low"
    SUSPICIOUS = "suspicious"
    HIGH = "high"

class LocalizedContent(BaseModel):
    en: str

class MediaContent(BaseModel):
    images: List[str] = []
    videos: List[str] = []

class Scam(BaseModel):
    id: Optional[str] = None
    type: ScamType
    title: LocalizedContent
    description: LocalizedContent
    warning_signs: List[LocalizedContent]
    safety_tips: List[LocalizedContent]
    examples: List[LocalizedContent]
    media: MediaContent = MediaContent()
    severity: ScamSeverity
    trending: bool = False
    report_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class User(BaseModel):
    id: Optional[str] = None
    device_id: str
    feed_language: str = "en"
    navigation_language: str = "en"
    notification_enabled: bool = True
    notification_frequency: str = "standard"  # standard, high_alert, minimal, off
    message_protection_enabled: bool = False
    saved_scams: List[str] = []
    onboarding_completed: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class MessageAnalysisRequest(BaseModel):
    text: str
    language: str = "en"

class RedFlag(BaseModel):
    flag: str
    description: str

class MessageAnalysisResponse(BaseModel):
    risk_level: RiskLevel
    explanation: str
    red_flags: List[RedFlag]
    recommendations: List[str]
    consequences: List[str]

class ShareContentRequest(BaseModel):
    scam_type: str
    language: str = "en"
    custom_message: Optional[str] = None

class ShareContentResponse(BaseModel):
    image_base64: str
    share_text: str
    scam_type: str

class Helpline(BaseModel):
    name: str
    number: str
    description: str
    state: Optional[str] = None
