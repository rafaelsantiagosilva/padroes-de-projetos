export interface Prototype {
    clone(): Prototype;
}

class Address implements Prototype {
    constructor(public street: string, public number: number) { }

    clone(): Address {
        return new Address(this.street, this.number);
    }
}

export class Person implements Prototype {
    public addresses: Address[] = [];

    constructor(public name: string, public age: number) { }

    clone(): Person {
        const newObject = new Person(this.name, this.age);
        newObject.addresses = this.addresses.map(item => item.clone());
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