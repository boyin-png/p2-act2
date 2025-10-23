import { Component } from '@angular/core';
// Importa Router para la navegación programática y RouterLink para la navegación en plantilla
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  // Asegúrate de que RouterLink esté en los imports si lo usas en home.html
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Inyecta el servicio Router en el constructor
  constructor(private router: Router) {}

  // Función para navegar a la ruta 'directivas'
  irDirectiva() {
    this.router.navigate(['directivas']);
  }
}
