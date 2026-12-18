import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cancha } from '../models/Cancha';

@Injectable({
  providedIn: 'root'
})
export class Canchas {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/canchas';

  obtenerCanchas(): Observable<Cancha[]> {
    return this.http.get<Cancha[]>(this.url);
  }

  obtenerCancha(id: number): Observable<Cancha> {
    return this.http.get<Cancha>(`${this.url}/${id}`);
  }

  agregarCancha(cancha: Omit<Cancha, 'id'>): Observable<Cancha> {
    return this.http.post<Cancha>(this.url, cancha);
  }

  actualizarCancha(cancha: Cancha): Observable<Cancha> {
    return this.http.put<Cancha>(`${this.url}/${cancha.id}`, cancha);
  }

  eliminarCancha(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
