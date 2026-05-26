import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrigadasPage } from './brigada.page';

describe('BrigadasPage', () => {
  let component: BrigadasPage;
  let fixture: ComponentFixture<BrigadasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BrigadasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
