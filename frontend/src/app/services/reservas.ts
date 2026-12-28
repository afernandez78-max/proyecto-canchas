import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './canchas';
import { Cancha } from '../models/Cancha';

export interface ClienteReserva {
  _id: string;
  nombre: string;
  telefono: string;
}

export interface DatosReserva {
  clienteId: string;
  canchaId: string;
  fecha: string;
  hora: string;
  estado: string;
}

export interface Reserva {
  _id: string;
  clienteId: ClienteReserva;
  canchaId: Cancha;
  fecha: string;
  hora: string;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReservasService {
  private http = inject(HttpClient);
  private url = `${API_URL}/reservas`;

  obtenerReservas(estado = '') {
    return this.http.get<Reserva[]>(this.url, {
      params: estado ? { estado } : {}
    });
  }

  obtenerReserva(id: string) {
    return this.http.get<Reserva>(`${this.url}/${id}`);
  }

  agregarReserva(datos: DatosReserva) {
    return this.http.post(this.url, datos);
  }

  actualizarReserva(id: string, datos: DatosReserva) {
    return this.http.put(`${this.url}/${id}`, datos);
  }

  eliminarReserva(id: string) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  obtenerClientes() {
    return this.http.get<ClienteReserva[]>(`${API_URL}/clientes`);
  }

  obtenerEstadisticas() {
    return this.http.get<{ _id: string; total: number }[]>(
      `${API_URL}/estadisticas`
    );
  }
}