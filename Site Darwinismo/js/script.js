function getImages() {
  Swal.fire({
    title: 'GET',
    text: 'Imagens obtidas com sucesso!',
    icon: 'success',
    confirmButtonText: 'OK'
  });

  // Exemplo de imagens carregadas dinamicamente
  const container = document.getElementById('imageContainer');
  container.innerHTML = '';

  const images = [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Origin_of_Species_title_page.jpg",
      alt: "Capa de A Origem das Espécies",
      caption: "Capa original do livro de Darwin"
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Eugenics_congress_logo.jpg",
      alt: "Congresso de Eugenia",
      caption: "Símbolo do Congresso Internacional de Eugenia"
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/8/88/Charles_Darwin_by_Julia_Margaret_Cameron_2.jpg",
      alt: "Charles Darwin",
      caption: "Retrato de Charles Darwin"
    }
  ];

  images.forEach(imgData => {
    const card = document.createElement('div');
    card.className = 'image-card';

    const img = document.createElement('img');
    img.src = imgData.src;
    img.alt = imgData.alt;

    const caption = document.createElement('p');
    caption.textContent = imgData.caption;

    card.appendChild(img);
    card.appendChild(caption);
    container.appendChild(card);
  });
}

function postImage() {
  Swal.fire({
    title: 'POST',
    text: 'Imagem adicionada!',
    icon: 'info',
    confirmButtonText: 'Legal'
  });
}

function putImages() {
  Swal.fire({
    title: 'PUT',
    text: 'Todas as imagens foram substituídas.',
    icon: 'warning',
    confirmButtonText: 'Entendi'
  });
}

function patchImage() {
  Swal.fire({
    title: 'PATCH',
    text: 'Imagem editada parcialmente.',
    icon: 'question',
    confirmButtonText: 'OK'
  });
}

function deleteImage() {
  Swal.fire({
    title: 'DELETE',
    text: 'Imagem excluída!',
    icon: 'error',
    confirmButtonText: 'Fechar'
  });

  const container = document.getElementById('imageContainer');
  container.innerHTML = '';
}
