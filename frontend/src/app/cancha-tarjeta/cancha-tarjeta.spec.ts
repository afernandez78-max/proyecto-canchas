import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CanchaTarjeta } from './cancha-tarjeta';

describe('CanchaTarjeta', () => {
  let component: CanchaTarjeta;
  let fixture: ComponentFixture<CanchaTarjeta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CanchaTarjeta],
    }).compileComponents();

    fixture = TestBed.createComponent(CanchaTarjeta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
