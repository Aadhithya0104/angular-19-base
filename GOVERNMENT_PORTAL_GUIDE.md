# Government Service Provider Portal - Implementation Guide

## 🎯 Project Overview

This is a comprehensive government service portal built with Angular 19 and Material Design for managing citizen complaints and document validation requests. It includes separate user and admin interfaces for handling complaints about government documents like Aadhar, Ration Card, Voter ID, Driving License, and more.

---

## 📋 Features Implemented

### 1. **User Authentication System**

#### Registration Flow (3-Step Process)
- **Step 1: User Details**
  - First Name, Last Name, Email, Mobile Number
  - Form validation
  
- **Step 2: OTP Verification**
  - OTP sent to registered mobile number
  - OTP validation with 30-second resend timer
  - Resend OTP functionality
  
- **Step 3: Password Setup**
  - Create password with confirmation
  - Password strength validation
  - Encrypted password storage

#### Login System
- **User Login Tab**: Email/Username + Password
- **Admin Login Tab**: Separate admin credentials
- Force logout handling for multi-device login
- Password recovery option

**Route**: `/register`, `/login`

---

### 2. **User Portal**

#### Dashboard
- Welcome section with user information
- Real-time statistics cards showing:
  - Total Requests
  - Applied Requests (new submissions)
  - Pending Requests (under review)
  - Completed Requests (resolved)
- Recent complaints table with quick view
- Auto-refresh functionality (configurable interval)
- Manual refresh button
- Quick action buttons

**Route**: `/dashboard`

#### Complaint/Request Management
- **Create New Complaint**:
  - Select Complaint Type:
    - Update Document Details
    - Correct Incorrect Information
    - Verify Document
    - Request Duplicate Copy
    - Check Application Status
    - File Complaint
    - Other
  
  - Select Document Type:
    - Aadhar Card
    - Ration Card
    - Voter ID
    - Driving License
    - Patta (Land Record)
    - Sitta (Tenant Registration)
    - Employment Registration
    - Birth Certificate
    - Death Certificate
    - Caste Certificate
    - Income Proof
    - Residence Proof
  
  - Enter Subject and Description
  - Form validation

- **View All Complaints**:
  - Table view with columns:
    - Complaint ID
    - Complaint Type
    - Subject
    - Status Badge (Applied/Pending/Completed)
    - Submission Date
  - Color-coded status chips
  - Click to view details
  - Delete option (only for Applied status)

- **View Complaint Details**:
  - Request Information
  - User Information
  - Timeline showing submission and updates
  - Admin Notes (if available)

**Routes**: `/complaints`, `/complaint/:id`

---

### 3. **Admin Portal**

#### Admin Dashboard
- Administrator-only interface for managing complaints
- Red-themed header to distinguish from user portal
- Logout button

#### Statistics Overview
- Total Complaints Count
- Applied Complaints (new)
- Pending Complaints (under review)
- Completed Complaints (resolved)

#### Complaint Management Interface
- **Main Complaints Table** with columns:
  - Complaint ID
  - User Name
  - Complaint Type
  - Subject
  - Status
  - Submission Date
  - Action Buttons

- **Advanced Filtering**:
  - Filter by Status (All/Applied/Pending/Completed)
  - Search by user name, email, subject, or description
  - Real-time filtering

- **Detail View Sidebar**:
  - Sticky sidebar showing selected complaint details
  - Request information
  - User contact details
  - Full description
  - Previous admin notes
  - Status update buttons

#### Complaint Resolution
- **Update Status**: Mark complaints as:
  - Pending (Under Review)
  - Completed (Resolved)
- **Add Admin Notes**: Add detailed notes when updating status
- Notes are visible to users in their complaint detail view

**Route**: `/admin/dashboard`

---

## 🔄 Workflow

### User Workflow
1. User registers with phone number
2. Verifies phone using OTP
3. Sets password
4. Logs in to dashboard
5. Creates new complaint/request
6. Tracks status in dashboard
7. Views detailed status with admin notes
8. Dashboard auto-refreshes to show updates

### Admin Workflow
1. Admin logs in with admin credentials
2. Views all pending complaints
3. Can filter by status or search
4. Selects complaint to view details
5. Adds admin notes
6. Updates status to Pending or Completed
7. Status automatically reflects in user dashboard

---

## 📁 File Structure

```
src/app/
├── models/
│   ├── complaint.ts          # Complaint interfaces
│   ├── registration.ts       # Registration/OTP interfaces
│   └── auth.ts              # Auth interfaces
├── enums/
│   └── complaint-types.ts    # Document and complaint type enums
├── services/
│   ├── complaint.service.ts  # Complaint CRUD operations
│   ├── otp.service.ts        # OTP management
│   ├── registration.service.ts # User registration
│   ├── auth.service.ts       # Authentication
│   ├── session.service.ts    # Session management
│   └── ...
├── features/
│   ├── auth/
│   │   ├── login/            # Login component (both user & admin)
│   │   └── register/         # Registration component (3-step)
│   ├── dashboard/            # User dashboard
│   ├── complaints/           # Complaint listing & creation
│   ├── complaint-detail/     # Complaint detail view
│   └── admin/
│       └── admin-dashboard/  # Admin complaint management
├── app.routes.ts             # Route configuration
└── app.config.ts             # App configuration
```

---

## 🎨 UI/UX Features

### Consistent Design
- Material Design 19 components
- Gradient headers (purple for user, red for admin)
- Color-coded status indicators:
  - **Blue (Primary)**: Applied
  - **Orange (Warn)**: Pending
  - **Teal (Accent)**: Completed
  - **Red**: Error/Rejected

### Responsive Layout
- Mobile-friendly design
- Adaptive grid layouts
- Collapsible admin detail sidebar
- Touch-friendly buttons and icons

### Loading States
- Progress bars during data loading
- Disabled buttons during operations
- Spinning refresh icon animation
- Loading indicators

---

## 🔐 Security Features

### Password Security
- AES encryption for passwords
- Password confirmation required
- Minimum 8 character requirement
- Encrypted transmission via HTTPS (when deployed)

### Session Management
- JWT token-based authentication
- Automatic token expiry handling
- Session storage in localStorage
- Force logout on multi-device login

### Data Protection
- OTP validation for new users
- Role-based access to admin portal
- Admin-only complaint status updates
- User can only see their own complaints

---

## 📊 Status Tracking System

### Status Workflow
```
Applied → Pending → Completed
```

### Status Meanings
- **Applied**: Complaint just submitted by user
- **Pending**: Admin has reviewed and is processing
- **Completed**: Issue has been resolved
- **Rejected**: Application was rejected by admin

### Real-Time Updates
- User dashboard auto-refreshes every 30 seconds
- Manual refresh available on demand
- Status changes appear immediately after admin update
- Timeline shows all status changes

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Angular 19
- npm or yarn

### Installation
```bash
cd /home/xenovex/Downloads/angular-19-base
npm install
```

### Running the Application
```bash
npm start
```

The application will be available at `http://localhost:4200`

### Building for Production
```bash
npm run build
```

---

## 🔗 Route Map

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Redirect | Redirects to login |
| `/login` | LoginComponent | User & Admin login |
| `/register` | RegisterComponent | 3-step user registration |
| `/dashboard` | DashboardComponent | User dashboard |
| `/complaints` | ComplaintsComponent | Complaint listing & creation |
| `/complaint/:id` | ComplaintDetailComponent | Complaint detail view |
| `/admin/dashboard` | AdminDashboardComponent | Admin complaint management |

---

## 📱 Supported Document Types

1. Aadhar Card
2. Ration Card
3. Voter ID
4. Driving License
5. Patta (Land Record)
6. Sitta (Tenant Registration)
7. Employment Registration
8. Birth Certificate
9. Death Certificate
10. Caste Certificate
11. Income Proof
12. Residence Proof

---

## 🛠️ Technology Stack

- **Frontend Framework**: Angular 19
- **UI Components**: Angular Material 19
- **State Management**: Angular Signals
- **HTTP Client**: Angular HttpClient
- **Styling**: SCSS
- **Authentication**: JWT
- **Encryption**: Custom Crypto Service
- **Notifications**: SweetAlert2
- **Form Management**: Reactive Forms

---

## ⚙️ Key Services

### ComplaintService
- `createComplaint(complaint)` - Submit new complaint
- `getUserComplaints(userId)` - Get user's complaints
- `getAllComplaints()` - Get all complaints (admin)
- `getComplaintById(id)` - Get specific complaint
- `updateComplaintStatus(id, status, notes)` - Update status
- `deleteComplaint(id)` - Delete complaint

### OtpService
- `sendOtp(mobileNo)` - Send OTP to mobile
- `verifyOtp(request)` - Verify OTP code
- `resendOtp(mobileNo)` - Resend OTP

### RegistrationService
- `registerUser(request)` - Register new user
- `setupPassword(request)` - Set user password
- `checkUserExists(email, mobile)` - Check duplicate

### AuthService
- `login(payload)` - User login
- `logout(payload)` - User logout
- `changePassword(data)` - Change password
- `forgotPassword(data)` - Password recovery

---

## 📧 Contact & Support

For issues, questions, or feature requests related to this government service portal implementation, please refer to the inline code documentation and component comments.

---

## 📄 License

This project is provided as-is for government service portal implementation.

---

**Last Updated**: March 17, 2026  
**Version**: 1.0.0
