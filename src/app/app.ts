// Update app.ts to import the Content component and RouterModule
import { Component, OnInit, inject } from '@angular/core';
import { Header } from './components/header/header';
import { ContentComponent } from './components/content/content.component';
import { Footer } from './components/footer/footer';
import { UserContextService } from './services/user-context.service';
import { UserService } from './services/user.service';
import { AuthService } from './services/auth.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, ContentComponent, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  title = 'Angular Course';

  private userContextService = inject(UserContextService);
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private themeService = inject(ThemeService);

  ngOnInit(): void {
    // Le ThemeService s'initialise automatiquement via son constructeur
    this.initializeUserContext();
  }

  private initializeUserContext(): void {
    if (this.authService.isAuthenticated()) {
      // Si l'utilisateur n'est pas encore chargé depuis localStorage, faire un appel API
      if (!this.userContextService.hasValidUserInStorage()) {
        this.userService.getProfile().subscribe({
          next: (user) => {
            this.userContextService.setUser(user);
          },
          error: (error) => {
            console.error('Erreur lors du chargement du profil utilisateur:', error);
            this.authService.logout();
            this.userContextService.clearUser();
          }
        });
      }
      // Si l'utilisateur est déjà chargé depuis localStorage, il est déjà disponible
      // grâce à l'initialisation automatique du UserContextService
    } else {
      // Si pas authentifié, s'assurer que le contexte est vide
      this.userContextService.clearUser();
    }
  }
}