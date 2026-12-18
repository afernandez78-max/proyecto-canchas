import { Component, inject, signal, input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cancha } from '../models/Cancha';
import { Canchas } from '../services/canchas';

@Component({
  selector: 'app-cancha-detalle',
  imports: [RouterLink],
  templateUrl: './cancha-detalle.html',
  styleUrl: './cancha-detalle.css'
})
export class CanchaDetalle implements OnInit {
  private servicio = inject(Canchas);

  id = input.required<string>();
  cancha = signal<Cancha | null>(null);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.servicio.obtenerCancha(Number(this.id())).subscribe({
      next: datos => {
        this.cancha.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo encontrar la cancha.');
        this.cargando.set(false);
      }
    });
  }
}
