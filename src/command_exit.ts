import { State } from "./state.js";

export async function commandExit(s: State) {
    console.log("Closing the Pokedex... Goodbye!");
    s.rl.close();
    process.exit(0);
}