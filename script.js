// Lista exata dos 15 jogos
const gamesData = [
 { id: 1, title: "Crimson Desert", recentOrder: 1, cover: "img/crimson-desert.jpg" },
    { id: 2, title: "Red Dead Redemption II", recentOrder: 2, cover: "img/rdr2.jpg" },
    { id: 3, title: "Marvel's Spider-Man Remastered", recentOrder: 3, cover: "img/spider-man.jpg" },
    { id: 4, title: "Ready Or Not", recentOrder: 4, cover: "img/ready-or-not.jpg" },
    { id: 5, title: "Dark Souls II Scholar Of The First Sin", recentOrder: 5, cover: "img/dark-souls-2.jpg" },
    { id: 6, title: "Dark Souls III", recentOrder: 6, cover: "img/dark-souls-3.jpg" },
    { id: 7, title: "God Of War Ragnarok", recentOrder: 7, cover: "img/gow-ragnarok.jpg" },
    { id: 8, title: "Ghost Of Tsushima Versão Do Diretor", recentOrder: 8, cover: "img/ghost-of-tsushima.jpg" },
    { id: 9, title: "Batman Arkham Knight", recentOrder: 9, cover: "img/batman-arkham-knight.jpg" },
    { id: 10, title: "Cyberpunk 2077", recentOrder: 10, cover: "img/cyberpunk-2077.jpg" },
    { id: 11, title: "Left 4 Dead 2", recentOrder: 11, cover: "img/left-4-dead-2.jpg" },
    { id: 12, title: "Hollow Knight", recentOrder: 12, cover: "img/hollow-knight.jpg" },
    { id: 13, title: "The Witcher 3 Wild Hunt Complete Edition", recentOrder: 13, cover: "img/the-witcher-3.jpg" },
    { id: 14, title: "Elden Ring", recentOrder: 14, cover: "img/elden-ring.jpg" },
    { id: 15, title: "Cuphead", recentOrder: 15, cover: "img/cuphead.jpg" }
];

const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

// Função para renderizar os cards na tela
function renderGames(gamesList) {
    gamesGrid.innerHTML = "";

    if (gamesList.length === 0) {
        gamesGrid.innerHTML = `<p class="empty-message">Nenhum jogo encontrado.</p>`;
        return;
    }

    gamesList.forEach(game => {
        const card = document.createElement("article");
        card.className = "game-card";
        
        // Fallback caso alguma imagem externa falhe ao carregar
        const fallbackImg = `https://placehold.co{encodeURIComponent(game.title)}`;

        card.innerHTML = `
            <img 
                src="${game.cover}" 
                alt="Capa de ${game.title}" 
                class="game-cover"
                onerror="this.onerror=null; this.src='${fallbackImg}';"
            >
            <span class="game-title">${game.title}</span>
        `;

        // Evento de clique
        card.addEventListener("click", () => {
            alert(`Abrindo detalhes de: ${game.title}`);
        });

        gamesGrid.appendChild(card);
    });
}

// Função que filtra e ordena os jogos
function updateLibrary() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const sortBy = sortSelect.value;

    // 1. Filtra pelo texto digitado
    let filtered = gamesData.filter(game => 
        game.title.toLowerCase().includes(searchTerm)
    );

    // 2. Ordena conforme o select
    if (sortBy === "az") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "za") {
        filtered.sort((a, b) => b.title.localeCompare(a.title));
    } else {
        filtered.sort((a, b) => a.recentOrder - b.recentOrder);
    }

    renderGames(filtered);
}

// Eventos
searchInput.addEventListener("input", updateLibrary);
sortSelect.addEventListener("change", updateLibrary);

// Inicialização
renderGames(gamesData);
