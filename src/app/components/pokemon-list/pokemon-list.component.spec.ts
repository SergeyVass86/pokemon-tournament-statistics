import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TournamentPokemon } from '../../models/tournament-pokemon.model';
import { PokemonListComponent } from './pokemon-list.component';

describe('PokemonListComponent', () => {
  let component: PokemonListComponent;
  let fixture: ComponentFixture<PokemonListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default sorting column and direction', () => {
    expect(component['sortingColumn']).toBe('wins');
    expect(component['sortingDirection']).toBe('desc');
  });

  it('should have default page size', () => {
    expect(component['pageSize']).toBe(8);
  });

  it('should update sorting column and sort list', () => {
    const pokemons: TournamentPokemon[] = [
      {
        id: 1,
        name: 'A',
        wins: 2,
        losses: 0,
        ties: 0,
        winRate: 0,
        baseExperience: 0,
        imageUrl: '',
        type: '',
      },
      {
        id: 2,
        name: 'B',
        wins: 1,
        losses: 0,
        ties: 0,
        winRate: 0,
        baseExperience: 0,
        imageUrl: '',
        type: '',
      },
    ];
    component['pokemonList'] = pokemons;
    component.onSortColumn('name');
    expect(component['sortingColumn']).toBe('name');
    expect(component['pokemonList'][0].name).toBe('B');
  });

  it('should update sorting direction and sort list', () => {
    const pokemons: TournamentPokemon[] = [
      {
        id: 1,
        name: 'A',
        wins: 2,
        losses: 0,
        ties: 0,
        winRate: 0,
        baseExperience: 0,
        imageUrl: '',
        type: '',
      },
      {
        id: 2,
        name: 'B',
        wins: 1,
        losses: 0,
        ties: 0,
        winRate: 0,
        baseExperience: 0,
        imageUrl: '',
        type: '',
      },
    ];
    component['pokemonList'] = pokemons;
    component.onSortColumn('wins');
    component.onSortDirection('asc');
    expect(component['sortingDirection']).toBe('asc');
    expect(component['pokemonList'][0].wins).toBe(1);
  });

  it('should update page size and reset page', () => {
    component.page = 2;
    component.onPageSizeChange(4);
    expect(component.pageSize).toBe(4);
    expect(component.page).toBe(1);
  });

  it('should render correct number of app-pokemon-card components for current page', () => {
    const pokemons: TournamentPokemon[] = [];
    for (let i = 0; i < 10; i++) {
      pokemons.push({
        id: i,
        name: `Poke${i}`,
        wins: 0,
        losses: 0,
        ties: 0,
        winRate: 0,
        baseExperience: 0,
        imageUrl: '',
        type: '',
      });
    }
    component['pokemonList'] = pokemons;
    component.pageSize = 4;
    component.page = 2;
    fixture.detectChanges();
    const cards = fixture.nativeElement.querySelectorAll('app-pokemon-card');
    expect(cards.length).toBe(4);
  });
});
