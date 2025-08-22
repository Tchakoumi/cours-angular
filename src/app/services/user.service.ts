import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { API_ENDPOINTS } from "../config/api.config";
import { Observable, tap } from "rxjs";
import { UserContextService } from "./user-context.service";

export interface UserProfile {
    id?: string;
    name?: string;
    email?: string;
    password?: string;
}

export interface UpdateUserPayload {
    name?: string;
    email?: string;
    password?: string;
}

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private userContextService = inject(UserContextService);

    constructor(private http: HttpClient) {}

    getProfile(): Observable<UserProfile> {
        return this.http.get<UserProfile>(API_ENDPOINTS.user.profile);
    }

    updateProfile(payload: UpdateUserPayload): Observable<UserProfile> {
        return this.http.put<UserProfile>(API_ENDPOINTS.user.profile, payload)
            .pipe(tap((updatedUser) => {
                this.userContextService.setUser(updatedUser);
            }));
    }

    deleteProfile() {
        return this.http.delete<UserProfile>(API_ENDPOINTS.user.profile)
    }
}