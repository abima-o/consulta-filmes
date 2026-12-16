import { Component, inject, signal } from '@angular/core';
import { FilmeService } from '../filme-service';
import { Filme } from './filme';

@Component({
  selector: 'app-consulta-filme',
  imports: [],
  templateUrl: './consulta-filme.html',
  styleUrl: './consulta-filme.css',
})
export class ConsultaFilme {
  #filmeService = inject(FilmeService)
  protected filmes = signal<Filme[]>([])

  obterFilmes(titulo: string) {
    this.#filmeService.obterFilmes(titulo).subscribe(
      res => {
        this.filmes.set(res.Search)
      }
    )
  }
}