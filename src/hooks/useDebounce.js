import { useEffect, useState } from "react";

// Renvoie 'value ' avec un retard de 'delay' ms. Tant que l'utilisateur continue 
// de taper, la valeur retournee ne bouge pas : on evite de filtrer a chaque lettre

export function useDebounce(value, delay = 350) {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);

        // nettoyage: si 'value' change avant la fin du delai, on annule le miniteur
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debounced;
}