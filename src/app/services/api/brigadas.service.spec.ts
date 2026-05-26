import { TestBed } from '@angular/core/testing';

import { BrigadasService } from './brigadas.service';

describe('BrigadasService', () => {
  let service: BrigadasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BrigadasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
