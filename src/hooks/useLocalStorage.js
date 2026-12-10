import { useEffect, useState } from "react";

// comme useState, mais la valeur survit au rechargement de la page.

// const [theme, setTheme] useLocalStorage('theme', 'light')

export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            if (saved !== null) return JSON.parse(saved);
            
        } catch {
            // JSON corrompu ou stockage bloque (navigation privee) : on ignore
            
        }
        return typeof initialValue === 'function' ? initialValue() : initialValue;
    });

    // Effet : on synchronise le stockage chaque fois que la valeur change 

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            
        } catch {
            // stockage indisponible: l'application continue de fonctionner
            
        }

    }, [key, value]);

    return [value, setValue];

}



