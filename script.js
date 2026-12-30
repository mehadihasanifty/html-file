// পেজ লোড হওয়ার আগেই যত দ্রুত সম্ভব মিউজিক চালু করার চেষ্টা
const earlyAudio = document.getElementById("bgMusic");
if (earlyAudio) {
  earlyAudio.volume = 1.0;
  earlyAudio.load();
  const tryPlay = earlyAudio.play();
  if (tryPlay !== undefined) {
    tryPlay.catch(() => {
      // ব্রাউজার ব্লক করলে নিচের ডোম লিসেনার সাথে সাথে হ্যান্ডেল করবে
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const boy = document.getElementById("boy");
  const girl = document.getElementById("girl");
  const proposalMessage = document.getElementById("proposalMessage");
  const msgTitle = document.getElementById("msgTitle");
  const msgSubtitle = document.getElementById("msgSubtitle");
  const heartsContainer = document.getElementById("heartsContainer");
  const replayBtn = document.getElementById("replayBtn");
  const musicBtn = document.getElementById("musicBtn");
  const bgMusic = document.getElementById("bgMusic");
  const starsContainer = document.getElementById("stars");

  let heartInterval = null;
  let messageInterval = null;
  let timers = [];
  let isMusicPlaying = false;
  let audioCtx = null;
  let melodyTimer = null;

  const WALK_DURATION_MS = 7000;
  const MESSAGE_DURATION_MS = 6500;

  const messages = [
    {
      title: "Will You Be Mine Forever? 💖",
      subtitle: "তুমি কি আমার জীবনের বাকি পথটুকু একসাথে হাঁটবে?"
    },
    {
      title: "Every Moment With You Is Magic ✨",
      subtitle: "তোমার হাসিটাই আমার প্রতিদিনের সবচেয়ে সুন্দর শুরু।"
    },
    {
      title: "You Are My Peace & Happiness 🌹",
      subtitle: "হাজারো মানুষের ভিড়ে আমার মন শুধু তোমাকেই খুঁজে ফেরে।"
    },
    {
      title: "Let's Grow Old Together 💕",
      subtitle: "সুখে-দুঃখে, হাসি-কান্নায় সারাজীবন তোমার পাশে থাকতে চাই।"
    },
    {
      title: "I Love You So Much ❤️",
      subtitle: "তুমি আমার ভালোবাসা, আমার পৃথিবী, আমার সবকিছু।"
    }
  ];

  // স্ক্রিনের মাঝখান (50%) থেকে নির্দিষ্ট পিক্সেল বামে ছেলে থামবে
  function getTargetBoyPosition() {
    const w = window.innerWidth;
    if (w <= 480) return "calc(50% - 75px)";  // মোবাইল
    if (w <= 768) return "calc(50% - 95px)";  // ট্যাবলেট
    return "calc(50% - 115px)";               // ডেস্কটপ
  }

  function createStars() {
    starsContainer.innerHTML = "";
    const count = window.innerWidth <= 480 ? 40 : 65;
    for (let i = 0; i < count; i++) {
      const star = document.createElement("div");
      star.className = "star";
      const size = Math.random() * 2.5 + 1;
      star.style.width = size + "px";
      star.style.height = size + "px";
      star.style.top = Math.random() * 55 + "%";
      star.style.left = Math.random() * 100 + "%";
      star.style.animationDuration = Math.random() * 2 + 1.5 + "s";
      star.style.animationDelay = Math.random() * 2 + "s";
      starsContainer.appendChild(star);
    }
  }

  function clearAllTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
    if (heartInterval) {
      clearInterval(heartInterval);
      heartInterval = null;
    }
    if (messageInterval) {
      clearInterval(messageInterval);
      messageInterval = null;
    }
  }

  function startMessageSlideshow() {
    let currentIndex = 0;

    function showCurrentMessage() {
      proposalMessage.classList.remove("show");

      const tChange = setTimeout(() => {
        msgTitle.textContent = messages[currentIndex].title;
        msgSubtitle.textContent = messages[currentIndex].subtitle;
        proposalMessage.classList.add("show");
        currentIndex = (currentIndex + 1) % messages.length;
      }, 950);

      timers.push(tChange);
    }

    msgTitle.textContent = messages[0].title;
    msgSubtitle.textContent = messages[0].subtitle;
    proposalMessage.classList.add("show");
    currentIndex = 1;

    messageInterval = setInterval(showCurrentMessage, MESSAGE_DURATION_MS);
  }

  function startProposalAnimation() {
    clearAllTimers();

    heartsContainer.innerHTML = "";
    proposalMessage.classList.remove("show");
    boy.classList.remove("kneeling", "walking");
    girl.classList.remove("glow");

    boy.style.transition = "none";
    boy.style.left = "-140px";

    void boy.offsetWidth;

    const t1 = setTimeout(() => {
      boy.style.transition =
        "left " + WALK_DURATION_MS + "ms ease-in-out, transform 0.9s ease";
      boy.classList.add("walking");
      boy.style.left = getTargetBoyPosition();

      const t2 = setTimeout(() => {
        boy.classList.remove("walking");
        boy.classList.add("kneeling");
        girl.classList.add("glow");

        const t3 = setTimeout(() => {
          startMessageSlideshow();
          startHearts();
        }, 650);

        timers.push(t3);
      }, WALK_DURATION_MS);

      timers.push(t2);
    }, 120);

    timers.push(t1);
  }

  function startHearts() {
    const symbols = ["❤️", "💖", "💕", "🌹", "✨"];
    heartInterval = setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      heart.style.left = 15 + Math.random() * 70 + "%";
      heart.style.fontSize = 18 + Math.random() * 18 + "px";
      heart.style.animationDuration = 3.5 + Math.random() * 2 + "s";
      heartsContainer.appendChild(heart);

      const removeTimer = setTimeout(() => {
        heart.remove();
      }, 5500);

      timers.push(removeTimer);
    }, 320);
  }

  // ব্যাকআপ রোমান্টিক পিয়ানো টিউন
  function startRomanticSynth() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
    let step = 0;

    function playNote() {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];

      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.1);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.2);
      step++;
    }

    playNote();
    melodyTimer = setInterval(playNote, 650);
  }

  function stopRomanticSynth() {
    if (melodyTimer) {
      clearInterval(melodyTimer);
      melodyTimer = null;
    }
  }

  function setMusicPlayingState() {
    isMusicPlaying = true;
    musicBtn.textContent = "🔊 Mute Music";
    removeUnlockListeners();
  }

  // সব ধরনের ইউজার ইন্টার‍্যাকশনের সাথে সাথেই (0ms দেরিতে) গান চালু হবে
  function unlockAudioNow(e) {
    if (e && e.target === musicBtn) return;
    if (isMusicPlaying) return;

    bgMusic
      .play()
      .then(setMusicPlayingState)
      .catch(() => {
        startRomanticSynth();
        setMusicPlayingState();
      });
  }

  const unlockEvents = ["pointerdown", "click", "touchstart", "keydown"];
  function addUnlockListeners() {
    unlockEvents.forEach((evt) => {
      document.addEventListener(evt, unlockAudioNow, { passive: true });
    });
  }

  function removeUnlockListeners() {
    unlockEvents.forEach((evt) => {
      document.removeEventListener(evt, unlockAudioNow);
    });
  }

  // অডিও প্লে হতে শুরু করলেই বাটনের টেক্সট আপডেট হবে
  bgMusic.addEventListener("playing", setMusicPlayingState);

  function playMusicAuto() {
    if (isMusicPlaying || !bgMusic.paused) {
      setMusicPlayingState();
      return;
    }

    bgMusic
      .play()
      .then(setMusicPlayingState)
      .catch(() => {
        // ব্রাউজার অটো-প্লে আটকালে প্রথম টাচ/ক্লিকেই সাথে সাথে চালু হবে
        addUnlockListeners();
      });
  }

  function toggleMusic(e) {
    e.stopPropagation();
    if (!isMusicPlaying) {
      bgMusic
        .play()
        .then(setMusicPlayingState)
        .catch(() => {
          startRomanticSynth();
          setMusicPlayingState();
        });
    } else {
      bgMusic.pause();
      stopRomanticSynth();
      isMusicPlaying = false;
      musicBtn.textContent = "🎵 Play Music";
    }
  }

  createStars();
  startProposalAnimation();
  playMusicAuto();

  replayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startProposalAnimation();
  });
  musicBtn.addEventListener("click", toggleMusic);
});