import { TestBed } from '@angular/core/testing';

import { IDSEVService } from './idsev.service';

describe('IDSEVService', () => {
  let service: IDSEVService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IDSEVService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
