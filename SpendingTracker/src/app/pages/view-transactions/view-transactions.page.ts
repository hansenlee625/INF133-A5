import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonAlert } from '@ionic/angular';
import { DataSortingControlsComponent } from '../../components/data-sorting-controls/data-sorting-controls.component';
import { DataListComponent } from '../../components/data-list/data-list.component';
import { ThemeSwitchComponent } from '../../components/theme-switch/theme-switch.component';
import { ExportBtnComponent } from '../../components/export-btn/export-btn.component';
import { BottomNavComponent } from '../../components/bottom-nav/bottom-nav.component';
import { Transactions } from '../../services/transaction';
import { DisplayRecord, DataFilter, SortOrder, YearFilter, MonthFilter } from '../../data/display-record';

@Component({
  selector: 'app-view-transactions',
  templateUrl: './view-transactions.page.html',
  styleUrls: ['./view-transactions.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonAlert, CommonModule, FormsModule, ThemeSwitchComponent, ExportBtnComponent, DataSortingControlsComponent, DataListComponent ,BottomNavComponent],
})
export class ViewTransactionsPage{
  constructor(public transactions: Transactions){}

  dataFilter = signal<DataFilter>("all");
  sortOrder = signal<SortOrder>("latest");
  selectedYear = signal<YearFilter>("all");
  selectedMonth = signal<MonthFilter>("all");

  pendingDelete: DisplayRecord | null = null;
  deleteError = "";
  deleting = signal(false);

  records = computed<DisplayRecord[]>(() =>{
    const records = this.transactions.records();
    
    const spendingRecords: DisplayRecord[] = records.spending.map(record => ({
      id: record.id,
      category: "spending",
      date: record.transactionDate,
      amount: record.transactionAmount,
      location: record.transactionLocation,
      beneficiary: record.beneficiary,
      note: record.selfNote
    }));

    const earningRecords: DisplayRecord[] = records.earning.map(record => ({
      id: record.id,
      category: "earning",
      date: record.transactionDate,
      amount: record.transactionAmount,
      source: record.earningSource,
      note: record.selfNote
    }));
    
    return spendingRecords.concat(earningRecords);
  });
  
  //Available years and months options come from the records
  years = computed(() => Array.from(new Set(this.records()
   .map(record => record.date.getFullYear())))
   .sort((a, b) => b - a));
  months = computed(() => {
    const year = this.selectedYear();
    return Array.from(new Set(this.records()
     .filter(record => year === "all" || record.date.getFullYear() === year)
     .map(record => record.date.getMonth() + 1)))
     .sort((a, b) => a - b);
  });

  displayedData = computed(() => {
    const category = this.dataFilter();
    const year = this.selectedYear();
    const month = this.selectedMonth();
    const order = this.sortOrder();

    return this.records().filter(record =>
      (category === "all" || record.category === category) &&
      (year === "all" || record.date.getFullYear() === year) &&
      (month === "all" || record.date.getMonth() + 1 === month))
      .sort((a, b) => {
        const difference = a.date.getTime() - b.date.getTime();
        return order === "earliest" ? difference : -difference;
      });
  });

  changeYear(year:YearFilter):void{
    this.selectedYear.set(year);
    this.selectedMonth.set("all");
  }

  requestDelete(record: DisplayRecord):void{
    if(this.deleting()) return;
    this.deleteError = "";
    this.pendingDelete = record;
  }

  deleteButtons = [{text: "Cancel", role: "cancel"}, {text: "Delete",role: "destructive", handler: () => {
    void this.confirmDelete();
  }}];

  private async confirmDelete():Promise<void>{
    const record = this.pendingDelete;
    if (!record || this.deleting()) return;

    this.deleting.set(true);
    this.deleteError = "";
    try{
      if(record.category === "spending"){
        await this.transactions.deleteSpending(record.id);
      }
      else{
        await this.transactions.deleteEarning(record.id);
      }
      this.resetUnavailableDateFilters();
    }
    catch(error){
      this.deleteError = error instanceof Error ? error.message : "Could not delete this transaction.";
    }
    finally{
      this.deleting.set(false);
    }
  }

  private resetUnavailableDateFilters():void{
    const year = this.selectedYear();
    if(year !== "all" && !this.years().includes(year)){
      this.selectedYear.set("all");
    }
    
    const month = this.selectedMonth();
    if(month !== "all" && !this.months().includes(month)){
      this.selectedMonth.set("all");
    }
  }
}
