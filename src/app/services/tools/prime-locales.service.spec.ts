import { TestBed } from '@angular/core/testing';

import { PrimeLocalesService } from './prime-locales.service';

describe('PrimeLocalesService', () => {
  let service: PrimeLocalesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrimeLocalesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
