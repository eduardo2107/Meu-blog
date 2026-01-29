
/*Carousel*/

  const track = document.getElementById('carousel-track');
  const slides = track.children;
  const slideHeight = slides[0].clientHeight;
  let currentIndex = 0;

  // Clona o primeiro slide e adiciona ao fim para efeito de looping
  const firstSlideClone = slides[0].cloneNode(true);
  track.appendChild(firstSlideClone);

  function moveToNextSlide() {
    currentIndex++;
    track.style.transition = 'transform 0.5s ease-in-out';
    track.style.transform = `translateY(-${slideHeight * currentIndex}px)`;

    // Quando chega ao slide clone, reinicia rapidamente para o original
    if (currentIndex === slides.length - 1) {
      setTimeout(() => {
        track.style.transition = 'none';
        track.style.transform = 'translateY(0)';
        currentIndex = 0;
      }, 500); // mesmo tempo da transição
    }
  }

  // Inicia o carrossel automático
  setInterval(moveToNextSlide, 5000);


