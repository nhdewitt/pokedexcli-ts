import { createInterface } from 'node:readline';
import { getCommands } from "./cli_commands.js";
import { relative } from 'node:path';

export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });

    rl.prompt();

    rl.on("line", async (input: string) => {
        const ans = cleanInput(input);
        if (ans.length === 0) { rl.prompt(); return; }

        const cmds = getCommands();
        const cmd = cmds[ans[0]];
        if (cmd) { cmd.callback(cmds); }
        else { console.log("Unknown command"); }
        
        rl.prompt();
    });
}

export function cleanInput(input: string): string[] {
    const spl = input.toLowerCase().trim().split(" ");
    return spl.filter((s) => s !== "");
}

