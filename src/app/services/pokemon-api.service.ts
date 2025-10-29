import { Injectable, signal } from '@angular/core';
import { TournamentPokemon } from '../models/tournament-pokemon.model';
import { HttpClient } from '@angular/common/http';
import { PokemonServerData } from '../models/pokemon-server-data.model';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PokemonApiService {
  private pokemonListSignal = signal(new Map<number, TournamentPokemon>());
  private readonly NUMBER_OF_POKEMON = 16;

  constructor(private http: HttpClient) {}

  get pokemonList() {
    return this.pokemonListSignal;
  }

  // Use async/await so we wait for each HTTP response instead of spinning in a sync loop.
  async fetchPokemonList(): Promise<void> {
    const pokemonMap = new Map<number, TournamentPokemon>();

    while (pokemonMap.size < this.NUMBER_OF_POKEMON) {
      const randomId = Math.floor(Math.random() * 151) + 1; // 1..151
      if (pokemonMap.has(randomId)) {
        continue;
      }

      try {
        const response = await firstValueFrom(
          this.http.get<PokemonServerData>(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
        );

        const pokemon: TournamentPokemon = {
          id: response.id,
          name: response.name,
          type: response.types[0].type.name,
          baseExperience: response.base_experience,
          imageUrl: response.sprites.other['official-artwork'].front_default,
          wins: 0,
          losses: 0,
          ties: 0,
          winRate: 0,
        };

        pokemonMap.set(pokemon.id, pokemon);
      } catch (err) {
        console.error('Failed to fetch pokemon', err);
      }
    }

    this.pokemonListSignal.set(pokemonMap);
  }
}
