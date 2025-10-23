import { Component } from '@angular/core';
// Importa RouterOutlet y RouterLink
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-directiva',
  standalone: true,
  // Añade RouterOutlet y RouterLink a los imports
  imports: [RouterOutlet, RouterLink],
  templateUrl: './directiva.html',
  styleUrl: './directiva.css' // Asumo que tienes un archivo CSS aquí
})
export class DirectivaComponent {

}
