# Abstract Factory 🏭️

**Intenção Oficial:** definir uma interface para criação de famílias de objetos relacionados ou dependentes sem especificar suas classes concretas.

> Factories, em geral, são funções que criam objetos!

- Geralmente composto por múltiplos Factory Methods
- Visa agrupar famílias de produtos compatíveis
- Single Responsability Principle: código de criação vs. código de uso
- Foco em interfaces

## Prós e Contras ❕

| Prós ✅                                        | Contras 🚫                                                      |
| --------------------------------------------- | -------------------------------------------------------------- |
| Open/Closed Principle                         | Muitas classes e maior complexidade será introduzida no código |
| Single Responsability Principle               |                                                                |
| Os produtos sempre serão compatíveis entre si |                                                                |

## UML 🟦

![UML de exemplo do singleton](./uml.excalidraw.png)

## Implementação 🧑‍💻

```ts
interface Button { }
interface Form { }

interface UIElementFactory {
    createButton(): Button;
    createForm(): Form;
}

class ButtonWindows implements Button { }
class FormWindows implements Form { }

class UIElementFactoryWindows implements UIElementFactory {
    createButton(): ButtonWindows {
        return new ButtonWindows();
    }

    createForm(): FormWindows {
        return new FormWindows();
    }
}

class ButtonLinux implements Button { }
class FormLinux implements Form { }

class UIElementFactoryLinux implements UIElementFactory {
    createButton(): ButtonLinux {
        return new ButtonLinux();
    }

    createForm(): FormLinux {
        return new FormLinux();
    }
}
```
