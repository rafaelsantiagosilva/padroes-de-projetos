# Prototype 🗃️

**Intenção Oficial:** especificar os tipos de objetos a serem criados usando uma _instância-protótipo_ e criar novos objetos pela cópia desse protótipo.

> JS/TS são linguagens baseadas em protótipos!

- O tipo de objeto é baseado no protótipo
- Normalmente usado para evitar a recriação de objetos caros
- Evita **exagero** de subclasses

## Prós e Contras ❕

| Prós ✅                              | Contras 🚫                                                                      |
| ----------------------------------- | ------------------------------------------------------------------------------ |
| Oculta classes concretas do cliente | Clonar objetos que tem referências para outros objetos pode ser super complexo |
| Ajuda na criação de objetos caros   |                                                                                |
| Evita explosão de subclasses        |                                                                                |

## UML 🟦

![UML de exemplo do singleton](./uml.excalidraw.png)

## Implementação 🧑‍💻

```ts
interface Prototype {
    clone(): Prototype;
}

class Person implements Prototype {
    constructor(public name: string, public age: number) { }

    clone(): this {
        // Não é passagem por referência!
        const newPerson = Object.create(this);
        return newPerson;
    }
}

const person1 = new Person("Luiz", 30);
const person2 = person1.clone();

console.log(person1.name); // Luiz
console.log(person2.name); // Luiz
```
