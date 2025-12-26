/**
 * Custom hook para buscar detalhes de um repositório específico
 */

import { useState, useEffect } from 'react';
import { getRepository } from '../services/githubService';

export const useRepositoryDetails = (owner, repo) => {
    const [repository, setRepository] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!owner || !repo) {
            setLoading(false);
            return;
        }

        const fetchRepository = async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await getRepository(owner, repo);
                setRepository(data);
            } catch (err) {
                console.error('Erro ao buscar repositório:', err);

                if (err.response) {
                    const { status } = err.response;

                    if (status === 404) {
                        setError('Repositório não encontrado.');
                    } else if (status === 403) {
                        setError('Limite de requisições excedido. Tente novamente mais tarde.');
                    } else {
                        setError('Erro ao buscar repositório. Tente novamente.');
                    }
                } else {
                    setError('Erro de conexão. Verifique sua internet.');
                }

                setRepository(null);
            } finally {
                setLoading(false);
            }
        };

        fetchRepository();
    }, [owner, repo]);

    return {
        repository,
        loading,
        error,
    };
};

export default useRepositoryDetails;
