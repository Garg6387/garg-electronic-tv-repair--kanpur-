from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
import aiosmtplib
from email.message import EmailMessage
import os
from datetime import datetime

router = APIRouter()

class BookingRequest(BaseModel):
    name: str
    address: str
    issue: str
    contact: str

@router.post("/send-booking")
async def send_booking_email(booking: BookingRequest):
    """Send booking details to Garg Electronics email"""
    
    try:
        # Email configuration
        smtp_server = "smtp.gmail.com"
        smtp_port = 587
        sender_email = "noreply@gargelectronics.com"  # This will be shown as sender
        receiver_email = "gargelectronic6387@gmail.com"
        
        # Create email message
        message = EmailMessage()
        message["From"] = sender_email
        message["To"] = receiver_email
        message["Subject"] = f"🔧 New TV Repair Booking - {booking.name}"
        
        # Email body with booking details
        email_body = f"""
New TV Repair Service Booking Received
{'='*50}

Customer Details:
------------------
Name: {booking.name}
Contact: {booking.contact}
Address: {booking.address}

TV Issue Description:
---------------------
{booking.issue}

Booking Time: {datetime.now().strftime('%d %B %Y, %I:%M %p')}

{'='*50}

Please contact the customer at {booking.contact} to confirm the service appointment.

---
Garg Electronics
107/208 Nehru Nagar, Kanpur
Phone: 9565711092 | 6387857396
"""
        
        message.set_content(email_body)
        
        # HTML version (prettier)
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background-color: #1f2937; color: white; padding: 20px; border-radius: 10px 10px 0 0;">
                <h2 style="margin: 0;">🔧 New TV Repair Booking</h2>
            </div>
            
            <div style="border: 2px solid #e5e7eb; padding: 20px; border-radius: 0 0 10px 10px;">
                <h3 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">
                    Customer Details
                </h3>
                <table style="width: 100%; margin-bottom: 20px;">
                    <tr>
                        <td style="padding: 8px; font-weight: bold; width: 120px;">Name:</td>
                        <td style="padding: 8px;">{booking.name}</td>
                    </tr>
                    <tr style="background-color: #f9fafb;">
                        <td style="padding: 8px; font-weight: bold;">Contact:</td>
                        <td style="padding: 8px;">{booking.contact}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; font-weight: bold;">Address:</td>
                        <td style="padding: 8px;">{booking.address}</td>
                    </tr>
                </table>
                
                <h3 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">
                    TV Issue Description
                </h3>
                <div style="background-color: #f9fafb; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                    {booking.issue}
                </div>
                
                <div style="background-color: #1f2937; color: white; padding: 15px; border-radius: 5px; text-align: center;">
                    <strong>📅 Booking Time:</strong> {datetime.now().strftime('%d %B %Y, %I:%M %p')}
                </div>
                
                <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 5px;">
                    <strong>⚠️ Action Required:</strong> Please contact the customer at <strong>{booking.contact}</strong> to confirm the service appointment.
                </div>
            </div>
            
            <div style="margin-top: 20px; text-align: center; color: #6b7280; font-size: 12px;">
                <p>Garg Electronics | 107/208 Nehru Nagar, Kanpur</p>
                <p>Phone: 9565711092 | 6387857396</p>
            </div>
        </body>
        </html>
        """
        
        message.add_alternative(html_content, subtype='html')
        
        # Note: For production, you'll need to configure SMTP credentials
        # This is a placeholder - actual email sending would require:
        # 1. Gmail App Password or SMTP credentials
        # 2. Environment variables for email/password
        # For now, we'll just log the booking and return success
        
        # In production, uncomment this:
        # await aiosmtplib.send(
        #     message,
        #     hostname=smtp_server,
        #     port=smtp_port,
        #     start_tls=True,
        #     username=os.getenv('EMAIL_USERNAME'),
        #     password=os.getenv('EMAIL_PASSWORD'),
        # )
        
        # For now, log to console
        print(f"\n{'='*60}")
        print("📧 NEW BOOKING RECEIVED")
        print(f"{'='*60}")
        print(f"Name: {booking.name}")
        print(f"Contact: {booking.contact}")
        print(f"Address: {booking.address}")
        print(f"Issue: {booking.issue}")
        print(f"Time: {datetime.now().strftime('%d %B %Y, %I:%M %p')}")
        print(f"{'='*60}\n")
        
        return {
            "success": True,
            "message": "Booking received successfully. Our team will contact you soon."
        }
        
    except Exception as e:
        print(f"Error sending booking: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to process booking")
