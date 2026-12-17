# 📧 Contact Form Email Setup Guide

আপনার contact form এ **professional email system** ইতিমধ্যে setup করা আছে EJS templates এবং Nodemailer দিয়ে! এই guide অনুসরণ করে SMTP configuration সম্পূর্ণ করুন।

---

## ✅ ইতিমধ্যে Setup করা Features

### 1. **Professional Email Templates (EJS)**
- ✅ **Admin Email** (`inquiry-admin.ejs`) - আপনি যখন contact form submit পাবেন
- ✅ **Confirmation Email** (`inquiry-confirmation.ejs`) - Customer দের জন্য auto-confirmation
- ✅ Responsive HTML design with inline CSS
- ✅ Plain text fallback for email clients

### 2. **Contact Form API** 
- ✅ `/api/v1/inquiries` - Full validation এবং error handling
- ✅ Rate limiting (5 submissions per 10 minutes)
- ✅ Honeypot spam protection
- ✅ MongoDB storage for inquiry tracking
- ✅ Zod schema validation

### 3. **Features**
- ✅ Automatic email delivery to admin
- ✅ Automatic confirmation email to customer
- ✅ Inquiry reference number (INQ-XXXXXXXX)
- ✅ Timestamp tracking
- ✅ Service/budget/timeline capture
- ✅ GDPR-compliant privacy consent

---

## 🔧 SMTP Configuration

`.env.local` file এ SMTP credentials যোগ করতে হবে। দুটি option আছে:

### Option 1: Gmail SMTP (সহজ এবং Recommended)

#### Step 1: Gmail App Password তৈরি করুন

1. আপনার Gmail account এ যান
2. Google Account Settings → Security
3. "2-Step Verification" enable করুন (যদি ইতিমধ্যে না থাকে)
4. "App passwords" এ যান
5. একটি new app password generate করুন
6. Password টি copy করুন

#### Step 2: `.env.local` Configure করুন

```env
# Gmail SMTP Configuration
SMTP_SERVICE=gmail
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-digit-app-password

# Email Settings
SMTP_FROM_EMAIL=noreply@astramind.de
SMTP_FROM_NAME=Astramind Labs
CONTACT_RECEIVER_EMAIL=admin@astramind.de
SEND_CONFIRMATION_EMAIL=true
```

---

### Option 2: Custom SMTP Server (যেমন: Hostinger, Namecheap, etc.)

```env
# Custom SMTP Configuration
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=contact@yourdomain.com
SMTP_PASS=your-email-password

# Email Settings
SMTP_FROM_EMAIL=noreply@astramind.de
SMTP_FROM_NAME=Astramind Labs
CONTACT_RECEIVER_EMAIL=admin@astramind.de
SEND_CONFIRMATION_EMAIL=true
```

#### Common SMTP Ports:
- **587** - TLS/STARTTLS (Recommended)
- **465** - SSL (Set `SMTP_SECURE=true`)
- **25** - Plain (Not recommended)

---

### Option 3: SendGrid/Mailgun (Production এর জন্য Best)

#### SendGrid Setup:

```env
SMTP_SERVICE=SendGrid
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key

SMTP_FROM_EMAIL=noreply@astramind.de
SMTP_FROM_NAME=Astramind Labs
CONTACT_RECEIVER_EMAIL=admin@astramind.de
SEND_CONFIRMATION_EMAIL=true
```

#### Mailgun Setup:

```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=postmaster@mg.yourdomain.com
SMTP_PASS=your-mailgun-smtp-password

SMTP_FROM_EMAIL=noreply@astramind.de
SMTP_FROM_NAME=Astramind Labs
CONTACT_RECEIVER_EMAIL=admin@astramind.de
SEND_CONFIRMATION_EMAIL=true
```

---

## 🧪 Testing

### 1. Local Development Test

```bash
cd /Users/tanimahamed/agency_portfolio_website/frontend
npm run dev
```

### 2. Contact Form Test
1. Browser এ `http://localhost:3000/contact` যান
2. Form fill করুন
3. Submit করুন

### 3. Expected Results
- ✅ আপনার admin email এ inquiry notification আসবে
- ✅ Customer এর email এ confirmation আসবে
- ✅ MongoDB এ inquiry save হবে
- ✅ Form success message দেখাবে

---

## 📧 Email Template Customization

### Admin Email Template
File: `src/emails/inquiry-admin.ejs`

```ejs
<!-- Customize header -->
<h1>Project inquiry from <%= name %></h1>

<!-- Add custom fields -->
<tr>
  <td>Custom Field</td>
  <td><%= customField %></td>
</tr>
```

### Confirmation Email Template
File: `src/emails/inquiry-confirmation.ejs`

```ejs
<!-- Customize greeting -->
<h1>Thanks for reaching out, <%= name %>.</h1>

<!-- Custom message -->
<p>Your custom message here</p>
```

---

## 🎨 Email Design Guidelines

### Current Design Features:
- ✅ Responsive layout (600px max-width)
- ✅ Inline CSS (email client compatible)
- ✅ Brand colors (#d1ff75 lime accent, #151815 dark)
- ✅ Professional typography
- ✅ Accessible markup

### Customization Tips:
1. **Colors**: Change `background-color` and `color` inline styles
2. **Logo**: Add `<img>` tag in header section
3. **Footer**: Edit footer `<td>` section
4. **Fonts**: Use web-safe fonts (Arial, Helvetica, Georgia)

---

## 🔒 Security Best Practices

### ✅ Already Implemented:
- Rate limiting (5 requests per 10 minutes)
- Input validation (Zod schema)
- Honeypot field (`website` field)
- SQL injection protection (MongoDB)
- XSS protection (sanitized headers)

### Additional Recommendations:
1. **Never commit** `.env.local` to git
2. Use **environment variables** for all secrets
3. Enable **2FA** on email accounts
4. Use **app-specific passwords** (not main password)
5. Monitor **email sending limits**

---

## 📊 MongoDB Inquiry Storage

প্রতিটি inquiry এই structure এ save হয়:

```javascript
{
  inquiryId: "INQ-ABC12345",
  name: "John Doe",
  email: "john@example.com",
  service: "Website design & development",
  budget: "€5,000 – €10,000",
  timeline: "Within 1–2 months",
  message: "I need a new website...",
  privacyAccepted: true,
  source: "contact-page",
  status: "NEW",
  emailSent: true,
  confirmationSent: true,
  adminMessageId: "message-id@gmail.com",
  confirmationMessageId: "message-id@gmail.com",
  createdAt: "2024-12-16T10:30:00Z",
  updatedAt: "2024-12-16T10:30:05Z"
}
```

---

## 🚀 Production Deployment

### Environment Variables (Production):

```env
# Production SMTP
SMTP_SERVICE=SendGrid
SMTP_USER=apikey
SMTP_PASS=SG.xxxxxxxxxxxxx

# Production URLs
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
SMTP_FROM_EMAIL=noreply@yourdomain.com
CONTACT_RECEIVER_EMAIL=hello@yourdomain.com

# MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/production_db

# Optional: Disable confirmation in production testing
SEND_CONFIRMATION_EMAIL=false
```

### Deployment Checklist:
- [ ] SMTP credentials configured
- [ ] Production MongoDB URI set
- [ ] Site URL updated
- [ ] Contact receiver email verified
- [ ] Test email send/receive
- [ ] Rate limiting tested
- [ ] Error handling verified

---

## 🐛 Troubleshooting

### "Email service is not configured" Error
**Solution**: Check SMTP credentials in `.env.local`
```bash
# Verify these are set:
SMTP_SERVICE=gmail
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Emails Not Sending (Gmail)
**Solution**: 
1. Enable 2-Step Verification
2. Generate App Password
3. Use App Password (not regular password)
4. Check "Less secure app access" is OFF

### Confirmation Email Not Received
**Solution**:
1. Check spam folder
2. Verify `SEND_CONFIRMATION_EMAIL=true`
3. Check customer email is valid
4. Review server logs for errors

### Rate Limit Error
**Solution**: Wait 10 minutes or adjust limits in:
```typescript
// src/app/api/v1/inquiries/route.ts
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5; // Max 5 requests
```

---

## 📚 Code Files Reference

### Email System Files:
```
frontend/
├── src/
│   ├── emails/
│   │   ├── inquiry-admin.ejs           # Admin notification template
│   │   └── inquiry-confirmation.ejs    # Customer confirmation template
│   ├── lib/
│   │   ├── mailer.ts                   # Nodemailer config & send functions
│   │   └── email-templates.ts          # EJS rendering logic
│   ├── app/
│   │   └── api/
│   │       └── v1/
│   │           └── inquiries/
│   │               └── route.ts        # Contact form API endpoint
│   └── components/
│       └── forms/
│           └── contact-form.tsx        # Frontend contact form
└── .env.local                          # SMTP configuration
```

---

## 🎯 Next Steps

1. **Gmail Setup** (5 minutes):
   - Generate app password
   - Update `.env.local`
   - Test contact form

2. **Customize Templates** (optional):
   - Edit `inquiry-admin.ejs`
   - Edit `inquiry-confirmation.ejs`
   - Add your logo

3. **Test Thoroughly**:
   - Submit test inquiry
   - Verify admin email
   - Verify confirmation email
   - Check MongoDB storage

4. **Production Deploy**:
   - Use SendGrid/Mailgun for reliability
   - Set production environment variables
   - Monitor email deliverability

---

## 💡 Tips

- **Gmail Limits**: 500 emails/day (free), 2000/day (Google Workspace)
- **SendGrid Free**: 100 emails/day
- **Mailgun Free**: First 5,000 emails free for 3 months
- **Testing**: Use [Mailtrap.io](https://mailtrap.io) for safe testing

---

## 📞 Support

যদি কোন সমস্যা হয় তাহলে:
1. Server logs check করুন: `npm run dev` terminal output
2. Browser console check করুন
3. MongoDB connection verify করুন
4. SMTP credentials double-check করুন

---

**Your professional contact form with EJS email templates is ready! 🚀**

Just add your SMTP credentials and start receiving beautiful inquiries!
