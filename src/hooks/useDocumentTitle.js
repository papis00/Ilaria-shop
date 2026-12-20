import { useEffect } from 'react';

const BASE_TITLE = 'Ilaria Shop';

// Met à jour le titre de l'onglet : utile pour l'accessibilité et le référencement.
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE_TITLE}` : BASE_TITLE;
    return () => {
      document.title = BASE_TITLE; // on remet le titre par défaut en quittant la page
    };
  }, [title]);
}
