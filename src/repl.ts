import { State } from './state.js';

export function startREPL(s: State) {
    s.rl.prompt();

    s.rl.on("line", async (input: string) => {
        const ans = cleanInput(input);
        if (ans.length === 0) { s.rl.prompt(); return; }

        const cmd = s.cmds[ans[0]];
        if (cmd) { await cmd.callback(s, ...ans.slice(1)); }
        else { console.log("Unknown command"); }
        
        s.rl.prompt();
    });
}

export function cleanInput(input: string): string[] {
    const spl = input.toLowerCase().trim().split(" ");
    return spl.filter((s) => s !== "");
}

