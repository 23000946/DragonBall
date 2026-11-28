import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { IHeroes } from './heroes';

interface DragonBallCharacter {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
  deletedAt: string | null;
}

interface DragonBallResponse {
  items: DragonBallCharacter[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  links: Record<string, string>;
}

@Injectable({ providedIn: 'root' })
export class HeroesService {
  // web.dragonball-api.com es la documentación; el JSON está en dragonball-api.com
  private readonly apiUrl = 'https://dragonball-api.com/api/characters';
  private readonly http = inject(HttpClient);

  getHeroes(): Observable<IHeroes[]> {
    const params = new HttpParams().set('page', '1').set('limit', '100');

    return this.http.get<DragonBallResponse>(this.apiUrl, { params }).pipe(
      map((response) =>
        response.items.map((character): IHeroes => ({
          id: character.id,
          nombre: character.name,
          imagen: character.image,
          description: character.description,
          race: character.race,
          ki: character.ki,
          maxKi: character.maxKi,
          gender: character.gender,
          affiliation: character.affiliation,
        })),
      ),
    );
  }
}
