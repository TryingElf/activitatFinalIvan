import { TestBed } from '@angular/core/testing';

import { ResidusService } from './residus-service';

describe('ResidusService', () => {
  let service: ResidusService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResidusService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
