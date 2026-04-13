# Staff Management UI - Setup Guide

## ✅ What Has Been Implemented

### 1. **Responsive Login/Register/Forget Password Pages**
   - Modern, clean design with gradient styling
   - Fully responsive (Desktop, Tablet, Mobile)
   - Form validation
   - Password visibility toggle
   - Navigation between pages
   - Dark mode support

### 2. **Dashboard with Components**
   - **Header Component**: Logo, search bar, notifications, user dropdown menu
   - **Sidebar Component**: Navigation menu with multiple sections (Main, Reports, Settings)
   - **Footer Component**: Copyright and quick links
   - **Main Content Area**: Dashboard stats and breadcrumb navigation

### 3. **Authentication System**
   - **AuthService**: Handles login, register, reset password, logout
   - **AuthGuard**: Protects dashboard route - only authenticated users can access
   - Token-based authentication with localStorage
   - User information management

### 4. **Backend Integration**
   - HTTP client for API communication
   - Proper error handling
   - Loading states
   - Success/error messages

---

## 📁 File Structure

```
src/app/
├── components/
│   ├── header/
│   │   ├── header.ts
│   │   ├── header.html
│   │   └── header.scss
│   ├── footer/
│   │   ├── footer.ts
│   │   ├── footer.html
│   │   └── footer.scss
│   └── sidemenu/
│       ├── sidemenu.ts
│       ├── sidemenu.html
│       └── sidemenu.scss
├── guards/
│   └── auth.guard.ts
├── services/
│   └── auth.service.ts
├── login/
├── staffregister/
├── forgetpassword/
├── dashboard/
└── app.routes.ts
```

---

## 🔐 Authentication Flow

### Login Flow:
1. User enters email and password
2. Calls `AuthService.login()`
3. Service sends POST request to backend: `http://localhost:3000/api/auth/login`
4. On success: Stores token and user info in localStorage
5. Navigates to dashboard
6. AuthGuard validates token on dashboard access

### Register Flow:
1. User fills registration form
2. Calls `AuthService.register()`
3. Service sends POST request to backend: `http://localhost:3000/api/auth/register`
4. On success: Stores token and redirects to dashboard

### Logout:
1. Clears localStorage
2. Removes token
3. Redirects to login page

---

## 🌐 Backend API Endpoints

The app expects these endpoints on your backend:

### Authentication Endpoints:
```
POST /api/auth/login
Body: { email, password }
Response: { user: { id, email, fullName }, token }

POST /api/auth/register
Body: { fullName, email, password }
Response: { user: { id, email, fullName }, token }

POST /api/auth/reset-password
Body: { email }
Response: { message, success }
```

---

## ⚙️ Configuration

### Update Backend URL:
In `src/app/services/auth.service.ts`, change:
```typescript
private apiUrl = 'http://localhost:3000/api'; // Change this to your backend URL
```

### Example with HttpClientModule:

In your main application file, make sure to provide HttpClient:

```typescript
import { HttpClientModule } from '@angular/common/http';

// In your app configuration or providers array:
providers: [
  provideHttpClient()
  // or
  HttpClientModule
]
```

---

## 🚀 Running the Application

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Backend Server** (make sure it's running on port 3000):
   ```bash
   npm run start:backend
   # or your backend command
   ```

3. **Start Angular Development Server**:
   ```bash
   npm start
   ```

4. **Access the App**:
   Open `http://localhost:4200` in your browser

---

## 📝 Features

### ✅ Complete:
- [x] Login page with validation
- [x] Register page with terms acceptance
- [x] Forget password page
- [x] Dashboard with header, sidebar, footer
- [x] AuthGuard protection
- [x] AuthService for API calls
- [x] Local storage for tokens
- [x] Responsive design
- [x] Dark mode support
- [x] Error handling
- [x] Loading states
- [x] User dropdown menu
- [x] Logout functionality

### 📋 To Be Implemented (Optional):
- [ ] Real-time notifications
- [ ] Profile page
- [ ] Settings page
- [ ] Staff management page
- [ ] Attendance tracking
- [ ] Performance reports
- [ ] Email notifications
- [ ] Two-factor authentication

---

## 🛡️ Security Notes

1. **Token Storage**: Tokens are stored in localStorage. For production, consider using HttpOnly cookies.
2. **HTTPS**: Always use HTTPS in production.
3. **Password Reset**: Implement email verification in your backend.
4. **CORS**: Configure CORS on your backend to allow requests from your frontend domain.
5. **Token Expiration**: Implement token refresh mechanism for long sessions.

---

## 🐛 Troubleshooting

### Issue: "Module not found" errors
**Solution**: Make sure all imports are correct. Check file paths.

### Issue: AuthGuard not working
**Solution**: Ensure AuthGuard is properly provided in your app configuration or module.

### Issue: 401 Unauthorized errors
**Solution**: Check that token is being sent correctly in headers and backend validation logic.

### Issue: CORS errors
**Solution**: Configure CORS on your backend to allow requests from http://localhost:4200

---

## 📚 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Angular Router](https://angular.io/guide/router)
- [Angular HTTP Client](https://angular.io/guide/http)
- [RxJS](https://rxjs.dev/)

---

## 🎨 Customization

### Colors:
Edit the SCSS variables in component files:
```scss
$primary-color: #667eea;
$primary-dark: #764ba2;
```

### Breakpoints:
```scss
@media (max-width: 1024px) { } // Tablets
@media (max-width: 768px) { }  // Small tablets
@media (max-width: 480px) { }  // Mobile phones
```

---

**Version**: 1.0.0
**Last Updated**: April 10, 2026

