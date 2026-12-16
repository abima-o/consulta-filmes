import { Component, inject, signal } from '@angular/core';
import { FilmeService } from '../filme-service';
import { Filme, ListaFilme } from '../consulta-filme/filme';

@Component({
  selector: 'app-lista-filmes',
  imports: [],
  templateUrl: './lista-filmes.html',
  styleUrl: './lista-filmes.scss',
})
export class ListaFilmes {
  protected filmeService = inject(FilmeService)
  filmes = signal<Filme[]>([])

  constructor() {
    this.buscar('Batman')
  }

  buscar(titulo: string) {
    this.filmeService.obterFilmes(titulo).subscribe(
      res => {
        this.filmes.set(res.Search)
      }
    );
  }
}