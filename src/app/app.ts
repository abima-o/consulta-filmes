import { Component, signal } from '@angular/core';
import { ListaFilmes } from "./lista-filmes/lista-filmes";

@Component({
  selector: 'app-root',
  imports: [ ListaFilmes],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('filmes');
}