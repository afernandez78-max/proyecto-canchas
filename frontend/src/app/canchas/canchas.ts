import { Component, signal, computed } from '@angular/core';
import { Cancha } from '../models/Cancha';
import { CanchaTarjeta } from '../cancha-tarjeta/cancha-tarjeta';

@Component({
  selector: 'app-canchas',
  imports: [CanchaTarjeta],
  templateUrl: './canchas.html',
  styleUrl: './canchas.css',
})
export class Canchas {
  canchas = signal<Cancha[]>([
    { id: 1, nombre: 'Cancha Norte', tipo: 'futbol', precio: 15000 },
    { id: 2, nombre: 'Cancha Sur', tipo: 'futbol', precio: 12000 },
    { id: 3, nombre: 'Cancha Central', tipo: 'tenis', precio: 10000 }
  ]);

  totalCanchas = computed(() => this.canchas().length);

  eliminarCancha(id: number): void {
    this.canchas.update(lista =>
      lista.filter(cancha => cancha.id !== id)
    );
  }
}