import { Component, inject, input, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Reserva, ReservasService } from '../services/reservas';

@Component({
  selector: 'app-reserva-detalle',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './reserva-detalle.html',
  styleUrl: './reserva-detalle.css'
})
export class ReservaDetalle implements OnInit {
  private servicio = inject(ReservasService);

  id = input.required<string>();
  reserva = signal<Reserva | null>(null);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.servicio.obtenerReserva(this.id()).subscribe({
      next: datos => {
        this.reserva.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo encontrar la reserva.');
        this.cargando.set(false);
      }
    });
  }
}
