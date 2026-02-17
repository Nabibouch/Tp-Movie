class ShoppingCart {
    private items: {
        id: string;
        name: string;
        price: number;
        quantity: number;
    }[] = [];


    private taxRate: number = 0.2;

    addItem(id: string, name: string, price: number, quantity: number): void {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than 0");
        }

        this.items.push({ id, name, price, quantity });
    }

    removeItem(id: string): void {
        this.items = this.items.filter(item => item.id !== id);
    }

    calculateTotal(): number {
        let total = 0;

        for (const item of this.items) {
            total += item.price * item.quantity;
        }

        if (total > 100) {
            total *= 0.9;
        }

        total += total * this.taxRate;

        return total;
    }

    checkout(userId: string): string {
        const total = this.calculateTotal();

        const orderId = `order_${Date.now()}`;

        this.database[orderId] = {
            userId,
            items: this.items,
            total,
            createdAt: new Date().toISOString(),
            status: "paid"
        };

        this.items = [];

        return orderId;
    }

    getOrder(orderId: string): any {
        return this.database[orderId] ?? null;
    }

    listOrders(): Record<string, any> {
        return this.database;
    }
}
