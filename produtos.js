// produto.js

document.querySelectorAll('.book').forEach((card) => {
  const imagem = card.querySelector('img');

  imagem.addEventListener('click', (e) => {
    e.stopPropagation(); // impede conflitos de eventos

    const img = imagem.getAttribute('src') || '';
    const titulo = card.querySelector('.book-title')?.textContent || '';
    const precoAntigo = card.querySelector('.book-old-price')?.textContent || '';
    const precoNovo = card.querySelector('.book-price')?.textContent || '';
    const descricao = card.querySelector('.book-pix')?.textContent || '';

    // Corrige caminho para funcionar em outra pasta
    const imgSrc = img; // mantém o caminho exatamente como está no HTML


    const livro = {
      img: imgSrc,
      titulo,
      precoAntigo,
      precoNovo,
      descricao
    };

    localStorage.setItem('livroSelecionado', JSON.stringify(livro));
    window.location.href = './detalhesDoProduto/detalhes.html';
  });
});
