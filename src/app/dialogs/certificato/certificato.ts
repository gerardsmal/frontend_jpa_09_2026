import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatSelectModule } from '@angular/material/select';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogContent, MatDialogRef } from '@angular/material/dialog';
import { CertificatoServices } from '../../services/certificato-services';

@Component({
  imports: [MatCardModule, MatButtonModule, MatLabel, MatFormFieldModule, MatSelectModule,
    FormsModule, ReactiveFormsModule, MatInputModule, MatIconModule, MatDividerModule, MatDialogContent, MatDialogClose],
  selector: 'app-certificato',
  styleUrl: './certificato.css',
  templateUrl: './certificato.html',
})
export class Certificato implements OnInit{

  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<Certificato>);
  private readonly certificatoS = inject(CertificatoServices);

  socio:any;

  certificatoForm: FormGroup = new FormGroup({
    tipo: new FormControl(null,Validators.required),
    dataCerticifato:new FormControl()
})

 constructor(){
    if (this.data){
      this.socio = this.data.socio;
      this.certificatoForm.patchValue({
        tipo:this.socio.certificato?.tipo  ,
        dataCerticifato: this.socio.certificato?.dataCerticifato
      })
    }
  }
  ngOnInit(): void {   
  }


  onSubmit(){
    this.certificatoS.update({
      tipo:this.certificatoForm.value.tipo === 'agonistico' ? true : false,
      dataCerticifato : this.certificatoForm.value.dataCerticifato,
      socioID: this.socio.id
    }).subscribe({
      next:((r:any) => {
        this.dialogRef.close();
      }),
      error:((r:any) => {
        console.log(r.error.msg);
      })
    })
  }

}
