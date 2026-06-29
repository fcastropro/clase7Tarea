import { Routes } from '@angular/router';
import { Clientes } from './features/clientes/clientes';
import { Nuevocliente } from './features/clientes/nuevocliente/nuevocliente';
import { Factura } from './features/factura/factura';

export const routes: Routes = [
  {
    path: '',
    component: Clientes,
    pathMatch: 'full'
  },
  {
    path: 'clientes',
    component: Clientes,
    pathMatch: 'full'
  },
  {
    path: 'nuevocliente',
    component: Nuevocliente,
    pathMatch: 'full'
  },
  {
    path: 'factura',
    component: Factura,
    pathMatch: 'full'
  }
];
