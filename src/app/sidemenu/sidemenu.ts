import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HeaderComponent } from '../components/header/header';
import { FooterComponent } from '../components/footer/footer';
import { SidemenuComponent } from '../components/sidemenu/sidemenu';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sidemenu-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    SidemenuComponent
  ],
  templateUrl: './sidemenu.html',
  styleUrl: './sidemenu.scss',
})
export class SidemenuPage implements OnInit {
  sidebarOpen: boolean = true;
  activeMenu: string = 'dashboard';
  userName: string = 'John Doe';
  isLoading: boolean = false;

  // Dashboard data
  totalStaff: number = 145;
  presentToday: number = 128;
  onLeave: number = 12;
  absent: number = 5;

  // Menu items with routes
  menuItems = [
    { id: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { id: 'staff', label: 'Staff Members', route: '/dashboard/staff' },
    { id: 'schedule', label: 'Schedule', route: '/dashboard/schedule' },
    { id: 'user-registration', label: 'User Registration', route: '/dashboard/user-registration' },
    { id: 'attendance', label: 'Attendance', route: '/dashboard/attendance' },
    { id: 'performance', label: 'Performance', route: '/dashboard/performance' },
    { id: 'settings', label: 'Settings', route: '/dashboard/settings' },
  ];

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit() {
    this.loadUserData();
    this.checkScreenSize();
  }

  loadUserData() {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      // @ts-ignore
      this.userName = currentUser.username || 'User';
    }
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  setActiveMenu(menu: string) {
    this.activeMenu = menu;
    const menuItem = this.menuItems.find(item => item.id === menu);
    if (menuItem) {
      this.router.navigate([menuItem.route]);
    }

    // Close sidebar on mobile when menu item is clicked
    if (window.innerWidth < 768) {
      this.sidebarOpen = false;
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['']);
  }

  checkScreenSize() {
    if (window.innerWidth < 768) {
      this.sidebarOpen = false;
    } else {
      this.sidebarOpen = true;
    }
  }
}
