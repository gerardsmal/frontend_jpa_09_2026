import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogContent, MatDialogRef } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AttivitaServices } from '../../services/attivita-services';
import { AbbonamentoServices } from '../../services/abbonamento-services';

@Component({
  imports: [MatCardModule, MatButtonModule, MatLabel, MatFormFieldModule, MatSelectModule,
    FormsModule, ReactiveFormsModule, MatInputModule, MatIconModule, MatDividerModule, MatDialogContent, 
    MatDialogClose],

  selector: 'app-abbonamento-attivita',
  styleUrl: './abbonamento-attivita.css',
  templateUrl: './abbonamento-attivita.html',
})
export class AbbonamentoAttivita  implements OnInit{
  
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<AbbonamentoAttivita>);
  private readonly attS = inject(AttivitaServices);
  private readonly abbS = inject(AbbonamentoServices);

  socioId:number;
  abbonamento:any;
  attivitaList = signal<any>(null);
  constructor(){
    if (this.data){
      this.socioId = this.data.socioId;
      this.abbonamento = this.data.abbonamento;
      console.log(this.abbonamento);
    }
  }
  
  ngOnInit(): void {
    this.listAttivitaDisponibile(this.abbonamento.id);
  }

  onSubmit(form:NgForm){
    console.log(form.value.attivita);
    this.abbS.createAbbonamentoAttivita({
      id:this.abbonamento.id,
      socioID:this.socioId,
      attivitaID:form.value.attivita
    }).subscribe({
      next:((r:any) => {
        this.listAttivitaDisponibile(this.abbonamento.id)
      })
    })
  }
  private listAttivitaDisponibile(id:number){
    this.attS.listAttivitaDisponibile(this.abbonamento.id)
      .subscribe({
        next:((r:any) => {
          this.attivitaList.set(r)
        }),
        error:((r:any) => {
          console.log(r.error.msg)
        })
      })
  }
}
