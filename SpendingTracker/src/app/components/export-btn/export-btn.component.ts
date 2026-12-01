import { Component, Input, signal } from '@angular/core';
import { IonButton } from '@ionic/angular';
import { TransactionRecords } from '../../services/transaction-storage';

@Component({
  selector: 'app-export-btn',
  templateUrl: './export-btn.component.html',
  styleUrls: ['./export-btn.component.scss'],
  imports: [IonButton],
})
export class ExportBtnComponent{
  @Input({required: true}) records!: TransactionRecords;
  @Input() disabled = false;

  error = signal<string|null>(null);

  exportJson():void{
    this.error.set(null);
    try{
      const data = {
        spending: this.records.spending.map(record => ({
          id: record.id,
          date: record.transactionDate.toISOString(),
          amount: record.transactionAmount.toString(),
          location: record.transactionLocation,
          beneficiary: record.beneficiary,
          note: record.selfNote
        })),
        earning: this.records.earning.map(record => ({
          id: record.id,
          date: record.transactionDate.toISOString(),
          amount: record.transactionAmount.toString(),
          source: record.earningSource,
          note: record.selfNote
        }))
      };

      //JSON export boilerplate
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], {type: "application/json"});
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "All_Transactions_SpendingTracker.json";
      document.body.appendChild(link);
      link.click();
      link.remove();

      //Give the browser time to start the download before cleanup.
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    catch(error){
      this.error.set(error instanceof Error ? error.message : "Could not export transactions.");
    }
  }
}
