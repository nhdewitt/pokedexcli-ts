export class PokeAPI {
    static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const locURL = "/location-area";
        const fullURL = pageURL ? pageURL : PokeAPI.baseURL + locURL;
        try {
            const resp = await fetch(fullURL);
            if (!resp.ok) {
                throw new Error(`Response status: ${resp.status}`);
            }

            const locs: ShallowLocations = await resp.json();
            return locs;
        } catch (error) {
            console.error((error as Error).message);
            throw error;
        }
    }

    async fetchLocation(url: string): Promise<Location> {
        try {
            const resp = await fetch(url);
            if (!resp.ok && resp.status === 404) {
                throw new Error("Location not found");
            } else if (!resp.ok) {
                throw new Error(`Response status: ${resp.status}`);
            }

            const loc: Location = await resp.json();
            return loc;
        } catch (error) {
            console.error((error as Error).message);
            throw error;
        }
    }

    async fetchPokemon(url: string): Promise<Pokemon> {
        try {
            const resp = await fetch(url);
            if (!resp.ok && resp.status === 404) {
                throw new Error("Location not found");
            } else if (!resp.ok) {
                throw new Error(`Response status: ${resp.status}`);
            }

            const p: Pokemon = await resp.json();
            return p;
        } catch (error) {
            console.error((error as Error).message);
            throw error;
        }
    }
}

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Result[];
};

export type Result = {
    name: string;
    url: string;
}

export type Location = {
    encounter_method_rates: {
        encounter_method: {
            name: string;
            url: string;
        };
        version_details: {
            rate: number;
            version: {
                name: string;
                url: string;
            };
        }[];
    }[];
    game_index: number;
    id: number;
    location: {
        name: string;
        url: string;
    };
    name: string;
    names: {
        language: {
            name: string;
            url: string;
        };
        name: string;
    }[];
    pokemon_encounters: {
        pokemon: {
            name: string;
            url: string;
        };
        version_details: {
            encounter_details: {
                chance: number;
                condition_values: any[];
                max_level: number;
                method: {
                    name: string;
                    url: string;
                };
                min_level: number;
            }[];
            max_chance: number;
            version: {
                name: string;
                url: string;
            };
        }[];
    }[];
};

export type Pokemon = {
    abilities: {
        ability: {
            name: string;
            url: string;
        }
        is_hidden: boolean;
        slot: number;
    }[];
    base_experience: number;
    cries: {
        latest: string;
        legacy: string;
    };
    forms: {
        name: string;
        url: string;
    }[];
    game_indices: {
        game_index: number;
        version: {
            name: string;
            url: string;
        }
    }[];
    height: number;
    held_items: any[];
    id: number;
    is_default: boolean;
    location_area_encounters: string;
    moves: {
        move: {
            name: string;
            url: string;
        };
        version_group_details: {
            level_learned_at: number;
            move_learn_method: {
                name: string;
                url: string;
            };
            order: number;
            version_group: {
                name: string;
                url: string;
            };
        }[];
    }[];
    name: string;
    order: number;
    past_abilities: {
        abilities: {
            ability: {
                name: string;
                url: string;
            } | null;
            is_hidden: boolean;
            slot: number;
        }[];
        generation: {
            name: string;
            url: string;
        };
    }[];
    past_types: any[];
    species: {
        name: string;
        url: string;
    };
    stats: {
        base_stat: number;
        effort: number;
        stat: {
            name: string;
            url: string;
        };
    }[];
    types: {
        slot: number;
        type: {
            name: string;
            url: string;
        };
    }[];
    weight: number;
};