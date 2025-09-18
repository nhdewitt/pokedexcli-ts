import { State } from "./state.js";
import { Pokemon } from "./pokeapi.js";

export async function commandInspect(s: State, ...args: string[]) {
    if (args.length === 0) {
        console.error("Please provide a Pokemon name");
        return;
    }
    const pokemon = args[0];
    const info = s.pokedex[pokemon];

    if (!info) {
        console.log("you have not caught that pokemon");
        return;
    }

    console.log(`Name: ${info.name}`);
    console.log(`Height: ${info.height}`);
    console.log(`Weight: ${info.weight}`);
    console.log("Stats:");
    for (const stat of info.stats) {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log("Types:");
    for (const type of info.types) {
        console.log(`  - ${type.type.name}`);
    }
}