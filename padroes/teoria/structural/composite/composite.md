# Composite 🪆

**Intenção Oficial:** Compor objetos em estruturas de árvore para representar hierarquias partes/todo. É possível usar as partes e o todo.

- Estruturas tratadas **hierarquicamente**
- Solução para tratar **estruturas complexas** de maneira uniforme
- **Composição** invés de herança

> Tratar objetos compostos como objetos individuais **da mesma maneira!**

## Prós e Contras ❕

| Prós ✅                                                                                 | Contras 🚫                                                        |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| É fácil criar objetos complexos por compisção                                          | Pode quebrar o princípio de segregação de interface (I do SOLID) |
| É fácil gerar uma hierarquia de objetos                                                |                                                                  |
| É fácil usar polimorfismo e recursão                                                   |                                                                  |
| É fácil adicionar novos tipos de elementos na mesma estrutura (_Open-Close Principle_) |                                                                  |

## UML 🟦

![UML de exemplo do singleton](./uml.excalidraw.png)
