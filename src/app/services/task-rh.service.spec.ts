import { TestBed } from '@angular/core/testing';

import { TaskRHService } from './task-rh.service';

describe('TaskRHService', () => {
  let service: TaskRHService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskRHService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
