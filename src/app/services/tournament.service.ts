import { Injectable, signal } from '@angular/core';
import { TournamentPokemon } from '../models/tournament-pokemon.model';

@Injectable({
  providedIn: 'root',
})
export class TournamentService {
  private pokemonResultsSignal = signal<TournamentPokemon[]>([]);
  private battleRulesMap = new Map<string, string>([
    ['water', 'fire'],
    ['fire', 'grass'],
    ['grass', 'electric'],
    ['electric', 'water'],
    ['ghost', 'psychic'],
    ['psychic', 'fighting'],
    ['fighting', 'dark'],
    ['dark', 'ghost'],
  ]);

  constructor() {}

  get pokemonResults() {
    return this.pokemonResultsSignal;
  }

  /**
   * Starts a tournament by simulating all unique battles between Pokemon.
   * Clones input Pokemon to avoid mutating external state.
   * @param pokemons Map<number, TournamentPokemon>
   */
  startTournament(pokemons: Map<number, TournamentPokemon>): void {
    // Clone input Pokemon to avoid mutating originals
    const clonedPokemons = new Map<number, TournamentPokemon>();
    pokemons.forEach((p, id) => {
      clonedPokemons.set(id, { ...p, wins: 0, losses: 0, ties: 0, winRate: 0 });
    });

    const ids = Array.from(clonedPokemons.keys());
    // Simulate each unique battle only once (i < j)
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const pokemonA = clonedPokemons.get(ids[i]);
        const pokemonB = clonedPokemons.get(ids[j]);
        if (!pokemonA || !pokemonB) continue;

        const result = this.simulateBattle(pokemonA, pokemonB);
        if (result === 1) {
          pokemonA.wins++;
          pokemonB.losses++;
        } else if (result === 2) {
          pokemonB.wins++;
          pokemonA.losses++;
        } else {
          pokemonA.ties++;
          pokemonB.ties++;
        }
      }
    }

    const results = Array.from(clonedPokemons.values());
    // Calculate win rates
    results.forEach((pokemon) => {
      const totalBattles = pokemon.wins + pokemon.losses + pokemon.ties;
      pokemon.winRate = totalBattles > 0 ? Math.floor((pokemon.wins / totalBattles) * 100) : 0;
    });

    // Sort by wins descending by default
    this.pokemonResultsSignal.set(results.sort((a, b) => b.wins - a.wins));
  }

  /**
   * Simulates a battle between two Pokémon.
   * @param pokemonA TournamentPokemon
   * @param pokemonB TournamentPokemon
   * @returns 0 - tie, 1 - pokemonA wins, 2 - pokemonB wins
   */
  private simulateBattle(
    pokemonA: TournamentPokemon,
    pokemonB: TournamentPokemon
  ): number {
    // Type advantage or higher base experience wins
    if (
      this.battleRulesMap.get(pokemonA.type) === pokemonB.type ||
      pokemonA.baseExperience > pokemonB.baseExperience
    ) {
      return 1;
    } else if (
      this.battleRulesMap.get(pokemonB.type) === pokemonA.type ||
      pokemonB.baseExperience > pokemonA.baseExperience
    ) {
      return 2;
    } else {
      return 0;
    }
  }
}
