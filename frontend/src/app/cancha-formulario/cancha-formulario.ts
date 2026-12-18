import { Component, inject, signal, input, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Canchas } from '../services/canchas';

@Component({
  selector: 'app-cancha-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  styleUrl: './cancha-formulario.css',
  templateUrl: './cancha-formulario.html'
})
export class CanchaFormulario implements OnInit {
  private fb = inject(FormBuilder);
  private servicio = inject(Canchas);
  private router = inject(Router);

  id = input<string>();
  error = signal('');
  guardando = signal(false);
  cargando = signal(false);
  modoEdicion = signal(false);
  cargaFallida = signal(false);

  formulario = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    tipo: this.fb.nonNullable.control<'futbol' | 'tenis'>(
      'futbol', Validators.required
    ),
    precio: [0, [Validators.required, Validators.min(1)]]
  });

  ngOnInit(): void {
    if (this.id()) {
      this.modoEdicion.set(true);
      this.cargando.set(true);

      this.servicio.obtenerCancha(Number(this.id())).subscribe({
        next: datos => {
          this.formulario.patchValue(datos);
          this.cargando.set(false);
        },
        error: () => {
          this.error.set('No se pudo cargar la cancha.');
          this.cargando.set(false);
          this.cargaFallida.set(true);
        }
      });
    }
  }

  guardar(): void {
    if (this.cargando() || this.guardando() || this.cargaFallida()) {
      return;
    }

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set('');

    const datos = this.formulario.getRawValue();

    const solicitud = this.modoEdicion()
      ? this.servicio.actualizarCancha({
          id: Number(this.id()),
          ...datos
        })
      : this.servicio.agregarCancha(datos);

    solicitud.subscribe({
      next: () => {
        this.router.navigate(['/canchas']);
      },
      error: () => {
        this.error.set('No se pudo guardar la cancha.');
        this.guardando.set(false);
      }
    });
  }
}
