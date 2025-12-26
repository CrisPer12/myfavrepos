/**
 * Página de Detalhes do Repositório
 */

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import useRepositoryDetails from '../../hooks/useRepositoryDetails';

export default function Repository() {
    const { owner, repo } = useParams();
    const { repository, loading, error } = useRepositoryDetails(owner, repo);

    /**
     * Formata data para formato legível
     */
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    };

    /**
     * Formata números grandes
     */
    const formatNumber = (num) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
        return num?.toString() || '0';
    };

    if (loading) {
        return (
            <div className="app-container">
                <div className="text-center" style={{ padding: 'var(--space-16)' }}>
                    <div className="loading" style={{ margin: '0 auto' }}></div>
                    <p className="text-secondary" style={{ marginTop: 'var(--space-4)' }}>
                        Carregando repositório...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="app-container">
                <div className="empty-state">
                    <div className="empty-state-icon">⚠️</div>
                    <h2 className="empty-state-title">Ops! Algo deu errado</h2>
                    <p className="empty-state-description">{error}</p>
                    <Link to="/" style={{ marginTop: 'var(--space-6)', display: 'inline-block' }}>
                        <button>← Voltar para Home</button>
                    </Link>
                </div>
            </div>
        );
    }

    if (!repository) {
        return null;
    }

    return (
        <div className="app-container">
            {/* Breadcrumb */}
            <div style={{ marginBottom: 'var(--space-6)' }}>
                <Link to="/" style={{ fontSize: 'var(--font-size-sm)' }}>
                    ← Voltar para busca
                </Link>
            </div>

            {/* Header do Repositório */}
            <div className="repo-card" style={{ marginBottom: 'var(--space-6)' }}>
                <div style={{ marginBottom: 'var(--space-4)' }}>
                    <h1 style={{ margin: 0, marginBottom: 'var(--space-2)' }}>
                        {repository.name}
                    </h1>
                    <p className="text-secondary" style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>
                        por <strong>{repository.owner?.login}</strong>
                    </p>
                </div>

                {repository.description && (
                    <p style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-6)' }}>
                        {repository.description}
                    </p>
                )}

                {/* Estatísticas */}
                <div className="repo-card-footer" style={{ borderTop: 'none', paddingTop: 0 }}>
                    <div className="repo-stat">
                        <span>⭐</span>
                        <span>{formatNumber(repository.stargazers_count)} stars</span>
                    </div>
                    <div className="repo-stat">
                        <span>🔀</span>
                        <span>{formatNumber(repository.forks_count)} forks</span>
                    </div>
                    <div className="repo-stat">
                        <span>👁️</span>
                        <span>{formatNumber(repository.watchers_count)} watchers</span>
                    </div>
                    <div className="repo-stat">
                        <span>🐛</span>
                        <span>{formatNumber(repository.open_issues_count)} issues</span>
                    </div>
                </div>

                {/* Botão para GitHub */}
                <div style={{ marginTop: 'var(--space-6)' }}>
                    <a href={repository.html_url} target="_blank" rel="noopener noreferrer">
                        <button style={{ width: '100%' }}>
                            Ver no GitHub →
                        </button>
                    </a>
                </div>
            </div>

            {/* Informações Adicionais */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
                {/* Detalhes */}
                <div className="repo-card">
                    <h3 style={{ marginBottom: 'var(--space-4)' }}>📋 Detalhes</h3>

                    {repository.language && (
                        <div style={{ marginBottom: 'var(--space-3)' }}>
                            <strong className="text-secondary">Linguagem:</strong>
                            <span className="badge" style={{ marginLeft: 'var(--space-2)' }}>
                                {repository.language}
                            </span>
                        </div>
                    )}

                    {repository.license && (
                        <div style={{ marginBottom: 'var(--space-3)' }}>
                            <strong className="text-secondary">Licença:</strong>
                            <span style={{ marginLeft: 'var(--space-2)' }}>
                                {repository.license.name}
                            </span>
                        </div>
                    )}

                    <div style={{ marginBottom: 'var(--space-3)' }}>
                        <strong className="text-secondary">Criado em:</strong>
                        <span style={{ marginLeft: 'var(--space-2)' }}>
                            {formatDate(repository.created_at)}
                        </span>
                    </div>

                    <div>
                        <strong className="text-secondary">Atualizado em:</strong>
                        <span style={{ marginLeft: 'var(--space-2)' }}>
                            {formatDate(repository.updated_at)}
                        </span>
                    </div>
                </div>

                {/* Tópicos */}
                {repository.topics && repository.topics.length > 0 && (
                    <div className="repo-card">
                        <h3 style={{ marginBottom: 'var(--space-4)' }}>🏷️ Tópicos</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                            {repository.topics.map((topic, index) => (
                                <span key={index} className="badge">
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Links Adicionais */}
            {(repository.homepage || repository.has_wiki) && (
                <div className="repo-card" style={{ marginTop: 'var(--space-6)' }}>
                    <h3 style={{ marginBottom: 'var(--space-4)' }}>🔗 Links</h3>
                    <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                        {repository.homepage && (
                            <a href={repository.homepage} target="_blank" rel="noopener noreferrer">
                                🌐 Website
                            </a>
                        )}
                        {repository.has_wiki && (
                            <a href={`${repository.html_url}/wiki`} target="_blank" rel="noopener noreferrer">
                                📖 Wiki
                            </a>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
