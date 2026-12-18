const clips = document.querySelectorAll(".album-clip video");

clips.forEach((video) => {
  const play = video.parentElement.querySelector(".album-play");

  // Without JavaScript the browser's native player remains available.
  video.controls = false;
  play.hidden = false;
  play.addEventListener("click", () => {
    play.hidden = true;
    video.controls = true;
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      // Keep native controls for a blocked play request, or offer the file if decoding fails.
      if (video.error) video.parentElement.replaceWith(video.querySelector("a"));
    });
  });

  video.addEventListener("play", () => {
    clips.forEach((other) => {
      if (other !== video) other.pause();
    });
  });
});
