import { useId } from 'react';
import './Field.css';

// Champ de formulaire accessible : étiquette + champ + message d'erreur.
//   <Field label="Email" name="email" type="email" value={…} onChange={…} error={errors.email} />
//   <Field as="select" …><option>…</option></Field>
// useId() génère un identifiant unique et stable : il relie <label htmlFor> au champ,
// même si le composant est utilisé plusieurs fois sur la même page.
export default function Field({ label, name, error, hint, as: Tag = 'input', children, ...props }) {
  const id = useId();
  const messageId = `${id}-msg`;
  const hasMessage = Boolean(error || hint);

  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        name={name} // le « name » permet de retrouver le champ avec form.elements[name]
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={hasMessage ? messageId : undefined}
        {...props}
      >
        {children}
      </Tag>
      {hasMessage && (
        <p id={messageId} className={error ? 'field-msg error' : 'field-msg'} role={error ? 'alert' : undefined}>
          {error || hint}
        </p>
      )}
    </div>
  );
}
