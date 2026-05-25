# Factory Method 👨‍🏭

**Intenção Oficial:** definir uma interface para criar um objeto mas deixar as subclasses decidirem que classe instanciar.

> Factories, em geral, são funções que criam objetos!

- O Factory Method permite adiar a instanciação para as subclasses.
- Oculta o código de instanciação do cliente
- É obtido através de herança
- `O` do `SOLID`: criar novas factories sem alterar código existente
- Parâmetros para definir o tipo de objeto e seus atributos
- DRY
- Desacoplação do código de criação e do código de uso

## Prós e Contras ❕

| Prós ✅                          | Contras 🚫                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| Open/Closed Principle           | Se usado de forma equivocada, pode causar explosão de subclasses |
| Single Responsability Principle |                                                                  |
| Desacoplamento                  |                                                                  |

## UML 🟦

![UML de exemplo do singleton](./uml.excalidraw.png)

## Implementação 🧑‍💻

```ts
interface Product { }

abstract class Creator {
    abstract factoryMethod(): Product;

    createAndShow() {
        const product = this.factoryMethod();
        console.log(product);
    }
}

class ConcreteProduct implements Product { }

class ConcreteCreator extends Creator {
    public factoryMethod() {
        return new ConcreteProduct();
    }
}

const creator = new ConcreteCreator();
const product = creator.factoryMethod();
```
