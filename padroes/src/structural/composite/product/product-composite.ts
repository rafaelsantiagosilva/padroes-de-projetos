export abstract class ProductComponent {
    abstract getPrice(): number;

    add(product: ProductComponent): void { }
    remove(product: ProductComponent): void { }
}

export class ProductLeaf extends ProductComponent {
    constructor(public name: string, public price: number) {
        super();
    }

    getPrice(): number {
        return this.price;
    }
}

export class ProductComposed extends ProductComponent {
    private children: ProductComponent[] = [];

    constructor(...products: ProductComponent[]) {
        super();
        this.add(...products);
    }

    getPrice(): number {
        return this.children.reduce((sum, child) => sum + child.getPrice(), 0);
    }

    add(...products: ProductComponent[]): void {
        products.forEach(product => this.children.push(product));
    }

    remove(product: ProductComponent): void {
        const productIndex = this.children.indexOf(product);

        if (productIndex !== -1) this.children.splice(productIndex, 1);
    }
}