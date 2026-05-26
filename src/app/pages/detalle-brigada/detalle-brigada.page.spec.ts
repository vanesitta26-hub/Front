import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalleBrigadaPage } from './detalle-brigada.page';

describe('DetalleBrigadaPage', () => {
  let component: DetalleBrigadaPage;
  let fixture: ComponentFixture<DetalleBrigadaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleBrigadaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
