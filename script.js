
const moviesData = {
    popular: [
        { id: 1, title: "Taxi 2", year: 2023, rating: 8.5, duration: "2 soat 10 min", genre: "Drama", image: "https://www.golddisk.ru/goods_img/37/37433.jpg" },
        { id: 2, title: "Forsaj", year: 2022, rating: 8.2, duration: "1 soat 45 min", genre: "Romantik", image: "https://files.itv.uz/uploads/content/poster/2024/12/19/1e3ed07efd0228b8bc5fca65dbc47405-q-700x1002.jpeg" },
        { id: 3, title: "Spartak 1", year: 2023, rating: 7.9, duration: "2 soat", genre: "Komediya", image: "https://i.ytimg.com/vi/Yt93uV3cdNM/maxresdefault.jpg" },
        { id: 4, title: "Batmann sarguzashti", year: 2021, rating: 8.7, duration: "2 soat 30 min", genre: "Jangari", image: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { id: 5, title: "Qora Ajal", year: 2022, rating: 7.5, duration: "1 soat 55 min", genre: "Qo'rqinchli", image: "https://i.ytimg.com/vi/RZFAjIFVaMA/maxresdefault.jpg" },
      
    ],
    new: [
        { id: 8, title: "Uch Bahodir", year: 2024, rating: 8.1, duration: "2 soat 20 min", genre: "Sarguzasht", image: "https://uzbeklar.biz/uploads/posts/2023-12/1703669182_dengiz.jpg" },
        { id: 9, title: "Tom and Jerry", year: 2024, rating: 8.6, duration: "1 soat 50 min", genre: "Hujjatli", image: "https://files.itv.uz/uploads/content/poster/2024/10/26/4310945efd7f83bc683f1e119cdefae0-q-700x1002.jpeg" },
        { id: 10, title: "Hayvonlar Shahri", year: 2024, rating: 7.8, duration: "2 soat", genre: "Detektiv", image: "https://avatars.mds.yandex.net/i?id=69e022d4a7b38c9ee8ab8708f5551a45_sr-4575585-images-thumbs&n=13" },
        { id: 11, title: "Kenja Botir", year: 2024, rating: 8.3, duration: "1 soat 40 min", genre: "Komediya", image: "https://i.ytimg.com/vi/e526f7ouxI0/maxresdefault.jpg" },
        { id: 12, title: "Kunfu Panda", year: 2024, rating: 9.0, duration: "1 soat 25 min", genre: "Drama", image: "https://avatars.mds.yandex.net/i?id=e4473937f261a1f2f6d768f5e9bda146_l-10785962-images-thumbs&n=13" }
    ],
    top10: [
        { id: 13, title: "Daholar", year: 2023, rating: 9.5, genre: "Tarixiy",image:"http://uzmovi.me/uploads/posts/2024-11/1731330302_0000000.jpg" },
        { id: 14, title: "Buyuk yo'l", year: 2022, rating: 9.3, genre: "Drama" },
        { id: 15, title: "Sehrli dunyo", year: 2023, rating: 9.2, genre: "Fantastik" },
        { id: 16, title: "O'zbek afsonalari", year: 2021, rating: 9.1, genre: "Sarguzasht" },
        { id: 17, title: "Yurak sirlari", year: 2023, rating: 9.0, genre: "Romantik" }
    ]
};


document.addEventListener('DOMContentLoaded', function() {
    const popularMoviesGrid = document.getElementById('popular-movies');
    const newMoviesGrid = document.getElementById('new-movies');
    const top10Grid = document.getElementById('top10-movies');

    const modal = document.getElementById('auth-modal');
    const loginBtn = document.querySelector('.login-btn');
    const registerBtn = document.querySelector('.register-btn');
    const closeBtn = document.querySelector('.close-btn');
    const tabBtns = document.querySelectorAll('.tab-btn');
    
   
    function loadMovies() {
      
        moviesData.popular.forEach(movie => {
            const movieCard = createMovieCard(movie);
            popularMoviesGrid.appendChild(movieCard);
        });
        
     
        moviesData.new.forEach(movie => {
            const movieCard = createMovieCard(movie);
            newMoviesGrid.appendChild(movieCard);
        });
        

        moviesData.top10.forEach((movie, index) => {
            const top10Card = createTop10Card(movie, index + 1);
            top10Grid.appendChild(top10Card);
        });
    }
    
  
    function createMovieCard(movie) {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span class="rating">
                        <i class="fas fa-star"></i> ${movie.rating}
                    </span>
                </div>
                <div class="movie-meta">
                    <span>${movie.duration}</span>
                    <span>${movie.genre}</span>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            alert(`${movie.title} filmini tomosha qilish sahifasiga o'ting!`);
        });
        
        return card;
    }
    
  
    function createTop10Card(movie, rank) {
        const card = document.createElement('div');
        card.className = 'top10-card';
        card.innerHTML = `
            <div class="rank">${rank}</div>
            <div class="top10-info">
                <h3>${movie.title}</h3>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span class="rating">
                        <i class="fas fa-star"></i> ${movie.rating}
                    </span>
                </div>
                <div class="movie-meta">
                    <span>${movie.genre}</span>
                </div>
            </div>
        `;
        
        return card;
    }
    
  
    function openModal() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    

    function switchTab(tabName) {
       
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        
      
        tabBtns.forEach(btn => {
            btn.classList.remove('active');
        });
        
       
        document.getElementById(`${tabName}-tab`).classList.add('active');
        event.target.classList.add('active');
    }
    
 
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        if (searchTerm) {
          
            const allMovies = [...moviesData.popular, ...moviesData.new, ...moviesData.top10];
            const foundMovies = allMovies.filter(movie => 
                movie.title.toLowerCase().includes(searchTerm) || 
                movie.genre.toLowerCase().includes(searchTerm)
            );
            
            if (foundMovies.length > 0) {
                alert(`"${searchTerm}" so'zi bo'yicha ${foundMovies.length} ta film topildi.`);
              
            } else {
                alert(`"${searchTerm}" so'zi bo'yicha hech qanday film topilmadi.`);
            }
        }
    }
    

    loginBtn.addEventListener('click', openModal);
    registerBtn.addEventListener('click', () => {
        openModal();
        switchTab('register');
    });
    
    closeBtn.addEventListener('click', closeModal);
    
  
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
    
  
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
      
        alert(`Kirish muvaffaqiyatli! Email: ${email}`);
        closeModal();
    });
    
    document.getElementById('register-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        
        alert(`Ro'yxatdan o'tish muvaffaqiyatli! Ism: ${name}, Email: ${email}`);
        closeModal();
    });
    
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    loadMovies();
    
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.querySelector('span').textContent;
            alert(`${category} kategoriyasidagi filmlar sahifasiga o'ting!`);
        });
    });
    
    document.querySelector('.cta-button').addEventListener('click', function() {
        alert("Tomosha qilish sahifasiga yo'naltirilmoqdasiz...");
    });
    
    document.querySelectorAll('.see-all').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionTitle = this.closest('.section-header').querySelector('h2').textContent;
            alert(`${sectionTitle} bo'limining barcha filmlari sahifasiga o'ting!`);
        });
    });
}); 


const track = document.querySelector(".carousel-track");
const images = Array.from(track.children);
let index = 0;

document.querySelector(".next").onclick = () => {
  index = (index + 1) % images.length;
  track.style.transform = `translateX(-${index * 300}px)`;
};

document.querySelector(".prev").onclick = () => {
  index = (index - 1 + images.length) % images.length;
  track.style.transform = `translateX(-${index * 300}px)`;
};
