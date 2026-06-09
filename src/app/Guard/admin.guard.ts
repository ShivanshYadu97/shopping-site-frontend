import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, catchError, of } from 'rxjs';
import { BASE_API_URL } from '../config/api';

export const adminGuard: CanActivateFn = () => {
    const http = inject(HttpClient);
    const router = inject(Router);

    const jwt = localStorage.getItem('jwt');

    if (!jwt) {                   //checked ki jwt token mila yah nahi user se
        router.navigate(['/']);     //will send to home page agar nahi mila jwt
        return of(false);
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${jwt}`);

    return http.get<any>(`${BASE_API_URL}/api/users/profile`, { headers }).pipe(    //backend call
        map((user) => {
            if (user?.role === 'ROLE_ADMIN') {
                return true;
            }
            router.navigate(['/']);            
            return false;
        }),
        catchError(() => {
            router.navigate(['/']);
            return of(false);
        })
    );
};