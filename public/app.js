/* Shared helpers for every page in The Archive. */
const API = window.location.origin;
const TOKEN_KEY = 'archive_token';

const getToken   = () => localStorage.getItem(TOKEN_KEY);
const setToken   = (t) => localStorage.setItem(TOKEN_KEY, t);
const clearToken = () => localStorage.removeItem(TOKEN_KEY);

/** Renders the top nav into #nav. `active` is the current page's key. */
function renderNav(active){
  const loggedIn = !!getToken();
  const el = document.getElementById('nav');
  if(!el) return;

  const links = loggedIn
    ? `<a href="dashboard.html" class="${active==='dashboard' ? 'primary' : ''}">Dashboard</a>
       <button id="navLogout">Log out</button>`
    : `<a href="login.html" class="${active==='login' ? 'primary' : ''}">Log in</a>
       <a href="register.html" class="${active==='register' ? 'primary' : ''}">Register</a>`;

  el.innerHTML = `
    <div class="brand">
      <div class="crest">A</div>
      <div class="brand-text">
        <div class="brand-eyebrow">HICT 32022 · Web App Dev</div>
        <div class="brand-title"><a href="index.html">The Archive</a></div>
      </div>
    </div>
    <div class="nav-links">
      <a href="index.html" class="${active==='index' ? 'primary' : ''}">Shelf</a>
      ${links}
      <span class="status-chip offline" id="statusChip"><span class="dot"></span><span id="statusText">checking…</span></span>
    </div>
  `;

  const logoutBtn = document.getElementById('navLogout');
  if(logoutBtn){
    logoutBtn.addEventListener('click', () => {
      clearToken();
      window.location.href = 'index.html';
    });
  }

  checkServerStatus();
}

async function checkServerStatus(){
  const chip = document.getElementById('statusChip');
  const text = document.getElementById('statusText');
  if(!chip) return;
  try{
    const r = await fetch(API + '/api/books');
    if(r.ok){ chip.className='status-chip online'; text.textContent='server online'; }
    else throw new Error();
  }catch(e){
    chip.className='status-chip offline'; text.textContent='server unreachable';
  }
}

function showMsg(el, text, ok){
  el.textContent = text;
  el.className = 'msg show ' + (ok ? 'ok' : 'err');
}
