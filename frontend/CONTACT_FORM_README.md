# 📧 Professional Contact Form System

## ✨ Overview

আপনার portfolio website এ একটি **production-ready contact form system** setup করা আছে যাতে আছে:

- 🎨 **Professional EJS Email Templates** - Responsive HTML emails
- 📧 **Nodemailer Integration** - Reliable email delivery
- ✅ **Form Validation** - Zod schema validation
- 🔒 **Security Features** - Rate limiting, honeypot, input sanitization
- 💾 **MongoDB Storage** - Inquiry tracking and history
- 🤖 **Auto-confirmation** - Customer confirmation emails
- 📱 **Mobile Responsive** - Works perfectly on all devices

---

## 🚀 Quick Start (5 Minutes)

### 1. Gmail SMTP Setup (Easiest)

```bash
# 1. Generate Gmail App Password
# Go to: https://myaccount.google.com/apppasswords
# Generate a new app password

# 2. Update .env.local
SMTP_SERVICE=gmail
SMTP_USER=your-email@gmail.com
SMTP_PASS=xxxx-xxxx-xxxx-xxxx

# 3. Set receiver email
CONTACT_RECEIVER_EMAIL=admin@yourdomain.com

# 4. Test configuration
npm run check:email

# 5. Start dev server
npm run dev
```

### 2. Test Contact Form

1. Open: `http://localhost:3000/contact`
2. Fill form এবং submit করুন
3. Check করুন:
   - ✅ Admin email পেয়েছেন কিনা
   - ✅ Customer confirmation email পেয়েছেন কিনা
   - ✅ MongoDB এ entry save হয়েছে কিনা

---

## 📁 File Structure

```
frontend/
├── src/
│   ├── emails/                           # EJS Email Templates
│   │   ├── inquiry-admin.ejs            # Admin notification
│   │   └── inquiry-confirmation.ejs     # Customer confirmation
│   │
│   ├── lib/
│   │   ├── mailer.ts                    # Nodemailer setup
│   │   └── email-templates.ts           # EJS rendering
│   │
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       └── inquiries/
│   │   │           └── route.ts         # API endpoint
│   │   └── contact/
│   │       └── page.tsx                 # Contact page
│   │
│   └── components/
│       └── forms/
│           └── contact-form.tsx         # Form component
│
├── scripts/
│   └── check-email-config.js            # Config checker
│
├── .env.local                            # Your SMTP config
├── .env.local.example                    # Template
├── EMAIL_SETUP_GUIDE.md                  # Detailed guide
└── CONTACT_FORM_README.md               # This file
```

---

## 🎨 Email Templates

### Admin Email (`inquiry-admin.ejs`)

**Features:**
- Professional header with brand colors
- Inquiry reference number (INQ-XXXXXXXX)
- Quick reply button (mailto link)
- Complete inquiry details table
- Formatted message body
- Timestamp and source tracking

**Preview:**
```
┌────────────────────────────────────┐
│ ASTRAMIND · NEW INQUIRY            │
│                                    │
│ Project inquiry from John Doe      │
│ Ref: INQ-ABC12345                  │
└────────────────────────────────────┘
  
Sender: John Doe
Email: john@example.com
[Reply to John Doe]

Service Needed: Website design
Budget: €5,000 – €10,000
Timeline: Within 1–2 months

Message:
I need a new website for my business...
```

### Confirmation Email (`inquiry-confirmation.ejs`)

**Features:**
- Welcoming header with customer name
- Inquiry summary card
- Complete details recap
- Contact information footer
- Mobile-responsive design

**Preview:**
```
┌────────────────────────────────────┐
│ ASTRAMIND                          │
│                                    │
│ Thanks for reaching out, John.     │
└────────────────────────────────────┘

Hi John,

Thank you for sharing what you're working on...

╔════════════════════════════════════╗
║ Summary · Ref INQ-ABC12345        ║
╠════════════════════════════════════╣
║ Service: Website design           ║
║ Budget: €5,000 – €10,000          ║
║ Timeline: Within 1–2 months       ║
╚════════════════════════════════════╝

Your message:
I need a new website...
```

---

## ⚙️ Configuration Options

### SMTP Providers

#### 1. Gmail (Development)
```env
SMTP_SERVICE=gmail
SMTP_USER=you@gmail.com
SMTP_PASS=app-specific-password
```
**Limits:** 500 emails/day (free), 2000/day (Workspace)

#### 2. SendGrid (Production)
```env
SMTP_SERVICE=SendGrid
SMTP_USER=apikey
SMTP_PASS=SG.xxxxx
```
**Limits:** 100 emails/day (free)

#### 3. Mailgun (Production)
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_USER=postmaster@mg.domain.com
SMTP_PASS=your-password
```
**Limits:** 5,000 emails/3 months (free trial)

#### 4. Custom SMTP
```env
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=contact@yourdomain.com
SMTP_PASS=your-password
```

---

## 🔒 Security Features

### ✅ Already Implemented

1. **Rate Limiting**
   - 5 submissions per 10 minutes per IP
   - Automatic cleanup of old entries
   - Prevents spam attacks

2. **Honeypot Field**
   - Hidden `website` field
   - Silently rejects bot submissions
   - User-friendly (no CAPTCHA needed)

3. **Input Validation**
   - Zod schema validation
   - Min/max length checks
   - Email format validation
   - XSS prevention

4. **Header Sanitization**
   - Removes newlines from headers
   - Prevents email injection attacks
   - Safe string handling

5. **Privacy Compliance**
   - GDPR-compliant consent checkbox
   - Privacy policy link
   - Data retention control

---

## 📊 MongoDB Schema

```javascript
{
  // Unique reference
  inquiryId: "INQ-ABC12345",
  
  // Contact details
  name: "John Doe",
  email: "john@example.com",
  
  // Project details
  service: "Website design & development",
  budget: "€5,000 – €10,000",
  timeline: "Within 1–2 months",
  message: "I need a new website for...",
  
  // Metadata
  privacyAccepted: true,
  source: "contact-page",
  status: "NEW",
  
  // Email tracking
  emailSent: true,
  confirmationSent: true,
  adminMessageId: "<id@gmail.com>",
  confirmationMessageId: "<id@gmail.com>",
  
  // Timestamps
  createdAt: ISODate("2024-12-16T10:30:00Z"),
  updatedAt: ISODate("2024-12-16T10:30:05Z")
}
```

### Query Examples

```javascript
// Get all inquiries
db.inquiries.find({})

// Get new inquiries
db.inquiries.find({ status: "NEW" })

// Get today's inquiries
db.inquiries.find({
  createdAt: {
    $gte: new Date().setHours(0,0,0,0)
  }
})

// Search by email
db.inquiries.find({ 
  email: "john@example.com" 
})
```

---

## 🎨 Template Customization

### Add Logo to Email Header

```ejs
<!-- In inquiry-admin.ejs or inquiry-confirmation.ejs -->
<tr>
  <td style="text-align:center;padding:20px;">
    <img 
      src="https://yourdomain.com/logo.png" 
      alt="<%= brandName %>"
      style="max-width:150px;height:auto;"
    />
  </td>
</tr>
```

### Change Brand Colors

```ejs
<!-- Current colors -->
background-color:#d1ff75  <!-- Lime accent -->
color:#151815             <!-- Dark -->

<!-- Replace with your colors -->
background-color:#your-brand-color
color:#your-text-color
```

### Add Custom Fields

1. **Update Form** (`contact-form.tsx`):
```tsx
<input name="company" placeholder="Company name" />
```

2. **Update Schema** (`route.ts`):
```typescript
company: z.string().max(100).optional(),
```

3. **Update Template** (`inquiry-admin.ejs`):
```ejs
<tr>
  <td>Company</td>
  <td><%= company %></td>
</tr>
```

---

## 🧪 Testing

### Local Testing
```bash
# Check configuration
npm run check:email

# Start dev server
npm run dev

# Test at: http://localhost:3000/contact
```

### Production Testing
```bash
# Set production env vars
export SMTP_SERVICE=SendGrid
export SMTP_PASS=SG.xxxxx

# Build and test
npm run build
npm start
```

### Email Testing Services
- **Mailtrap.io** - Safe testing inbox
- **MailHog** - Local SMTP server
- **Ethereal Email** - Fake SMTP service

---

## 🐛 Common Issues

### "Email service is not configured"
**Solution:** Set SMTP credentials in `.env.local`

### Gmail: "Username and Password not accepted"
**Solution:** 
1. Enable 2-Step Verification
2. Generate App Password (not regular password)
3. Use the 16-character app password

### Emails go to spam
**Solution:**
1. Use a verified sender domain
2. Set up SPF/DKIM records
3. Use a professional email service (SendGrid/Mailgun)

### Rate limit hit during testing
**Solution:**
```typescript
// Temporarily increase limits in route.ts
const RATE_LIMIT_MAX_REQUESTS = 100;
```

---

## 📈 Analytics & Monitoring

### Track Inquiry Metrics

```javascript
// Get daily inquiry count
const today = new Date().setHours(0,0,0,0);
const count = await db.collection('inquiries')
  .countDocuments({ createdAt: { $gte: today }});

// Get conversion by service
const services = await db.collection('inquiries')
  .aggregate([
    { $group: { _id: "$service", count: { $sum: 1 }}}
  ]).toArray();

// Get email success rate
const stats = await db.collection('inquiries')
  .aggregate([{
    $group: {
      _id: null,
      total: { $sum: 1 },
      emailSent: { $sum: { $cond: ["$emailSent", 1, 0] }},
      confirmationSent: { $sum: { $cond: ["$confirmationSent", 1, 0] }}
    }
  }]).toArray();
```

---

## 🚀 Production Checklist

- [ ] SMTP credentials configured (SendGrid/Mailgun recommended)
- [ ] Production MongoDB URI set
- [ ] Site URL updated to production domain
- [ ] Contact receiver email verified
- [ ] SPF/DKIM records configured (if using custom domain)
- [ ] SSL/TLS enabled
- [ ] Rate limiting tested
- [ ] Error handling verified
- [ ] Email templates tested on multiple clients
- [ ] Mobile responsiveness verified
- [ ] Spam folder checked
- [ ] Confirmation emails tested
- [ ] MongoDB backup configured
- [ ] Monitoring/alerts set up

---

## 📚 Resources

### Documentation
- [Nodemailer](https://nodemailer.com)
- [EJS Templates](https://ejs.co)
- [SendGrid](https://sendgrid.com/docs)
- [Mailgun](https://documentation.mailgun.com)

### Email Testing
- [Mailtrap](https://mailtrap.io)
- [Mail Tester](https://www.mail-tester.com)
- [Email on Acid](https://www.emailonacid.com)

### Design Resources
- [Really Good Emails](https://reallygoodemails.com)
- [Email Template HTML Guide](https://www.campaignmonitor.com/css/)

---

## 💡 Tips

1. **Use transactional email services** (SendGrid, Mailgun) for production
2. **Monitor bounce rates** and maintain a clean email list
3. **Test on multiple email clients** (Gmail, Outlook, Apple Mail)
4. **Keep templates under 102KB** for Gmail
5. **Use inline CSS** (not <style> tags or external CSS)
6. **Include plain text version** for accessibility
7. **Set up email alerts** for critical failures
8. **Review and respond** to inquiries within 24-48 hours

---

## 🎯 Next Steps

1. ✅ Configure SMTP credentials
2. ✅ Test contact form submission
3. ✅ Customize email templates
4. ✅ Add your logo and brand colors
5. ✅ Set up production email service
6. ✅ Configure domain authentication
7. ✅ Enable monitoring and alerts

---

**Your professional contact form system is ready to receive inquiries! 🚀**

For detailed setup instructions, see: **EMAIL_SETUP_GUIDE.md**
