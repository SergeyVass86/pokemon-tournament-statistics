import { CommonModule, NgClass, TitleCasePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { NgbProgressbarModule } from '@ng-bootstrap/ng-bootstrap';
import { TournamentPokemon } from '../../models/tournament-pokemon.model';

@Component({
  selector: 'app-pokemon-card',
  imports: [CommonModule, NgbProgressbarModule, NgClass, TitleCasePipe],
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.scss',
})
export class PokemonCardComponent implements OnInit {
  @Input() pokemon!: TournamentPokemon;
  protected progressBarType = 'dark;';

  private winRateRanges = [
    { min: 0, max: 20, type: 'danger' },
    { min: 20, max: 40, type: 'warning' },
    { min: 40, max: 60, type: 'info' },
    { min: 60, max: 80, type: 'primary' },
    { min: 80, max: 101, type: 'success' },
  ];

  constructor() {}

  ngOnInit(): void {
    this.progressBarType =
      this.winRateRanges.find(
        (r) => this.pokemon.winRate >= r.min && this.pokemon.winRate < r.max
      )?.type || 'dark';
  }
}
