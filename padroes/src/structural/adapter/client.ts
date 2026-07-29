import { EmailValidatorAdapter } from "./validation/email-validator-adapter";
import { type EmailValidatorProtocol } from "./validation/email-validator-protocol";

function validaEmail(email: string, emailValidator: EmailValidatorProtocol): boolean {
    return emailValidator.isEmail(email);
}

validaEmail("john.doe@email.com", new EmailValidatorAdapter());