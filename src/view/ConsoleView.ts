import readline from 'readline';

export class ConsoleView {
    private rl: readline.Interface;

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    public async getUserInput(prompt: string): Promise<string> {
        return new Promise((resolve) => {
            this.rl.question(prompt, (answer) => {
                resolve(answer);
            });
        });
    }

    public displayMessage(message: string): void {
        console.log(message);
    }

    public close(): void {
        this.rl.close();
    }
}