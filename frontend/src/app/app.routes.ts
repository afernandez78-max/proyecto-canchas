import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Canchas } from './canchas/canchas';
import { CanchaDetalle } from './cancha-detalle/cancha-detalle';
import { NoEncontrado } from './no-encontrado/no-encontrado';
import { CanchaFormulario } from './cancha-formulario/cancha-formulario';
import { Reservas } from './reservas/reservas';
import { ReservaFormulario } from './reserva-formulario/reserva-formulario';
import { ReservaDetalle } from './reserva-detalle/reserva-detalle';
import { Estadisticas } from './estadisticas/estadisticas';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'canchas', component: Canchas },
  { path: 'canchas/nuevo', component: CanchaFormulario },
  { path: 'canchas/:id/editar', component: CanchaFormulario },
  { path: 'canchas/:id', component: CanchaDetalle },
  { path: 'reservas', component: Reservas },
  { path: 'reservas/nueva', component: ReservaFormulario },
  { path: 'reservas/:id/editar', component: ReservaFormulario },
  { path: 'reservas/:id', component: ReservaDetalle },
  { path: 'estadisticas', component: Estadisticas },
  { path: '**', component: NoEncontrado }
];