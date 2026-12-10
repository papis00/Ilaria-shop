// Detecte un clic en dehors d'un element 
import { useEffect, useRef } from "react";


export function useClickOutside(ref, handler, enabled = true) {
    // on garde la derniere version de handler dans une ref
    // ainsi l'ecouteur n'est pas reinstalle a chaque rendu
    const handlerRef = useRef(handler);

    useEffect(() => {
        handlerRef.current = handler;
    })

    useEffect(() => {
        if (!enabled) return undefined;
        const onPointerDown = (event) => {
            if (ref.current && !ref.current.contains(event.target)) handlerRef.current(event)
        }

        document.addEventListener('mousedown', onPointerDown);
        document.addEventListener('touchstart', onPointerDown);

        return () => {
            document.removeEventListener('mousedown', onPointerDown);
            document.removeEventListener('touchestart', onPointerDown);
        };
    }, [ref, enabled]);
}