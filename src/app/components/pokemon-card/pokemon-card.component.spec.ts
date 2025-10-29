import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PokemonCardComponent } from './pokemon-card.component';
import { TournamentPokemon } from '../../models/tournament-pokemon.model';

describe('PokemonCardComponent', () => {
  let component: PokemonCardComponent;
  let fixture: ComponentFixture<PokemonCardComponent>;

  const mockPokemon: TournamentPokemon = {
    id: 1,
    name: 'blastoise',
    type: 'water',
    baseExperience: 112,
    imageUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png',
    wins: 5,
    losses: 2,
    ties: 1,
    winRate: 62,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonCardComponent);
    component = fixture.componentInstance;
    component.pokemon = mockPokemon;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render pokemon name, type, and stats', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.pokemon-card-name').textContent).toContain('Blastoise');
    expect(compiled.querySelector('.pokemon-card-type span').textContent).toContain('Water');
    expect(compiled.querySelector('.wins').textContent).toContain('5');
    expect(compiled.querySelector('.losses').textContent).toContain('2');
    expect(compiled.querySelector('.ties').textContent).toContain('1');
    expect(compiled.querySelector('.winrate-header span:last-child').textContent).toContain('62%');
  });

  it('should set correct image src and alt', () => {
    const img = fixture.nativeElement.querySelector('.pokemon-card-image');
    expect(img.src).toContain(mockPokemon.imageUrl);
    expect(img.alt).toBe('blastoise');
  });

  it('should set correct progress bar type', () => {
    expect(component.progressBarType).toBe('primary'); // 62 falls in 60-80 range
  });

  it('should apply correct CSS classes', () => {
    const typeSpan = fixture.nativeElement.querySelector('.pokemon-card-type span');
    expect(typeSpan.classList).toContain('water');
    const trophyIcon = fixture.nativeElement.querySelector('.pokemon-card-type i');
    expect(trophyIcon.classList).toContain('trophy-icon-primary');
  });
});