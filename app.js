const result = document.getElementById("results");
const loader = document.getElementById("loader");
const pageInfo = document.getElementById("pageInfo");

const nameInput = document.getElementById("name");
const statusSelect = document.getElementById("status");
const speciesSelect = document.getElementById("species");

const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const apiBase = 'https://rickandmortyapi.com/api/character';
let totalPages = 1;
let currentPages = 1;

async function fetchCharacters(page = 1) {
    const name = nameInput.value; 
    const status = statusSelect.value;
    const species = speciesSelect.value;

    loader.classList.remove("hidden");
    result.innerHTML = "";

    try {
        const response = await fetch(`${apiBase}?page=${page}&name=${name}&status=${status}&species=${species}`);
        
        if (!response.ok) {
            throw new Error("No se encontraron resultados");
        }

        const data = await response.json();

        totalPages = data.info.pages;
        currentPages = page;

        displayCharacters(data.results);

        updatePagination(); // activar paginaciÃ³n

    } catch (error) {
        result.innerHTML = `<p>${error.message}</p>`;
        pageInfo.textContent = "";
    } finally {
        loader.classList.add("hidden");
    }
}

function displayCharacters(characters) {
    result.innerHTML = "";

    characters.forEach(character => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">
            <h3>${character.name}</h3> 
            <p><strong>Estado:</strong> ${character.status}</p>
            <p><strong>Especie:</strong> ${character.species}</p>
            <p><strong>Origen:</strong> ${character.origin.name}</p>
        `;

        result.appendChild(card);
    });
}

function updatePagination(){
    pageInfo.textContent = `Pagina ${currentPages} de ${totalPages}`;
    prevBtn.disabled = currentPages === 1;
    nextBtn.disabled = currentPages === totalPages;
}

searchBtn.addEventListener("click", () => fetchCharacters(1));

prevBtn.addEventListener("click", () => {
    if (currentPages > 1) {
        fetchCharacters(currentPages - 1);
    }
});

nextBtn.addEventListener("click", () => {
    if (currentPages < totalPages) {
        fetchCharacters(currentPages + 1);
    }
});

fetchCharacters();