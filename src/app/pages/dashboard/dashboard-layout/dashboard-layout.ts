
import { Component, signal } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-dashboard-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css'
})
export class DashboardLayout {

  // Estado del menú en escritorio
  sidebarCollapsed = signal(false);

  // Estado del menú en móvil
  mobileSidebarOpen = signal(false);

  toggleSidebar(): void {
    if (window.matchMedia('(max-width: 700px)').matches) {
      this.mobileSidebarOpen.update(value => !value);
    } else {
      this.sidebarCollapsed.update(value => !value);
    }
  }

  closeMobileSidebar(): void {
    this.mobileSidebarOpen.set(false);
  }

  user_email_signal = signal(window.localStorage.getItem('userEmail') || '');
  user_id_signal    = signal(window.localStorage.getItem('userId') || '');

  openLoginPage(){
    window.location.href = '/';
  }
}
