# Testing Guide - Backend & Frontend Resume Upload

## ✅ Pre-Launch Checklist

### Backend Setup
- [ ] Verify `.env` file has `MONGO_URI` configured
- [ ] Run `npm install` in backend folder (if needed)
- [ ] Ensure MongoDB cluster is accessible

### Run Backend
```bash
cd backend
node server.js
```

**Expected Output:**
```
✓ Server is running on port 3000
✓ API endpoint: http://localhost:3000/api
mongodb connected successfully
```

### Check Health Endpoint
```bash
curl http://localhost:3000/health
```

**Expected Response:**
```json
{"status": "Server is running"}
```

---

## 🧪 Test Cases

### Test 1: Empty Form Submission
**Action:** Click "Send Resume" without filling any fields
**Expected:** Error message "Please enter your name"

### Test 2: Missing Email
**Action:** Fill name, select file, skip email
**Expected:** Error message "Please enter your email"

### Test 3: Missing File
**Action:** Fill name and email, skip file
**Expected:** Error message "Please select a resume file"

### Test 4: Invalid File Type
**Action:** Try to upload .txt or .jpg file
**Expected:** Error message "Please upload a PDF or Word document"

### Test 5: File Too Large (>2MB)
**Action:** Try to upload file larger than 2MB
**Expected:** Error message "File size must be less than 2MB"

### Test 6: Successful Upload
**Action:** Fill form correctly with valid resume
**Steps:**
1. Enter name: "John Doe"
2. Enter email: "john@example.com"
3. Select valid PDF/DOC file (< 2MB)
4. Click "Send Resume"

**Expected:**
- Button shows "Uploading..."
- After success: "Resume uploaded successfully!" (green message)
- Form resets
- Message disappears after 3 seconds

### Test 7: View Submissions
**Action:** Call GET endpoint
```bash
curl http://localhost:3000/api/application
```

**Expected Response:**
```json
[
  {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "resume": "path/to/file.pdf",
    "createdAt": "2026-04-20T..."
  }
]
```

---

## 📂 File Upload Verification

### Check Uploaded Files
```bash
# Windows PowerShell
Get-ChildItem -Path "backend/uploads"

# Windows CMD
dir backend\uploads

# Linux/Mac
ls -la backend/uploads/
```

**Expected:** Files with pattern `timestamp-randomnumber-originalname`

---

## 🔍 Debugging

### Enable Backend Logging
Backend already logs:
- Database connection status
- Upload errors (with details)
- Application retrieval errors
- Server startup status

### Check Browser Console
Frontend logs:
- Upload errors with full error details
- Form validation messages

### Common Issues & Solutions

#### Issue: "Cannot POST /api/apply"
**Cause:** Backend not running or wrong port
**Solution:** Ensure `node server.js` is running on port 3000

#### Issue: "MongoDB connection failed"
**Cause:** Wrong MONGO_URI or no internet
**Solution:** Verify `.env` file has correct MongoDB URI

#### Issue: File not uploaded but success message shown
**Cause:** File validation failed but not caught properly
**Solution:** Check browser console for actual error

#### Issue: CORS error
**Cause:** Frontend and backend on different origins
**Solution:** Backend already has `cors()` enabled - should work

---

## 📊 Database Verification

### Check MongoDB Collections
1. Go to MongoDB Atlas Dashboard
2. Navigate to your cluster
3. Look for "Application" collection
4. View documents to see uploaded applications

### View Document Structure
```javascript
{
  "_id": ObjectId("..."),
  "name": "John Doe",
  "email": "john@example.com",
  "resume": "C:/Users/ysonu/AppData/Local/.../uploads/1713607200000-123456789-resume.pdf",
  "createdAt": ISODate("2026-04-20T10:00:00.000Z")
}
```

---

## 🚀 Performance Notes

- Form validation happens on client side (instant feedback)
- File type checking happens before upload (prevents unnecessary network calls)
- File size validation on frontend (prevents large uploads)
- Backend validates everything again (defense-in-depth)
- Loading state prevents double submissions

---

## 📝 API Documentation

### POST /api/apply
**Request:**
```
Method: POST
URL: http://localhost:3000/api/apply
Content-Type: multipart/form-data

Body:
- name: string (required, 2+ chars)
- email: string (required, valid email format)
- file: file (required, PDF/DOC/DOCX, max 2MB)
```

**Success Response (201):**
```json
{
  "message": "Application submitted successfully",
  "id": "mongoDB_document_id"
}
```

**Error Responses:**
```json
// Bad Request (400)
{
  "message": "Name, email, and resume file are required"
}

// Bad Request (400)
{
  "message": "Invalid email format"
}

// Server Error (500)
{
  "message": "Error submitting application",
  "error": "detailed_error_message"
}
```

### GET /api/application
**Request:**
```
Method: GET
URL: http://localhost:3000/api/application
```

**Success Response (200):**
```json
[
  {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "resume": "path/to/file",
    "createdAt": "2026-04-20T10:00:00.000Z"
  }
]
```

---

## ✨ Features Summary

✅ Complete form with name, email, and file upload
✅ Frontend validation before submission
✅ Backend validation with detailed error messages
✅ File type filtering (PDF, DOC, DOCX)
✅ File size limits (2MB max)
✅ Email format validation
✅ Loading state during upload
✅ Success/error message display
✅ Auto-reset form after successful upload
✅ MongoDB integration
✅ Error logging and monitoring
✅ CORS enabled for cross-origin requests
✅ Unique file naming to prevent collisions
✅ Automatic uploads directory creation

