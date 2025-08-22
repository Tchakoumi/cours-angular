import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserProfile } from './user.service';

@Injectable({
  providedIn: 'root'
})
export class UserContextService {
  private readonly USER_KEY = 'app-user-context';
  private userSubject = new BehaviorSubject<UserProfile | null>(null);
  public user$: Observable<UserProfile | null> = this.userSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.initializeUserContext();
  }

  private initializeUserContext(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedUser = this.getUserFromStorage();
      if (savedUser) {
        this.userSubject.next(savedUser);
      }
    }
  }

  private saveUserToStorage(user: UserProfile | null): void {
    if (isPlatformBrowser(this.platformId)) {
      if (user) {
        localStorage.setItem(this.USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(this.USER_KEY);
      }
    }
  }

  private getUserFromStorage(): UserProfile | null {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const savedUser = localStorage.getItem(this.USER_KEY);
        return savedUser ? JSON.parse(savedUser) : null;
      } catch (error) {
        console.error('Erreur lors de la lecture du contexte utilisateur:', error);
        localStorage.removeItem(this.USER_KEY);
        return null;
      }
    }
    return null;
  }

  setUser(user: UserProfile): void {
    this.userSubject.next(user);
    this.saveUserToStorage(user);
  }

  getUser(): UserProfile | null {
    return this.userSubject.value;
  }

  clearUser(): void {
    this.userSubject.next(null);
    this.saveUserToStorage(null);
  }

  isUserLoaded(): boolean {
    return this.userSubject.value !== null;
  }

  updateUser(updates: Partial<UserProfile>): void {
    const currentUser = this.getUser();
    if (currentUser) {
      const updatedUser = { ...currentUser, ...updates };
      this.setUser(updatedUser);
    }
  }

  hasValidUserInStorage(): boolean {
    return this.getUserFromStorage() !== null;
  }
}