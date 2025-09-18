import { State } from "./state.js";
import { PokeAPI, Location } from "./pokeapi.js";

export async function commandExplore(s: State, ...args: string[]) {
    if (args.length === 0) { 
        console.error("Please provide a location name");
        return;
    }
    const loc = args[0];
    const url = `${PokeAPI.baseURL}/location-area/${loc}`;

    if (s.cache.get(url)) {
        console.log(`Exploring ${loc}...`);
        const location: Location = s.cache.get(url);

        location.pokemon_encounters.forEach(encounter => {
            console.log(` - ${encounter.pokemon.name}`);
        });
    } else {
        try {
            const location: Location = await s.api.fetchLocation(url);

            console.log(`Exploring ${loc}...`);
            location.pokemon_encounters.forEach(encounter => {
                console.log(` - ${encounter.pokemon.name}`);
            });
            s.cache.add(url, location);
        } catch (error) {
            if ((error as Error).message === "Location not found") {
                console.log(`Invalid location: "${loc}"`);
            } else {
                console.error((error as Error).message);
            }
        }
    }
}