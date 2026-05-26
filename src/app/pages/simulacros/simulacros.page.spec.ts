import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SimulacrosPage } from './simulacros.page';

describe('SimulacrosPage', () => {
  let component: SimulacrosPage;
  let fixture: ComponentFixture<SimulacrosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SimulacrosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
