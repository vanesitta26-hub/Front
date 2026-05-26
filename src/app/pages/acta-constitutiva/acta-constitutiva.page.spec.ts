import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActaConstitutivaPage } from './acta-constitutiva.page';

describe('ActaConstitutivaPage', () => {
  let component: ActaConstitutivaPage;
  let fixture: ComponentFixture<ActaConstitutivaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ActaConstitutivaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
