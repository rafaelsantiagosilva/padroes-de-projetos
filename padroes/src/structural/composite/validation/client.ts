import { ValidateEmail, ValidateString, ValidationComposite } from "./validation-composite";

const validationComposite = new ValidationComposite(
    new ValidateString(),
    new ValidateEmail(),
);

console.log(validationComposite.validate(1234));
console.log(validationComposite.validate("papapapa"));
console.log(validationComposite.validate("papapapa@email.com"));