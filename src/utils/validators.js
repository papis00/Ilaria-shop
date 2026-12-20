// Validation des formulaires : fonctions pures qui renvoient un objet d'erreurs.
// Objet vide = formulaire valide. Facile à tester sans React.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Numéros sénégalais : 70, 75, 76, 77, 78 + 7 chiffres, avec ou sans +221
const PHONE_SN = /^(\+221)?7[05678]\d{7}$/;

export const isEmail = (value) => EMAIL.test(value.trim());
export const isPhone = (value) => PHONE_SN.test(value.replace(/\s/g, ''));

export function validateLogin({ email, password }) {
  const errors = {};
  if (!isEmail(email)) errors.email = 'Entrez une adresse email valide.';
  if (!password) errors.password = 'Entrez votre mot de passe.';
  return errors;
}

export function validateRegister({ name, email, password, confirm }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Le nom doit contenir au moins 2 caractères.';
  if (!isEmail(email)) errors.email = 'Entrez une adresse email valide.';
  if (password.length < 8) errors.password = 'Au moins 8 caractères.';
  else if (!/\d/.test(password)) errors.password = 'Ajoutez au moins un chiffre.';
  if (confirm !== password) errors.confirm = 'Les mots de passe ne correspondent pas.';
  return errors;
}

export function validateCheckout({ fullName, email, phone, address, city }) {
  const errors = {};
  if (fullName.trim().length < 3) errors.fullName = 'Entrez votre nom complet.';
  if (!isEmail(email)) errors.email = 'Entrez une adresse email valide.';
  if (!isPhone(phone)) errors.phone = 'Numéro invalide (ex. 77 123 45 67).';
  if (address.trim().length < 6) errors.address = 'Entrez une adresse de livraison précise.';
  if (!city) errors.city = 'Choisissez une ville.';
  return errors;
}
