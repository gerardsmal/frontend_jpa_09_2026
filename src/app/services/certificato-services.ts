import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { SocioServices } from './socio-services';
import { tap } from 'rxjs';

@Service()
export class CertificatoServices {
    url = "http://localhost:9090/rest/certificato/";

    private readonly http = inject(HttpClient);
    private readonly socio = inject(SocioServices);
    update(body:{}){
        return this.http.put(this.url + "update", body)
                .pipe(tap(() => this.socio.list()));
        }
}
