import { Routes } from '@angular/router';
// Importa el componente que quieres mostrar en la ruta raíz
import { Home } from './home/home';

export const routes: Routes = [
  // Añade esta ruta para el path vacío ('/')
  { path: '', component: Home }
  // Aquí puedes añadir más rutas para los otros componentes si lo necesitas
  // { path: 'directivas', component: DirectivaComponent },
  // { path: 'incorporadas', component: DirectivaIncorporadaComponent }
];

