import { State } from "./state.js";

export async function commandPokedex(s: State) {
    if (!Object.keys(s.pokedex).length) {
        console.log("You haven't caught any Pokemon!");
    } else {
        console.log("Your Pokedex:");
        for (const pokemon in s.pokedex) {
            console.log(` - ${pokemon}`)
        }
    }
}