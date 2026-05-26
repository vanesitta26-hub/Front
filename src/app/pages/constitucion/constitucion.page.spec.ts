import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConstitucionPage } from './constitucion.page';

describe('ConstitucionPage', () => {
  let component: ConstitucionPage;
  let fixture: ComponentFixture<ConstitucionPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ConstitucionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
