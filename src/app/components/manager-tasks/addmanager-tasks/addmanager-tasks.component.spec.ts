import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddmanagerTasksComponent } from './addmanager-tasks.component';

describe('AddmanagerTasksComponent', () => {
  let component: AddmanagerTasksComponent;
  let fixture: ComponentFixture<AddmanagerTasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddmanagerTasksComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddmanagerTasksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
