import { registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';

@ValidatorConstraint({ name: 'isContactValide', async: false })
export class CustomContentConstraint implements ValidatorConstraintInterface {
  validate(value: any) {
    return typeof value === 'string' && isContactValideFunction(value);
  }
}

/**
 * check if a contact number match certain rules like:
 *  - beginning with 038, 032, 034...(only those available in madagascar)
 *  - the length should be 10
 */
export function IsContactValide(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: CustomContentConstraint,
    });
  };
}

export function isContactValideFunction(arg: string){
    const contact = arg.toString();
    const patternCheckingIfContactIsOnlyDigitsAndIsAtleastLength10 = /^\d{10}/g;
    const patternCheckingIfContactBeginWithStandardContactsFromMadagascar = /^(038|034|032|037)/g;
    const hasOnlyNumbersAndIsAtleast10 =
    patternCheckingIfContactIsOnlyDigitsAndIsAtleastLength10.test(contact);
    const hasValidBegining = patternCheckingIfContactBeginWithStandardContactsFromMadagascar.test(contact);
    return hasOnlyNumbersAndIsAtleast10 && hasValidBegining;
}
