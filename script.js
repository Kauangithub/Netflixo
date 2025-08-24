const DATA_URL = "filmes.json";
let filmes = JSON.parse(localStorage.getItem("filmes")) || [];

async function carregarFilmes() {
    try {
        const res = await fetch(DATA_URL);
        const data = await res.json();
        const catalogo = document.getElementById("catalogo");

        if (catalogo) {
            catalogo.innerHTML = "";

            data.filmes.forEach(filme => {
                const card = document.createElement("div");
                card.classList.add("card");
                card.innerHTML = `
                    <img src="https://picsum.photos/150" alt="${filme.titulo}"/>
                    <h3>${filme.titulo}</h3>
                    <p><b>Gênero:</b> ${filme.genero}</p>
                    <p><b>Ano:</b> ${filme.ano}</p>
                    <button onclick="editarCard(${filme.id})">Editar</button>
                    <button onclick="deletarCard(${filme.id})">Excluir</button>
                `;
                catalogo.appendChild(card);
            });

            filmes.forEach((f, index) => {
                const card = document.createElement("div");
                card.classList.add("card");
                card.innerHTML = `
                    <img src="${f.imagem}" alt="${f.titulo}" width="150">
                    <h3>${f.titulo}</h3>
                    <p><b>Gênero:</b> ${f.genero}</p>
                    <p><b>Lançamento:</b> ${f.ano}</p>
                    <p><b>Descrição:</b> ${f.desc}</p>
                    <button onclick="editarCard(${index})">Editar</button>
                    <button onclick="deletarCard(${index})">Excluir</button>
                `;
                catalogo.appendChild(card);
            });
        }
    } catch (err) {
        console.error("Erro ao carregar filmes:", err);
    }
}

function editarCard(index) {
    const filme = filmes[index];
    if (!filme) return;

    const novoTitulo = prompt("Novo título:", filme.titulo);
    const novoGenero = prompt("Novo gênero:", filme.genero);
    const novoAno = prompt("Novo ano:", filme.ano);
    const novoDesc = prompt("Nova Descrição:", filme.desc)
    const novaImagem = prompt("Nova URL da imagem:", filme.imagem);

    filmes[index] = {
        titulo: novoTitulo || filme.titulo,
        genero: novoGenero || filme.genero,
        ano: novoAno || filme.ano,
        desc: novoDesc || filme.desc,
        imagem: novaImagem || filme.imagem
    };

    localStorage.setItem("filmes", JSON.stringify(filmes));
    carregarFilmes();
}

function deletarCard(index) {
    if (confirm("Tem certeza que deseja excluir este filme?")) {
        filmes.splice(index, 1);
        localStorage.setItem("filmes", JSON.stringify(filmes));
        carregarFilmes();
    }
}

function adicionarFilme(titulo, genero, ano, desc, imagem) {
    filmes.push({ titulo, genero, ano, desc, imagem });
    localStorage.setItem("filmes", JSON.stringify(filmes));
    carregarFilmes();
}

document.addEventListener("DOMContentLoaded", () => {
    carregarFilmes();

    const btn = document.getElementById("btnAddFilme");
    const modal = document.getElementById("modalForm");
    const close = document.getElementById("closeModal");
    const form = document.getElementById("form-filme");

    if (btn) {
        btn.addEventListener("click", () => modal.style.display = "flex");
    }

    if (close) {
        close.addEventListener("click", () => modal.style.display = "none");
    }

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const titulo = document.getElementById("titulo").value;
            const genero = document.getElementById("genero").value;
            const ano = document.getElementById("data").value;
            const desc = document.getElementById("desc").value;
            const imagem = document.getElementById("imagem").value;

            adicionarFilme(titulo, genero, ano, desc, imagem);

            form.reset();
            modal.style.display = "none";
        });
    }
});
