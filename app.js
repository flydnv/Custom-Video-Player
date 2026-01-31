const video = document.querySelector("#video");
const stateBtn = document.querySelector(".video__state");
const duration = document.querySelector("#duration");
const currentTime = document.querySelector("#current__time");
video.volume = 0.3;
video.addEventListener("timeupdate", () => {
  let minute = Math.trunc(video.currentTime / 60);
  let second = Math.round(video.currentTime % 60);
  minute = minute < 10 ? `0${minute}` : minute;
  second = second < 10 ? `0${second}` : second;
  currentTime.textContent = `${minute}:${second}`;
});
window.addEventListener("load", () => {
  let minute = Math.trunc(video.duration / 60);
  let second = Math.round(video.duration % 60);
  minute = minute < 10 ? `0${minute}` : minute;
  second = second < 10 ? `0${second}` : second;
  duration.textContent = `${minute}:${second}`;
});
stateBtn.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    stateBtn.querySelector("i").classList.remove("fa-play");
    stateBtn.querySelector("i").classList.add("fa-pause");
  } else {
    video.pause();
    stateBtn.querySelector("i").classList.remove("fa-pause");
    stateBtn.querySelector("i").classList.add("fa-play");
  }
});
