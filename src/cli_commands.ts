import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        catch: {
            name: "catch <pokemon>",
            description: "Attempt to catch <Pokemon>",
            callback: commandCatch,
        },
        exit: {
            name: "exit",
            description: "Exits the Pokedex",
            callback: commandExit,
        },
        explore: {
            name: "explore <area>",
            description: "Displays Pokemon in <area>",
            callback: commandExplore,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        inspect: {
            name: "inspect <pokemon>",
            description: "Print information about <Pokemon> (if caught)",
            callback: commandInspect,
        },
        map: {
            name: "map",
            description: "Display 20 location areas",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Display previous 20 location areas",
            callback: commandMapb,
        },
        pokedex: {
            name: "pokedex",
            description: "Display contents of the Pokedex",
            callback: commandPokedex,
        }
    };
}