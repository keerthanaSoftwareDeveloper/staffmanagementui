import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HeaderComponent } from '../components/header/header';
import { FooterComponent } from '../components/footer/footer';
import { SidemenuComponent } from '../components/sidemenu/sidemenu';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent, SidemenuComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  sidebarOpen: boolean = true;
  activeMenu: string = 'dashboard';
  userName: string = 'John Doe';

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit() {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.userName = currentUser.fullName || 'User';
    }
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  setActiveMenu(menu: string) {
    this.activeMenu = menu;

    // Handle navigation for specific menu items
    if (menu === 'user-registration') {
      this.router.navigate(['/register']);
      return;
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
}
