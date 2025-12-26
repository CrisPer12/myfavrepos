/**
 * Serviço para interagir com a API do GitHub
 */

import api from './api';

/**
 * Busca repositórios no GitHub
 * @param {string} query - Termo de busca
 * @param {Object} options - Opções de busca (page, perPage, sort, order)
 * @returns {Promise<Object>} - Dados da busca
 */
export const searchRepositories = async (query, options = {}) => {
    const {
        page = 1,
        perPage = 30,
        sort = 'stars',
        order = 'desc',
    } = options;

    try {
        const response = await api.get('/search/repositories', {
            params: {
                q: query,
                page,
                per_page: perPage,
                sort,
                order,
            },
        });

        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Obtém detalhes de um repositório específico
 * @param {string} owner - Nome do dono do repositório
 * @param {string} repo - Nome do repositório
 * @returns {Promise<Object>} - Dados do repositório
 */
export const getRepository = async (owner, repo) => {
    try {
        const response = await api.get(`/repos/${owner}/${repo}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Busca repositórios de um usuário
 * @param {string} username - Nome do usuário
 * @param {Object} options - Opções de busca
 * @returns {Promise<Array>} - Lista de repositórios
 */
export const getUserRepositories = async (username, options = {}) => {
    const {
        page = 1,
        perPage = 30,
        sort = 'updated',
        direction = 'desc',
    } = options;

    try {
        const response = await api.get(`/users/${username}/repos`, {
            params: {
                page,
                per_page: perPage,
                sort,
                direction,
            },
        });

        return response.data;
    } catch (error) {
        throw error;
    }
};

export default {
    searchRepositories,
    getRepository,
    getUserRepositories,
};
