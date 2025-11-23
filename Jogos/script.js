// Espera o conteúdo da página carregar completamente antes de executar o script.
document.addEventListener('DOMContentLoaded', async () => {

    // Seleciona o campo de busca.
    const campoBusca = document.querySelector('.search-container input');
    const mainContainer = document.querySelector('main');

    // Se algum elemento essencial não for encontrado, interrompe para evitar erros.
    if (!campoBusca || !mainContainer) {
        console.error("Elementos essenciais (campo de busca ou main) não encontrados.");
        return;
    }

    // Função para carregar os jogos do JSON e renderizá-los na página.
    async function carregarJogos() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`Erro ao carregar os dados: ${response.statusText}`);
            }
            const jogos = await response.json();

            mainContainer.innerHTML = ''; // Limpa o conteúdo principal antes de adicionar os novos.

            jogos.forEach(jogo => {
                // Cria o HTML para cada artigo de jogo.
                const article = document.createElement('article');
                article.innerHTML = `
                    <div class="game-info">
                        <h2>${jogo.nome}</h2>
                        <p>
                            <strong>Gênero:</strong> ${(jogo.genero || '').replace(/_/g, ' ')} <br>
                            <strong>Plataforma:</strong> ${jogo.plataforma}
                        </p>
                        <p>${jogo.descricao || ''}</p>
                        <a href="${jogo.link}" target="_blank">Ver na loja oficial</a>
                    </div>
                `;
                mainContainer.appendChild(article);
            });
        } catch (error) {
            console.error("Não foi possível carregar o catálogo de jogos:", error);
            mainContainer.innerHTML = '<p style="text-align: center;">Não foi possível carregar o catálogo de jogos. Tente novamente mais tarde.</p>';
        }
    }

    // Função que realiza a busca
    function filtrarJogos() {
        const termoBusca = campoBusca.value.toLowerCase().trim();
        const artigos = mainContainer.querySelectorAll('article');

        artigos.forEach(artigo => {
            const titulo = artigo.querySelector('h2').textContent.toLowerCase();
            const deveAparecer = titulo.includes(termoBusca);
            artigo.classList.toggle('hidden', !deveAparecer);
        });
    }

    // Adiciona o "escutador de eventos" para filtrar em tempo real.
    campoBusca.addEventListener('input', filtrarJogos);

    // Carrega os jogos do arquivo JSON.
    await carregarJogos();
});
