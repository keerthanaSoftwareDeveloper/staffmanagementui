# Staff Manager Sidemenu Page Documentation

## Overview
The Sidemenu Page is a comprehensive dashboard component that provides a complete staff management interface with a responsive sidebar navigation system. It integrates with Angular routing and includes real-time statistics, multiple content sections, and responsive design.

## File Structure
```
src/app/sidemenu/
├── sidemenu.ts       # Component logic and state management
├── sidemenu.html     # Template with dashboard layout
├── sidemenu.scss     # Styling with responsive design
└── SIDEMENU_PAGE.md  # This documentation file
```

## Features

### 1. **Header Component**
- Displays user name
- Toggle sidebar button for mobile devices
- User profile and logout functionality

### 2. **Sidebar Navigation**
- Responsive side navigation menu
- Menu items for different sections:
  - Dashboard (Overview)
  - Staff Members
  - Schedule Management
  - User Registration
  - Attendance Reports
  - Performance Analysis
  - Settings

### 3. **Dashboard Statistics**
Four main stat cards displaying:
- **Total Staff**: All active employees (145)
- **Present Today**: Staff present with attendance percentage (128)
- **On Leave**: Approved leave count (12)
- **Absent**: No check-in count (5)

### 4. **Dynamic Content Areas**
Each menu item has its own content section:
- Dashboard Overview with feature cards
- Staff Members management area
- Schedule calendar placeholder
- User Registration form area
- Attendance reports section
- Performance analysis charts area
- Settings configuration area

### 5. **Responsive Design**
- Mobile-optimized (max-width: 480px)
- Tablet-optimized (max-width: 768px)
- Desktop layout
- Toggle sidebar on mobile
- Adjustable padding and font sizes

### 6. **Dark Mode Support**
- Full dark mode styling
- Prefers-color-scheme media query support
- Consistent color palette for dark theme

## Component Structure

### TypeScript (sidemenu.ts)

#### Properties
```typescript
sidebarOpen: boolean          // Controls sidebar visibility
activeMenu: string            // Current active menu item
userName: string              // Logged-in user's name
isLoading: boolean           // Loading state
totalStaff: number           // Total staff count
presentToday: number         // Staff present count
onLeave: number              // Staff on leave count
absent: number               // Absent staff count
menuItems: Array             // Array of menu items with routes
```

#### Methods
- `ngOnInit()`: Initialize component on load
- `loadUserData()`: Fetch current user data from AuthService
- `toggleSidebar()`: Toggle sidebar visibility
- `setActiveMenu(menu)`: Set active menu and navigate
- `logout()`: Log out user and redirect to login
- `checkScreenSize()`: Adjust sidebar visibility based on screen size

### HTML (sidemenu.html)

#### Main Structure
```html
<div class="dashboard-container">
  <app-header>              <!-- Header with user info -->
  <div class="dashboard-wrapper">
    <app-sidemenu>          <!-- Sidebar navigation -->
    <main class="dashboard-content">
      <breadcrumb>          <!-- Navigation breadcrumb -->
      <welcome-section>     <!-- Welcome message -->
      <stats-grid>          <!-- 4 stat cards -->
      <main-sections>       <!-- Dynamic content areas -->
    </main>
  </div>
  <app-footer>              <!-- Footer component -->
</div>
```

### Styling (sidemenu.scss)

#### Key Classes
- `.dashboard-container`: Main flex container
- `.dashboard-wrapper`: Wrapper for sidebar and content
- `.dashboard-content`: Main content area
- `.stats-grid`: Grid layout for stat cards
- `.stat-card`: Individual stat card styling
- `.section`: Content section styling
- `.feature-grid`: Feature items layout

#### Responsive Breakpoints
- **Desktop**: Full layout (max-width: 1200px)
- **Tablet**: 768px max-width with 2-column stat grid
- **Mobile**: 480px max-width with full-width layout

#### Color Variables
- Primary: #667eea
- Success: #10b981
- Warning: #f59e0b
- Danger: #ef4444
- Text Primary: #1f2937
- Text Secondary: #6b7280

## Usage

### Route Configuration
Add to `app.routes.ts`:
```typescript
import { SidemenuPage } from './sidemenu/sidemenu';

export const routes: Routes = [
  { path: 'sidemenu', component: SidemenuPage },
  // ... other routes
];
```

### Navigation
```typescript
// In any component
constructor(private router: Router) {}

navigateToSidemenu() {
  this.router.navigate(['/sidemenu']);
}
```

### After Login
Update login component to redirect to sidemenu:
```typescript
// In login.ts
this.router.navigate(['/sidemenu']);
```

## Integration Points

### 1. AuthService Integration
- Fetches current user data on component load
- Provides logout functionality
- Manages user authentication state

### 2. Router Integration
- Navigates between different menu items
- Implements lazy loading for routes
- Manages breadcrumb navigation

### 3. Header/Footer Components
- Reusable header with user information
- Footer with copyright information

### 4. Sidemenu Component
- Displays navigation items
- Handles menu item selection
- Responsive sidebar toggling

## Data Flow

```
1. Component Initialize (ngOnInit)
   ↓
2. Load User Data from AuthService
   ↓
3. Check Screen Size for Responsive Layout
   ↓
4. Display Dashboard with Stats & Content
   ↓
5. User Clicks Menu Item
   ↓
6. Navigate to Corresponding Route
   ↓
7. Update Active Menu & Display Content
```

## Customization

### Adding New Menu Items
```typescript
menuItems = [
  // Existing items...
  { id: 'new-item', label: 'New Item', route: '/dashboard/new-item' }
];
```

### Adding New Content Sections
```html
<section *ngIf="activeMenu === 'new-item'" class="section">
  <h2>New Item Section</h2>
  <div class="section-content">
    <!-- Your content here -->
  </div>
</section>
```

### Updating Stats
```typescript
// In your component
this.totalStaff = 200;
this.presentToday = 180;
// etc.
```

## Performance Optimizations

1. **OnPush Change Detection**: Can be added for better performance
2. **Lazy Loading**: Routes use lazy loading where applicable
3. **Responsive Images**: SVG icons for scalability
4. **CSS Animations**: Smooth transitions for better UX

## Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- ARIA labels (can be enhanced)
- Keyboard navigation support
- High contrast text colors

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full responsive support

## Future Enhancements

1. Add real data from backend API
2. Implement pagination for staff list
3. Add filtering and search functionality
4. Real-time attendance updates
5. Export reports functionality
6. User profile customization
7. Settings persistence
8. Notification system

## Testing

### Unit Tests Needed
- Component initialization
- Menu item navigation
- User data loading
- Responsive behavior
- Logout functionality

### E2E Tests Needed
- Complete user flow from login to dashboard
- Navigation between menu items
- Mobile responsive testing
- Dark mode rendering

## Support

For issues or questions, please refer to the main project documentation or contact the development team.

