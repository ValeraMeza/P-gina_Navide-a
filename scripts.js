document.addEventListener('DOMContentLoaded', loadWishes);

const snowTypes = ['❄', '❅', '❆', '•'];

function createSnowflake() {
    const snowContainer = document.getElementById('snow-container');
   
    if (!snowContainer) return;

    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    
    
    snowflake.innerHTML = snowTypes[Math.floor(Math.random() * snowTypes.length)];
    snowflake.style.left = Math.random() * 100 + 'vw';
    
    
    const duration = Math.random() * 7 + 5;
    snowflake.style.animationDuration = `${duration}s, ${Math.random() * 3 + 2}s`; 
    
    const size = Math.random() * 15 + 10;
    snowflake.style.fontSize = size + 'px';
    snowflake.style.opacity = Math.random() * 0.6 + 0.3;

    snowContainer.appendChild(snowflake);

    
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}


setInterval(createSnowflake, 150);

function addWish() {
    const input = document.getElementById('wishInput');
    const wishText = input.value.trim();

    if (wishText === "") {
        alert("Por favor escribe un deseo.");
        return;
    }

    const wishes = getStoredWishes();
    const newWish = {
        id: Date.now(),
        text: wishText,
        date: new Date().toLocaleDateString('es-ES')
    };
    
    wishes.unshift(newWish);
    localStorage.setItem('santaWishes', JSON.stringify(wishes));

    input.value = "";
    renderWishes(wishes);
    
   
    const btn = document.querySelector('.btn-christmas');
    const originalContent = btn.innerHTML;
    
    btn.innerHTML = "<span class='text-white'>✓</span> Enviado";
    btn.style.backgroundColor = '#2F5E55'; 
    
    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.style.backgroundColor = ''; 
    }, 2000);
}

function getStoredWishes() {
    const stored = localStorage.getItem('santaWishes');
    return stored ? JSON.parse(stored) : [];
}

function renderWishes(wishes) {
    const listContainer = document.getElementById('wishList');
    const emptyMsg = document.getElementById('emptyMessage');
    
    
    listContainer.innerHTML = '';

    if (wishes.length === 0) {
        listContainer.appendChild(emptyMsg);
        emptyMsg.style.display = 'block';
        return;
    } else {
        
        listContainer.appendChild(emptyMsg); 
        emptyMsg.style.display = 'none';
    }

    wishes.forEach(wish => {
        const card = document.createElement('div');
        
        card.className = 'wish-card';
        
        card.innerHTML = `
            <p class="wish-text">${wish.text.replace(/\n/g, '<br>')}</p>
            <div class="wish-footer">
                <span class="wish-date">${wish.date}</span>
                <span class="wish-star">★</span>
            </div>
        `;
        listContainer.appendChild(card);
    });
}

function clearWishes() {
    if(confirm('¿Deseas comenzar una nueva lista?')) {
        localStorage.removeItem('santaWishes');
        renderWishes([]);
    }
}

function loadWishes() {
    const wishes = getStoredWishes();
    renderWishes(wishes);
}