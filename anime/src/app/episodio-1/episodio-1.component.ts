import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-episodio-1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './episodio-1.component.html',
  styleUrls: ['./episodio-1.component.css']
})
export class Episodio1Component {
  // Lista de imágenes del episodio
  imagenes = [
    'assets1/episodio1.jpg',
    'assets1/episodio2.jpg',
    'assets1/episodio3.jpg',
    'assets1/episodio4.jpg',
    'assets1/episodio5.jpg',
    'assets1/episodio6.jpg',
    'assets1/episodio7.jpg',
    'assets1/episodio8.jpg',
    'assets1/episodio9.jpg',
    'assets1/episodio10.jpg',
    'assets1/episodio11.jpg',
    'assets1/episodio12.jpg'
  ];

  // Índice de la imagen actual
  indice = 0;
  fade: boolean | undefined;
  constructor(private router: Router) {}

  // Función para ir a la imagen anterior
  prev() {
    if (this.indice > 0) {
      this.indice--;
    }
  }

  // Función para ir a la siguiente imagen
  next() {
    if (this.indice < this.imagenes.length - 1) {
      this.indice++;
    }
  }
   private changeImage(newIndex: number) {
    this.fade = false; // Inicia desvanecimiento
    setTimeout(() => {
      this.indice = newIndex;
      this.fade = true; // Vuelve a aparecer
    }, 200); // Duración de la animación
  }

  // Precarga todas las imágenes
  private preloadImages() {
    this.imagenes.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }
  goHome() {
    this.router.navigate(['/']);
  }
}

