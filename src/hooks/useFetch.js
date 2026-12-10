import { useCallback, useEffect, useState } from "react";

// charge les donnees asynchrones et expose { data , loading, error, reload}

export function useFetch(fetcher, deps = []) {
    const [state, setState] = useState({ data: null, loading: true, error: null});
    const [ticket, setTicket] = useState(0); // incremente par reload() pour relancer l'effet

    useEffect(() => {
        let ignore = false;

        setState((s) => ({ ...s, loading: true, error: null }));

        fetcher()
            .then((data) => !ignore && setState({ data, loading: false, error: null}))
            .catch((error) => !ignore && setState({ data: null, loading: false, error }))

            return () => {
                ignore = true
            };
    }, [...deps, ticket])

    const reload = useCallback(() => setTicket((t) => t + 1), []);
    return { ...state, reload }
}