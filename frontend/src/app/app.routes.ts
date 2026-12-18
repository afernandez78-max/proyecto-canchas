import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Canchas } from './canchas/canchas';
import { CanchaDetalle } from './cancha-detalle/cancha-detalle';
import { NoEncontrado } from './no-encontrado/no-encontrado';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'canchas', component: Canchas },
  {
    path: 'canchas/nuevo',
    loadComponent: () =>
      import('./cancha-formulario/cancha-formulario')
        .then(m => m.CanchaFormulario)
  },
  {
    path: 'canchas/:id/editar',
    loadComponent: () =>
      import('./cancha-formulario/cancha-formulario')
        .then(m => m.CanchaFormulario)
  },
  {
  path: 'canchas/:id/editar',
  loadComponent: () =>
    import('./cancha-formulario/cancha-formulario')
      .then(m => m.CanchaFormulario)
},
  { path: 'canchas/:id', component: CanchaDetalle },
  { path: '**', component: NoEncontrado }
];