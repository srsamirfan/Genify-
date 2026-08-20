// 40 ta tool er list 
const tools = [
 {id: '/tools/yt-titleg', title: 'YouTube Title genaretor', desc: 'Make your video title in 1second using Genify. '},

 {id: '', title: '', desc: ''},

  // ... baki 38 ta
];

// Page load e card banaw
document.addEventListener('DOMContentLoaded', () => {
  loadTools();
  loadCounts();
});

// 40 ta card load
function loadTools(){
  const grid = document.getElementById('toolGrid');
  grid.innerHTML = '';
  tools.forEach(tool => {
    grid.innerHTML += `
    <div class="tool-card" data-title="${tool.title}" onclick="openTool('${tool.id}', '${tool.title}')">
      <div class="card-top">
        <h3>${tool.title}</h3>
        <p>${tool.desc}</p>
      </div>
      <div class="card-bottom">
        <span class="try-btn">Try it 
          <svg width="20" height="20" fill="#009782" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </span>
        <div class="stats">
          <span class="visit">
            <svg width="22" height="22" fill="#009782" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
            <span id="visit-${tool.id}">0</span>
          </span>
          <span class="fav" onclick="toggleFav(event, '${tool.id}')">
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            <span id="fav-${tool.id}">0</span>
          </span>
        </div>
      </div>
    </div>`;
  });
}

// Real-time Search
document.getElementById('src').addEventListener('input', (e) => {
  let search = e.target.value.toLowerCase();
  document.querySelectorAll('.tool-card').forEach(card => {
    let title = card.getAttribute('data-title').toLowerCase();
    if(title.includes(search)){
      card.classList.remove('hide');
    } else {
      card.classList.add('hide');
    }
  });
});

// Menu toggle
function toggleMenu(){
  document.getElementById('menu').classList.toggle('show');
}
document.addEventListener('click', (e) => {
  if(!e.target.closest('.top')) document.getElementById('menu').classList.remove('show');
});

// EITA FINAL - ALADA FILE OPEN HOBE
function openTool(id, name){
  let visits = localStorage.getItem('visit_' + id) || 0;
  visits = parseInt(visits) + 1;
  localStorage.setItem('visit_' + id, visits);
  document.getElementById('visit-' + id).innerText = visits;
  
  // Alada file e niye jabe: app.html, slogan.html
  window.location.href = id + '.html'; 
}

function toggleFav(event, id){
  event.stopPropagation();
  let favs = localStorage.getItem('fav_' + id) || 0;
  let isFav = localStorage.getItem('isFav_' + id) === 'true';
  if(isFav){
    favs = parseInt(favs) - 1;
    localStorage.setItem('isFav_' + id, 'false');
    event.currentTarget.classList.remove('active');
  } else {
    favs = parseInt(favs) + 1;
    localStorage.setItem('isFav_' + id, 'true');
    event.currentTarget.classList.add('active');
  }
  localStorage.setItem('fav_' + id, favs);
  document.getElementById('fav-' + id).innerText = favs;
}

function loadCounts(){
  tools.forEach(tool => {
    let visits = localStorage.getItem('visit_' + tool.id) || 0;
    let favs = localStorage.getItem('fav_' + tool.id) || 0;
    document.getElementById('visit-' + tool.id).innerText = visits;
    document.getElementById('fav-' + tool.id).innerText = favs;
    if(localStorage.getItem('isFav_' + tool.id) === 'true')
      document.querySelector(`.fav[onclick*="${tool.id}"]`).classList.add('active');
  });
}