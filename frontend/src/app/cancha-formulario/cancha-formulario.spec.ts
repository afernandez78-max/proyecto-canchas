import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CanchaFormulario } from './cancha-formulario';

describe('CanchaFormulario', () => {
  let component: CanchaFormulario;
  let fixture: ComponentFixture<CanchaFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CanchaFormulario],
    }).compileComponents();

    fixture = TestBed.createComponent(CanchaFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
