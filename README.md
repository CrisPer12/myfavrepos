<div align="center">

# ⭐ My Favorite Repos

### Descubra, explore e favorite seus repositórios favoritos do GitHub

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Axios](https://img.shields.io/badge/Axios-Latest-5A29E4?style=for-the-badge&logo=axios&logoColor=white)](https://axios-http.com/)
[![React Router](https://img.shields.io/badge/React_Router-7.11.0-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)

![GitHub stars](https://img.shields.io/github/stars/yourusername/myfavrepos?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/myfavrepos?style=social)

</div>

---

## 📖 Sobre o Projeto

**My Favorite Repos** é uma aplicação web moderna e elegante que permite buscar, explorar e favoritar repositórios do GitHub. Com uma interface intuitiva e design sofisticado, você pode descobrir projetos incríveis e manter seus favoritos sempre à mão.

### ✨ Características

🔍 **Busca Inteligente** - Encontre repositórios com debounce automático  
⭐ **Sistema de Favoritos** - Marque seus repositórios preferidos  
📊 **Página de Detalhes** - Veja informações completas de cada repositório  
🎨 **Design Moderno** - Interface elegante com paleta de cores profissional  
📱 **Responsivo** - Funciona perfeitamente em todos os dispositivos  
⚡ **Performance** - Otimizado com Vite e React 19  

---

## 🎨 Preview

<div align="center">

### 🏠 Página Inicial
*Busque repositórios do GitHub em tempo real*

### 📄 Página de Detalhes
*Explore informações completas de cada repositório*

### ⭐ Favoritos
*Mantenha seus repositórios preferidos organizados*

</div>

---

## 🚀 Tecnologias

Este projeto foi construído com as seguintes tecnologias:

<table>
<tr>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
<br>React
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=vite" width="48" height="48" alt="Vite" />
<br>Vite
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=javascript" width="48" height="48" alt="JavaScript" />
<br>JavaScript
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=css" width="48" height="48" alt="CSS" />
<br>CSS3
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=html" width="48" height="48" alt="HTML" />
<br>HTML5
</td>
</tr>
</table>

### 📦 Principais Dependências

- **React 19.2.0** - Biblioteca JavaScript para construir interfaces
- **React Router DOM 7.11.0** - Roteamento para aplicações React
- **Axios** - Cliente HTTP para requisições à API
- **Vite 7.2.4** - Build tool ultrarrápido

---

## 🏗️ Arquitetura

O projeto segue uma arquitetura limpa e escalável:

```
src/
├── 📁 services/          # Camada de serviços (API)
│   ├── api.js           # Cliente Axios configurado
│   └── githubService.js # Serviço específico do GitHub
├── 📁 hooks/            # Custom hooks
│   ├── useRepositories.js       # Hook para buscar repositórios
│   └── useRepositoryDetails.js  # Hook para detalhes
├── 📁 components/       # Componentes reutilizáveis
│   └── RepositoryCard/  # Card de repositório
├── 📁 pages/            # Páginas da aplicação
│   ├── home/           # Página inicial
│   └── repository/     # Página de detalhes
└── 📄 routes.tsx        # Configuração de rotas
```

### 🎯 Princípios Aplicados

✅ **Separation of Concerns** - Separação clara de responsabilidades  
✅ **DRY** - Código reutilizável e sem duplicação  
✅ **Clean Code** - Código legível com documentação JSDoc  
✅ **Component-Based** - Componentização e reutilização  

---

## 🛠️ Instalação e Uso

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

### 📥 Instalação

```bash
# Clone o repositório
git clone https://github.com/yourusername/myfavrepos.git

# Entre no diretório
cd myfavrepos

# Instale as dependências
npm install
```

### ▶️ Executando

```bash
# Modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build de produção
npm run preview
```

A aplicação estará disponível em `http://localhost:5173`

---

## 🎨 Paleta de Cores

<div align="center">

| Cor | HEX | Uso |
|-----|-----|-----|
| ![#353535](https://via.placeholder.com/15/353535/000000?text=+) Graphite | `#353535` | Background principal |
| ![#284b63](https://via.placeholder.com/15/284b63/000000?text=+) Yale Blue | `#284b63` | Cards e superfícies |
| ![#3c6e71](https://via.placeholder.com/15/3c6e71/000000?text=+) Stormy Teal | `#3c6e71` | Acentos e hover |
| ![#d9d9d9](https://via.placeholder.com/15/d9d9d9/000000?text=+) Alabaster Grey | `#d9d9d9` | Texto secundário |
| ![#ffffff](https://via.placeholder.com/15/ffffff/000000?text=+) White | `#ffffff` | Texto principal |

</div>

---

## 📚 Funcionalidades

### 🔍 Busca de Repositórios

- Busca em tempo real com debounce de 500ms
- Ordenação por stars (descendente)
- Contador de resultados encontrados
- Estados de loading, erro e vazio

### ⭐ Sistema de Favoritos

- Adicionar/remover favoritos com um clique
- Seção separada para favoritos
- Contador de favoritos
- Persistência em estado local

### 📄 Página de Detalhes

- Informações completas do repositório
- Estatísticas (stars, forks, watchers, issues)
- Linguagem, licença e tópicos
- Datas de criação e atualização
- Links para GitHub, website e wiki

---

## 🌐 API

Este projeto utiliza a [GitHub REST API v3](https://docs.github.com/en/rest) para buscar informações de repositórios.

### Endpoints Utilizados

- `GET /search/repositories` - Buscar repositórios
- `GET /repos/:owner/:repo` - Obter detalhes de um repositório

### ⚠️ Rate Limiting

A API do GitHub tem limite de **60 requisições por hora** sem autenticação. O debounce implementado ajuda a reduzir o número de chamadas.

---

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para:

1. 🍴 Fork o projeto
2. 🌿 Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. 💾 Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. 📤 Push para a branch (`git push origin feature/AmazingFeature`)
5. 🔃 Abrir um Pull Request

---

## 📝 Próximas Melhorias

- [ ] 💾 Persistência de favoritos no localStorage
- [ ] 🔐 Autenticação GitHub OAuth
- [ ] 📄 Paginação / Scroll infinito
- [ ] 🎯 Filtros avançados (linguagem, data, etc)
- [ ] 🌙 Modo escuro/claro toggle
- [ ] 📊 Gráficos de estatísticas
- [ ] 🔔 Notificações de novos releases

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

Desenvolvido com 💙 por **Cristiano Pereira**

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yourusername)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourusername)
[![Portfolio](https://img.shields.io/badge/Portfolio-FF5722?style=for-the-badge&logo=todoist&logoColor=white)](https://yourportfolio.com)

</div>

---

<div align="center">

### ⭐ Se você gostou deste projeto, não esqueça de dar uma estrela!

**Made with ❤️ and ☕**

</div>
