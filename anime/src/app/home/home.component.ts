import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  // Todos los episodios usan la misma portada
  episodes = [
    { id: 1, title: 'Episodio 1:EL JUEGO DE LOS DIOSES'},
    { id: 2, title: 'Episodio 2 48 HORAS PARA LA GLORIA'},
    { id: 3, title: 'Episodio 3 LA LEYENDA BAJO LOS TRES PALOS'},
    { id: 4, title: 'Episodio 4' },
    { id: 5, title: 'Episodio 5' },
    { id: 6, title: 'Episodio 6' },
    { id: 7, title: 'Episodio 7', page: 41 }
  ];

  portada = 'assets/portada.jpg'; // Ruta de la portada común

  constructor(private router: Router) {}

  goToEpisode(id: number) {
    this.router.navigate([`/episodio/${id}`]);
  }

  goToAdminLogin() {
    this.router.navigate(['/login-admin']);
  }
}
