# Adapter 🔌

**Intenção Oficial:** Converter a interface de uma classe em outra interface esperada pelos clientes.

- Ele **adapta** um código para outro, definindo **limites**, como feito em **arquitetura limpa** por exemplo.
- Não depender de um **terceiro** ou de um **código legado**.

> Permite que certas classes **trabalhem em conjunto**, o que seria impossível sem ele pelas suas interfaces serem _incompatíveis_.

## Prós e Contras ❕

| Prós ✅                                      | Contras 🚫             |
| ------------------------------------------- | --------------------- |
| Descopla o código da aplicação de terceiros | Adiciona complexidade |
| Aplica o _Single-Responsability Principle_  |                       |
| Aplica _Open-Closed Principle_              |                       |

## UML 🟦

![UML de exemplo do singleton](./uml.excalidraw.png)
