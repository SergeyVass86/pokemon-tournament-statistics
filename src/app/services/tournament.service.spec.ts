import { TestBed } from '@angular/core/testing';
import { TournamentService } from './tournament.service';
import { TournamentPokemon } from '../models/tournament-pokemon.model';

describe('TournamentService', () => {
  let service: TournamentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TournamentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('simulateBattle', () => {
    it('should return 1 if pokemonA type has advantage over pokemonB', () => {
      const pokemonA: TournamentPokemon = {
        id: 1,
        name: 'Squirtle',
        type: 'water',
        baseExperience: 60,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        imageUrl: '',
      };
      const pokemonB: TournamentPokemon = {
        id: 2,
        name: 'Charmander',
        type: 'fire',
        baseExperience: 60,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        imageUrl: '',
      };
      const result = (service as any).simulateBattle(pokemonA, pokemonB);
      expect(result).toBe(1);
    });

    it('should return 2 if pokemonB type has advantage over pokemonA', () => {
      const pokemonA: TournamentPokemon = {
        id: 1,
        name: 'Pikachu',
        type: 'electric',
        baseExperience: 60,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        imageUrl: '',
      };
      const pokemonB: TournamentPokemon = {
        id: 2,
        name: 'Bulbasaur',
        type: 'grass',
        baseExperience: 60,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        imageUrl: '',
      };
      const result = (service as any).simulateBattle(pokemonA, pokemonB);
      expect(result).toBe(2);
    });

    it('should return 1 if pokemonA has higher baseExperience', () => {
      const pokemonA: TournamentPokemon = {
        id: 1,
        name: 'Bulbasaur',
        type: 'grass',
        baseExperience: 200,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        imageUrl: '',
      };
      const pokemonB: TournamentPokemon = {
        id: 2,
        name: 'Mewtwo',
        type: 'psychic',
        baseExperience: 100,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        imageUrl: '',
      };
      const result = (service as any).simulateBattle(pokemonA, pokemonB);
      expect(result).toBe(1);
    });

    it('should return 0 if neither has advantage nor higher baseExperience', () => {
      const pokemonA: TournamentPokemon = {
        id: 1,
        name: 'Eevee',
        type: 'normal',
        baseExperience: 100,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        imageUrl: '',
      };
      const pokemonB: TournamentPokemon = {
        id: 2,
        name: 'Snorlax',
        type: 'normal',
        baseExperience: 100,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        imageUrl: '',
      };
      const result = (service as any).simulateBattle(pokemonA, pokemonB);
      expect(result).toBe(0);
    });
  });

  describe('startTournament', () => {
    it('should correctly simulate battles and sort results by wins', () => {
      const pokemons = new Map<number, TournamentPokemon>([
        [
          1,
          {
            id: 1,
            name: 'Squirtle',
            type: 'water',
            baseExperience: 60,
            wins: 0,
            losses: 0,
            ties: 0,
            winRate: 0,
            imageUrl: '',
          },
        ],
        [
          2,
          {
            id: 2,
            name: 'Charmander',
            type: 'fire',
            baseExperience: 60,
            wins: 0,
            losses: 0,
            ties: 0,
            winRate: 0,
            imageUrl: '',
          },
        ],
        [
          3,
          {
            id: 3,
            name: 'Bulbasaur',
            type: 'grass',
            baseExperience: 60,
            wins: 0,
            losses: 0,
            ties: 0,
            winRate: 0,
            imageUrl: '',
          },
        ],
      ]);

      service.startTournament(pokemons);

      const results = service.pokemonResults();
      expect(results.length).toBe(3);

      // Ensure stats were updated
      results.forEach((p) => {
        const total = p.wins + p.losses + p.ties;
        expect(total).toBe(2); // Each Pokemon fights 2 others
      });

      // Ensure sorting (descending by wins)
      for (let i = 0; i < results.length - 1; i++) {
        expect(results[i].wins).toBeGreaterThanOrEqual(results[i + 1].wins);
      }
    });

    it('should clone input Pokemon and not mutate originals', () => {
      const originalPokemon = {
        id: 1,
        name: 'Pikachu',
        type: 'electric',
        baseExperience: 100,
        wins: 99,
        losses: 99,
        ties: 99,
        winRate: 99,
        imageUrl: '',
      };
      const pokemons = new Map<number, TournamentPokemon>([
        [1, originalPokemon],
      ]);
      service.startTournament(pokemons);

      expect(originalPokemon.wins).toBe(99);
      expect(originalPokemon.losses).toBe(99);
      expect(originalPokemon.ties).toBe(99);
      expect(originalPokemon.winRate).toBe(99);
    });

    it('should calculate winRate correctly', () => {
      const pokemons = new Map<number, TournamentPokemon>([
        [
          1,
          {
            id: 1,
            name: 'Squirtle',
            type: 'water',
            baseExperience: 100,
            wins: 0,
            losses: 0,
            ties: 0,
            winRate: 0,
            imageUrl: '',
          },
        ],
        [
          2,
          {
            id: 2,
            name: 'Charmander',
            type: 'fire',
            baseExperience: 80,
            wins: 0,
            losses: 0,
            ties: 0,
            winRate: 0,
            imageUrl: '',
          },
        ],
      ]);

      service.startTournament(pokemons);
      const results = service.pokemonResults();

      const squirtle = results.find((p) => p.name === 'Squirtle');
      expect(squirtle?.winRate).toBe(100);
    });
  });
});
