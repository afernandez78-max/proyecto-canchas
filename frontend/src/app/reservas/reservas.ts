import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reserva, ReservasService } from '../services/reservas';

@Component({
  selector: 'app-reservas',
  imports: [RouterLink],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css'
})
export class Reservas implements OnInit {
  private servicio = inject(ReservasService);

  reservas = signal<Reserva[]>([]);
  cargando = signal(false);
  error = signal('');
  estado = signal('');

  total = computed(() => this.reservas().length);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');

    this.servicio.obtenerReservas(this.estado()).subscribe({
      next: datos => {
        this.reservas.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las reservas.');
        this.cargando.set(false);
      }
    });
  }

  filtrar(estado: string): void {
    this.estado.set(estado);
    this.cargar();
  }

  eliminar(id: string): void {
    if (!confirm('¿Desea eliminar esta reserva?')) {
      return;
    }

    this.servicio.eliminarReserva(id).subscribe({
      next: () => this.cargar(),
      error: err => {
        this.error.set(
          err.error?.mensaje || 'No se pudo eliminar la reserva.'
        );
      }
    });
  }
}
