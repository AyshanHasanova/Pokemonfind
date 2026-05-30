// DOM Elementlərini seçirik
const pokemonInput = document.getElementById('pokemon-input');
const searchBtn = document.getElementById('search-btn');
const resultContainer = document.getElementById('result-container');


async function fetchPokemon() {
    const query = pokemonInput.value.trim().toLowerCase();


    if (!query) {
        resultContainer.innerHTML = `<p class="error">Zəhmət olmasa bir Pokemon adı daxil edin.</p>`;
        return;
    }

    // 1. LOADING STATE: Sorğu başlayan kimi UI-da loading göstəririk
    resultContainer.innerHTML = `<p class="loading">Pokemon axtarılır...</p>`;

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);

        // Əgər status 200-299 arası deyilsə (məs: 404 tapılmadı), error blokuna atırıq
        if (!response.ok) {
            throw new Error('Pokemon tapılmadı! Adı düzgün yazdığınızdan əmin olun.');
        }

        const data = await response.json();

        // 2. SUCCESS STATE: Məlumat uğurla gəldisə UI-a render edirik
        renderPokemon(data);

    } catch (error) {
        // 3. ERROR STATE: Hər hansı bir xəta baş verdikdə (şəbəkə xətası və ya 404) burası işləyir
        resultContainer.innerHTML = `<p class="error">${error.message}</p>`;
    }
}

// Data-nı HTML-ə çevirən köməkçi funksiya
function renderPokemon(pokemon) {
    // Gələn datadan bizə lazım olanları destruktiv üsulla çıxarırıq
    const { name, sprites, weight, abilities } = pokemon;
    const imageUrl = sprites.front_default;
    const abilityNames = abilities.map(a => a.ability.name).join(', ');

    resultContainer.innerHTML = `
        <div class="pokemon-card">
            <img src="${imageUrl}" alt="${name}">
            <h2>${name.toUpperCase()}</h2>
            <p><strong>Çəki:</strong> ${weight} lbs</p>
            <p><strong>Bacarıqlar:</strong> ${abilityNames}</p>
        </div>
    `;
}

// Hadisə dinləyiciləri (Event Listeners)
searchBtn.addEventListener('click', fetchPokemon);

// Enter düyməsinə basıldıqda da axtarış etsin
pokemonInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchPokemon();
    }
});