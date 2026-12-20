import { useRef, useState } from 'react';
import { useToast } from '../context/ToastContext.jsx';
import { isEmail } from '../utils/validators.js';

// Formulaire d'inscription à la lettre d'information.
export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null); // useRef : pour redonner le focus au champ en cas d'erreur
  const { notify } = useToast();

  function handleSubmit(event) {
    event.preventDefault();
    if (!isEmail(email)) {
      setError('Entrez une adresse email valide.');
      inputRef.current.focus(); // l'utilisateur peut corriger immédiatement
      return;
    }
    setError('');
    setEmail('');
    notify('Merci ! Vous êtes inscrit à la lettre d’information.');
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">Votre adresse email</label>
      <input
        id="newsletter-email"
        ref={inputRef}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="votre@email.com"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'newsletter-error' : undefined}
        autoComplete="email"
      />
      <button type="submit" className="btn btn-primary">S’inscrire</button>
      {error && <p id="newsletter-error" className="newsletter-error" role="alert">{error}</p>}
    </form>
  );
}
