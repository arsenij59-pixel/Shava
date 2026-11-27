document.addEventListener('DOMContentLoaded', () => {
  
  // Логика для баннера Cookie
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAccept = document.getElementById('cookieAccept');

  // Проверяем, принял ли пользователь куки ранее (опционально)
  if (!localStorage.getItem('cookiesAccepted')) {
    // Если нет, показываем баннер (он уже есть в HTML, ничего не делаем)
  } else {
    cookieBanner.classList.add('hidden');
  }

  // Обработчик кнопки "Хорошо"
  cookieAccept.addEventListener('click', () => {
    cookieBanner.classList.add('hidden');
    // Запоминаем выбор пользователя
    localStorage.setItem('cookiesAccepted', 'true');
  });

  // Плавный скролл для навигации (дополнительно к CSS)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

});
