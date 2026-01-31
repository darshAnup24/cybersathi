from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime
from bson import ObjectId

# Import models and services
from models import (
    Scam, User, MessageAnalysisRequest, MessageAnalysisResponse,
    ShareContentRequest, ShareContentResponse, Helpline,
    ScamType
)
from gemini_service import GeminiService
from scam_data import get_initial_scams

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'cyber_awareness_db')]

# Initialize Gemini Service
gemini_api_key = os.environ.get('GEMINI_API_KEY')
if not gemini_api_key:
    raise ValueError("GEMINI_API_KEY not found in environment variables")

gemini_service = GeminiService(gemini_api_key)

# Create the main app without a prefix
app = FastAPI(title="Cyber Awareness API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Helper function to convert ObjectId to string
def scam_helper(scam) -> dict:
    return {
        "id": str(scam["_id"]),
        "type": scam["type"],
        "title": scam["title"],
        "description": scam["description"],
        "warning_signs": scam["warning_signs"],
        "safety_tips": scam["safety_tips"],
        "examples": scam["examples"],
        "media": scam.get("media", {"images": [], "videos": []}),
        "severity": scam["severity"],
        "trending": scam.get("trending", False),
        "report_count": scam.get("report_count", 0),
        "created_at": scam.get("created_at"),
        "updated_at": scam.get("updated_at")
    }

# ==================== SCAM ENDPOINTS ====================

@api_router.get("/scams", response_model=List[dict])
async def get_all_scams(language: str = "en", trending: Optional[bool] = None):
    """Get all scams for the feed"""
    try:
        query = {}
        if trending is not None:
            query["trending"] = trending
        
        scams = await db.scams.find(query).sort("report_count", -1).to_list(100)
        return [scam_helper(scam) for scam in scams]
    except Exception as e:
        logger.error(f"Error fetching scams: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/scams/{scam_id}")
async def get_scam_by_id(scam_id: str):
    """Get a specific scam by ID"""
    try:
        if not ObjectId.is_valid(scam_id):
            raise HTTPException(status_code=400, detail="Invalid scam ID")
        
        scam = await db.scams.find_one({"_id": ObjectId(scam_id)})
        if not scam:
            raise HTTPException(status_code=404, detail="Scam not found")
        
        return scam_helper(scam)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching scam: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/scams/category/{scam_type}")
async def get_scams_by_type(scam_type: str):
    """Get scams by category/type"""
    try:
        scams = await db.scams.find({"type": scam_type}).to_list(100)
        return [scam_helper(scam) for scam in scams]
    except Exception as e:
        logger.error(f"Error fetching scams by type: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/scam-types")
async def get_scam_types():
    """Get all available scam types"""
    return {
        "types": [
            {"value": "otp", "label": "OTP Scam"},
            {"value": "delivery", "label": "Fake Delivery"},
            {"value": "job", "label": "Job Scam"},
            {"value": "bank_kyc", "label": "KYC Update"},
            {"value": "lottery", "label": "Lottery/Prize"},
            {"value": "investment", "label": "Investment Scam"},
            {"value": "romance", "label": "Romance Scam"},
            {"value": "tech_support", "label": "Tech Support"},
            {"value": "impersonation", "label": "Impersonation"},
            {"value": "loan", "label": "Loan Scam"}
        ]
    }

# ==================== MESSAGE ANALYSIS ENDPOINTS ====================

@api_router.post("/analyze-message", response_model=MessageAnalysisResponse)
async def analyze_message(request: MessageAnalysisRequest):
    """Analyze a message for scam indicators using Gemini AI"""
    try:
        if not request.text or len(request.text.strip()) == 0:
            raise HTTPException(status_code=400, detail="Message text cannot be empty")
        
        analysis = await gemini_service.analyze_message(request.text, request.language)
        return analysis
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error analyzing message: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to analyze message: {str(e)}")

# ==================== SHARE CONTENT ENDPOINTS ====================

@api_router.post("/generate-share", response_model=ShareContentResponse)
async def generate_share_content(request: ShareContentRequest):
    """Generate shareable warning content (image + text)"""
    try:
        # Generate share text
        share_text = await gemini_service.generate_share_text(
            request.scam_type,
            request.language
        )
        
        # Generate warning image
        warning_message = request.custom_message or f"Beware of {request.scam_type} scams"
        image_base64 = await gemini_service.generate_share_image(
            request.scam_type,
            warning_message
        )
        
        return ShareContentResponse(
            image_base64=image_base64,
            share_text=share_text,
            scam_type=request.scam_type
        )
    except Exception as e:
        logger.error(f"Error generating share content: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== HELPLINE ENDPOINTS ====================

@api_router.get("/helplines", response_model=List[Helpline])
async def get_helplines():
    """Get cybercrime reporting helplines"""
    helplines = [
        Helpline(
            name="National Cybercrime Helpline",
            number="1930",
            description="24x7 helpline for reporting cybercrimes"
        ),
        Helpline(
            name="Cyber Crime Portal",
            number="https://cybercrime.gov.in",
            description="Online portal to report cybercrimes"
        ),
        Helpline(
            name="Police Emergency",
            number="100",
            description="General police emergency number"
        )
    ]
    return helplines

# ==================== USER ENDPOINTS ====================

@api_router.post("/users")
async def create_user(user: User):
    """Create a new user"""
    try:
        user_dict = user.dict(exclude={'id'})
        result = await db.users.insert_one(user_dict)
        user_dict['id'] = str(result.inserted_id)
        return user_dict
    except Exception as e:
        logger.error(f"Error creating user: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/users/{device_id}")
async def get_user(device_id: str):
    """Get user by device ID"""
    try:
        user = await db.users.find_one({"device_id": device_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        user['id'] = str(user['_id'])
        del user['_id']
        return user
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching user: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.put("/users/{device_id}")
async def update_user(device_id: str, user: User):
    """Update user preferences"""
    try:
        user_dict = user.dict(exclude={'id', 'device_id', 'created_at'})
        user_dict['updated_at'] = datetime.utcnow()
        
        result = await db.users.update_one(
            {"device_id": device_id},
            {"$set": user_dict}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="User not found")
        
        return {"message": "User updated successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating user: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== DATABASE INITIALIZATION ====================

@api_router.post("/init-database")
async def initialize_database():
    """Initialize database with scam data (development only)"""
    try:
        # Check if scams already exist
        existing_count = await db.scams.count_documents({})
        if existing_count > 0:
            return {"message": f"Database already initialized with {existing_count} scams"}
        
        # Insert initial scam data
        scams = get_initial_scams()
        scam_dicts = []
        for scam_data in scams:
            scam_dict = dict(scam_data)
            scam_dict['created_at'] = datetime.utcnow()
            scam_dict['updated_at'] = datetime.utcnow()
            scam_dicts.append(scam_dict)
        
        result = await db.scams.insert_many(scam_dicts)
        return {
            "message": "Database initialized successfully",
            "scams_inserted": len(result.inserted_ids)
        }
    except Exception as e:
        logger.error(f"Error initializing database: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== HEALTH CHECK ====================

@api_router.get("/")
async def root():
    return {
        "message": "Cyber Awareness API",
        "version": "1.0.0",
        "status": "online"
    }

@api_router.get("/health")
async def health_check():
    """Health check endpoint"""
    try:
        # Check MongoDB connection
        await db.command("ping")
        return {
            "status": "healthy",
            "database": "connected",
            "gemini": "configured" if gemini_api_key else "not configured"
        }
    except Exception as e:
        logger.error(f"Health check failed: {str(e)}")
        return {
            "status": "unhealthy",
            "error": str(e)
        }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
