# Singleton 🎳

**Intenção Oficial:** garantir que uma classe tenha somente uma instância no programa e fornecer um ponto de acesso _global_.

- Geralmente usado para acesso a **recursos compartilhados**
- Objetos de configuração do sistema
- Pode **substituir** variáveis globais

> O singleton **protege instâncias com encapsulamento!**

## Prós e Contras ❕

| Prós ✅                                                           | Contras 🚫                                                                                   |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Acesso controlado                                                | + Difícil de testar                                                                         |
| Fácil permitir um número maior de instâncias, caso mude de ideia | Viola o S do SOLID                                                                          |
| Lazy Instantiation - O singleton só é criado no momento do uso   | Tratamento especial em caso de concorrência                                                 |
| Substitui variáveis globais                                      | Um dos autores falou que seria o único padrão a ser  [removido](https://bit.ly/nosingleton) |

## UML 🟦

![UML de exemplo do singleton](./uml.excalidraw.png)

## Implementação 🧑‍💻

```ts
class Singleton {
    private static _instance: Singleton | null = null;

    private constructor() {

    }

    static get instance(): Singleton {
        if (Singleton._instance === null)
            Singleton._instance = new Singleton();

        return Singleton._instance;
    }
}

const instance1 = Singleton.instance;
const instance2 = Singleton.instance;
console.log(instance1 === instance2); // true
```
