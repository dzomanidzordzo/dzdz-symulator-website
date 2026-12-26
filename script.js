(function () {
  const sfx = {
    click: new Audio("assets/sfx/tf2_click.mp3"),
    hover: new Audio("assets/sfx/hover.mp3"),
    klakson: new Audio("assets/sfx/klakson.wav"),
    fart: new Audio("assets/sfx/fart.wav"),
    ignition: new Audio("assets/sfx/ignition.wav"),
    wiadomosc: new Audio("assets/sfx/wiadomosc.wav"),
    trzask: new Audio("assets/sfx/trzask.wav"),
  };

  function playSfx(name) {
    const a = sfx[name];
    if (!a) return;
    a.currentTime = 0;
    a.play().catch(() => {});
  }

  // Play & Exit button sprite states
  const btnPlay = document.getElementById("btnPlay");
  const imgPlay = document.getElementById("imgPlay");
  btnPlay.addEventListener("mouseenter", () => {
    imgPlay.src = "assets/img/play2.png";
    playSfx("hover");
  });
  btnPlay.addEventListener("mouseleave", () => {
    imgPlay.src = "assets/img/play1.png";
  });
  btnPlay.addEventListener("mousedown", () => {
    imgPlay.src = "assets/img/play3.png";
  });
  btnPlay.addEventListener("click", () => {
    playSfx("click");
    openPlayModal();
  });

  const btnExit = document.getElementById("btnExit");
  const imgExit = document.getElementById("imgExit");
  let exitDodges = 0;
  btnExit.addEventListener("mouseenter", () => {
    imgExit.src = "assets/img/exit2.png";
    playSfx("hover");
    if (exitDodges < 3) {
      exitDodges++;
      const dx = (Math.random() - 0.5) * 140;
      const dy = (Math.random() - 0.5) * 50;
      btnExit.style.transform = `translate(${dx}px, ${dy}px)`;
    }
  });
  btnExit.addEventListener("mouseleave", () => {
    imgExit.src = "assets/img/exit1.png";
  });
  btnExit.addEventListener("click", () => {
    imgExit.src = "assets/img/exit3.png";
    playSfx("fart");
    btnExit.style.transform = "translate(0, 0)";
    alert("NIE MOŻESZ WYJŚĆ!! NAJPIERW KUP MLEKO!!");
  });

  // Toolbar SFX
  document.getElementById("btnHorn").addEventListener("click", () => playSfx("klakson"));
  document.getElementById("btnFart").addEventListener("click", () => playSfx("fart"));
  document.getElementById("btnNews").addEventListener("click", () => {
    playSfx("wiadomosc");
    alert("WIADOMOŚCI Z DZISIAJ:\nWarface zbudował na przedmieściach nową Fabrykę Zła i Dalna. Dzisiaj uroczyste otwarcie!");
  });
  document.getElementById("btnCrash").addEventListener("click", () => {
    playSfx("trzask");
    damageCar(25);
  });

  // Milk 30s countdown
  let milkTime = 30.0;
  const milkEl = document.getElementById("milkTimerText");
  setInterval(() => {
    if (milkTime > 0) {
      milkTime = Math.max(0, milkTime - 0.1);
      milkEl.textContent = milkTime.toFixed(1) + "s";
      if (milkTime === 0) {
        milkEl.textContent = "ZEPSUTE!! 🤢";
        playSfx("fart");
      }
    }
  }, 100);

  document.getElementById("btnMilkReset").addEventListener("click", () => {
    playSfx("click");
    milkTime = 30.0;
    milkEl.textContent = "30.0s";
  });

  // Car cockpit demo
  let carHp = 100;
  let speed = 0;
  const hpBar = document.getElementById("hpBar");
  const carStatusMsg = document.getElementById("carStatusMsg");
  const speedReadout = document.getElementById("speedReadout");

  function damageCar(amount) {
    carHp = Math.max(0, carHp - amount);
    hpBar.style.width = carHp + "%";
    hpBar.textContent = carHp + "%";
    if (carHp > 60) {
      hpBar.style.background = "linear-gradient(90deg, #00ff00, #ffff00)";
      carStatusMsg.textContent = "STAN: IGŁA (BEZWYPADKOWY)";
    } else if (carHp > 20) {
      hpBar.style.background = "linear-gradient(90deg, #ff9900, #ff0000)";
      carStatusMsg.textContent = "STAN: KLEPANY U SZWAGRA";
    } else {
      hpBar.style.background = "#ff0000";
      carStatusMsg.textContent = "STAN: ZŁOMOWISKO / FABRYKA DALNA";
    }
  }

  document.getElementById("btnIgnition").addEventListener("click", () => {
    playSfx("ignition");
    speed = Math.min(299, speed + Math.floor(Math.random() * 65 + 25));
    speedReadout.textContent = speed + " km/h";
    if (speed > 180) {
      damageCar(15);
      playSfx("trzask");
    }
  });

  document.getElementById("btnRepair").addEventListener("click", () => {
    playSfx("click");
    carHp = 100;
    speed = 0;
    hpBar.style.width = "100%";
    hpBar.textContent = "100%";
    hpBar.style.background = "linear-gradient(90deg, #00ff00, #ffff00)";
    carStatusMsg.textContent = "STAN: IGŁA (BEZWYPADKOWY)";
    speedReadout.textContent = "0 km/h";
  });

  // Fake Play Modal
  const playModal = document.getElementById("playModal");
  const fakeProgress = document.getElementById("fakeProgress");
  const loadingFlavor = document.getElementById("loadingFlavor");
  let modalTimer = null;

  const flavorLines = [
    "Inicjalizacja Jolt Physics i lodówki...",
    "Wczytywanie kartki z napisem NIE WAL KONIA...",
    "Generowanie Fabryki Zła i Dalna...",
    "Szukanie Sierściucha (Mr Boobs)...",
    "Błąd 2137: Za dużo mleka w Ojro Sklepie! Pobierz Godot 4.7!",
  ];

  function openPlayModal() {
    playModal.style.display = "flex";
    playSfx("ignition");
    let pct = 0;
    clearInterval(modalTimer);
    modalTimer = setInterval(() => {
      pct = Math.min(100, pct + 5);
      fakeProgress.style.width = pct + "%";
      fakeProgress.textContent = pct + "%";
      const idx = Math.min(flavorLines.length - 1, Math.floor(pct / 22));
      loadingFlavor.textContent = flavorLines[idx];
      if (pct >= 100) {
        clearInterval(modalTimer);
        playSfx("fart");
      }
    }, 120);
  }

  document.getElementById("btnCloseModal").addEventListener("click", () => {
    clearInterval(modalTimer);
    playModal.style.display = "none";
    playSfx("click");
  });

  // Hit counter bump
  const hitCounter = document.getElementById("hitCounter");
  const baseHits = 42069 + Math.floor(Math.random() * 99);
  hitCounter.textContent = String(baseHits).padStart(8, "0");

  // Guestbook (localStorage)
  const defaultEntries = [
    { nick: "Warface_CEO", msg: "Zapraszam na uroczyste otwarcie Fabryki Zła i Dalna! Będą krówki!" },
    { nick: "xX_BhopMaster_Xx", msg: "mleko mi sie zepsulo po 29 sekundach pod drzwiami 10/10 gra roku" },
    { nick: "Kierownik_Ojro", msg: "kto widzial pana mr boobs prosze dzwonic 213-769-420" },
  ];

  const entriesEl = document.getElementById("guestbookEntries");
  function loadEntries() {
    try {
      const saved = JSON.parse(localStorage.getItem("dzdz_guestbook") || "null");
      return Array.isArray(saved) && saved.length ? saved : defaultEntries;
    } catch {
      return defaultEntries;
    }
  }

  function renderEntries() {
    const list = loadEntries();
    entriesEl.innerHTML = "";
    list.forEach((item) => {
      const div = document.createElement("div");
      div.className = "guest-entry";
      const b = document.createElement("b");
      b.textContent = item.nick + ": ";
      const span = document.createElement("span");
      span.textContent = item.msg;
      div.appendChild(b);
      div.appendChild(span);
      entriesEl.appendChild(div);
    });
  }

  document.getElementById("guestbookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const nick = document.getElementById("guestNick").value.trim();
    const msg = document.getElementById("guestMsg").value.trim();
    if (!nick || !msg) return;
    playSfx("click");
    const list = loadEntries();
    list.unshift({ nick, msg });
    localStorage.setItem("dzdz_guestbook", JSON.stringify(list.slice(0, 20)));
    document.getElementById("guestMsg").value = "";
    renderEntries();
  });

  renderEntries();

  // Milk cursor trail
  let trailOn = true;
  const btnCursor = document.getElementById("btnCursor");
  btnCursor.addEventListener("click", () => {
    trailOn = !trailOn;
    btnCursor.textContent = trailOn ? "✨ KURSOR MLEKA: ON" : "✨ KURSOR MLEKA: OFF";
    playSfx("click");
  });

  let lastTrail = 0;
  document.addEventListener("mousemove", (e) => {
    if (!trailOn) return;
    const now = Date.now();
    if (now - lastTrail < 60) return;
    lastTrail = now;
    const el = document.createElement("div");
    el.className = "milk-trail";
    el.textContent = Math.random() > 0.5 ? "🥛" : "⭐";
    el.style.left = e.clientX + 8 + "px";
    el.style.top = e.clientY + 8 + "px";
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(-24px) scale(0.6)";
    });
    setTimeout(() => el.remove(), 600);
  });
})();
