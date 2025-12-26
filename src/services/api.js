/**
 * Cliente Axios configurado para a API do GitHub
 */

import axios from 'axios';

/**
 * Instância do Axios configurada para a API do GitHub
 */
const api = axios.create({
    baseURL: 'https://api.github.com',
    headers: {
        'Accept': 'application/vnd.github.v3+json',
    },
    timeout: 10000, // 10 segundos
});

/**
 * Interceptor de requisição
 * Adiciona headers ou tokens se necessário
 */
api.interceptors.request.use(
    (config) => {
        // Aqui você pode adicionar tokens de autenticação se necessário
        // const token = localStorage.getItem('github_token');
        // if (token) {
        //   config.headers.Authorization = `token ${token}`;
        // }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Interceptor de resposta
 * Trata erros de forma centralizada
 */
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Tratamento centralizado de erros
        if (error.response) {
            // Erro da API (4xx, 5xx)
            const { status, data } = error.response;

            switch (status) {
                case 403:
                    console.error('Rate limit excedido');
                    break;
                case 404:
                    console.error('Recurso não encontrado');
                    break;
                case 422:
                    console.error('Validação falhou');
                    break;
                default:
                    console.error('Erro na API:', data.message || 'Erro desconhecido');
            }
        } else if (error.request) {
            // Erro de rede
            console.error('Erro de conexão');
        } else {
            // Outro tipo de erro
            console.error('Erro:', error.message);
        }

        return Promise.reject(error);
    }
);

export default api;
