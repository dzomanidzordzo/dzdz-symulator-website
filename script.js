(function () {
  const clickSfx = new Audio("assets/sfx/tf2_click.mp3");
  const hoverSfx = new Audio("assets/sfx/hover.mp3");

  function play(audio) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  const btnPlay = document.getElementById("btnPlay");
  const imgPlay = document.getElementById("imgPlay");
  btnPlay.addEventListener("mouseenter", () => {
    imgPlay.src = "assets/img/play2.png";
    play(hoverSfx);
  });
  btnPlay.addEventListener("mouseleave", () => {
    imgPlay.src = "assets/img/play1.png";
  });
  btnPlay.addEventListener("mousedown", () => {
    imgPlay.src = "assets/img/play3.png";
  });
  btnPlay.addEventListener("click", () => {
    play(clickSfx);
    alert("Uruchom Play.cmd w folderze gry z Godotem 4.7!");
  });

  const btnExit = document.getElementById("btnExit");
  const imgExit = document.getElementById("imgExit");
  btnExit.addEventListener("mouseenter", () => {
    imgExit.src = "assets/img/exit2.png";
    play(hoverSfx);
  });
  btnExit.addEventListener("mouseleave", () => {
    imgExit.src = "assets/img/exit1.png";
  });
  btnExit.addEventListener("mousedown", () => {
    imgExit.src = "assets/img/exit3.png";
  });
  btnExit.addEventListener("click", () => {
    play(clickSfx);
  });
})();
