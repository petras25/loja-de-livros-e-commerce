// apiBooks.js
const translationCache = JSON.parse(localStorage.getItem("translationCache")) || {};

// Função de tradução com cache localStorage
async function translateToPortuguese(text) {
  if (!text) return "Título Desconhecido";

  if (translationCache[text]) {
    return translationCache[text];
  }
  try {
    const response = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: text,
        source: "en",
        target: "pt",
        format: "text"
      })
    });
    const data = await response.json();
    translationCache[text] = data.translatedText;
    localStorage.setItem("translationCache", JSON.stringify(translationCache));
    return data.translatedText;
  } catch (error) {
    console.error("Erro na tradução:", error);
    return text;
  }
}

// Função principal de busca de livros
async function buscarLivro(titulo, containerId = "livros", maxResults = 15) {
  const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
    titulo
  )}&maxResults=${maxResults}&orderBy=relevance`;

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();

    const div = document.getElementById(containerId);
    if (!div) {
      console.error(`Container com id '${containerId}' não encontrado.`);
      return;
    }

    if (!dados.items) {
      div.innerHTML += "<p>Nenhum livro encontrado.</p>";
      return;
    }

    div.innerHTML = ""; // limpa antes de adicionar

    for (const livro of dados.items) {
  const info = livro.volumeInfo;
  let imageUrl = info.imageLinks?.thumbnail || "https://via.placeholder.com/150x200?text=No+Image";

  if (imageUrl.startsWith("http://")) {
    imageUrl = imageUrl.replace("http://", "https://");
  }

  const translatedTitle = await translateToPortuguese(info.title || "Título Desconhecido");

  // Criar objeto que será salvo no localStorage
  const livroObj = {
    titulo: translatedTitle,
    img: imageUrl,
    precoAntigo: "R$ 100,00", // futuramente pode vir de outra fonte
    precoNovo: "R$ 79,90",
    descricao: info.description || "Sem descrição disponível"
  };

  const bookHTML = `
    <div class="book">
      <div class="badge destaque">API</div>
      <img src="${imageUrl}" alt="Capa do Livro" class="book-image" data-livro='${JSON.stringify(livroObj)}'>
      <div class="book-title">${translatedTitle}</div>
      <div class="rating">★★★★★</div>
    </div>
  `;

  div.innerHTML += bookHTML;
}

  } catch (erro) {
    console.error(erro);
  }
}

// Carregar livros por categoria
document.addEventListener("DOMContentLoaded", () => {
  buscarLivro("aventura", "aventura-books", 12);
  buscarLivro("romance", "romance-books", 12);
  buscarLivro("infantil", "infantil-books", 12);
  buscarLivro("terror", "terror-books", 12);
  buscarLivro("ficção científica", "ficcao-books", 10);
  buscarLivro("biografia", "biografia-books", 8);
  buscarLivro("fantasia", "fantasia-books", 10);
});
