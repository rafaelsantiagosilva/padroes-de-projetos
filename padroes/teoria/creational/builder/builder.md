# Builder 🏗️

**Intenção Oficial:** separar a construção de um objeto complexo da sua representação de modo que o mesmo processo de construção possa criar diferentes representações.

> Separar o código de criação do de uso

- Objetos complexos:
  - Construtores muito complexos
  - Composição de vários objetos
  - Algoritmo de criação
- Permite criar em etapas
- **Method Chaining**
- O objeto final pode variar de acordo com a necessidade
- É um padrão complexo

## Prós e Contras ❕

| Prós ✅                                           | Contras 🚫                              |
| ------------------------------------------------ | -------------------------------------- |
| Sepera criação de utilização                     | O código final pode ser muito complexo |
| O cliente não precisa criar objetos diretamente  |                                        |
| O mesmo código pode construir objetos diferentes |                                        |
| Ajudam em S e O do SOLID                         |                                        |

## UML 🟦

![UML de exemplo do singleton](./uml.excalidraw.png)

- Director: chama os métodos do builder na ordem necessária
- Product: o que vai ser criado

## Implementação 🧑‍💻

```ts
class Person {
    constructor(
        public name?: string,
        public age?: number
    ) { }
}

class PersonBuilder {
    private person = new Person();

    newPerson() {
        this.person = new Person();
    }

    setName(name: string): this {
        this.person.name = name;
        return this;
    }

    setAge(age: number): this {
        this.person.age = age;
        return this;
    }

    getResult(): Person {
        return this.person;
    }
}

const builder = new PersonBuilder();
const person1 = builder.setName("Luiz").setAge(30).getResult();

builder.newPerson();

const person2 = personBuilder.setName("Maria").setAge(50).getResult();
```
