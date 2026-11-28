import { Component, inject, OnInit, signal } from '@angular/core';
import { IHeroes } from '../heroes';
import { HeroesService } from '../heroes.service';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {
  imageWidth: number = 40;
  imageMargin: number = 2;
  muestraImage: boolean = true;
  listFilter: string = '';

  heroes = signal<IHeroes[]>([]);
  loading = signal<boolean>(true);
  error = signal<string>('');

  private readonly heroesService = inject(HeroesService);

  ngOnInit(): void {
    this.heroesService.getHeroes().subscribe({
      next: (heroes) => {
        this.heroes.set(heroes);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los personajes de la API. Intente nuevamente más tarde.');
        this.loading.set(false);
      },
    });
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }
}
