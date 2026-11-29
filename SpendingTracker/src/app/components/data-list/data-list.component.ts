import { Component, Input, output } from '@angular/core';
import { IonButton } from '@ionic/angular';
import { DatePipe } from '@angular/common';
import { DisplayRecord } from '../../data/display-record';

@Component({
  selector: 'app-data-list',
  templateUrl: './data-list.component.html',
  styleUrls: ['./data-list.component.scss'],
  imports: [DatePipe, IonButton],
})
export class DataListComponent{
  @Input() records: DisplayRecord[] = [];

  deleteRequest = output<DisplayRecord>();
}
