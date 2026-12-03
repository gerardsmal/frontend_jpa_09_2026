import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
    grant = signal({
        isLogged :false,
        isAdmin:false
    })
    constructor(){
        if (localStorage.getItem("isLogged") === '1')
         this.grant.update(grant => ({
            ...grant,     // copia tutte le proprieta di grant
            isLogged: true
        }));
        if (localStorage.getItem("isAdmin") === '1')
            this.grant.update(grant => ({
                ...grant,     // copia tutte le proprieta di grant
                isLogged: true,
                isAdmin: true
        }));     
    }

    setAutentificated(): void {
        localStorage.setItem("isLogged", "1");
         this.grant.update(grant => ({
            ...grant,     // copia tutte le proprieta di grant
            isLogged: true
        }));
    }

    setAdmin(): void {
        localStorage.setItem("isAdmin", "1");
         this.grant.update(grant => ({
            ...grant,     // copia tutte le proprieta di grant
            isLogged: true,
            isAdmin: true
        }));
    }

    setUser(): void {
        localStorage.setItem("isAdmin", "0");
         this.grant.update(grant => ({
            ...grant,     // copia tutte le proprieta di grant
            isLogged: true,
            isAdmin: false
        }));
    }

    resetAll(): void {
        localStorage.removeItem("isLogged");
        localStorage.removeItem("isAdmin");
          this.grant.set({
            isAdmin: false,
            isLogged: false
        });
    }
}
