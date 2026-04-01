export function isContactValide(arg: string){
    const contact = arg.toString();
    const patternCheckingIfContactIsOnlyDigitsAndIsAtleastLength10 = /^\d{10}/g;
    const patternCheckingIfContactBeginWithStandardContactsFromMadagascar = /^(038|034|032|037)/g;
    const hasOnlyNumbersAndIsAtleast10 =
    patternCheckingIfContactIsOnlyDigitsAndIsAtleastLength10.test(contact);
    const hasValidBegining = patternCheckingIfContactBeginWithStandardContactsFromMadagascar.test(contact);
    return hasOnlyNumbersAndIsAtleast10 && hasValidBegining;
}