import { Component, OnInit, Input, output } from '@angular/core';
import { IonButton, IonSelect, IonSelectOption } from '@ionic/angular';
import { DataFilter, SortOrder, YearFilter, MonthFilter } from '../../data/display-record';

@Component({
  selector: 'app-data-sorting-controls',
  templateUrl: './data-sorting-controls.component.html',
  styleUrls: ['./data-sorting-controls.component.scss'],
  imports: [IonButton, IonSelect, IonSelectOption],
})
export class DataSortingControlsComponent implements OnInit {
  @Input() dataFilter:DataFilter = "all";
  @Input() sortOrder:SortOrder = "latest";
  @Input() selectedYear: YearFilter = "all";
  @Input() selectedMonth: MonthFilter = "all";
  @Input() years: number[] = [];
  @Input() months: number[] = [];

  readonly filterChange = output<DataFilter>();
  readonly sortChange = output<SortOrder>();
  readonly yearChange = output<YearFilter>();
  readonly monthChange = output<MonthFilter>();

  constructor() {}

  ngOnInit() {}
}
