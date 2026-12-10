import { useEffect } from 'react';

const BASE_TITLE = 'Ilaria Shop';

// Mettre a jour le titre de l'onglet: utile pour l'accessibilite

export function useDocumentTitle(title) {
    useEffect(() => {
        document.title = title ? `${title} . ${BASE_TITLE}` : BASE_TITLE;
        return () => {
            document.title = BASE_TITLE; // on remet le titre par defaut en quittant la page 
        }
    })
}