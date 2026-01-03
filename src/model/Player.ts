export class Player {
    private inventory: string[] = [];

    addItem(item: string): void {
        this.inventory.push(item);
        console.log(`Получен предмет: ${item}`);
    }

    removeItem(item: string): void {
        const index = this.inventory.indexOf(item);
        if (index > -1) {
            this.inventory.splice(index, 1);
        }
    }

    hasItem(item: string): boolean {
        return this.inventory.includes(item);
    }

    getInventory(): string[] {
        return [...this.inventory];
    }
}