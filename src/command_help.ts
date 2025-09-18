import { State } from "./state.js";

export async function commandHelp(s: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");

    for (const key in s.cmds) {
        const cmd = s.cmds[key];
        console.log(`${cmd.name}: ${cmd.description}`);
    }
}