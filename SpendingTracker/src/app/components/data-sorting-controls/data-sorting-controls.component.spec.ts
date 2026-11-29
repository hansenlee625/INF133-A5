import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataSortingControlsComponent } from './data-sorting-controls.component';

describe('DataSortingControlsComponent', () => {
  let component: DataSortingControlsComponent;
  let fixture: ComponentFixture<DataSortingControlsComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DataSortingControlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
