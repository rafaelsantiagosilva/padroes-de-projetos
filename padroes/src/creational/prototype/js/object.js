const personProto = {
    name: "Luiz",
    lastName: "Miranda",
    age: 30,

    fullName() {
        return `${this.name} ${this.lastName}`
    }
}

const person1 = Object.create(personProto);
console.log(person1); // objeto vazio
console.log(person1.name); // se eu chamar um atributo que não existe, vai recorrer ao prototype
