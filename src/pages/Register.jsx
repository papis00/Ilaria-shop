import { useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Field from '../components/Field.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { validateRegister } from '../utils/validators.js';
import './Auth.css';

export default function Register() {
  useDocumentTitle('Inscription');
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;

  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);

  if (user) return <Navigate to={from ?? '/compte'} replace />;

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateRegister(values);
    setErrors(found);
    setServerError('');
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    setSubmitting(true);
    try {
      await register(values);
      navigate(from ?? '/compte', { replace: true });
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  }

  return (
    <div className="container auth">
      <div className="card auth-card">
        <h1>Créer un compte ✨</h1>
        <p className="muted">Quelques secondes suffisent.</p>

        <form ref={formRef} onSubmit={handleSubmit} noValidate>
          <Field label="Nom complet" name="name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
          <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
          <Field label="Mot de passe" name="password" type="password" autoComplete="new-password" hint="8 caractères minimum, avec un chiffre." value={values.password} onChange={handleChange} error={errors.password} />
          <Field label="Confirmer le mot de passe" name="confirm" type="password" autoComplete="new-password" value={values.confirm} onChange={handleChange} error={errors.confirm} />
          {serverError && <p className="form-error" role="alert">{serverError}</p>}
          <button className="btn btn-primary btn-lg" disabled={submitting}>
            {submitting ? 'Création…' : 'Créer mon compte'}
          </button>
        </form>

        <p className="auth-alt">
          Déjà inscrit ? <Link to="/connexion" state={location.state}>Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
