// Old links to sections that now have their own pages.
        function redirectLegacyHomeAnchor() {
            if (location.pathname !== '/' && location.pathname !== '/index.html') return;
            switch (location.hash) {
                case '#portfolio': location.replace('/portfolio.html#portfolio'); break;
                case '#services': location.replace('/metodo.html#services'); break;
            }
        }
        redirectLegacyHomeAnchor();
        window.addEventListener('hashchange', redirectLegacyHomeAnchor);

// 1. CARTELLA FILE AUDIO
        const AUDIO_FOLDER = "audio/"; 

        // 2. LISTA A/B (MIX vs MASTER)
        const AB_FILES_LIST = [
            {
                title: "d0sky - L'hai voluto tu (rap pop)",
                description: "Produzione Vocale | Mix & Master",
                master: "audio/d0sky - l'hai voluto tu.mp3",
                raw: "audio/d0sky - l'hai voluto tu_raw.mp3" 
            },
            {
                title: "Marco Delpapa - Ovunque e per sempre (rockpop)",
                description: "Produzione artistica, musicale, registrazione, mix & mastering", 
                master: "audio/Marco Delpapa ovunque e per sempre.mp3",
                raw: "audio/Marco Delpapa ovunque e per sempre_raw.mp3" 
            },
        ];

        // 3. LISTA PORTFOLIO
        const PORTFOLIO_FILES_LIST = [
            {
                title: "Laureato - Paris (Hip Hop)",
                description: "Produzione artistica, musicale, registrazione, mix & mastering", 
                src: "audio/Laureato - Paris.mp3"
            },
            {
                title: "MZeta - Apocalisse (pop)",
                description: "Produzione artistica, musicale, registrazione, mix & mastering", 
                src: "audio/MZeta - apocalisse.mp3"
            },
            {
                title: "Steve - Algofobia (Musica italiana)",
                description: "Produzione artistica, musicale, registrazione, mix & mastering", 
                src: "audio/Steve - Algofobia.mp3"
            },
            {
                title: "MZeta Feat JK - Jenga (pop rap)",
                description: "Registrazione, Mix & Mastering su base", 
                src: "audio/MZeta Jenga Feat jkmap.mp3"
            },
        ];

        // 4. LISTA RECENSIONI
        const REVIEWS_DATA = [
            {
                name: "Lidia Callau Cisneros",
                role: "Recensione Google",
                text: "Jo è un produttore eccezionale; offre guida e supporto, restando sempre disponibile e dedito al progetto. La passione che mette nel suo lavoro contribuisce in modo significativo alla crescita del progetto. È una persona meravigliosa e un professionista fantastico con cui lavorare e collaborare."
            },
            {
                name: "Sara tesoro",
                role: "Recensione Google",
                text: "Grande professionista,bravissimo nel suo lavoro!\nSi sente la passione che ci mette, inoltre se qualcosa non va, riesce a capire cosa , e da cosa è  dovuto, aggiustando subito il \"difetto\".\nÈ una persona che sa ascoltare le richieste che gli vengono fatte ,  e fa il possibile per rispettarle, consigliatissimo!"
            },
            {
                name: "Manolo Bagnato",
                role: "Recensione Google",
                text: "Mi ci trovo benissimo!\nPresente, ferrato, preciso e soprattutto ci mette passione e amore per la musica.\nHo apprezzato tanto la presenza e la pazienza. Io continuerò la mia esperienza musicale qui."
            },
            {
                name: "Alex M.",
                role: "Cantautore neomelodico",
                text: "Che dire è un vero professionista, ma nella musica non basta la professione, ci vuole anche un vero produttore artistico, che ti segua nelle varie fasi della produzione, e lui è davvero un portento, riesce a capirti, e tirar fuori quello che neanche tu sapevi di avere, sarà dura trovar meglio, sono felice di lavorare con lui, lo straconsiglio, mi ringrazierete."
            },
            {
                name: "Francesco D.",
                role: "Rapper",
                text: "Produttore musicale nonché produttore artistico serio, competente, disponibile e molto attento ai gusti e alle esigenze dell'artista."
            },
            {
                name: "Luca B.",
                role: "Musicista/Band",
                text: "oserei dire super, alta professionalità e competenza. Dato delle tracce e mi ha restituito un prodotto spettacolo. lo seguo in tutto anche nei suoi corsi, consigliatissimo e poi onesto e sincero, doti rare di questi tempi"
            },
            {
                name: "Sebastiano M.",
                role: "Rapper",
                text: "Mix e Master decisamente di alto livello, ha saputo accompagnarmi durante tutta la fase di mix spiegandomi dettagliatamente cosa stava facendo e nel mentre illustrandomi tutte le varie modifiche che stava apportando al mix. Dispiaciuto solo del fatto che per motivi logistici non ho potuto assistere al mix da lui in studio ma da remoto a distanza...sarebbe stata davvero una grande esperienza. I lavori di JB parlano da soli!!!! Consigliatissimo!!!!."
            }
        ];

// --- UTILITIES & NAVIGAZIONE ---
        const hamburger = document.querySelector(".hamburger");
        const navMenu = document.querySelector("nav ul");
        const navLink = document.querySelectorAll(".nav-link");

        if(hamburger) {
            hamburger.addEventListener("click", () => {
                hamburger.classList.toggle("active");
                hamburger.setAttribute("aria-expanded", String(navMenu.classList.toggle("active")));
            });
        }

        navLink.forEach(n => n.addEventListener("click", () => {
            if(hamburger) { hamburger.classList.remove("active"); hamburger.setAttribute("aria-expanded", "false"); }
            if(navMenu) navMenu.classList.remove("active");
        }));

        window.addEventListener('scroll', reveal);
        function reveal() {
            var reveals = document.querySelectorAll('.reveal');
            for (var i = 0; i < reveals.length; i++) {
                var windowheight = window.innerHeight;
                var revealtop = reveals[i].getBoundingClientRect().top;
                var revealpoint = 150;
                if (revealtop < windowheight - revealpoint) reveals[i].classList.add('active');
            }
        }

        function getFileParts(filename) {
            if (!filename) return { name: "", ext: "" };
            const lastDotIndex = filename.lastIndexOf('.');
            if (lastDotIndex === -1) return { name: filename, ext: '' }; 
            return { name: filename.substring(0, lastDotIndex), ext: filename.substring(lastDotIndex) };
        }

        function getSafePath(filename) {
            if (filename.startsWith('http')) return filename;
            return AUDIO_FOLDER + encodeURIComponent(filename.trim());
        }

        function formatTime(seconds) {
            if(!seconds || isNaN(seconds)) return "0:00";
            let minutes = Math.floor(seconds / 60);
            minutes = (minutes >= 10) ? minutes : "0" + minutes;
            let secs = Math.floor(seconds % 60);
            secs = (secs >= 10) ? secs : "0" + secs;
            return minutes + ":" + secs;
        }

        // --- COSTRUZIONE LISTE AUDIO ---
        function parseABList(list) {
            const parsed = [];
            list.forEach(item => {
                if (typeof item === 'string') {
                    if (item.toLowerCase().includes('_raw.')) return; 
                    const parts = getFileParts(item);
                    let cleanTitle = parts.name.replace(/-/g, ' ').replace(/_/g, ' ');
                    const rawFileName = `${parts.name}_raw${parts.ext}`;
                    parsed.push({
                        title: cleanTitle,
                        description: "",
                        srcA: getSafePath(rawFileName),
                        srcB: getSafePath(item)
                    });
                } else if (typeof item === 'object') {
                    parsed.push({
                        title: item.title,
                        description: item.description || "",
                        srcA: item.raw,
                        srcB: item.master
                    });
                }
            });
            return parsed;
        }

        function parsePortfolioList(list) {
            return list.map(item => {
                if (typeof item === 'string') {
                    const parts = getFileParts(item);
                    let cleanTitle = parts.name.replace(/-/g, ' ').replace(/_/g, ' ');
                    return {
                        title: cleanTitle,
                        description: "",
                        src: getSafePath(item)
                    };
                } else {
                    return {
                        title: item.title,
                        description: item.description || "",
                        src: item.src
                    };
                }
            });
        }

        const abTracksData = (typeof AB_FILES_LIST !== 'undefined') ? parseABList(AB_FILES_LIST) : [];
        const portfolioTracksData = (typeof PORTFOLIO_FILES_LIST !== 'undefined') ? parsePortfolioList(PORTFOLIO_FILES_LIST) : [];

        // --- PLAYER A/B ---
        const abPlayer = {
            audioA: null, audioB: null,
            playBtn: null, titleDisplay: null, descDisplay: null,
            progressBar: null, currTimeDisplay: null, durDisplay: null,
            playlistList: null, switchBtns: null,
            
            currentTrackIndex: 0,
            activeTrackLabel: 'A',
            isPlaying: false,
            isDragging: false,

            init: function() {
                this.audioA = document.getElementById('audioA');
                this.audioB = document.getElementById('audioB');
                this.playBtn = document.getElementById('ab-play-btn');
                this.titleDisplay = document.getElementById('ab-track-title');
                this.descDisplay = document.getElementById('ab-track-description');
                this.progressBar = document.getElementById('ab-progress');
                this.currTimeDisplay = document.getElementById('ab-current-time');
                this.durDisplay = document.getElementById('ab-duration');
                this.playlistList = document.getElementById('ab-playlist-list');
                this.switchBtns = document.querySelectorAll('.switch-btn');

                if (!this.audioA || !this.audioB) return;

                this.audioA.volume = 1;
                this.audioB.volume = 0;

                this.renderPlaylist();
                if(abTracksData.length > 0) {
                    this.setTrackData(0, false);
                }

                this.playBtn.addEventListener('click', () => this.togglePlay());
                
                this.switchBtns.forEach(btn => {
                    btn.addEventListener('click', (e) => this.switchAB(e.target.dataset.track));
                });

                this.audioA.addEventListener('timeupdate', () => this.updateProgress());
                
                this.audioA.addEventListener('loadedmetadata', () => {
                    if(!isNaN(this.audioA.duration)) {
                        this.durDisplay.innerText = formatTime(this.audioA.duration);
                        this.progressBar.max = this.audioA.duration;
                    }
                });

                this.audioA.addEventListener('ended', () => {
                    this.isPlaying = false;
                    this.playBtn.innerHTML = "▶";
                    this.playBtn.classList.remove("playing");
                    this.audioA.currentTime = 0;
                    this.audioB.currentTime = 0;
                    this.audioA.pause();
                    this.audioB.pause();
                });

                this.progressBar.addEventListener('input', () => {
                    this.isDragging = true;
                    this.currTimeDisplay.innerText = formatTime(this.progressBar.value);
                });
                
                this.progressBar.addEventListener('change', () => {
                    const targetTime = this.progressBar.value;
                    this.audioA.currentTime = targetTime;
                    this.audioB.currentTime = targetTime;
                    this.isDragging = false;
                });
            },

            renderPlaylist: function() {
                if(!this.playlistList) return;
                this.playlistList.innerHTML = '';
                abTracksData.forEach((track, index) => {
                    let li = document.createElement('li');
                    li.className = 'playlist-item';
                    li.innerHTML = `<span class="item-title">${track.title}</span>`;
                    li.addEventListener('click', () => this.loadTrack(index));
                    this.playlistList.appendChild(li);
                });
            },

            forcePause: function() {
                if(this.audioA) {
                    this.audioA.pause();
                    this.audioB.pause();
                    this.isPlaying = false;
                    this.playBtn.innerHTML = "▶";
                    this.playBtn.classList.remove("playing");
                }
            },

            setTrackData: function(index, autoPlay) {
                this.currentTrackIndex = index;
                const track = abTracksData[index];
                
                this.audioA.pause();
                this.audioB.pause();
                this.progressBar.value = 0;

                this.audioA.src = track.srcA;
                this.audioB.src = track.srcB;
                
                this.titleDisplay.innerText = track.title;
                if(this.descDisplay) this.descDisplay.innerText = track.description || "";

                if(this.playlistList) {
                    this.playlistList.querySelectorAll('.playlist-item').forEach((item, i) => {
                        item.classList.toggle('active', i === index);
                    });
                }

                this.activeTrackLabel = 'A';
                this.audioA.volume = 1;
                this.audioB.volume = 0;
                
                this.switchBtns.forEach(btn => btn.classList.remove('active'));
                const btnA = document.querySelector('.switch-btn[data-track="A"]');
                if(btnA) btnA.classList.add('active');

                if (autoPlay) {
                    this.playAudio();
                } else {
                    this.isPlaying = false;
                    this.playBtn.innerHTML = "▶";
                    this.playBtn.classList.remove("playing");
                }
            },

            loadTrack: function(index) {
                if(typeof portPlayer !== 'undefined') portPlayer.forcePause();
                this.setTrackData(index, true); 
            },

            playAudio: function() {
                this.isPlaying = true;
                this.playBtn.innerHTML = "⏸";
                this.playBtn.classList.add("playing");
                
                let currentTime = this.audioA.currentTime;
                this.audioB.currentTime = currentTime;

                let pA = this.audioA.play();
                let pB = this.audioB.play();

                if (pA !== undefined) {
                    pA.catch(error => { console.log("Errore Play A:", error); this.isPlaying = false; });
                }
                if (pB !== undefined) {
                    pB.catch(error => { console.log("Errore Play B:", error); });
                }
            },

            togglePlay: function() {
                if (this.isPlaying) {
                    this.audioA.pause();
                    this.audioB.pause();
                    this.isPlaying = false;
                    this.playBtn.innerHTML = "▶";
                    this.playBtn.classList.remove("playing");
                } else {
                    if(typeof portPlayer !== 'undefined') portPlayer.forcePause();
                    this.playAudio();
                }
            },

            switchAB: function(target) {
                this.activeTrackLabel = target;
                this.switchBtns.forEach(btn => btn.classList.remove('active'));

                if (target === 'A') {
                    this.audioA.volume = 1;
                    this.audioB.volume = 0;
                    document.querySelector('.switch-btn[data-track="A"]').classList.add('active');
                } else {
                    this.audioA.volume = 0;
                    this.audioB.volume = 1;
                    document.querySelector('.switch-btn[data-track="B"]').classList.add('active');
                }
            },

            updateProgress: function() {
                if (this.isDragging || !this.audioA.duration) return;
                const currentTime = this.audioA.currentTime;
                this.progressBar.value = currentTime;
                this.currTimeDisplay.innerText = formatTime(currentTime);
                if(!isNaN(this.audioA.duration)) {
                    this.durDisplay.innerText = formatTime(this.audioA.duration);
                    this.progressBar.max = this.audioA.duration;
                }
            }
        };

        // --- PLAYER PORTFOLIO ---
        const portPlayer = {
            audio: null, playBtn: null, titleDisplay: null, descDisplay: null,
            progressBar: null, currTimeDisplay: null, durDisplay: null,
            playlistList: null,
            
            currentTrackIndex: 0,
            isDragging: false,

            init: function() {
                this.audio = document.getElementById('audioPortfolio');
                this.playBtn = document.getElementById('port-play-btn');
                this.titleDisplay = document.getElementById('port-track-title');
                this.descDisplay = document.getElementById('port-track-description');
                this.progressBar = document.getElementById('port-progress');
                this.currTimeDisplay = document.getElementById('port-current-time');
                this.durDisplay = document.getElementById('port-duration');
                this.playlistList = document.getElementById('port-playlist-list');

                if (!this.audio) return;

                this.renderPlaylist();
                if(portfolioTracksData.length > 0) this.setTrackData(0, false);

                this.playBtn.addEventListener('click', () => this.togglePlay());
                
                this.audio.addEventListener('timeupdate', () => this.updateProgress());
                this.audio.addEventListener('loadedmetadata', () => {
                    if(!isNaN(this.audio.duration)) {
                        this.durDisplay.innerText = formatTime(this.audio.duration);
                        this.progressBar.max = this.audio.duration;
                    }
                });
                this.audio.addEventListener('ended', () => {
                    this.playBtn.innerHTML = "▶";
                    this.playBtn.classList.remove("playing");
                    this.progressBar.value = 0;
                });

                this.progressBar.addEventListener('input', () => {
                    this.isDragging = true;
                    this.currTimeDisplay.innerText = formatTime(this.progressBar.value);
                });
                this.progressBar.addEventListener('change', () => {
                    this.audio.currentTime = this.progressBar.value;
                    this.isDragging = false;
                });
            },

            renderPlaylist: function() {
                if(!this.playlistList) return;
                this.playlistList.innerHTML = '';
                portfolioTracksData.forEach((track, index) => {
                    let li = document.createElement('li');
                    li.className = 'playlist-item';
                    li.innerHTML = `<span class="item-title">${track.title}</span>`;
                    li.addEventListener('click', () => this.loadTrack(index));
                    this.playlistList.appendChild(li);
                });
            },

            forcePause: function() {
                if(this.audio) {
                    this.audio.pause();
                    this.playBtn.innerHTML = "▶";
                    this.playBtn.classList.remove("playing");
                }
            },

            setTrackData: function(index, autoPlay) {
                this.currentTrackIndex = index;
                const track = portfolioTracksData[index];
                
                this.audio.pause();
                this.progressBar.value = 0;
                this.audio.src = track.src;
                this.titleDisplay.innerText = track.title;
                if(this.descDisplay) this.descDisplay.innerText = track.description || "";
                
                if(this.playlistList) {
                    this.playlistList.querySelectorAll('.playlist-item').forEach((item, i) => {
                        item.classList.toggle('active', i === index);
                    });
                }

                if(autoPlay) {
                    this.playAudio();
                } else {
                    this.playBtn.innerHTML = "▶";
                    this.playBtn.classList.remove("playing");
                }
            },

            loadTrack: function(index) {
                if(typeof abPlayer !== 'undefined') abPlayer.forcePause();
                this.setTrackData(index, true);
            },

            playAudio: function() {
                let playPromise = this.audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        this.playBtn.innerHTML = "⏸";
                        this.playBtn.classList.add("playing");
                    }).catch(error => {
                        console.log("Autoplay error:", error);
                        this.titleDisplay.innerText = "Errore File";
                    });
                }
            },

            togglePlay: function() {
                if (this.audio.paused) {
                    if(typeof abPlayer !== 'undefined') abPlayer.forcePause();
                    this.playAudio();
                } else {
                    this.audio.pause();
                    this.playBtn.innerHTML = "▶";
                    this.playBtn.classList.remove("playing");
                }
            },

            updateProgress: function() {
                if (this.isDragging || !this.audio.duration) return;
                const currentTime = this.audio.currentTime;
                this.progressBar.value = currentTime;
                this.currTimeDisplay.innerText = formatTime(currentTime);
            }
        };

        // --- RENDER RECENSIONI ---
        function renderReviews() {
            const container = document.getElementById('reviews-grid');
            if(!container || typeof REVIEWS_DATA === 'undefined') return;
            
            const cards = document.createDocumentFragment();
            const template = document.createElement('template');

            REVIEWS_DATA.forEach(review => {
                template.innerHTML = `
                    <div class="review-card">
                        <div class="review-header">
                            <div class="review-avatar"></div>
                            <div class="review-author">
                                <h4></h4>
                                <span></span>
                            </div>
                            <svg class="card-g-icon" viewBox="0 0 24 24"><path fill="#fff" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>
                        </div>
                        <p class="review-text"></p>
                    </div>
                `;
                const card = template.content.firstElementChild;
                card.querySelector('.review-avatar').textContent = review.name.charAt(0);
                card.querySelector('.review-author h4').textContent = review.name;
                card.querySelector('.review-author span').textContent = review.role;
                const text = card.querySelector('.review-text');
                text.textContent = '"' + review.text + '"';
                if (review.text.includes('\n')) text.style.whiteSpace = 'pre-line';
                cards.append(card);
            });
            container.replaceChildren(cards);
        }

        function scrollReviews(direction) {
            const container = document.getElementById('reviews-grid');
            if(container) {
                const scrollAmount = container.clientWidth / (window.innerWidth > 900 ? 3 : 1);
                container.scrollBy({
                    left: direction * scrollAmount,
                    behavior: 'smooth'
                });
            }
        }

        // --- INIZIALIZZAZIONE ---
        document.addEventListener('DOMContentLoaded', () => {
            abPlayer.init();
            portPlayer.init();
            renderReviews(); 
            reveal();
        });
