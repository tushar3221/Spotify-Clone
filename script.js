// ======================================================
// SPOTIFY CLONE
// ======================================================

console.log("Spotify Clone Started");
console.log("JS Connected");



// ======================================================
// PLAYLIST DATA
// ======================================================
// playlists[]
let playlists = [
    {
        id: 1,
        title: "YOU ROCK MY WORLD",
        description: "Invinsible",
        image: "yrmw.jpg",
        song: "songs/yrmw.mp3",
        lyrics: `

        Another day has gone...

        I'm still all alone...

       ow could this be...

        You're not here with me...

        `,
        // for song favorite
        favorite: false, color: "#00d26a"
    },
    {
        id: 2,
        title: "HUMAN NATURE",
        description: "Off The Wall",
        image: "hn.jpg",
        song: "songs/hn.mp3",
        // for song favorite
        lyrics: `
        Lyrics coming soon...
            `,

        favorite: false, color: "#4fc3f7"

    },
    {
        id: 3,
        title: "BECOMING ALIVE",
        description: "Soul to Soul",
        image: "ba.jpg",
        song: "songs/ba.mp3",
        // for song favorite
        lyrics: `
        Lyrics coming soon...
        `,
        favorite: false, color: "#6eeb83"


    },
    {
        id: 4,
        title: "Dangerous",
        description: "Invinsible   ",
        image: "mj.jpg",
        song: "songs/d.mp3",
        // for song favorite
        lyrics: `
        Lyrics coming soon...
        `,

        favorite: false, color: "#ff5252"
    },
    {
        id: 5,
        title: "Right By Your Side",
        description: "Ra One",
        image: "ra.jpg",
        song: "songs/rbys.mp3",
        // for song favorite
        lyrics: `
        Lyrics coming soon...
        `,
        favorite: false
        , color: "#ff9800"

    },
    {
        id: 6,
        title: "BLINDING LIGHTS",
        description: "The Weeknd",
        image: "bl.jpg",
        song: "songs/bl.mp3",
        lyrics: `
    Lyrics coming soon...
    `,
        favorite: false, color: "#ff4081"
    },

    {
        id: 7,
        title: "SAVE YOUR TEARS",
        description: "The Weeknd",
        image: "syt.jpg",
        song: "songs/syt.mp3",
        lyrics: `
    Lyrics coming soon...
    `,
        favorite: false, color: "#8e44ad"
    },

    {
        id: 8,
        title: "DIE FOR YOU",
        description: "The Weeknd",
        image: "dfy.jpg",
        song: "songs/dfy.mp3",
        lyrics: `
    Lyrics coming soon...
    `,
        favorite: false, color: "#3f51b5"
    },

    {
        id: 9,
        title: "AAJ KI RAAT",
        description: "Don",
        image: "akr.jpg",
        song: "songs/akr.mp3",
        lyrics: `
    Lyrics coming soon...
    `,
        favorite: false, color: "#ff6f00"
    },

    {
        id: 10,
        title: "MAIN HOON DON",
        description: "Don",
        image: "mhd.jpg",
        song: "songs/mhd.mp3",
        lyrics: `
    Lyrics coming soon...
    `,
        favorite: false, color: "#795548"
    }
];
// themes[]
const themes = {
    "YOU ROCK MY WORLD": "#1DB954",
    "HUMAN NATURE": "#F4D03F",
    "BECOMING ALIVE": "#16A085",
    "Dangerous": "#B03A2E",
    "Right By Your Side": "#6C63FF",

    "BLINDING LIGHTS": "#ff4d4d",
    "SAVE YOUR TEARS": "#6c5ce7",
    "DIE FOR YOU": "#00b894",
    "AAJ KI RAAT": "#ff9f43",
    "MAIN HOON DON": "#e55039"
};

const savedFavorites = JSON.parse(localStorage.getItem("favorites"));

if (savedFavorites) {

    playlists.forEach(song => {

        const savedSong = savedFavorites.find(
            s => s.id === song.id
        );

        if (savedSong) {
            song.favorite = savedSong.favorite;
        }

    });

}
// =====================================================

// 2. APP STATE

// =====================================================

let currentSong = new Audio();

let currentSongIndex = 0;

let repeat = false;

let queue = [];

let isShuffle = false;

let isPlaying = false;








// =====================================================

// 3. LOCAL STORAGE

// =====================================================

function saveFavorites() {
    localStorage.setItem(
        "favorites",
        JSON.stringify(playlists)
    );
}

function savePlaylists() {
    localStorage.setItem(
        "customPlaylists",
        JSON.stringify(customPlaylists)
    );
}

// ======================================================
// DOM ELEMENTS
// ======================================================

// =======================
// PLAYER
// =======================
const masterPlay = document.getElementById("masterPlay");
const previous = document.getElementById("previous");
const next = document.getElementById("next");
const shuffle = document.getElementById("shuffle");
const repeatButton = document.getElementById("repeat");
const favoriteBtn = document.getElementById("favoriteBtn");
// =======================
// PLAYBAR
// =======================
const currentTime = document.querySelector(".currentTime");
const totalTime = document.querySelector(".totalTime");
const favoriteList = document.getElementById("favoriteList");
const playbarCover = document.getElementById("playbarCover");
const progress = document.querySelector(".progress");
const progressFill = document.querySelector(".progressFill");
const seekbar = document.querySelector(".seekbar");
const circle = document.querySelector(".circle");
const leftSongTitle = document.getElementById("leftSongTitle");
const leftArtistName = document.getElementById("leftArtistName");
const lyricsText = document.getElementById("lyricsText");
const lyricsCover = document.getElementById("lyricsCover");
const lyricsTitle = document.getElementById("lyricsTitle");
const lyricsArtist = document.getElementById("lyricsArtist");
const playRipple = document.querySelector(".playRipple");
// FULL SCREEn
const fullscreenBtn = document.getElementById("fullscreenBtn");

const fullscreenPlayer = document.getElementById("fullscreenPlayer");

const closeFullscreen = document.getElementById("closeFullscreen");
const currentSongTitle =
    document.getElementById("currentSongTitle");

const fsCover = document.getElementById("fsCover");

const fsTitle = document.getElementById("fsTitle");

const fsArtist = document.getElementById("fsArtist");

const fsProgressFill = document.querySelector(".fsProgressFill");


// fullscreen
const fullscreenBackground = document.getElementById("fullscreenBackground");



// =======================
// SEARCH
// =======================
const searchInput = document.getElementById("searchInput");
// =======================
// VOLUME
// =======================
const volumeSlider = document.getElementById("volumeSlider");
const volumeIcon = document.getElementById("volume");
// =======================
// CARDS
// =======================
const cardContainer = document.querySelector(".cardContainer");


const lyricsBtn = document.getElementById("lyricsBtn");
const closeLyrics = document.getElementById("closeLyrics");
const lyricsPanel = document.getElementById("lyricsPanel");
if (lyricsBtn && lyricsPanel) {
    lyricsBtn.onclick = () => {
        lyricsPanel.classList.add("open");
    };
}

if (closeLyrics && lyricsPanel) {
    closeLyrics.onclick = () => {
        lyricsPanel.classList.remove("open");
    };
}
// Open/Close full screeen
if (fullscreenBtn && fullscreenPlayer && closeFullscreen) {

    fullscreenBtn.onclick = () => {
        fullscreenPlayer.classList.add("open");
    };

    closeFullscreen.onclick = () => {
        fullscreenPlayer.classList.remove("open");
    };

}


// button events




// playlist btn
let customPlaylists =
    JSON.parse(
        localStorage.getItem("customPlaylists")
    ) || [];


// utility functions
function formatTime(seconds) {

    if (isNaN(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return `${minutes}:${secs.toString().padStart(2, "0")}`;

}


// song loading
// ======================================================

// PLAYER FUNCTIONS

// ======================================================
function playMusic() {

    masterPlay.src = "img/pause.svg";

    isPlaying = true;

    playRipple.classList.remove("animate");

    void playRipple.offsetWidth;

    playRipple.classList.add("animate");

    fsCover.classList.add("rotate");
}

function pauseMusic() {

    masterPlay.src = "img/play.svg";

    isPlaying = false;

    lyricsCover.classList.remove("rotate");
}
// update song info
function updatePlayerUI(index) {
    if (!playlists[index]) return;

    const song = playlists[index];
    document.documentElement.style.setProperty(
        "--theme",
        song.color
    );
    const color = themes[song.title] || "#1DB954";

    document.documentElement.style.setProperty(
        "--accent-color",
        color
    );

    // Player information


    leftSongTitle.textContent = song.title;
    leftArtistName.textContent = song.description;

    playbarCover.src = `img/${song.image}`;
    lyricsCover.src = `img/${song.image}`;
    fsCover.src = `img/${song.image}`;
    fullscreenBackground.style.backgroundImage =
        `url(img/${song.image})`;
    fsTitle.textContent = song.title;
    fsArtist.textContent = song.description;

    lyricsTitle.textContent = song.title;
    lyricsArtist.textContent = song.description;


    lyricsText.textContent = song.lyrics || "Lyrics coming soon...";

    // Media Session API
    if ("mediaSession" in navigator) {

        navigator.mediaSession.metadata = new MediaMetadata({

            title: song.title,

            artist: song.description,

            album: "Spotify Clone",

            artwork: [
                {
                    src: `img/${song.image}`,
                    sizes: "512x512",
                    type: "image/jpeg"
                }
            ]

        });

        navigator.mediaSession.setActionHandler("play", () => {
            if (currentSong.paused) {
                currentSong.play();
            }
            playMusic();
        });

        navigator.mediaSession.setActionHandler("pause", () => {
            currentSong.pause();
            pauseMusic();
        });

        navigator.mediaSession.setActionHandler("previoustrack", () => {
            previous.click();
        });

        navigator.mediaSession.setActionHandler("nexttrack", () => {
            next.click();
        });

    }

    // Save last played song
    localStorage.setItem("lastSong", index);

    // Update heart button
    updateFavoriteIcon();

}

function updateActiveCard(index) {

    // Remove previous active state
    document.querySelectorAll(".card").forEach(card => {
        card.classList.remove("active");
    });



    // Get fresh NodeLists
    const cards = document.querySelectorAll(".card");
    const images = document.querySelectorAll(".albumImage");

    // Add active state
    if (cards[index]) {

        cards[index].classList.add("active");

        cards[index].scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center"
        });

    }

    // Rotate current album image
    if (images[index]) {
    }

}
function loadSong(index) {

    if (index < 0 || index >= playlists.length) return;

    currentSong.pause();

    currentSongIndex = index;

    currentSong.src = playlists[index].song;

    updatePlayerUI(index);      // ⭐ ADD THIS

    updateActiveCard(index);

    currentSong.play()
        .then(() => {
            playMusic();
        })
        .catch(error => {
            console.error("Error playing audio:", error);
        });
}
// ======================================================

// RENDER FUNCTIONS

// ======================================================
function renderCards(data = playlists) {

    let html = "";

    data.forEach((song, index) => {

        html += `
        <div class="card" data-id="${song.id}">

            <div class="play">
                <img src="img/play.svg" class="invert">
            </div>

            <img
                src="img/${song.image}"
                class="albumImage"
            >

            <h3>${song.title}</h3>

            <p>${song.description}</p>

            <button
                class="addPlaylistBtn"
                data-index="${index}"
            >
                + Playlist
            </button>

        </div>
        `;

    });

    cardContainer.innerHTML = html;

    addCardEvents();

}
function renderFavorites() {

    if (!favoriteList) return;

    let html = "";

    playlists.forEach((song, index) => {

        if (!song.favorite) return;

        html += `
            <div class="favoriteSong"
                 data-index="${index}">

                ❤️ ${song.title}

            </div>
        `;

    });

    favoriteList.innerHTML = html;

    favoriteList.querySelectorAll(".favoriteSong").forEach(item => {

        item.onclick = () => {

            loadSong(Number(item.dataset.index));

        };

    });

}
function renderQueue() {
    document.getElementById("queueTitle")
        .textContent = `Up Next (${queue.length})`;

    const queueBox = document.getElementById("queue");

    if (!queueBox) return;

    if (queue.length === 0) {

        queueBox.innerHTML = `
            <div class="queueEmpty">
                Queue is empty 🎵
            </div>
        `;
        return;
    }

    queueBox.innerHTML = "";

    queue.forEach((songIndex, index) => {

        queueBox.innerHTML += `
            <div class="queueSong">

                <span>
                    🎵 ${playlists[songIndex].title}
                </span>

                <button class="removeQueue"
                        data-index="${index}">
                    ✕
                </button>

            </div>
        `;

    });

    document.querySelectorAll(".removeQueue")
        .forEach(btn => {

            btn.onclick = () => {

                queue.splice(btn.dataset.index, 1);

                renderQueue();

                showToast("🗑 Removed from Queue");

            };

        });

}

masterPlay.addEventListener("click", function () {

    if (currentSong.paused) {

        currentSong.play();
        playMusic();

    }

    else {

        currentSong.pause();
        pauseMusic();

    }

});
function renderPlaylists() {

    playlistList.innerHTML = "";

    customPlaylists.forEach((playlist, index) => {

        const div = document.createElement("div");

        div.className = "customPlaylist";

        div.textContent = "🎵 " + playlist.name;

        div.onclick = () => {

            openPlaylist(index);

        };

        playlistList.appendChild(div);

    });

}
function openPlaylist(index) {

    const playlist = customPlaylists[index];

    const songs = playlist.songs.map(songIndex => {
        return playlists[songIndex];
    });

    renderCards(songs);

    document.querySelector(".pageHeader h2").textContent =
        playlist.name;

}
function loadRecentlyPlayed() {

    const recentlyPlayed =
        document.getElementById("recentlyPlayed");

    if (!recentlyPlayed) return;

    const lastSong =
        localStorage.getItem("lastSong");

    if (lastSong === null) {

        recentlyPlayed.innerHTML = "";

        return;

    }

    recentlyPlayed.innerHTML = `
        <div class="recentItem">

            🎵 ${playlists[lastSong].title}

        </div>
    `;

} function addSongToPlaylist(songIndex) {

    if (customPlaylists.length === 0) {


        return;

    }

    const names = customPlaylists
        .map((p, i) => `${i + 1}. ${p.name}`)
        .join("\n");

    const choice = prompt(
        `Choose playlist:

${names}

Enter playlist number:`);

    if (!choice) return;

    const playlist = customPlaylists[choice - 1];

    if (!playlist) return;

    playlist.songs.push(songIndex);

    localStorage.setItem(
        "customPlaylists",
        JSON.stringify(customPlaylists)
    );


}
// ======================================================

// STORAGE FUNCTIONS

// ======================================================






// song progress
currentSong.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(currentSong.currentTime);
    totalTime.textContent = formatTime(currentSong.duration);
    let percent = (currentSong.currentTime / currentSong.duration) * 100;
    circle.style.left = percent + "%";
    progressFill.style.width = percent + "%";
    fsProgressFill.style.width = percent + "%";
});
// seekbar

seekbar.addEventListener("click", function (e) {
    let percent = (e.offsetX / seekbar.getBoundingClientRect().width) * 100;

    currentSong.currentTime = (currentSong.duration * percent) / 100;
})

// volume

volumeSlider.addEventListener("input", () => {
    currentSong.volume = volumeSlider.value / 100;
});

volumeIcon.addEventListener("click", () => {
    if (currentSong.volume > 0) {
        currentSong.volume = 0;
        volumeSlider.value = 0;
    } else {
        currentSong.volume = 0.8;
        volumeSlider.value = 80;
    }
});

// next
next.addEventListener("click", () => {
    if (currentSongIndex < playlists.length - 1) {
        loadSong(currentSongIndex + 1);
    }
});
// previous
previous.addEventListener("click", () => {
    if (currentSongIndex > 0) {
        loadSong(currentSongIndex - 1);
    }
});
// auto next song

currentSong.addEventListener("ended", () => {

    if (repeat) {
        currentSong.currentTime = 0;
        currentSong.play();
        return;
    }

    if (queue.length > 0) {
        let nextSong = queue.shift();
        renderQueue();
        loadSong(nextSong);
        return;
    }

    if (currentSongIndex < playlists.length - 1) {
        loadSong(currentSongIndex + 1);
    }

});
//  initialization





// live search
searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    if (query === "") {
        renderCards(playlists);
        return;
    }
    const filteredSongs = playlists.filter(song => {
        return [
            song.title,
            song.description
        ].some(text =>
            text.toLowerCase().includes(query)
        );
    });
    if (filteredSongs.length) {

        renderCards(filteredSongs);

    } else {

        cardContainer.innerHTML = `
        <div class="emptyState">

            <h2>🎵</h2>

            <h3>No songs found</h3>

            <p>Try another search.</p>

        </div>
    `;

    }

});

// reattach card event
function addCardEvents() {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.onclick = () => {

            const id = Number(card.dataset.id);

            const songIndex = playlists.findIndex(
                song => song.id === id
            );

            loadSong(songIndex);
        };

        card.ondblclick = () => {

            const id = Number(card.dataset.id);

            const songIndex = playlists.findIndex(
                song => song.id === id
            );

            addToQueue(songIndex);
        };

    });

    document.querySelectorAll(".addPlaylistBtn").forEach(btn => {

        btn.onclick = (e) => {

            e.stopPropagation();

            addSongToPlaylist(Number(btn.dataset.index));

        };

    });

}
// TIME BASED GREEETING
const heroTitle = document.querySelector(".heroBanner h2");

const hour = new Date().getHours();

let greeting = "";

if (hour < 12) {
    greeting = "Good Morning";
} else if (hour < 18) {
    greeting = "Good Afternoon";
} else {
    greeting = "Good Evening";

}

heroTitle.textContent = `${greeting}, Moon 👋`;
//BEAUTIFUL TOAST NOTIFICATIONS
function showToast(message) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 50);

    setTimeout(() => {

        toast.remove();

    }, 2500);

}
//Keyboard shortcuts
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        if (currentSong.paused) {
            currentSong.play();
            playMusic();
        } else {
            currentSong.pause();
            pauseMusic();
        }
    }
    if (e.code === "ArrowRight") {
        next.click();
    }
    if (e.code === "ArrowLeft") {
        previous.click();
    }
});
// shuffle button (shuffle diffrent song every time)
shuffle.addEventListener("click", () => {
    isShuffle = !isShuffle;
    showToast(
        isShuffle
            ?
            "🔀 Shuffle Enabled"
            :
            "➡️ Shuffle Disabled"
    );

    let randomIndex;

    do {

        randomIndex = Math.floor(
            Math.random() * playlists.length
        );

    } while (randomIndex === currentSongIndex);

    loadSong(randomIndex);


});
//repeat buttom
repeatButton.addEventListener("click", () => {
    repeat = !repeat;

    showToast(
        repeat
            ? "🔁 Repeat Enabled"
            : "🔁 Repeat Disabled"
    );

    repeatButton.style.opacity =
        repeat ? "1" : ".5";

    repeatButton.style.filter =
        repeat
            ? "drop-shadow(0 0 8px #1DB954)"
            : "none";

});

//recently played section
let lastSong = localStorage.getItem("lastSong");

if (lastSong !== null) {

    loadSong(Number(lastSong));

}
// show last played song

// favorite button

if (favoriteBtn) {

    favoriteBtn.addEventListener("click", () => {

        playlists[currentSongIndex].favorite =
            !playlists[currentSongIndex].favorite;

        saveFavorites();
        showToast(
            playlists[currentSongIndex].favorite
                ? "❤️ Added to Favorites"
                : "🤍 Removed from Favorites"
        );


        updateFavoriteIcon();
        renderFavorites();

    });

}
//update function
function updateFavoriteIcon() {

    if (!favoriteBtn) return;

    favoriteBtn.innerHTML =
        playlists[currentSongIndex].favorite
            ? "❤️"
            : "🤍";
}

// render favorite songs

// function to add songs
function addToQueue(index) {
    if (!queue.includes(index)) {
        queue.push(index);
        showToast("➕ Added to Queue");
    }

    renderQueue();
}

// render playlist

// create playlist
document.getElementById("createPlaylistBtn")
    .addEventListener("click", () => {

        let name = prompt("Playlist name");

        if (!name) return;

        customPlaylists.push({

            name: name,

            songs: []

        });

        localStorage.setItem(

            "customPlaylists",

            JSON.stringify(customPlaylists)

        );

        renderPlaylists();
        showToast("📁 Playlist Created");
        createPlaylistBtn.onclick = () => {

            const name = prompt("Playlist name");

            if (!name) return;

            customPlaylists.push({

                name: name,

                songs: []

            });

            localStorage.setItem(

                "customPlaylists",

                JSON.stringify(customPlaylists)

            );

            renderPlaylists();

        };

    });
// ==========================================================
// FINAL LYRICS SYSTEM — ONE SYSTEM ONLY
// ==========================================================

lyricsBtn.onclick = function (event) {
    event.preventDefault();
    event.stopPropagation();

    lyricsPanel.classList.add("active");

    console.log("🎤 LYRICS OPENED");
};

closeLyrics.onclick = function (event) {
    event.preventDefault();
    event.stopPropagation();

    lyricsPanel.classList.remove("active");

    console.log("❌ LYRICS CLOSED");
};


// calling functions
renderCards();
renderQueue();
renderPlaylists();
loadRecentlyPlayed();
updateFavoriteIcon();
renderFavorites();
