import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { ReservasService } from '../services/reservas';

@Component({
  selector: 'app-estadisticas',
  templateUrl: './estadisticas.html',
  styleUrl: './estadisticas.css'
})
export class Estadisticas implements OnInit {
  private servicio = inject(ReservasService);

  resumen = signal<{ _id: string; total: number }[]>([]);
  cargando = signal(true);
  error = signal('');

  total = computed(() =>
    this.resumen().reduce((suma, item) => suma + item.total, 0)
  );

  ngOnInit(): void {
    this.servicio.obtenerEstadisticas().subscribe({
      next: datos => {
        this.resumen.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las estadisticas.');
        this.cargando.set(false);
      }
    });
  }

  porcentaje(cantidad: number): number {
    return this.total() ? cantidad * 100 / this.total() : 0;
  }
}
