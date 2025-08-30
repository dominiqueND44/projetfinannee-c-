import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddManagerEmployeesComponent } from './add-manager-employees.component';

describe('AddManagerEmployeesComponent', () => {
  let component: AddManagerEmployeesComponent;
  let fixture: ComponentFixture<AddManagerEmployeesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddManagerEmployeesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddManagerEmployeesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
