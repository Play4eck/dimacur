
document.addEventListener('DOMContentLoaded', () => {
   const form = document.querySelector('form');
   if (form) {
      form.addEventListener('submit', function(e) {
         e.preventDefault();
         const name = form.querySelector('input[name="name"]').value;
         const email = form.querySelector('input[name="email"]').value;
         const message = form.querySelector('textarea[name="message"]').value;
         
         
         if (!name || !email || !message) {
            alert('Пожалуйста, заполните все поля!');
            return false;
         }
         
         alert('Заявка отправлена! Мы скоро свяжемся с вами.');
         form.reset(); 
      });
   }
});
