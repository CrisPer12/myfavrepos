/**
 * Custom hook para buscar repositórios do GitHub
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { searchRepositories } from '../services/githubService';

export const useRepositories = () => {
    const [repositories, setRepositories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [totalCount, setTotalCount] = useState(0);

    const debounceTimer = useRef(null);

    /**
     * Busca repositórios com debounce
     */
    const search = useCallback((query, options = {}) => {
        // Limpa o timer anterior
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        // Se a query estiver vazia, limpa os resultados
        if (!query || query.trim() === '') {
            setRepositories([]);
            setTotalCount(0);
            setError(null);
            setLoading(false);
            return;
        }

        // Debounce de 500ms
        debounceTimer.current = setTimeout(async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await searchRepositories(query, options);
                setRepositories(data.items || []);
                setTotalCount(data.total_count || 0);
            } catch (err) {
                console.error('Erro ao buscar repositórios:', err);

                // Tratamento de erros específicos
                if (err.response) {
                    const { status } = err.response;

                    if (status === 403) {
                        setError('Limite de requisições excedido. Tente novamente mais tarde.');
                    } else if (status === 422) {
                        setError('Busca inválida. Tente outro termo.');
                    } else {
                        setError('Erro ao buscar repositórios. Tente novamente.');
                    }
                } else {
                    setError('Erro de conexão. Verifique sua internet.');
                }

                setRepositories([]);
                setTotalCount(0);
            } finally {
                setLoading(false);
            }
        }, 500);
    }, []);

    /**
     * Limpa os resultados
     */
    const clear = useCallback(() => {
        setRepositories([]);
        setTotalCount(0);
        setError(null);
        setLoading(false);
    }, []);

    // Cleanup
    useEffect(() => {
        return () => {
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }
        };
    }, []);

    return {
        repositories,
        loading,
        error,
        totalCount,
        search,
        clear,
    };
};

export default useRepositories;
