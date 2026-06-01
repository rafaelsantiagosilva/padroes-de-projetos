import { ProductComposed, ProductLeaf } from "./product-composite";

const pen = new ProductLeaf("Caneta", 4.00);
const smartphone = new ProductLeaf("Smartphone", 1_999.99);
const tShirt = new ProductLeaf("Camiseta", 140.00);

const productBox = new ProductComposed(pen, smartphone, tShirt); // composite

console.table(productBox);
console.log(productBox.getPrice());

const tablet = new ProductLeaf("Tablet", 2_000);
const kindle = new ProductLeaf("Kindle", 300);

const anotherProductBox = new ProductComposed(tablet, kindle);
productBox.add(anotherProductBox);

console.log(productBox);
console.log(productBox.getPrice());