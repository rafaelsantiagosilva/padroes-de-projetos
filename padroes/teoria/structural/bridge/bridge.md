# Bridge 🌉

**Intenção Oficial:** desacoplar uma abstração da sua implementação, para cada uma ser independente da outra em suas variações.

- O `Bridge` as faz funcionar **ANTES** que existam.
- Usar quando sabe que vão ter implementações qe **possam variar**.
- Souber que **dá para usar** `Adapter`.
- Saber que dá para dividir em **diversas variantes**.
- Trocar implementações em **tempo de execução**.

## Prós e Contras ❕

| Prós ✅                                      | Contras 🚫             |  |
| ------------------------------------------- | --------------------- |
| Descopla o código da aplicação de terceiros | Adiciona complexidade |
| Aplica o _Single-Responsability Principle_  |                       |
| Aplica _Open-Closed Principle_              |                       |

## UML 🟦

![UML de exemplo do singleton](./uml.excalidraw.png)
