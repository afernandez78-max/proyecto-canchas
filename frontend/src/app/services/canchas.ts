import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cancha } from '../models/Cancha';

export const API_URL = 'http://localhost:3000/api';

@Injectable({
  providedIn: 'root'
})
export class Canchas {
  private http = inject(HttpClient);
  private url = `${API_URL}/canchas`;

  obtenerCanchas(): Observable<Cancha[]> {
    return this.http.get<Cancha[]>(this.url);
  }

  obtenerCancha(id: string): Observable<Cancha> {
    return this.http.get<Cancha>(`${this.url}/${id}`);
  }

  agregarCancha(cancha: Omit<Cancha, '_id'>): Observable<Cancha> {
    return this.http.post<Cancha>(this.url, cancha);
  }

  actualizarCancha(cancha: Cancha): Observable<Cancha> {
    return this.http.put<Cancha>(`${this.url}/${cancha._id}`, cancha);
  }

  eliminarCancha(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
