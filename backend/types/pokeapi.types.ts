export interface NamedApiResource {
  name: string;
  url: string;
}

export interface PokemonAbility {
  is_hidden: boolean;
  slot: number;
  ability: NamedApiResource;
}

export interface PokemonMove {
  move: NamedApiResource;
}

export interface PokemonResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  abilities: PokemonAbility[];
  moves: PokemonMove[];
}

export interface AbilityPokemon {
  is_hidden: boolean;
  slot: number;
  pokemon: NamedApiResource;
}

export interface AbilityResponse {
  id: number;
  name: string;
  pokemon: AbilityPokemon[];
}