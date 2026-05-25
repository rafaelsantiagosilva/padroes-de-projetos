export interface Prototype {
    clone(): Prototype;
}

class Address {
    constructor(public street: string, public number: number) { }
}

export class Person implements Prototype {
    public addresses: Address[] = [];

    constructor(public name: string, public age: number) { }

    clone(): this {
        const newObject = Object.create(this);
        return newObject;
    }

    addAddress(address: Address) {
        this.addresses.push(address);
    }
}

const person1 = new Person("John", 67);
person1.addAddress(new Address("Av Brasil", 42));

const person2 = person1.clone();

person1.addresses[0].street = "foo";

person2.name = "mary";
console.log(person2.name);
console.log(person2.addresses);