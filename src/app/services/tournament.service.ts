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

  startTournament(pokemons: Map<number, TournamentPokemon>): void {
    // initalize the battles map
    const battles: Map<number, Set<number>> = new Map();
    const ids = Array.from(pokemons.keys());
    for (const pokemonId of ids) {
      battles.set(pokemonId, new Set(ids.filter((id) => id !== pokemonId)));
    }

    // simulate battles
    for (const pokemonAId of battles.keys()) {
      const opponents = battles.get(pokemonAId);
      if (!opponents) continue;

      for (const pokemonBId of opponents.values()) {
        const pokemonA = pokemons.get(pokemonAId);
        const pokemonB = pokemons.get(pokemonBId);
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

        // Remove pokemonB from pokemonA's battle list to avoid duplicate battles
        opponents.delete(pokemonBId);
        // Also remove pokemonA from pokemonB's battle list
        const opponentsB = battles.get(pokemonBId);
        if (opponentsB) {
          opponentsB.delete(pokemonAId);
        }
      }
    }

    const results = Array.from(pokemons.values());
    // Calculate win rates
    results.forEach((pokemon) => {
      const totalBattles = pokemon.wins + pokemon.losses + pokemon.ties; // this is a known value, but could be changed
      pokemon.winRate =
        totalBattles > 0 ? Math.floor((pokemon.wins / totalBattles) * 100) : 0;
    });

    this.pokemonResultsSignal.set(results.sort((a, b) => b.wins - a.wins)); // sort by wins descending by default
  }

  /**
   *
   * @param pokemonA
   * @param pokemonB
   *
   * @returns 0 - tie, 1 - pokemonA wins, 2 - polemonB wins
   */
  private simulateBattle(
    pokemonA: TournamentPokemon,
    pokemonB: TournamentPokemon
  ): number {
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
