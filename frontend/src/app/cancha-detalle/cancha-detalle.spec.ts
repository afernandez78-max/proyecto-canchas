import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CanchaDetalle } from './cancha-detalle';

describe('CanchaDetalle', () => {
  let component: CanchaDetalle;
  let fixture: ComponentFixture<CanchaDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CanchaDetalle],
    }).compileComponents();

    fixture = TestBed.createComponent(CanchaDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
