import { TestBed } from '@angular/core/testing';

import { MsevService } from './msev.service';

describe('MsevService', () => {
  let service: MsevService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MsevService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
