import { SlicePipe, TitleCasePipe } from '@angular/common';
import { Component, effect } from '@angular/core';
import {
  NgbDropdownModule,
  NgbPaginationModule,
} from '@ng-bootstrap/ng-bootstrap';
import { TournamentPokemon } from '../../models/tournament-pokemon.model';
import { PokemonApiService } from '../../services/pokemon-api.service';
import { TournamentService } from '../../services/tournament.service';
import { PokemonCardComponent } from '../pokemon-card/pokemon-card.component';

@Component({
  selector: 'app-pokemon-list',
  imports: [
    NgbDropdownModule,
    NgbPaginationModule,
    PokemonCardComponent,
    SlicePipe,
    TitleCasePipe,
  ],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.scss',
})
export class PokemonListComponent {
  protected pokemonList: TournamentPokemon[] = [];
  protected page = 1;
  protected pageSize = 8;
  protected pageSizeOptions = [4, 8, 12, 16];
  protected sortingColumn: keyof TournamentPokemon = 'wins';
  protected sortingDirection: 'asc' | 'desc' = 'desc';
  protected sortingColumns: (keyof TournamentPokemon)[] = [
    'name',
    'wins',
    'losses',
    'ties',
    'id',
  ];
  protected sortingDirections: ('asc' | 'desc')[] = ['asc', 'desc'];

  constructor(
    private pokemonService: PokemonApiService,
    private tournamentService: TournamentService
  ) {
    this.pokemonService.fetchPokemonList();

    effect(() => {
      const pokemonMap = this.pokemonService.pokemonList();
      this.tournamentService.startTournament(pokemonMap);
    });

    effect(() => {
      this.pokemonList = this.tournamentService.pokemonResults();
      console.log('Updated pokemon results', this.pokemonList);
    });
  }

  protected onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.page = 1; // Reset to first page when page size changes
  }

  protected onSortColumn(column: keyof TournamentPokemon): void {
    this.sortingColumn = column;
    this.sortPokemonList();
  }

  protected onSortDirection(direction: 'asc' | 'desc'): void {
    this.sortingDirection = direction;
    this.sortPokemonList();
  }

  private sortPokemonList(): void {
    this.pokemonList.sort((a, b) => {
      const valueA = a[this.sortingColumn];
      const valueB = b[this.sortingColumn];
      if (valueA < valueB) {
        return this.sortingDirection === 'asc' ? -1 : 1;
      } else if (valueA > valueB) {
        return this.sortingDirection === 'asc' ? 1 : -1;
      } else {
        return 0;
      }
    });
  }
}
