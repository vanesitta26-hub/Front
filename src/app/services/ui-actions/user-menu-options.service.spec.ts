import { TestBed } from '@angular/core/testing';

import { UserMenuOptionsService } from './user-menu-options.service';

describe('UserMenuOptionsService', () => {
  let service: UserMenuOptionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserMenuOptionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
