import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Canchas } from '../services/canchas';

@Component({
  selector: 'app-cancha-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  styleUrl: './cancha-formulario.css',
  templateUrl: './cancha-formulario.html'
})
export class CanchaFormulario {
  private fb = inject(FormBuilder);
  private servicio = inject(Canchas);
  private router = inject(Router);

  error = signal('');
  guardando = signal(false);

  formulario = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    tipo: this.fb.nonNullable.control<'futbol' | 'tenis'>(
      'futbol', Validators.required
    ),
    precio: [0, [Validators.required, Validators.min(1)]]
  });

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set('');

    this.servicio.agregarCancha(this.formulario.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/canchas']);
      },
      error: () => {
        this.error.set('No se pudo registrar la cancha.');
        this.guardando.set(false);
      }
    });
  }
}
