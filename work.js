document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero1__image');
    const navItems = document.querySelectorAll('.hero1__link');
    const dots = document.querySelectorAll('.hero1__link-nav');
    const prevBtn = document.querySelector('.hero1__link-prev');
    const nextBtn = document.querySelector('.hero1__link-next');
    const newTitles = document.querySelectorAll('.hero1__text-span');
    const newTitl1s = document.querySelectorAll('.hero1__text1-span');
    const newTitl2s = document.querySelectorAll('.hero1__text2-span');
  
  
    let currentSlide = 0;
  
    // Функция для переключения слайда
    function showSlide(index) {
        // Скрываем все слайды
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Убираем активные классы у точек и названий
        navItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        newTitles.forEach(title => title.classList.remove('active'));
        newTitl1s.forEach(title => title.classList.remove('active'));
        newTitl2s.forEach(title => title.classList.remove('active'));
        
        // Показываем нужный слайд
        slides[index].classList.add('active');
        navItems[index].classList.add('active');
        dots[index].classList.add('active');
        newTitles[index].classList.add('active');
        newTitl1s[index].classList.add('active');
        newTitl2s[index].classList.add('active');
        
        currentSlide = index;
    }
  
    // Клик по названию города
    navItems.forEach((item, index) => {
        item.addEventListener('click', () => showSlide(index));
    });
  
    // Клик по точкам
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });
  
    // Кнопка "Назад"
    prevBtn.addEventListener('click', () => {
        let newIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(newIndex);
    });
  
    // Кнопка "Вперёд"
    nextBtn.addEventListener('click', () => {
        let newIndex = (currentSlide + 1) % slides.length;
        showSlide(newIndex);
    });
  
    /* Автопереключение (опционально)
    setInterval(() => {
        let newIndex = (currentSlide + 1) % slides.length;
        showSlide(newIndex);
    }, 5000);*/
  });
  