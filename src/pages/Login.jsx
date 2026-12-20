import { useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Field from '../components/Field.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { validateLogin } from '../utils/validators.js';
import './Auth.css';

export default function Login() {
  useDocumentTitle('Connexion');
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // ProtectedRoute nous a envoyé ici avec state.from : la page qu'on voulait voir.
  const from = location.state?.from;

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);

  // Déjà connecté ? Inutile de voir ce formulaire.
  if (user) return <Navigate to={from ?? '/compte'} replace />;

  // Un seul gestionnaire pour tous les champs, grâce à l'attribut name.
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined })); // on efface l'erreur en corrigeant
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateLogin(values);
    setErrors(found);
    setServerError('');
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus(); // useRef : focus sur le 1er champ en erreur
      return;
    }

    setSubmitting(true);
    try {
      await login(values);
      navigate(from ?? '/compte', { replace: true }); // replace : « Retour » ne ramène pas au formulaire
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  }

  return (
    <div className="container auth">
      <div className="card auth-card">
        <h1>Bon retour 👋</h1>
        <p className="muted">Connectez-vous pour suivre vos commandes.</p>
        {from && <p className="form-info">Connectez-vous pour accéder à cette page.</p>}

        <form ref={formRef} onSubmit={handleSubmit} noValidate>
          <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
          <Field label="Mot de passe" name="password" type="password" autoComplete="current-password" value={values.password} onChange={handleChange} error={errors.password} />
          {serverError && <p className="form-error" role="alert">{serverError}</p>}
          <button className="btn btn-primary btn-lg" disabled={submitting}>
            {submitting ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>

        <p className="auth-alt">
          Pas encore de compte ? <Link to="/inscription" state={location.state}>Créer un compte</Link>
        </p>
      </div>
    </div>
  );
}
