  import { HttpClient } from '@angular/common/http';
  import { inject, Injectable } from '@angular/core';
  import { Filme, ListaFilme } from './consulta-filme/filme';
  import { Observable } from 'rxjs';

  @Injectable({
    providedIn: 'root',
  })
  export class FilmeService {
    readonly API_URL = `https://www.omdbapi.com/?apikey=2afff058`
    #http = inject(HttpClient)

    obterFilme(titulo: string): Observable<Filme> {
      return this.#http.get<Filme>(`${this.API_URL}&t=${titulo}`)
    }

    obterFilmes(titulo: string): Observable<ListaFilme> {
      return this.#http.get<ListaFilme>(`${this.API_URL}&s=${titulo}`)
    }
  }