// ========================================
// 1. 영화 데이터
// ========================================
// 초기 버전에서는 별도의 서버/API 없이 이 배열을 사용합니다.
// posterPath가 없어도 아래 createPoster()가 안전한 SVG 포스터를 생성합니다.

const movies = [
    {
        title: "The Grand Budapest Hotel",
        genre: ["Comedy", "Drama"],
        mood: ["fun", "thoughtful"],
        situations: ["meal", "rest", "cinema"],
        duration: 100,
        rating: 8.1,
        description: "분홍빛 호텔과 기묘한 손님들, 그리고 우아한 모험이 펼쳐지는 웨스 앤더슨의 유쾌한 영화.",
        posterTone: ["#a55b69", "#e4b36d"]
    },
    {
        title: "About Time",
        genre: ["Romance", "Drama"],
        mood: ["romantic", "touching"],
        situations: ["rest", "sleep", "cinema"],
        duration: 123,
        rating: 8.1,
        description: "시간을 되돌릴 수 있는 남자가 사랑과 일상의 소중함을 배워가는 따뜻한 이야기.",
        posterTone: ["#6d3e4c", "#d29b77"]
    },
    {
        title: "The Intern",
        genre: ["Comedy", "Drama"],
        mood: ["fun", "touching"],
        situations: ["meal", "rest", "sleep"],
        duration: 121,
        rating: 7.8,
        description: "새로운 환경에 뛰어든 70세 인턴과 젊은 CEO가 서로에게 좋은 변화를 만들어가는 이야기.",
        posterTone: ["#26384b", "#c58f63"]
    },
    {
        title: "Little Miss Sunshine",
        genre: ["Comedy", "Drama"],
        mood: ["fun", "touching"],
        situations: ["meal", "rest", "cinema"],
        duration: 101,
        rating: 7.8,
        description: "삐걱대는 가족이 노란 버스를 타고 미인대회로 향하는, 웃기고 따뜻한 로드무비.",
        posterTone: ["#c99035", "#f0d47b"]
    },
    {
        title: "La La Land",
        genre: ["Romance", "Drama", "Music"],
        mood: ["romantic", "touching"],
        situations: ["rest", "cinema"],
        duration: 128,
        rating: 8.0,
        description: "꿈을 좇는 두 사람이 사랑과 현실 사이에서 만들어가는 눈부신 음악 영화.",
        posterTone: ["#292b68", "#d78b52"]
    },
    {
        title: "Before Sunrise",
        genre: ["Romance", "Drama"],
        mood: ["romantic", "thoughtful"],
        situations: ["sleep", "rest", "cinema"],
        duration: 101,
        rating: 8.1,
        description: "낯선 두 사람이 비엔나의 밤거리를 걸으며 사랑과 삶에 대해 이야기하는 영화.",
        posterTone: ["#202d43", "#c28d72"]
    },
    {
        title: "Paddington 2",
        genre: ["Comedy", "Family", "Fantasy"],
        mood: ["fun", "touching"],
        situations: ["meal", "rest", "sleep"],
        duration: 103,
        rating: 7.8,
        description: "런던의 작은 곰 패딩턴이 누명을 벗기 위해 벌이는 사랑스럽고 유쾌한 모험.",
        posterTone: ["#2f5265", "#c99a4a"]
    },
    {
        title: "Spider-Man: Into the Spider-Verse",
        genre: ["Animation", "Action", "Sci-Fi"],
        mood: ["fun", "thrilling"],
        situations: ["meal", "rest", "cinema"],
        duration: 117,
        rating: 8.4,
        description: "서로 다른 차원의 스파이더맨들이 한자리에 모이는 독창적인 애니메이션 액션.",
        posterTone: ["#5e1828", "#2876a8"]
    },
    {
        title: "Mad Max: Fury Road",
        genre: ["Action", "Thriller", "Sci-Fi"],
        mood: ["thrilling"],
        situations: ["cinema", "meal"],
        duration: 120,
        rating: 8.1,
        description: "멈추지 않는 추격전과 강렬한 비주얼로 가득한 압도적인 액션 영화.",
        posterTone: ["#bd4d26", "#e7ad45"]
    },
    {
        title: "Knives Out",
        genre: ["Mystery", "Comedy", "Thriller"],
        mood: ["thrilling", "thoughtful"],
        situations: ["meal", "rest", "cinema"],
        duration: 130,
        rating: 7.9,
        description: "한 저택에 모인 가족들 사이에서 벌어진 죽음의 진실을 추적하는 유쾌한 추리극.",
        posterTone: ["#25262e", "#a37a4c"]
    },
    {
        title: "Parasite",
        genre: ["Drama", "Thriller"],
        mood: ["thrilling", "thoughtful"],
        situations: ["cinema"],
        duration: 132,
        rating: 8.5,
        description: "두 가족의 만남을 통해 계층과 욕망의 경계를 날카롭게 보여주는 작품.",
        posterTone: ["#192f2c", "#8aa46c"]
    },
    {
        title: "The Martian",
        genre: ["Sci-Fi", "Drama", "Comedy"],
        mood: ["fun", "thoughtful"],
        situations: ["meal", "rest", "cinema"],
        duration: 144,
        rating: 8.0,
        description: "화성에 홀로 남겨진 우주비행사가 과학과 유머로 생존을 이어가는 이야기.",
        posterTone: ["#6f3d28", "#d58b50"]
    },
    {
        title: "Her",
        genre: ["Romance", "Sci-Fi", "Drama"],
        mood: ["romantic", "thoughtful"],
        situations: ["sleep", "rest", "cinema"],
        duration: 126,
        rating: 8.0,
        description: "인공지능 운영체제와 사랑에 빠진 한 남자의 외롭고도 아름다운 미래 이야기.",
        posterTone: ["#7a3f35", "#d28d72"]
    },
    {
        title: "Soul",
        genre: ["Animation", "Fantasy", "Drama"],
        mood: ["touching", "thoughtful"],
        situations: ["meal", "rest", "sleep"],
        duration: 100,
        rating: 8.0,
        description: "삶의 목적과 작은 순간의 의미를 찾아가는 픽사의 따뜻한 애니메이션.",
        posterTone: ["#202d55", "#7c88c7"]
    },
    {
        title: "Whiplash",
        genre: ["Drama", "Music"],
        mood: ["thrilling", "thoughtful"],
        situations: ["cinema"],
        duration: 107,
        rating: 8.5,
        description: "최고를 향한 집착과 압박이 만들어내는 긴장감 넘치는 음악 드라마.",
        posterTone: ["#111111", "#8e242b"]
    },
    {
        title: "Fantastic Mr. Fox",
        genre: ["Animation", "Comedy", "Fantasy"],
        mood: ["fun", "thoughtful"],
        situations: ["meal", "rest", "sleep"],
        duration: 87,
        rating: 7.9,
        description: "가족을 위해 다시 도둑질을 시작한 여우 미스터 폭스의 기발한 모험.",
        posterTone: ["#a85c31", "#e2c05b"]
    },
    {
        title: "The Truman Show",
        genre: ["Drama", "Comedy", "Sci-Fi"],
        mood: ["thoughtful", "touching"],
        situations: ["meal", "rest", "cinema"],
        duration: 103,
        rating: 8.2,
        description: "평범한 삶이라고 믿었던 세계가 거대한 방송 세트였다는 사실을 알게 된 남자의 이야기.",
        posterTone: ["#41647a", "#d6a765"]
    },
    {
        title: "The Prestige",
        genre: ["Drama", "Thriller", "Mystery"],
        mood: ["thrilling", "thoughtful"],
        situations: ["cinema"],
        duration: 130,
        rating: 8.5,
        description: "두 마술사의 경쟁과 집착이 예상하지 못한 비밀로 이어지는 미스터리 드라마.",
        posterTone: ["#15151c", "#9d7957"]
    },
    {
        title: "Kiki's Delivery Service",
        genre: ["Animation", "Fantasy", "Family"],
        mood: ["fun", "touching"],
        situations: ["rest", "sleep", "meal"],
        duration: 103,
        rating: 8.2,
        description: "마녀 수습생 키키가 새로운 도시에서 독립하며 성장하는 따뜻한 판타지.",
        posterTone: ["#355b72", "#c58a52"]
    },
    {
        title: "Interstellar",
        genre: ["Sci-Fi", "Drama"],
        mood: ["touching", "thoughtful", "thrilling"],
        situations: ["cinema"],
        duration: 169,
        rating: 8.7,
        description: "인류의 미래를 위해 우주로 떠난 탐사대와 가족의 사랑을 그린 대서사.",
        posterTone: ["#080b13", "#64728d"]
    }
];

// ========================================
// 2. 사용자 선택 데이터
// ========================================

let preferences = {
    situation: null,
    mood: null,
    duration: null
};

let currentStep = 1;

// ========================================
// 3. DOM 요소 선택
// ========================================

const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const heroStartButton = document.getElementById("heroStartButton");
const nextButton = document.getElementById("nextButton");
const previousButton = document.getElementById("previousButton");
const restartButton = document.getElementById("restartButton");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const questionSteps = document.querySelectorAll(".question-step");
const optionCards = document.querySelectorAll(".option-card");
const featuredMovie = document.getElementById("featuredMovie");
const movieGrid = document.getElementById("movieGrid");
const resultSummary = document.getElementById("resultSummary");
const matchCount = document.getElementById("matchCount");
const siteHeader = document.querySelector(".site-header");

// ========================================
// 4. 선택지 이벤트
// ========================================

optionCards.forEach((card) => {
    card.addEventListener("click", () => {
        const question = card.dataset.question;
        const value = card.dataset.value;

        preferences[question] = value;

        // 같은 질문의 다른 카드는 선택 해제
        document.querySelectorAll(`[data-question="${question}"]`).forEach((item) => {
            item.classList.remove("selected");
            item.setAttribute("aria-pressed", "false");
        });

        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");

        updateActionButton();
    });

    // 키보드 접근성: Enter/Space로 버튼이 작동하므로 별도의 keydown 로직은 필요하지 않습니다.
    card.setAttribute("aria-pressed", "false");
});

// ========================================
// 5. 진행 상태 업데이트
// ========================================

function updateProgress() {
    progressText.textContent = `${String(currentStep).padStart(2, "0")} / 03`;
    progressFill.style.width = `${(currentStep / 3) * 100}%`;

    questionSteps.forEach((step) => {
        const stepNumber = Number(step.dataset.step);
        step.classList.toggle("active", stepNumber === currentStep);
    });

    previousButton.classList.toggle("hidden", currentStep === 1);
    updateActionButton();
}

function updateActionButton() {
    const currentQuestion = ["situation", "mood", "duration"][currentStep - 1];
    const hasSelection = Boolean(preferences[currentQuestion]);

    nextButton.disabled = !hasSelection;
    nextButton.classList.toggle("disabled", !hasSelection);

    if (currentStep === 3) {
        nextButton.innerHTML = '내 영화 찾아보기 <span aria-hidden="true">→</span>';
    } else {
        nextButton.innerHTML = '다음 질문 <span aria-hidden="true">→</span>';
    }
}

// ========================================
// 6. 질문 이동
// ========================================

nextButton.addEventListener("click", () => {
    if (nextButton.disabled) return;

    if (currentStep < 3) {
        currentStep += 1;
        updateProgress();
    } else {
        showRecommendation();
    }
});

previousButton.addEventListener("click", () => {
    if (currentStep > 1) {
        currentStep -= 1;
        updateProgress();
    }
});

// ========================================
// 7. 추천 점수 계산
// ========================================

function calculateScore(movie, userPreferences) {
    let score = 0;

    // 상황 일치: +3
    if (movie.situations.includes(userPreferences.situation)) {
        score += 3;
    }

    // 기분 일치: +3
    if (movie.mood.includes(userPreferences.mood)) {
        score += 3;
    }

    // 러닝타임 일치: +2
    if (matchesDuration(movie.duration, userPreferences.duration)) {
        score += 2;
    }

    // 추가 장르/분위기 일치에 해당하는 보너스
    // 특정 조건에 강하게 어울리는 영화에 작은 가산점을 줍니다.
    if (userPreferences.situation === "meal" && movie.genre.includes("Comedy")) {
        score += 1;
    }

    if (userPreferences.mood === "thrilling" && movie.genre.includes("Thriller")) {
        score += 1;
    }

    if (userPreferences.mood === "romantic" && movie.genre.includes("Romance")) {
        score += 1;
    }

    if (userPreferences.mood === "thoughtful" && movie.genre.includes("Drama")) {
        score += 1;
    }

    return score;
}

// 러닝타임 조건을 비교하는 함수
function matchesDuration(duration, selectedDuration) {
    if (selectedDuration === "short") {
        return duration <= 90;
    }

    if (selectedDuration === "medium") {
        return duration <= 120;
    }

    if (selectedDuration === "long") {
        return duration > 120;
    }

    return false;
}

// ========================================
// 8. 추천 영화 정렬 및 결과 렌더링
// ========================================

function getRecommendations() {
    return movies
        .map((movie, index) => ({
            ...movie,
            score: calculateScore(movie, preferences),
            originalIndex: index
        }))
        .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            if (b.rating !== a.rating) return b.rating - a.rating;
            return a.originalIndex - b.originalIndex;
        });
}

function showRecommendation() {
    const recommendations = getRecommendations();
    const bestMovie = recommendations[0];
    const additionalMovies = recommendations.slice(1, 5);

    renderFeaturedMovie(bestMovie);
    renderMovieCards(additionalMovies);

    resultSummary.textContent = createSummaryText();
    matchCount.textContent = `TOP MATCH ${bestMovie.score} POINTS`;

    resultSection.hidden = false;

    requestAnimationFrame(() => {
        resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

function renderFeaturedMovie(movie) {
    featuredMovie.innerHTML = `
        <div class="featured-poster">
            <img src="${createPoster(movie)}" alt="${escapeHtml(movie.title)} 영화 포스터">
        </div>
        <div class="featured-info">
            <span class="match-badge">★ ${movie.score}점 매칭</span>
            <h3>${escapeHtml(movie.title)}</h3>
            <div class="movie-meta">
                <span class="rating">★ ${movie.rating.toFixed(1)}</span>
                <span>${movie.genre.join(" · ")}</span>
                <span>${formatDuration(movie.duration)}</span>
            </div>
            <p class="movie-description">${escapeHtml(movie.description)}</p>
            <p class="reason"><strong>추천 이유</strong><br>${createReason(movie)}</p>
        </div>
    `;
}

function renderMovieCards(movieList) {
    movieGrid.innerHTML = movieList.map((movie) => `
        <article class="movie-card">
            <div class="movie-poster">
                <img src="${createPoster(movie)}" alt="${escapeHtml(movie.title)} 영화 포스터" loading="lazy">
            </div>
            <div class="movie-card-body">
                <h4 class="movie-card-title">${escapeHtml(movie.title)}</h4>
                <div class="movie-card-meta">
                    <span>★ ${movie.rating.toFixed(1)}</span>
                    <span>${movie.genre[0]}</span>
                    <span>${formatDuration(movie.duration)}</span>
                </div>
            </div>
        </article>
    `).join("");
}

function createSummaryText() {
    const situationLabels = {
        meal: "밥 먹으면서",
        rest: "편하게 쉬면서",
        sleep: "자기 전에",
        cinema: "제대로 영화 보기"
    };

    const moodLabels = {
        fun: "웃고 싶은",
        touching: "감동받고 싶은",
        thrilling: "긴장감이 필요한",
        romantic: "설레고 싶은",
        thoughtful: "생각할 거리가 필요한"
    };

    const durationLabels = {
        short: "90분 이하",
        medium: "2시간 이하",
        long: "2시간 이상"
    };

    return `${situationLabels[preferences.situation]} · ${moodLabels[preferences.mood]} · ${durationLabels[preferences.duration]} 조건을 기준으로 골랐어요.`;
}

function createReason(movie) {
    const matched = [];

    if (movie.situations.includes(preferences.situation)) {
        matched.push("지금 상황");
    }

    if (movie.mood.includes(preferences.mood)) {
        matched.push("오늘의 기분");
    }

    if (matchesDuration(movie.duration, preferences.duration)) {
        matched.push("러닝타임");
    }

    if (matched.length === 3) {
        return `${matched.join(", ")}이 모두 잘 맞는 영화예요. 지금 바로 재생해도 좋아요.`;
    }

    return `${matched.join(", ") || "전체 조건"}을 중심으로 높은 점수를 받은 영화예요.`;
}

// ========================================
// 9. 포스터 생성
// ========================================
// 외부 이미지 파일을 참조하지 않고 SVG Data URI를 만들어,
// 이미지 파일이 없어도 레이아웃이 깨지지 않도록 합니다.
// 추후 TMDB 연결 시 이 함수만 교체하면 됩니다.

function createPoster(movie) {
    const [colorOne, colorTwo] = movie.posterTone;
    const titleLines = splitTitle(movie.title, 18);

    const titleSvg = titleLines
        .map((line, index) => `<tspan x="42" dy="${index === 0 ? 0 : 34}">${escapeSvg(line)}</tspan>`)
        .join("");

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
            <defs>
                <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${colorOne}"/>
                    <stop offset="100%" stop-color="${colorTwo}"/>
                </linearGradient>
                <radialGradient id="glow" cx="75%" cy="22%" r="60%">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity=".34"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
                </radialGradient>
                <filter id="blur">
                    <feGaussianBlur stdDeviation="35"/>
                </filter>
            </defs>
            <rect width="600" height="900" fill="url(#bg)"/>
            <rect width="600" height="900" fill="url(#glow)"/>
            <circle cx="470" cy="260" r="130" fill="#ffffff" opacity=".10" filter="url(#blur)"/>
            <path d="M0 690 C120 590 210 760 320 630 S520 600 600 510 V900 H0Z" fill="#050509" opacity=".52"/>
            <path d="M0 420 C150 330 260 520 390 380 S540 360 600 310" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>
            <text x="42" y="78" fill="#fff" font-family="Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="4">MOVIE FINDER</text>
            <text x="42" y="700" fill="#fff" font-family="Arial, sans-serif" font-size="30" font-weight="800">${titleSvg}</text>
            <text x="42" y="830" fill="#fff" fill-opacity=".72" font-family="Arial, sans-serif" font-size="15">${escapeSvg(movie.genre.join(" · "))}</text>
            <text x="510" y="830" text-anchor="end" fill="#fff" font-family="Arial, sans-serif" font-size="15">★ ${movie.rating.toFixed(1)}</text>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function splitTitle(title, maxLength) {
    const words = title.split(" ");
    const lines = [];
    let line = "";

    words.forEach((word) => {
        const next = line ? `${line} ${word}` : word;

        if (next.length > maxLength && line) {
            lines.push(line);
            line = word;
        } else {
            line = next;
        }
    });

    if (line) lines.push(line);
    return lines.slice(0, 3);
}

function formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) return `${minutes}분`;
    if (remainingMinutes === 0) return `${hours}시간`;
    return `${hours}시간 ${remainingMinutes}분`;
}

// ========================================
// 10. 다시 시작 기능
// ========================================

restartButton.addEventListener("click", resetPreferences);

function resetPreferences() {
    preferences = {
        situation: null,
        mood: null,
        duration: null
    };

    currentStep = 1;

    optionCards.forEach((card) => {
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
    });

    resultSection.hidden = true;
    updateProgress();

    requestAnimationFrame(() => {
        quizSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

// ========================================
// 11. 초기화 및 공통 이벤트
// ========================================

heroStartButton.addEventListener("click", () => {
    quizSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 20);
});

// HTML에 값을 넣을 때 기본적인 XSS를 방지하기 위한 함수
function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function escapeSvg(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&apos;");
}

// 초기 화면 상태 설정
updateProgress();
