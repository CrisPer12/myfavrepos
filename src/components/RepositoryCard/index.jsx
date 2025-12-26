/**
 * Componente de Card de Repositório
 */

import React from 'react';
import { Link } from 'react-router-dom';

const RepositoryCard = ({ repository, onFavorite, isFavorited = false }) => {
    const {
        name,
        description,
        html_url,
        stargazers_count,
        forks_count,
        watchers_count,
        language,
        owner,
    } = repository;

    /**
     * Formata números grandes
     */
    const formatNumber = (num) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
        return num.toString();
    };

    return (
        <div className="repo-card">
            <div className="repo-card-header">
                <div>
                    <h3 className="repo-card-title">
                        <Link to={`/repository/${owner?.login}/${name}`}>
                            {name}
                        </Link>
                    </h3>
                    <p className="text-secondary" style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>
                        {owner?.login}
                    </p>
                </div>
                <button
                    className={`btn-favorite ${isFavorited ? 'favorited' : ''}`}
                    onClick={() => onFavorite?.(repository)}
                    aria-label={isFavorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                >
                    {isFavorited ? '⭐ Favoritado' : '☆ Favoritar'}
                </button>
            </div>

            {description && (
                <p className="repo-card-description">{description}</p>
            )}

            <div className="repo-card-footer">
                <div className="repo-stat">
                    <span>⭐</span>
                    <span>{formatNumber(stargazers_count)} stars</span>
                </div>
                <div className="repo-stat">
                    <span>🔀</span>
                    <span>{formatNumber(forks_count)} forks</span>
                </div>
                <div className="repo-stat">
                    <span>👁️</span>
                    <span>{formatNumber(watchers_count)} watchers</span>
                </div>
                {language && (
                    <div className="repo-stat">
                        <span className="badge">{language}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RepositoryCard;
