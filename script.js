window.onload = function() {
    const form = document.getElementById('productForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name    = document.getElementById('prodName').value.trim();
            const email   = document.getElementById('prodEmail').value.trim();
            const select  = document.getElementById('prodService');
            const service = select.options[select.selectedIndex].text;
            const budget  = document.getElementById('prodBudget').value.trim() || 'Не указан';
            if (name === '' || email === '') {
                alert("Пожалуйста, заполните имя и email!");
                return;
            }
            alert(`Заявка отправлена!\n\nИмя: ${name}\nEmail: ${email}\nУслуга: ${service}\nБюджет: ${budget} руб.`);
            let result = document.getElementById('resultBlock');
            if (!result) {
                result = document.createElement('div');
                result.id = 'resultBlock';
                result.style.margin = '25px 0';
                result.style.padding = '18px';
                result.style.backgroundColor = '#d4edda';
                result.style.border = '1px solid #c3e6cb';
                result.style.borderRadius = '8px';
                result.style.fontSize = '15px';
                form.after(result);
            }
            result.innerHTML = `
                <strong>Заявка успешно принята!</strong>
                Имя: ${name}
                Email: ${email}
                Услуга: ${service}
                Бюджет: ${budget} руб.`;
            form.reset();
        });
    }
    const title = document.querySelector('.title');
    if (title) {
        title.style.cursor = 'pointer';
        title.addEventListener('click', function() {
            const header = document.querySelector('.header');
            if (header) {
                header.style.transition = 'background 0.6s';
                if (header.style.background.includes('ff6b6b')) {
                    header.style.background = 'linear-gradient(to bottom, #7abcff, #4096ee)';
                } else {
                    header.style.background = 'linear-gradient(to bottom, #ff6b6b, #ee5a24)';
                }
            }
        });
    }
    const btn = document.querySelector('.btn');
    if (btn) {
        btn.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s';
            this.style.transform = 'scale(1.12)';
            this.style.backgroundColor = '#ffaa00';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.backgroundColor = '#ffd429';
        });
    }
};