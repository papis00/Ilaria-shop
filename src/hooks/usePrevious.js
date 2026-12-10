import { useEffect, useRef } from "react";

// Renvoie la valeur qu'avait 'value' au rendu precedent
// une ref ne declenche pas de rendu quand on modifie: parfait pour << se souvenir >>

export function usePrevious(value) {
    const ref = useRef();

    useEffect(() => {
        ref.current = value; // mis a jour apres le rendu
    }, [value]);

    return ref.current; // pendant le rendu, on lit encore l'ancienne valeur
}