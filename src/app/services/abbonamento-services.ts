import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { SocioServices } from './socio-services';
import { tap } from 'rxjs';

@Service()
export class AbbonamentoServices {
    url = "http://localhost:9090/rest/abbonamento/";

    private readonly http = inject(HttpClient);
    private readonly socio = inject(SocioServices);

    create(body : {}){
        return this.http.post(this.url + "create", body)
                .pipe(tap(() => this.socio.list()));        
    }
    createAbbonamentoAttivita(body:{}){
        return this.http.post(this.url + "createAbbonamentoAttivita", body)
                .pipe(tap(() => this.socio.list()));    
    }



    }



    


