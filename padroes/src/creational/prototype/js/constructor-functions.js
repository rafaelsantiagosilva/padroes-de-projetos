function Person(name, age) {
    this.name = name;
    this.age = age;
}

const personProto = {
    name: "Luiz",
    lastName: "Miranda",
    age: 30,

    fullName() {
        return `${this.name} ${this.lastName}`
    }
}

Person.prototype = Object.create(personProto);

const person1 = new Person("John", "Doe", 30);
console.log(person1.fullName());
