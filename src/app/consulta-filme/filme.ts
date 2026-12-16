export type Filme = {
    Title: string
    imdbID: string
    Year: string
    Genre: string
    Director: string
    Actors: string
    Country: string
    Plot: string
    Poster: string
}

export type ListaFilme = {
    Search: Filme[];
}