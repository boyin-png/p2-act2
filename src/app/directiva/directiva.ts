import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-directiva',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './directiva.html',
  styleUrl: './directiva.css'
})
export class DirectivaComponent {

}
