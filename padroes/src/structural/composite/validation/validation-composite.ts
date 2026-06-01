// Component
export abstract class ValidationComponent {
    abstract validate(value: unknown): boolean;
}

// Leafs
export class ValidateEmail extends ValidationComponent {
    validate(value: unknown): boolean {
        if (typeof value !== "string") return false;
        return /@/.test(value);
    }
}

export class ValidateString extends ValidationComponent {
    validate(value: unknown): boolean {
        return typeof value === "string";
    }
}

export class ValidateNumber extends ValidationComponent {
    validate(value: unknown): boolean {
        return typeof value === "number";
    }
}

// Composite
export class ValidationComposite extends ValidationComponent {
    private readonly children: ValidationComponent[] = [];

    constructor(...validations: ValidationComponent[]) {
        super();
        this.children = validations;
    }

    add(...validations: ValidationComponent[]) {
        validations.forEach(validation => this.children.push(validation));
    }

    validate(value: unknown): boolean {
        for (const child of this.children) {
            const validation = child.validate(value);
            if (!validation) return false;
        }

        return true;
    }

}