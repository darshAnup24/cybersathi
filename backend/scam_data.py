from models import Scam, ScamType, ScamSeverity, LocalizedContent, MediaContent
from datetime import datetime

def get_initial_scams():
    """Returns initial scam data for database seeding"""
    return [
        {
            "type": ScamType.OTP,
            "title": {"en": "OTP Scam - Fake Bank Messages"},
            "description": {"en": "Scammers send fake messages claiming to be from your bank, asking for your OTP (One-Time Password). They create urgency by saying your account will be blocked or that there's suspicious activity."},
            "warning_signs": [
                {"en": "Message creates false urgency (account will be blocked, immediate action needed)"},
                {"en": "Asks for OTP, PIN, CVV, or password via SMS/call"},
                {"en": "Contains suspicious links or phone numbers"},
                {"en": "Sender ID looks similar to bank but isn't exact"}
            ],
            "safety_tips": [
                {"en": "Banks NEVER ask for OTP, PIN, CVV, or passwords"},
                {"en": "Do not click on links in suspicious messages"},
                {"en": "Call your bank directly using the official number"},
                {"en": "Delete the message and block the sender"}
            ],
            "examples": [
                {"en": "Dear customer, your account will be blocked in 24 hours. Share OTP to verify: 1234. Call 9876543210"},
                {"en": "URGENT: Suspicious activity detected. Share OTP received to stop unauthorized transaction"}
            ],
            "severity": ScamSeverity.HIGH,
            "trending": True,
            "report_count": 1250
        },
        {
            "type": ScamType.DELIVERY,
            "title": {"en": "Fake Delivery Notification Scam"},
            "description": {"en": "Scammers send fake delivery notifications claiming you have a package waiting. They ask you to click a link or pay a small fee to receive it."},
            "warning_signs": [
                {"en": "Unexpected delivery notification for package you didn't order"},
                {"en": "Asks for payment or personal details to receive package"},
                {"en": "Suspicious tracking links"},
                {"en": "Poor grammar or spelling mistakes"}
            ],
            "safety_tips": [
                {"en": "Verify with the actual delivery company using official website"},
                {"en": "Don't click on unknown links"},
                {"en": "Legitimate companies don't ask for sensitive info via SMS"},
                {"en": "Check your order history to confirm"}
            ],
            "examples": [
                {"en": "Your package is waiting. Pay Rs.50 delivery fee: http://fakelink.com"},
                {"en": "Courier delivery failed. Update details to reschedule: click here"}
            ],
            "severity": ScamSeverity.MEDIUM,
            "trending": True,
            "report_count": 890
        },
        {
            "type": ScamType.BANK_KYC,
            "title": {"en": "Fake KYC Update Scam"},
            "description": {"en": "Scammers impersonate banks or government agencies claiming your KYC (Know Your Customer) details need urgent updating, threatening account suspension."},
            "warning_signs": [
                {"en": "Urgent deadline for KYC update"},
                {"en": "Threatens account blocking or penalties"},
                {"en": "Asks you to click links or share documents"},
                {"en": "Requests Aadhaar, PAN, or bank details"}
            ],
            "safety_tips": [
                {"en": "Banks send KYC notifications through official channels"},
                {"en": "Visit your bank branch or use official app for KYC"},
                {"en": "Never share Aadhaar/PAN via email or SMS"},
                {"en": "Verify by calling bank's official customer care"}
            ],
            "examples": [
                {"en": "Last warning: Complete KYC within 48 hours or account will be suspended. Click: http://fake-kyc.com"},
                {"en": "Your KYC is expired. Update now to avoid Rs.10,000 penalty"}
            ],
            "severity": ScamSeverity.HIGH,
            "trending": True,
            "report_count": 2100
        },
        {
            "type": ScamType.LOTTERY,
            "title": {"en": "Lottery and Prize Scam"},
            "description": {"en": "Scammers claim you've won a lottery, prize, or lucky draw that you never entered. They ask for fees or personal information to claim your 'winnings'."},
            "warning_signs": [
                {"en": "You won a prize you never entered"},
                {"en": "Asks for payment to claim winnings"},
                {"en": "Requests bank details or personal information"},
                {"en": "Claims to be from big companies (Google, Kaun Banega Crorepati, etc.)"}
            ],
            "safety_tips": [
                {"en": "You can't win a lottery you didn't enter"},
                {"en": "Real prizes never require payment to claim"},
                {"en": "Don't share bank or personal details"},
                {"en": "Verify through official company website"}
            ],
            "examples": [
                {"en": "Congratulations! You won Rs.25 Lakhs in KBC lottery. Pay Rs.5000 processing fee to claim"},
                {"en": "Your number won Google anniversary lucky draw. Share bank details to receive Rs.50 Lakhs"}
            ],
            "severity": ScamSeverity.MEDIUM,
            "trending": False,
            "report_count": 670
        },
        {
            "type": ScamType.JOB,
            "title": {"en": "Fake Job Offer Scam"},
            "description": {"en": "Scammers offer attractive jobs with high salaries, but ask for upfront fees for training, registration, or document processing."},
            "warning_signs": [
                {"en": "Unrealistically high salary for basic qualifications"},
                {"en": "Asks for payment before joining"},
                {"en": "No proper interview process"},
                {"en": "Company details are vague or can't be verified"}
            ],
            "safety_tips": [
                {"en": "Legitimate companies never ask for money to hire you"},
                {"en": "Research the company thoroughly"},
                {"en": "Be wary of job offers via SMS or WhatsApp"},
                {"en": "Verify company registration and address"}
            ],
            "examples": [
                {"en": "Earn Rs.50,000/month from home. Just pay Rs.2000 registration fee to start"},
                {"en": "Amazon hiring. Salary Rs.45,000. Pay Rs.3500 for training materials"}
            ],
            "severity": ScamSeverity.HIGH,
            "trending": True,
            "report_count": 1540
        },
        {
            "type": ScamType.INVESTMENT,
            "title": {"en": "Investment and Trading Scam"},
            "description": {"en": "Scammers promise guaranteed high returns on investments in stocks, crypto, or trading platforms. They often use fake testimonials and success stories."},
            "warning_signs": [
                {"en": "Guaranteed returns with no risk"},
                {"en": "Pressure to invest quickly"},
                {"en": "Unregistered platforms or companies"},
                {"en": "Success stories that seem too good to be true"}
            ],
            "safety_tips": [
                {"en": "No investment is risk-free or guarantees returns"},
                {"en": "Check if company is registered with SEBI"},
                {"en": "Research thoroughly before investing"},
                {"en": "Be skeptical of WhatsApp/Telegram investment groups"}
            ],
            "examples": [
                {"en": "Turn Rs.10,000 into Rs.1 Lakh in 30 days. Join our crypto trading platform now!"},
                {"en": "Government-approved stock tips. Guaranteed 300% returns. Limited slots available"}
            ],
            "severity": ScamSeverity.HIGH,
            "trending": True,
            "report_count": 980
        },
        {
            "type": ScamType.TECH_SUPPORT,
            "title": {"en": "Fake Tech Support Scam"},
            "description": {"en": "Scammers pose as tech support from Microsoft, Google, or antivirus companies, claiming your device is infected or has problems."},
            "warning_signs": [
                {"en": "Unsolicited calls about computer problems"},
                {"en": "Claims your device is infected or hacked"},
                {"en": "Asks for remote access to your device"},
                {"en": "Requests payment for fixes or software"}
            ],
            "safety_tips": [
                {"en": "Tech companies don't make unsolicited support calls"},
                {"en": "Never give remote access to strangers"},
                {"en": "Use official support channels only"},
                {"en": "Don't download software from unknown sources"}
            ],
            "examples": [
                {"en": "This is Microsoft. Your computer has virus. We will help remove it. Pay Rs.4999 for software"},
                {"en": "Your device is hacked. Allow remote access immediately to secure your data"}
            ],
            "severity": ScamSeverity.MEDIUM,
            "trending": False,
            "report_count": 420
        },
        {
            "type": ScamType.IMPERSONATION,
            "title": {"en": "Government Official Impersonation"},
            "description": {"en": "Scammers impersonate police, CBI, tax officials, or other government authorities to intimidate and extort money."},
            "warning_signs": [
                {"en": "Threatens arrest or legal action"},
                {"en": "Demands immediate payment"},
                {"en": "Asks for payment via UPI, gift cards, or cryptocurrency"},
                {"en": "Creates fear and urgency"}
            ],
            "safety_tips": [
                {"en": "Government officials follow proper legal procedures"},
                {"en": "They never demand immediate payment over phone"},
                {"en": "Verify through official government websites"},
                {"en": "Report to cybercrime helpline 1930"}
            ],
            "examples": [
                {"en": "This is CBI. Illegal package found with your name. Pay Rs.50,000 fine or face arrest"},
                {"en": "Income Tax Department: You have unpaid tax of Rs.80,000. Pay now to avoid legal action"}
            ],
            "severity": ScamSeverity.HIGH,
            "trending": True,
            "report_count": 1820
        },
        {
            "type": ScamType.LOAN,
            "title": {"en": "Instant Loan Scam"},
            "description": {"en": "Scammers offer instant loans with minimal documentation but ask for upfront processing fees or share personal documents."},
            "warning_signs": [
                {"en": "Instant loan approval without credit check"},
                {"en": "Asks for upfront fees before loan disbursement"},
                {"en": "Requests access to contacts, photos, or device"},
                {"en": "Threatening behavior if not paid"}
            ],
            "safety_tips": [
                {"en": "Use only RBI-registered lending companies"},
                {"en": "Never pay fees before receiving loan"},
                {"en": "Don't share device access or personal photos"},
                {"en": "Check company registration and reviews"}
            ],
            "examples": [
                {"en": "Get Rs.2 Lakh loan instantly. Just pay Rs.5000 processing fee first"},
                {"en": "Loan approved! Send photo of PAN, Aadhaar and pay Rs.3000 to receive amount"}
            ],
            "severity": ScamSeverity.HIGH,
            "trending": True,
            "report_count": 1340
        },
        {
            "type": ScamType.ROMANCE,
            "title": {"en": "Romance and Relationship Scam"},
            "description": {"en": "Scammers create fake profiles on dating apps or social media, build emotional connections, then ask for money for emergencies."},
            "warning_signs": [
                {"en": "Quick to express love and commitment"},
                {"en": "Refuses to meet in person or video call"},
                {"en": "Claims to have financial emergency"},
                {"en": "Asks for money, gifts, or financial help"}
            ],
            "safety_tips": [
                {"en": "Be cautious with people you've never met"},
                {"en": "Never send money to online contacts"},
                {"en": "Verify identity through video calls"},
                {"en": "Trust your instincts if something feels off"}
            ],
            "examples": [
                {"en": "I love you so much. I need Rs.50,000 for medical emergency. Please help"},
                {"en": "My father is sick. I'm stuck abroad. Send money for ticket to meet you"}
            ],
            "severity": ScamSeverity.MEDIUM,
            "trending": False,
            "report_count": 560
        }
    ]
