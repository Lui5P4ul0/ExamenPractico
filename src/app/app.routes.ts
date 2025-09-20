import { CatalogoComponent } from './catalogo/catalogo.component';
import { CarritoComponent } from './componentes/carrito/carrito.component';
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: CatalogoComponent },
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'carrito', component: CarritoComponent }
];
