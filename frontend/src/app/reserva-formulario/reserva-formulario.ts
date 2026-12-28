import { Component, inject, signal, input, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ReservasService, ClienteReserva } from '../services/reservas';
import { Canchas } from '../services/canchas';
import { Cancha } from '../models/Cancha';

@Component({
  selector: 'app-reserva-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reserva-formulario.html',
  styleUrl: './reserva-formulario.css'
})
export class ReservaFormulario implements OnInit {
  private fb = inject(FormBuilder);
  private servicio = inject(ReservasService);
  private servicioCanchas = inject(Canchas);
  private router = inject(Router);

  id = input<string>();

  clientes = signal<ClienteReserva[]>([]);
  canchas = signal<Cancha[]>([]);
  cargando = signal(true);
  guardando = signal(false);
  cargaFallida = signal(false);
  error = signal('');

  formulario = this.fb.nonNullable.group({
    clienteId: ['', Validators.required],
    canchaId: ['', Validators.required],
    fecha: ['', Validators.required],
    hora: ['', Validators.required],
    estado: ['pendiente', Validators.required]
  });

  ngOnInit(): void {
    forkJoin({
      clientes: this.servicio.obtenerClientes(),
      canchas: this.servicioCanchas.obtenerCanchas()
    }).subscribe({
      next: datos => {
        this.clientes.set(datos.clientes);
        this.canchas.set(datos.canchas);

        if (this.id()) {
          this.cargarReserva(this.id()!);
        } else {
          this.cargando.set(false);
        }
      },
      error: () => {
        this.error.set('No se pudieron cargar los datos.');
        this.cargaFallida.set(true);
        this.cargando.set(false);
      }
    });
  }

  cargarReserva(id: string): void {
    this.servicio.obtenerReserva(id).subscribe({
      next: reserva => {
        this.formulario.patchValue({
          clienteId: reserva.clienteId._id,
          canchaId: reserva.canchaId._id,
          fecha: reserva.fecha,
          hora: reserva.hora,
          estado: reserva.estado
        });

        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar la reserva.');
        this.cargaFallida.set(true);
        this.cargando.set(false);
      }
    });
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

    const solicitud = this.id()
      ? this.servicio.actualizarReserva(this.id()!, datos)
      : this.servicio.agregarReserva(datos);

    solicitud.subscribe({
      next: () => this.router.navigate(['/reservas']),
      error: err => {
        this.error.set(
          err.error?.mensaje || 'No se pudo guardar la reserva.'
        );
        this.guardando.set(false);
      }
    });
  }
}
