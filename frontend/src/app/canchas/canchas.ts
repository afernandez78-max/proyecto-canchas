import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { Cancha } from '../models/Cancha';
import { CanchaTarjeta } from '../cancha-tarjeta/cancha-tarjeta';
import { Canchas as CanchasService } from '../services/canchas';

@Component({
  selector: 'app-canchas',
  imports: [CanchaTarjeta],
  templateUrl: './canchas.html',
  styleUrl: './canchas.css',
})
export class Canchas implements OnInit {
  private servicio = inject(CanchasService);

  canchas = signal<Cancha[]>([]);
  error = signal('');
  cargando = signal(false);

  totalCanchas = computed(() => this.canchas().length);

  ngOnInit(): void {
    this.cargarCanchas();
  }

  cargarCanchas(): void {
    this.cargando.set(true);
    this.error.set('');

    this.servicio.obtenerCanchas().subscribe({
      next: datos => {
        this.canchas.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las canchas.');
        this.cargando.set(false);
      }
    });
  }

  eliminarCancha(id: string): void {
    this.error.set('');
    if (!confirm('¿Desea eliminar esta cancha?')) {
  return;
  }

    this.servicio.eliminarCancha(id).subscribe({
      next: () => {
        this.cargarCanchas();
      },
      error: () => {
        this.error.set('No se pudo eliminar la cancha.');
      }
    });
  }
}