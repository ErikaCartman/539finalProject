var menuButton = document.querySelector(".nav-toggle");
var nav = document.querySelector(".site-nav");
var filterButtons = document.querySelectorAll(".filters button");
var tracks = document.querySelectorAll(".track");
var trackCount = document.getElementById("track-count");
var discs = document.querySelectorAll(".disc");
var songs = document.querySelectorAll("audio");

menuButton.addEventListener("click", function (){
  nav.classList.toggle("is-open");
  if(nav.classList.contains("is-open")){
    menuButton.textContent = "Close";
    menuButton.setAttribute("aria-expanded", "true");
  } else{
    menuButton.textContent = "Menu";
    menuButton.setAttribute("aria-expanded", "false");
  }
  });

for(var i = 0; i < filterButtons.length; i++){
  filterButtons[i].addEventListener("click", showTracks);
}

var query = location.search;
for (var i = 0; i < filterButtons.length; i++){
  var eraName = filterButtons[i].getAttribute("data-era");
  if (query.indexOf("era=" + eraName) != -1){
    filterButtons[i].click();
  }
}

function showTracks(){
  var era = this.getAttribute("data-era");
  var shown = 0;

  for (var i = 0; i < filterButtons.length; i++){
    filterButtons[i].classList.remove("active");
  }
  this.classList.add("active");

  for (var i = 0; i < tracks.length; i++){
    if (era == "all" || tracks[i].getAttribute("data-era") == era){
      tracks[i].style.display = "";
      shown++;
    } else{
      tracks[i].style.display = "none";
      tracks[i].querySelector("audio").pause();
      tracks[i].classList.remove("playing");
    }
  }

  trackCount.textContent = shown + " tracks";
}

for(var i = 0; i < discs.length; i++){
  discs[i].addEventListener("click", playSong);
}

function playSong(){
  var song = this.parentElement.querySelector("audio");
  var card = this.parentElement.parentElement;

  if(song.paused){
    for (var i = 0; i < songs.length; i++){
      songs[i].pause();
      songs[i].parentElement.parentElement.classList.remove("playing");
    }
    song.play();
    card.classList.add("playing");
  } else{
    song.pause();
    card.classList.remove("playing");
  }
}