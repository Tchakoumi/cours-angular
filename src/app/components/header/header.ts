import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserContextService } from '../../services/user-context.service';
import { ThemeService } from '../../services/theme.service';
import { UserProfile } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header implements OnInit, OnDestroy {
  currentUser: UserProfile | null = null;
  isDarkMode = false;
  private userSubscription?: Subscription;
  private themeSubscription?: Subscription;
  private userContextService = inject(UserContextService);
  private themeService = inject(ThemeService);

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.userSubscription = this.userContextService.user$.subscribe(user => {
      this.currentUser = user;
    });

    this.themeSubscription = this.themeService.theme$.subscribe(theme => {
      this.isDarkMode = theme === 'dark';
    });
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
    if (this.themeSubscription) {
      this.themeSubscription.unsubscribe();
    }
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  get userDisplayName(): string {
    return this.currentUser?.name || 'Utilisateur';
  }

  get userInitials(): string {
    if (this.currentUser?.name) {
      const names = this.currentUser.name.split(' ');
      return names.map(name => name.charAt(0).toUpperCase()).join('');
    }
    return 'U';
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
