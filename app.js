const video = document.querySelector("#video");
const stateBtn = document.querySelector(".video__state");
const progress = document.querySelector(".progress");
const bar = document.querySelector(".bar");
const duration = document.querySelector("#duration");
const currentTime = document.querySelector("#current__time");
const volumeChanger = document.querySelector("#volume__changer")

progress.addEventListener("click",(e)=>{
    time = e.offsetX
    video.currentTime = time
})

volumeChanger.addEventListener("input",()=>{
    let v = volumeChanger.value / 100
    video.volume = v;
    volumeChanger.nextElementSibling.textContent = `${volumeChanger.value}%`
})
video.addEventListener("timeupdate", () => {
  const percentage = (video.currentTime / video.duration) * 100;
  bar.style.width = `${percentage}%`;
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
