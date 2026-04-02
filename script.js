// ====================
// قاعدة بيانات الأفلام (وهمية وبديلة للـ API المعقد عشان يترفع مجانا بصورة صحيحة)
// ====================
const moviesData = [
    { id: 1, title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action", duration: "152 min", views: "1,205,430", director: "Christopher Nolan", cast: "Christian Bale, Heath Ledger, Aaron Eckhart", poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", backdrop: "https://image.tmdb.org/t/p/original/dqK9Hag1054tghRQSqLSfrkvQnA.jpg", desc: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability." },
    { id: 2, title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi", duration: "148 min", views: "985,200", director: "Christopher Nolan", cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page", poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg", backdrop: "https://image.tmdb.org/t/p/original/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg", desc: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: 'inception'." },
    { id: 3, title: "Interstellar", year: 2014, rating: 8.6, genre: "Sci-Fi", duration: "169 min", views: "1,540,000", director: "Christopher Nolan", cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain", poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", backdrop: "https://image.tmdb.org/t/p/original/xJHokMbljvjEVAql3lvd8yDiCAB.jpg", desc: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage." },
    { id: 4, title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi", duration: "136 min", views: "2,100,500", director: "Lana Wachowski, Lilly Wachowski", cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss", poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", backdrop: "https://image.tmdb.org/t/p/original/ncvoKvlJhnO9VvD70H09zS8L1Z6.jpg", desc: "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth." },
    { id: 5, title: "Fight Club", year: 1999, rating: 8.8, genre: "Drama", duration: "139 min", views: "850,000", director: "David Fincher", cast: "Brad Pitt, Edward Norton, Meat Loaf", poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", backdrop: "https://image.tmdb.org/t/p/original/hZkgoQYus5vegHoetptTno0egvj.jpg", desc: "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground 'fight clubs' forming in every town." },
    { id: 6, title: "Avengers: Endgame", year: 2019, rating: 8.4, genre: "Action", duration: "181 min", views: "3,500,000", director: "Anthony Russo, Joe Russo", cast: "Robert Downey Jr., Chris Evans, Mark Ruffalo", poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg", backdrop: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg", desc: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe." },
    { id: 7, title: "Spider-Man: Across the Spider-Verse", year: 2023, rating: 8.8, genre: "Animation", duration: "140 min", views: "1,200,000", director: "Joaquim Dos Santos, Kemp Powers", cast: "Shameik Moore, Hailee Steinfeld, Oscar Isaac", poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg", backdrop: "https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg", desc: "After reuniting with Gwen Stacy, Brooklyn’s full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse, where he encounters the Spider Society." },
    { id: 8, title: "John Wick: Chapter 4", year: 2023, rating: 8.0, genre: "Action", duration: "169 min", views: "900,000", director: "Chad Stahelski", cast: "Keanu Reeves, Laurence Fishburne, George Georgiou", poster: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg", backdrop: "https://image.tmdb.org/t/p/original/7I6VUdPj6tQECNHdviJkUHD2u89.jpg", desc: "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table." },
    { id: 9, title: "Joker", year: 2019, rating: 8.4, genre: "Crime", duration: "122 min", views: "1,100,000", director: "Todd Phillips", cast: "Joaquin Phoenix, Robert De Niro, Zazie Beetz", poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", backdrop: "https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmIyHQgOUmupK15.jpg", desc: "During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City while becoming an infamous psychopathic crime figure." },
    { id: 10, title: "Oppenheimer", year: 2023, rating: 8.6, genre: "Drama", duration: "180 min", views: "2,050,000", director: "Christopher Nolan", cast: "Cillian Murphy, Emily Blunt, Matt Damon", poster: "https://m.media-amazon.com/images/I/71lqDylcvGL._AC_UF894,1000_QL80_.jpg", backdrop: "https://image.tmdb.org/t/p/original/fm6KqXn3pIt4TfBfQ4RNCeH238e.jpg", desc: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II." },
    { id: 11, title: "The Godfather", year: 1972, rating: 9.2, genre: "Crime", duration: "175 min", views: "1,600,000", director: "Francis Ford Coppola", cast: "Marlon Brando, Al Pacino, James Caan", poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg", backdrop: "https://image.tmdb.org/t/p/original/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg", desc: "Don Vito Corleone, head of a mafia family, decides to hand over his empire to his youngest son, Michael." },
    { id: 12, title: "Forrest Gump", year: 1994, rating: 8.8, genre: "Drama", duration: "142 min", views: "1,850,000", director: "Robert Zemeckis", cast: "Tom Hanks, Robin Wright, Gary Sinise", poster: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg", backdrop: "https://image.tmdb.org/t/p/original/3h1JZGDhZ8uscehB298Z98a2z4g.jpg", desc: "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man with an IQ of 75." },
    { id: 13, title: "Gladiator", year: 2000, rating: 8.5, genre: "Action", duration: "155 min", views: "1,450,000", director: "Ridley Scott", cast: "Russell Crowe, Joaquin Phoenix, Connie Nielsen", poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg", backdrop: "https://image.tmdb.org/t/p/original/hND9OB3lp3BvQUNJrGFZ7hfIJW2.jpg", desc: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery." },
    { id: 14, title: "Pulp Fiction", year: 1994, rating: 8.9, genre: "Crime", duration: "154 min", views: "1,950,000", director: "Quentin Tarantino", cast: "John Travolta, Uma Thurman, Samuel L. Jackson", poster: "https://image.tmdb.org/t/p/w500/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg", backdrop: "https://image.tmdb.org/t/p/original/4cDFJr4HnXN5AdPw4AKrmLlMWdO.jpg", desc: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption." },
    { id: 15, title: "The Lord of the Rings: The Return of the King", year: 2003, rating: 9.0, genre: "Fantasy", duration: "201 min", views: "2,250,000", director: "Peter Jackson", cast: "Elijah Wood, Viggo Mortensen, Ian McKellen", poster: "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg", backdrop: "https://image.tmdb.org/t/p/original/2u7zbn8EudG6kLlBzUYqP8RyFU4.jpg", desc: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring." },
    { id: 16, title: "The Shawshank Redemption", year: 1994, rating: 9.3, genre: "Drama", duration: "142 min", views: "2,850,000", director: "Frank Darabont", cast: "Tim Robbins, Morgan Freeman, Bob Gunton", poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg", backdrop: "https://image.tmdb.org/t/p/original/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg", desc: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency." },
    { id: 17, title: "Goodfellas", year: 1990, rating: 8.7, genre: "Crime", duration: "145 min", views: "1,350,000", director: "Martin Scorsese", cast: "Robert De Niro, Ray Liotta, Joe Pesci", poster: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg", backdrop: "https://image.tmdb.org/t/p/original/sw7mordbZxgITU877yTpZCud90M.jpg", desc: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito." },
    { id: 18, title: "Se7en", year: 1995, rating: 8.6, genre: "Crime", duration: "127 min", views: "1,750,000", director: "David Fincher", cast: "Brad Pitt, Morgan Freeman, Gwyneth Paltrow", poster: "https://image.tmdb.org/t/p/w500/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg", backdrop: "https://image.tmdb.org/t/p/original/wkBxOqTSCEk7SbWbfGaVBd1sCN8.jpg", desc: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives." },
    { id: 19, title: "The Silence of the Lambs", year: 1991, rating: 8.6, genre: "Thriller", duration: "118 min", views: "1,600,000", director: "Jonathan Demme", cast: "Jodie Foster, Anthony Hopkins, Lawrence A. Bonney", poster: "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg", backdrop: "https://image.tmdb.org/t/p/original/mfwq2nMBzArzQ7Y9RKE8SKeeTjw.jpg", desc: "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims." },
    { id: 20, title: "Saving Private Ryan", year: 1998, rating: 8.6, genre: "War", duration: "169 min", views: "1,900,000", director: "Steven Spielberg", cast: "Tom Hanks, Matt Damon, Tom Sizemore", poster: "https://image.tmdb.org/t/p/w500/uqx37cS8cpHg8U35f9U5IBlrCV3.jpg", backdrop: "https://image.tmdb.org/t/p/original/qSH8V0n1ske8FACVnNy1P3tVPOd.jpg", desc: "Following the Normandy Landings, a group of U.S. soldiers go behind enemy lines to retrieve a paratrooper whose brothers have been killed in action." }
];

// ====================
// 1. منطق الصفحة الرئيسية (الـ Home Page)
// ====================
if (document.getElementById('movies-grid')) {
    const grid = document.getElementById('movies-grid');
    const searchInput = document.getElementById('search-input');
    const heroSection = document.getElementById('hero-section');

    // إعداد فيلم مقترح في الواجهة العلوية (Hero Section)
    const featuredMovie = moviesData[0]; // اختارنا أول فيلم (باتمان)
    heroSection.style.backgroundImage = `url(${featuredMovie.backdrop})`;
    heroSection.innerHTML = `
        <div class="hero-content">
            <span class="rating">⭐ ${featuredMovie.rating} IMDB</span>
            <h1 style="direction:ltr; text-align:right;">${featuredMovie.title}</h1>
            <p style="direction:ltr; text-align:right;">${featuredMovie.desc}</p>
        </div>
    `;

    // دالة إنشاء كروت الأفلام
    function renderMovies(movies) {
        grid.innerHTML = '';
        if(movies.length === 0) {
            // إرسال حدث لجوجل أناليتيكس إن فيه بحث مالقاش نتايج عشان تحلل الكلمات اللي ناقصاك بالموقع
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'search_failed', { 
                    search_term: searchInput.value 
                });
            }
            grid.innerHTML = '<p style="color:var(--text-sec); text-align:center; grid-column:1/-1; padding: 50px; font-size:18px;">لم نجد أي فيلم بهذا الاسم 😢</p>';
            return;
        }
        
        movies.forEach(movie => {
            const card = document.createElement('a');
            card.className = 'movie-card';
            card.href = `details.html?id=${movie.id}`; // لما تضغط يودي لصفحة التفاصيل بالـ ID
            
            // إرسال حدث لجوجل لما المستخدم يدوس على فيلم عشان اناليتيكس يعرف إن الفيلم ده اتشاف
            card.addEventListener('click', () => {
                if (typeof window.gtag === 'function') {
                    window.gtag('event', 'select_movie', {
                        movie_id: movie.id,
                        movie_title: movie.title,
                        movie_genre: movie.genre
                    });
                }
            });

            card.innerHTML = `
                <img src="${movie.poster}" alt="${movie.title}" onerror="this.onerror=null; this.src='https://via.placeholder.com/300x450/1c1f26/e50914?text=No+Image';">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <div class="movie-meta">
                        <span class="card-year">${movie.year} • ${movie.genre}</span>
                        <span class="card-rating">⭐ ${movie.rating}</span>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // عرض الأفلام لأول مرة عند فتح الموقع
    renderMovies(moviesData);

    // برمجة خاصية البحث التفاعلي (بدون إعادة تحميل الصفحة)
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredMovies = moviesData.filter(movie => 
            movie.title.toLowerCase().includes(searchTerm)
        );
        renderMovies(filteredMovies);
    });

    // تسجيل البحث عشان أناليتيكس يعرف الناس بتبحث عن إيه بالضبط
    searchInput.addEventListener('change', (e) => {
        const searchTerm = e.target.value;
        if (searchTerm.trim() !== '' && typeof window.gtag === 'function') {
            window.gtag('event', 'search', {
                search_term: searchTerm
            });
        }
    });
}

// ====================
// 2. منطق صفحة التفاصيل (الـ Details Page)
// ====================
if (document.getElementById('movie-details-container')) {
    const container = document.getElementById('movie-details-container');
    
    // سحب رقم الفيلم (ID) من رابط URL (مثلاً: details.html?id=3)
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = parseInt(urlParams.get('id'));

    // تدوير في القائمة بتاعتنا وإيجاد الفيلم المطلوب
    const movie = moviesData.find(m => m.id === movieId);

    if (movie) {
        // إرسال أقوى وأشمل معلومات لجوجل أناليتيكس عن الفيلم اللي اتفتح!
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'view_movie_details', {
                movie_id: movie.id,
                movie_title: movie.title,
                movie_genre: movie.genre,
                movie_year: movie.year,
                movie_director: movie.director,
                movie_rating: movie.rating,
                movie_views: movie.views,
                movie_cast: movie.cast
            });
        }

        // Add dynamic SEO Metadata
        document.title = `${movie.title} - فيلم وتفاصيل | MovieBase`;
        
        let metaDesc = document.querySelector('meta[name="description"]');
        if(!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.name = "description";
            document.head.appendChild(metaDesc);
        }
        metaDesc.setAttribute("content", `شاهد تفاصيل فيلم ${movie.title} (${movie.year}). القصة: ${movie.desc} إخراج: ${movie.director}. تقييم: ${movie.rating}. عدد المشاهدات: ${movie.views}`);

        // Add dynamically structured data (JSON-LD) for Google Rich Snippets
        const schemaScript = document.createElement('script');
        schemaScript.type = "application/ld+json";
        schemaScript.text = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Movie",
            "name": movie.title,
            "image": movie.poster,
            "description": movie.desc,
            "dateCreated": movie.year.toString(),
            "director": {
                "@type": "Person",
                "name": movie.director
            },
            "actor": movie.cast.split(',').map(name => ({
                "@type": "Person",
                "name": name.trim()
            })),
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": movie.rating,
                "bestRating": "10",
                "worstRating": "1"
            },
            "interactionStatistic": {
                "@type": "InteractionCounter",
                "interactionType": "https://schema.org/WatchAction",
                "userInteractionCount": parseInt(movie.views.replace(/,/g, ''))
            }
        });
        document.head.appendChild(schemaScript);

        // حط تفاصيل الفيلم بالـ HTML
        container.innerHTML = `
            <div class="details-hero" style="background-image: url('${movie.backdrop}')"></div>
            
            <div class="details-content">
                <div class="details-poster">
                    <img src="${movie.poster}" alt="${movie.title}" onerror="this.onerror=null; this.src='https://via.placeholder.com/300x450/1c1f26/e50914?text=No+Image';">
                </div>
                
                <div class="details-info">
                    <h1>${movie.title}</h1>
                    <div class="tags" style="direction:ltr">
                        <span class="tag rating-tag">⭐ ${movie.rating} / 10</span>
                        <span class="tag">📅 ${movie.year}</span>
                        <span class="tag">🎬 ${movie.genre}</span>
                        <span class="tag">⏱️ ${movie.duration}</span>
                        <span class="tag" style="background:var(--primary); color:white; border:none;">👁️ ${movie.views} مشاهدة</span>
                    </div>
                    <p style="margin-bottom: 20px;">${movie.desc}</p>
                    
                    <div class="movie-crew" style="background: var(--card-bg); padding: 25px; border-radius: 12px; direction: ltr; text-align: left; border: 1px solid rgba(255,255,255,0.05); margin-top: 25px;">
                        <h3 style="color: var(--text-sec); margin-bottom: 15px; font-family: 'Poppins', sans-serif; font-size: 18px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">Crew & Details</h3>
                        <p style="margin-bottom: 10px; font-family: 'Poppins', sans-serif; font-size: 16px;"><strong style="color: white;">Director:</strong> ${movie.director}</p>
                        <p style="font-family: 'Poppins', sans-serif; font-size: 16px;"><strong style="color: white;">Cast:</strong> ${movie.cast}</p>
                    </div>
                </div>
            </div>
        `;
    } else {
        // لو اليوزر دخل رابط فيلم مش موجود
        container.innerHTML = `
            <div style="text-align:center; padding: 100px; color:white;">
                <h1 style="font-size: 50px; margin-bottom: 20px;">الفيلم غير موجود 😢</h1>
                <a href="index.html" class="back-btn" style="display:inline-block;">العودة بسلام للرئيسية</a>
            </div>
        `;
    }
}
