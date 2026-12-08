// validation des formulaires

const EMAIL = /^[^/s]+@[^\s@]+\.[^\s@]{2,}$/; // papis@gmail.com

// Numeros senegalais: 70, 75, 76, 77, 78 + 7 chiffres, avec ou sans +221 

const PHONE_SN = /^(\+221)?7[05678]\d{7}$/; // +33 05 46932993

export const isEmail = (value) => EMAIL.test(value.trim());
export const isPhone = (value) => PHONE_SN.test(value.replace(/\s/g, ''));


export function validateLogin({ email, password }) {
    const errors = {}
    if (!isEmail(email)) errors.email = 'Entrez une adresse email valide.';
    if (!password) errors.password = 'Entrez votre mot de passe.';
    return errors;
}

export function validateRegister({ name, email, password, confirm }) {
    const errors = {};
    if (name.trim().length < 2) errors.name = 'Le nom doit contenir au moins 2 caracteres.';
    if (!isEmail(email)) errors.email = 'Entrez une adresse email valide ';
    if (password.length < 8) errors.password = 'Au moins 8 caracteres';
    else if (!/\d/.test(password)) errors.password = 'Ajoutez au moins un chiffre';
    if (confirm !== password) errors.confirm = 'Les mots de passe ne correspondent pas.';

    return errors;

}

export function validateCheckout({ fullName, email, phone, address, city }) {
    const errors = {};
    if (fullName.trim().length < 3) errors.fullName = 'Entrez votre nom complet.';
    if (!isEmail(email)) errors.email = 'Entrez une adresse email valide.';
    if (!isPhone(phone)) errors.phone = 'Numero invalide (ex. 77 123 45 67).';
    if (address.trim().length < 6) errors.address = 'Entrez une adresse de livraison precise.';
    if (!city) errors.city = 'Choisissez une ville.';

    return errors;

}



// ^ : Debut de la c
// $ : fin de la chaine 
//[^/s@]+ : Un ou plusieurs caracteres qui ne sont ni des espaces ni @

// @ : le symbole @ est obligatoire

// \. : un point est obligatoire

// [^\s@]{2,} Au moins 2 caracteres sans espace ni @
// \d : un chiffre de 0 a 9

EMAIL.test("papis@gmail.com"); // true
EMAIL.test("papis@gmail"); // false
EMAIL.test("papis gmail.com"); // false
EMAIL.test("papis@"); // false

