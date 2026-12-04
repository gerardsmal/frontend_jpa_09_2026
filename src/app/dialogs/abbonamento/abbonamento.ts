import { Component, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogContent, MatDialogRef } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AbbonamentoServices } from '../../services/abbonamento-services';
import { CommonModule } from '@angular/common';
import { SocioServices } from '../../services/socio-services';
import { UtilitiesServices } from '../../services/utilities-services';
import { AbbonamentoAttivita } from '../abbonamento-attivita/abbonamento-attivita';

@Component({
  imports: [MatCardModule, MatButtonModule,  MatFormFieldModule, MatSelectModule,
    FormsModule, ReactiveFormsModule, MatInputModule, MatIconModule, MatDividerModule,
    MatDialogContent, MatDialogClose, CommonModule],
 
  selector: 'app-abbonamento',
  styleUrl: './abbonamento.css',
  templateUrl: './abbonamento.html',
})
export class Abbonamento {

  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<Abbonamento>);
  private readonly abbonamentpS = inject(AbbonamentoServices);
  private readonly socioS = inject(SocioServices);
  private readonly util = inject(UtilitiesServices);

  socio = signal<any>(null);

   constructor(){
    if (this.data){
      this.socio.set(this.data.socio);
    }
  }
  newAbbonamento(){
    this.abbonamentpS.create({
      dataAbbonamento: new Date(),
      durataAbbonamento:6,
      socioID:this.socio().id
    }) .subscribe({
        next:((r:any) => {
          this.getSocio()
        }), 
        error:((r:any) => {
          console.log(r.error.msg);         
        })
    })
  }
  nuovaAttivita(abb:any){
   let dialogRef = this.util.openDialog(AbbonamentoAttivita,
      {
        socioId:this.socio().id,
        abbonamento:abb
      },{
        width: '600px',
        maxWidth: '90vw',
        height: 'auto',
        maxHeight: '100vw'
      }
    )
    dialogRef.afterClosed().subscribe(
      r => this.getSocio()
    )
  }
  
  private getSocio(){
    this.socioS.getById(this.socio().id)
      .subscribe({
        next:((r:any) => {
          this.socio.set(r);
        }), 
        error:((r:any) => {
          console.log(r.error.msg);         
        })
      })
  }
}
