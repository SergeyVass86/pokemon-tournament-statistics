export interface PokemonServerData {
    id: number;
    base_experience: number;
    name: string;
    types: PokemonType[];
    sprites: {
        other: {
            "official-artwork": {
                front_default: string;
            }
        }
    }
}

interface PokemonType {
    slot: number;
    type: {
        name: string;
    }
}