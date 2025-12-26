/**
 * Página Home - Busca e Favorita Repositórios do GitHub
 */

import React, { useState } from 'react';
import useRepositories from '../../hooks/useRepositories';
import RepositoryCard from '../../components/RepositoryCard';

export default function Home() {
    // Estados
    const [searchQuery, setSearchQuery] = useState('');
    const [favorites, setFavorites] = useState([]);

    // Hook customizado para buscar repositórios
    const { repositories, loading, error, totalCount, search } = useRepositories();

    /**
     * Handler para mudança no input de busca
     */
    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        search(query);
    };

    /**
     * Toggle favorito (adiciona ou remove)
     */
    const handleToggleFavorite = (repository) => {
        const isFavorited = favorites.some(fav => fav.id === repository.id);

        if (isFavorited) {
            setFavorites(prev => prev.filter(fav => fav.id !== repository.id));
        } else {
            setFavorites(prev => [...prev, repository]);
        }
    };

    /**
     * Verifica se um repositório está favoritado
     */
    const isFavorited = (repositoryId) => {
        return favorites.some(fav => fav.id === repositoryId);
    };

    return (
        <div className="app-container">
            {/* Header */}
            <header className="app-header text-center">
                <h1>My Favorite Repos</h1>
                <p className="text-secondary">
                    Descubra e favorite seus repositórios favoritos do GitHub
                </p>
            </header>

            {/* Search Container */}
            <div className="search-container text-center">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Buscar repositórios... (ex: react, vue, nodejs)"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    autoFocus
                />
                {totalCount > 0 && !loading && (
                    <p className="text-secondary" style={{ marginTop: 'var(--space-2)', fontSize: 'var(--font-size-sm)' }}>
                        {totalCount.toLocaleString()} repositórios encontrados
                    </p>
                )}
            </div>

            {/* Loading State */}
            {loading && (
                <div className="text-center" style={{ padding: 'var(--space-8)' }}>
                    <div className="loading" style={{ margin: '0 auto' }}></div>
                    <p className="text-secondary" style={{ marginTop: 'var(--space-4)' }}>
                        Buscando repositórios...
                    </p>
                </div>
            )}

            {/* Error State */}
            {error && !loading && (
                <div className="empty-state">
                    <div className="empty-state-icon">⚠️</div>
                    <h2 className="empty-state-title">Ops! Algo deu errado</h2>
                    <p className="empty-state-description">{error}</p>
                </div>
            )}

            {/* Results List */}
            {!loading && !error && repositories.length > 0 && (
                <div style={{ marginTop: 'var(--space-6)' }}>
                    {repositories.map((repo) => (
                        <RepositoryCard
                            key={repo.id}
                            repository={repo}
                            onFavorite={handleToggleFavorite}
                            isFavorited={isFavorited(repo.id)}
                        />
                    ))}
                </div>
            )}

            {/* Empty State - No Search */}
            {!loading && !error && repositories.length === 0 && searchQuery === '' && (
                <div className="empty-state">
                    <div className="empty-state-icon">📦</div>
                    <h2 className="empty-state-title">Nenhum repositório ainda</h2>
                    <p className="empty-state-description">
                        Comece buscando repositórios do GitHub para adicionar aos seus favoritos
                    </p>
                </div>
            )}

            {/* Empty State - No Results */}
            {!loading && !error && repositories.length === 0 && searchQuery !== '' && (
                <div className="empty-state">
                    <div className="empty-state-icon">🔍</div>
                    <h2 className="empty-state-title">Nenhum resultado encontrado</h2>
                    <p className="empty-state-description">
                        Tente buscar com outros termos
                    </p>
                </div>
            )}

            {/* Favorites Section */}
            {favorites.length > 0 && (
                <div style={{ marginTop: 'var(--space-12)', paddingTop: 'var(--space-8)', borderTop: '2px solid var(--border-primary)' }}>
                    <h2 style={{ marginBottom: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                        <span>⭐</span>
                        <span>Meus Favoritos ({favorites.length})</span>
                    </h2>
                    {favorites.map((repo) => (
                        <RepositoryCard
                            key={repo.id}
                            repository={repo}
                            onFavorite={handleToggleFavorite}
                            isFavorited={true}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
