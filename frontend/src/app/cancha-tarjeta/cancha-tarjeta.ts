import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cancha } from '../models/Cancha';
import { TipoDeportePipe } from '../pipes/tipo-deporte-pipe';

@Component({
  selector: 'app-cancha-tarjeta',
  imports: [CurrencyPipe, RouterLink, TipoDeportePipe],
  templateUrl: './cancha-tarjeta.html',
  styleUrl: './cancha-tarjeta.css',
})
export class CanchaTarjeta {
  cancha = input.required<Cancha>();
  eliminar = output<number>();
}