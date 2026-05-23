document.addEventListener("keydown", function(event) {

  let key = event.key.toUpperCase();

  let audio = document.getElementById(key);

  let box = document.querySelector(`[data-key="${key}"]`);

  if(audio) {
    audio.currentTime = 0;
    audio.play();

    box.classList.add("active");

    setTimeout(() => {
      box.classList.remove("active");
    }, 150);
  }
});