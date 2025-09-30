import { TestBed } from '@angular/core/testing';

import { ServiceFunctionService } from './service.function.service';

describe('ServiceFunctionService', () => {
  let service: ServiceFunctionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceFunctionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
