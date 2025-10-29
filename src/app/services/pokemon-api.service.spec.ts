import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PokemonServerData } from '../models/pokemon-server-data.model';
import { PokemonApiService } from './pokemon-api.service';

describe('PokemonApiService', () => {
  let service: PokemonApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PokemonApiService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(PokemonApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('pokemonList getter should return a signal with a Map', () => {
    expect(service.pokemonList()).toBeInstanceOf(Map);
  });

  it('fetchPokemonList should fetch and set NUMBER_OF_POKEMON pokemons', async () => {
    (service as any).NUMBER_OF_POKEMON = 2;
    const fetchPromise = service.fetchPokemonList();

    let respondedIds = new Set<number>();
    let maxIterations = 20; // Prevent infinite loop

    while (respondedIds.size < 2 && maxIterations-- > 0) {
      const reqs = httpMock.match(() => true);
      reqs.forEach((req) => {
        // Generate a unique ID for each request
        let id = respondedIds.size + 1;
        respondedIds.add(id);
        req.flush({
          id,
          name: `poke${id}`,
          types: [{ type: { name: 'grass' }, slot: 1 }],
          base_experience: 64,
          sprites: { other: { 'official-artwork': { front_default: 'url' } } },
        });
      });
      await Promise.resolve();
    }

    await fetchPromise;
    const result = service.pokemonList();
    expect(result.size).toBe(2);
  });
});
