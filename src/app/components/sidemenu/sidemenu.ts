import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidemenu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidemenu.html',
  styleUrl: './sidemenu.scss',
})
export class SidemenuComponent {
  @Output() menuItemClicked = new EventEmitter<string>();
  @Input() sidebarOpen: boolean = false;
  @Input() activeMenu: string = 'dashboard';

  setActiveMenu(menu: string) {
    this.activeMenu = menu;
    this.menuItemClicked.emit(menu);
  }
}

