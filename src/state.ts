import { createInterface, type Interface } from "readline";
import { getCommands } from "./cli_commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { Cache } from "./pokecache.js";
import { kStringMaxLength } from "buffer";
import { stringify } from "querystring";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type Pokedex = Record<string, Pokemon>;

export type State = {
    rl: Interface,
    cmds: Record<string, CLICommand>,
    api: PokeAPI,
    nextLocationsURL?: string,
    prevLocationsURL?: string,
    cache: Cache,
    pokedex: Pokedex,
};

export function initState(interval: number = 60 * 60 * 1000): State {
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > ",
        }),
        cmds: getCommands(),
        api: new PokeAPI(),
        cache: new Cache(interval),
        pokedex: {},
    };
}