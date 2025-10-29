import { Routes } from '@angular/router';
import { PokemonListComponent } from './components/pokemon-list/pokemon-list.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pokemon-statistics' },
  { path: 'pokemon-statistics', component: PokemonListComponent },
];
