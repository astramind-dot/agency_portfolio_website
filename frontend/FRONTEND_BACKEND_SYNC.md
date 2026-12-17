# Frontend-Backend API Synchronization Guide

## ✅ সম্পূর্ণ Implementation

Public frontend এখন MongoDB থেকে dynamic data fetch করবে backend APIs এর মাধ্যমে।

---

## 🔄 API Routes Structure

### Admin APIs (Dashboard থেকে ব্যবহার করা হবে)
```
/api/
├── auth/login          - Admin login
├── init                - Admin initialization
├── agency-links        - Social links CRUD (admin only)
├── projects/           - Projects CRUD (admin only)
├── videos/             - Videos CRUD (admin only)
└── customization       - Site settings CRUD (admin only)
```

### Public APIs (Frontend থেকে ব্যবহার করা হয়)
```
/api/v1/
├── projects           - Published projects শুধু
├── videos             - Published videos শুধু
└── site-settings      - Site configuration & social links
```

---

## 📡 Frontend Data Flow

### 1. Projects Data Flow

**Backend Route:** `GET /api/v1/projects`

```typescript
// src/app/api/v1/projects/route.ts
export async function GET() {
  const projects = await db.collection("projects")
    .find({ status: "PUBLISHED" })  // ✅ শুধু published
    .sort({ sortOrder: 1 })
    .toArray();
  
  return NextResponse.json(projects);
}
```

**Frontend Fetching:** `src/lib/content.ts`

```typescript
export const getProjects = () => getCachedCollection<Project>("projects", apiBase);

// Usage in pages:
const projects = await getProjects();
```

**Used In:**
- ✅ `/portfolio` page - Portfolio grid
- ✅ Homepage - Featured projects (if implemented)
- ✅ Sitemap - No longer used (removed details pages)

---

### 2. Videos Data Flow

**Backend Route:** `GET /api/v1/videos`

```typescript
// src/app/api/v1/videos/route.ts
export async function GET() {
  const videos = await db.collection("videos")
    .find({ status: "PUBLISHED" })  // ✅ শুধু published
    .sort({ sortOrder: 1 })
    .toArray();
  
  return NextResponse.json(videos);
}
```

**Frontend Fetching:** `src/lib/content.ts`

```typescript
export const getVideos = () => getCachedCollection<Video>("videos", apiBase);

// Usage:
const videos = await getVideos();
```

**Used In:**
- ✅ `/videos` page - Video gallery

---

### 3. Site Settings Data Flow

**Backend Route:** `GET /api/v1/site-settings`

```typescript
// src/app/api/v1/site-settings/route.ts
export async function GET() {
  const agencyLinks = await db.collection("site_settings")
    .findOne({ _id: "agency_links" });
  
  const customization = await db.collection("site_settings")
    .findOne({ _id: "customization" });
  
  return NextResponse.json({
    settings: {
      // Branding
      brandName, logoUrl, logoAlt, copyrightText, footerIntro,
      // Contact
      email, phone, location,
      // Social
      socialLinks, whatsappUrl, facebookMessengerUrl
    }
  });
}
```

**Frontend Fetching:** `src/lib/content.ts`

```typescript
export const getSiteSettings = () => getCachedSiteSettings(apiBase);

// Usage:
const settings = await getSiteSettings();
```

**Used In:**
- ✅ Footer - Brand, contact, social links
- ✅ Chat Widget - WhatsApp & Facebook Messenger URLs
- ✅ Layout - Logo, copyright

---

## 🔧 Configuration

### Environment Variables

**Frontend `.env.local`:**
```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://...

# Admin Credentials
ADMIN_EMAIL=admin@astramind.de
ADMIN_PASSWORD=your_password

# Dashboard CORS
DASHBOARD_ORIGIN=http://localhost:3001

# Public Site URL (optional)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### API Base URL Logic

```typescript
// src/lib/content.ts
const apiBase = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";

// Fallback for internal API calls
const url = apiBase 
  ? `${apiBase}/api/v1/${name}`
  : `http://localhost:${process.env.PORT || 3000}/api/v1/${name}`;
```

---

## 🎯 Data Fetching Strategy

### Caching Strategy

```typescript
async function getCachedCollection<T>(name: string) {
  "use cache";
  cacheLife("minutes");  // ✅ 1 minute cache
  cacheTag(`public-content:${name}`);
  
  // 1. Try to fetch from API
  const response = await fetch(`/api/v1/${name}`);
  
  // 2. If fails, use fallback seed data
  return fallback[name];
}
```

**Benefits:**
- ✅ Fresh data every 1 minute
- ✅ Fallback to seed data if API fails
- ✅ No breaking on API errors

---

## 📊 Data Display Logic

### Project Cards

**Portfolio Page:**
```tsx
// src/app/portfolio/page.tsx
const projects = getPublished(await getProjects());

// Filter: Only PUBLISHED status
// Sort: By sortOrder
// Display: Card with title, category, summary
// Click: Navigate to websiteUrl
```

**What Shows:**
```
+-------------------+
| Project Art       | ← coverStyle CSS class
+-------------------+
Category            ← category field
Project Title       ← title field
Brief summary...    ← summary field

[Click → websiteUrl in new tab]
```

---

### Videos Display

**Videos Page:**
```tsx
// src/app/videos/page.tsx
const videos = getPublished(await getVideos());

// Each video shows:
{
  title: "Video Title",
  description: "Description",
  category: "Studio film",
  youtubeVideoId: "VIDEO_ID",  // ← Used for embed
  isSample: false
}
```

**Embed URL:**
```
https://www.youtube-nocookie.com/embed/${youtubeVideoId}?autoplay=1
```

---

### Site Settings Display

**Footer:**
```tsx
// src/components/layout/footer.tsx
const settings = await getSiteSettings();

<footer>
  {settings.email}
  {settings.phone}
  {settings.location}
  {settings.socialLinks.map(link => ...)}
  {settings.copyrightText}
</footer>
```

**Chat Widget:**
```tsx
// src/components/layout/chat-widget.tsx
const { data: settings } = useQuery({
  queryKey: ["site-settings"],
  queryFn: () => fetch("/api/v1/site-settings")
});

// WhatsApp button → settings.whatsappUrl
// Facebook button → settings.facebookMessengerUrl
```

---

## 🔄 Admin Dashboard থেকে Update Flow

### Step-by-Step Process:

#### 1. Admin Creates/Updates Project

```typescript
// From Dashboard (http://localhost:3001)
POST http://localhost:3000/api/projects
{
  "id": "new-project",
  "title": "New Client Site",
  "category": "Web Design",
  "summary": "Modern website",
  "websiteUrl": "https://client.com",
  "status": "PUBLISHED",
  "sortOrder": 1
}
```

#### 2. Data Saved to MongoDB

```javascript
// MongoDB: projects collection
{
  _id: ObjectId("..."),
  id: "new-project",
  title: "New Client Site",
  category: "Web Design",
  summary: "Modern website",
  websiteUrl: "https://client.com",
  status: "PUBLISHED",
  sortOrder: 1
}
```

#### 3. Public Frontend Fetches Updated Data

```typescript
// Next page load (or after 1 minute cache expiry)
GET /api/v1/projects

// Response: Includes new project
[
  {
    id: "new-project",
    title: "New Client Site",
    ...
  }
]
```

#### 4. Project Shows on Portfolio Page

```
Portfolio Page (/portfolio)
+------------------------+
| New Client Site        |  ← Automatically appears
| Category: Web Design   |
| Modern website         |
+------------------------+
[Click → https://client.com]
```

---

## 🎨 Real-Time Update Testing

### Test Project Update Flow

```bash
# 1. Add a project via API
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "id": "test-realtime",
    "title": "Real-time Test",
    "category": "Testing",
    "summary": "Testing live updates",
    "status": "PUBLISHED",
    "sortOrder": 999
  }'

# 2. Wait 1 minute (cache expiry)

# 3. Reload portfolio page
# → New project appears!

# 4. Update project
curl -X PATCH http://localhost:3000/api/projects/test-realtime \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title"}'

# 5. Wait 1 minute, reload
# → Title updated!
```

---

## 🚀 Production Deployment

### Environment Setup

**Production `.env` (Vercel/Server):**
```env
MONGODB_URI=mongodb+srv://production-db...
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=strong_password_here
DASHBOARD_ORIGIN=https://admin.yourdomain.com
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### Cache Revalidation

**Option 1: Time-based (Current)**
- Data refreshes every 1 minute automatically

**Option 2: On-Demand Revalidation**
```typescript
// Add to admin API after update
import { revalidateTag } from "next/cache";

// After updating project
revalidateTag("public-content:projects");
```

---

## 📋 Complete API Mapping

### Public Frontend URLs

| Frontend Page | API Endpoint | Data Type |
|--------------|--------------|-----------|
| `/portfolio` | `/api/v1/projects` | Projects array |
| `/videos` | `/api/v1/videos` | Videos array |
| Footer (all pages) | `/api/v1/site-settings` | Site settings |
| Chat Widget | `/api/v1/site-settings` | WhatsApp/FB URLs |

### Admin Dashboard URLs

| Dashboard Action | API Endpoint | Method |
|-----------------|--------------|--------|
| Create Project | `/api/projects` | POST |
| Update Project | `/api/projects/[id]` | PATCH |
| Delete Project | `/api/projects/[id]` | DELETE |
| Get All Projects | `/api/projects` | GET |
| Update Social Links | `/api/agency-links` | PATCH |
| Update Site Settings | `/api/customization` | PATCH |

---

## 🔍 Debugging & Testing

### Check API Responses

```bash
# Test public projects endpoint
curl http://localhost:3000/api/v1/projects

# Test site settings
curl http://localhost:3000/api/v1/site-settings

# Test videos
curl http://localhost:3000/api/v1/videos
```

### Check Frontend Data Fetching

```typescript
// In any page component
const projects = await getProjects();
console.log("Fetched projects:", projects);
```

### Verify Cache

```bash
# In Next.js dev mode
npm run dev

# Watch console logs:
# "Using fallback data for projects" → API not responding
# No log → API working, data fetched successfully
```

---

## ✅ Implementation Checklist

### Backend Routes
- ✅ `/api/v1/projects` - Public projects endpoint
- ✅ `/api/v1/videos` - Public videos endpoint
- ✅ `/api/v1/site-settings` - Public settings endpoint
- ✅ `/api/projects/*` - Admin CRUD endpoints
- ✅ `/api/videos/*` - Admin CRUD endpoints
- ✅ `/api/agency-links` - Admin social links
- ✅ `/api/customization` - Admin site settings

### Frontend Integration
- ✅ `src/lib/content.ts` updated to fetch from `/api/v1/*`
- ✅ Portfolio page fetches projects from API
- ✅ Videos page fetches videos from API
- ✅ Footer fetches settings from API
- ✅ Chat widget fetches social URLs from API
- ✅ Fallback to seed data if API fails

### Data Flow
- ✅ Admin creates → MongoDB
- ✅ MongoDB → Public API
- ✅ Public API → Frontend
- ✅ Frontend displays → User sees

---

## 🎉 Summary

### কীভাবে সব কিছু কাজ করে:

1. **Admin Dashboard** থেকে content create/update করলে → MongoDB তে save হয়
2. **Public APIs** (`/api/v1/*`) MongoDB থেকে data fetch করে
3. **Frontend pages** এই APIs থেকে data নেয়
4. **Cache** 1 minute পরে expire হয়, নতুন data fetch করে
5. **User** updated content দেখতে পায়

### যা যা Dynamic হবে:

✅ **Projects** - Admin থেকে add/edit/delete  
✅ **Videos** - YouTube videos manage  
✅ **Social Links** - WhatsApp, Facebook, LinkedIn etc.  
✅ **Site Settings** - Brand name, logo, copyright  
✅ **Contact Info** - Email, phone, location  

### Next Steps:

1. ✅ Backend APIs implemented
2. ✅ Frontend sync complete
3. ✅ Build successful
4. 🔜 Create Admin Dashboard
5. 🔜 Test full flow
6. 🔜 Deploy to production

**Everything is ready for the Admin Dashboard integration!** 🚀
