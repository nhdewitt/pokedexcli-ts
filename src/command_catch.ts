import { PokeAPI, Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

function successfulCatch(exp: number): boolean {
    const minCatchRate = 0.08, maxCatchRate = 0.85;

    const normalizedValue = Math.max(
        0, Math.min(1, (665 - exp) / 659)
    );
    const catchRate = minCatchRate + (normalizedValue * (
        maxCatchRate - minCatchRate
    ));
    
    return Math.random() < catchRate;
}

export async function commandCatch(s: State, ...args: string[]) {
    if (args.length === 0) {
        console.error("Please provide a Pokemon name");
        return;
    }
    const pokemon = args[0];
    const url = `${PokeAPI.baseURL}/pokemon/${pokemon}`;

    if (s.cache.get(url)) {
        const P: Pokemon = s.cache.get(url);
        console.log(`Throwing a Pokeball at ${pokemon}...`);

        if (successfulCatch(P.base_experience)) {
            console.log(`${pokemon} was caught!`);
            s.pokedex[pokemon] = P;
            console.log("You may now inspect it with the inspect command.");
        } else {
            console.log(`${pokemon} escaped!`);
        }
    } else {
        try {
            const P: Pokemon = await s.api.fetchPokemon(url);

            console.log(`Throwing a Pokeball at ${pokemon}...`);

            if (successfulCatch(P.base_experience)) {
                console.log(`${pokemon} was caught!`);
                s.pokedex[pokemon] = P;
                console.log("You may now inspect it with the inspect command.");
            } else {
                console.log(`${pokemon} escaped!`);
            }

            s.cache.add(url, P);
        } catch (error) {
            if ((error as Error).message === "Location not found") {
                console.log(`Invalid Pokemon: "${pokemon}`);
            } else {
                console.error((error as Error).message);
            }
        }
    }
}