export interface TournamentPokemon {
  id: number;
  name: string;
  type: string; // Primary type name (e.g., 'grass', 'fire')
  baseExperience: number;
  imageUrl: string; // added it although was not in the assesment page
  wins: number;
  losses: number;
  ties: number;
  winRate: number;
}
