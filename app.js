// ---- DONNÉES MOCK ----
const productsData = [
  { ref: 'P001', name: 'Vitale 0.5L', cat: 'Eau sachet', price: 50 },
  { ref: 'P002', name: 'Vitale 1.5L', cat: 'Eau sachet', price: 100 },
  { ref: 'P003', name: 'Voltic 1.5L', cat: 'Eau bouteille', price: 500 },
  { ref: 'P004', name: 'Brasseries Bénin', cat: 'Boissons', price: 700 },
];

const agentsData = [
  { id: 'AG-001', name: 'Kouassi Jean', phone: '01 02 03 04', vehicle: 'TRI-202', status: 'En tournée' },
  { id: 'AG-002', name: 'Yao Amani', phone: '05 06 07 08', vehicle: 'TRI-105', status: 'Actif' },
  { id: 'AG-003', name: 'Digbeu Marc', phone: '09 10 11 12', vehicle: 'TRI-301', status: 'Inactif' },
];

let ordersData = [
  { id: 'CMD-4521', client: 'Boutique Mamadou', details: '10x Vitale 0.5L', agent: 'AG-001', date: '24/10/2023', status: 'En cours' },
  { id: 'CMD-4522', client: 'Lycée Municipal', details: '50x Voltic 1.5L', agent: 'Non assigné', date: '24/10/2023', status: 'En attente' },
  { id: 'CMD-4520', client: 'Maquis Le Coin', details: '2x Brasseries', agent: 'AG-002', date: '23/10/2023', status: 'Livrée' },
];

const deliveriesData = [
  { date: '24/10 09:15', agent: 'AG-002', client: 'Depot A', items: '5 Sachets', amount: '500 FCFA', proof: true },
  { date: '24/10 10:30', agent: 'AG-001', client: 'Boutique Sita', items: '2 Voltic', amount: '1000 FCFA', proof: true },
  { date: '23/10 16:45', agent: 'AG-002', client: 'Ecole Prim.', items: '10 Sachets', amount: '1000 FCFA', proof: false },
];

const tricyclesData = [
  { plate: 'TRI-202', model: 'Bajaj', status: 'En service' },
  { plate: 'TRI-105', model: 'TVS King', status: 'En service' },
  { plate: 'TRI-301', model: 'Piaggio', status: 'Garage' },
];

const recentDeliveries = [
  { agent: 'AG-001', client: 'Boutique Sita', zone: 'Zone Nord', amount: '1000 FCFA' },
  { agent: 'AG-002', client: 'Depot A', zone: 'Zone Sud', amount: '500 FCFA' },
  { agent: 'AG-003', client: 'Marché Central', zone: 'Centre', amount: '1500 FCFA' },
];

// ---- TOAST ----
function toast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', warning: 'fa-triangle-exclamation', info: 'fa-circle-info' };
  el.innerHTML = `<i class="fa-regular ${icons[type] || icons.info}"></i> ${message}`;
  container.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(100px)'; setTimeout(() => el.remove(), 300); }, 2800);
}

// ---- RENDU ----
function renderAgents() {
  const tbody = document.getElementById('agentsTable');
  if (!tbody) return;
  tbody.innerHTML = agentsData.map(a => {
    const statusClass = a.status === 'En tournée' ? 'badge-green' : a.status === 'Actif' ? 'badge-blue' : 'badge-gray';
    return `<tr><td><strong>${a.name}</strong></td><td>${a.id}</td><td>${a.phone}</td><td>${a.vehicle}</td><td><span class="badge ${statusClass}">${a.status}</span></td><td><button class="action-btn" onclick="toast('Détails ${a.id}')"><i class="fa-regular fa-ellipsis-vertical"></i></button></td></tr>`;
  }).join('');
}

function renderTricycles() {
  const grid = document.getElementById('tricycleGrid');
  if (!grid) return;
  grid.innerHTML = tricyclesData.map(t => `
    <div style="background:white; padding:16px 20px; border-radius:20px; border:1px solid #edf2f7;">
      <div style="display:flex; justify-content:space-between;"><strong style="font-size:1.1rem;">${t.plate}</strong><i class="fa-solid fa-motorcycle" style="color:#cbd5e1;"></i></div>
      <div style="font-size:0.85rem; color:#64748b;">${t.model}</div>
      <div style="margin-top:8px;"><span class="badge ${t.status === 'En service' ? 'badge-green' : 'badge-red'}">${t.status}</span></div>
    </div>
  `).join('');
}

function renderOrders() {
  const tbody = document.getElementById('ordersTable');
  if (!tbody) return;
  tbody.innerHTML = ordersData.map(o => {
    const cls = o.status === 'En cours' ? 'badge-blue' : o.status === 'En attente' ? 'badge-yellow' : 'badge-green';
    return `<tr><td>#${o.id}</td><td>${o.client}</td><td>${o.details}</td><td>${o.agent}</td><td>${o.date}</td><td><span class="badge ${cls}">${o.status}</span></td><td><button class="action-btn" onclick="toast('Détails ${o.id}')"><i class="fa-regular fa-eye"></i></button></td></tr>`;
  }).join('');
}

function updateCounters() {
  const attente = document.getElementById('count-attente');
  const cours = document.getElementById('count-cours');
  const livree = document.getElementById('count-livree');
  if (attente) attente.textContent = ordersData.filter(o => o.status === 'En attente').length;
  if (cours) cours.textContent = ordersData.filter(o => o.status === 'En cours').length;
  if (livree) livree.textContent = ordersData.filter(o => o.status === 'Livrée').length;
}

function renderDeliveries() {
  const tbody = document.getElementById('deliveryTable');
  if (!tbody) return;
  tbody.innerHTML = deliveriesData.map(d => `
    <tr><td>${d.date}</td><td>${d.agent}</td><td>${d.client}</td><td>${d.items}</td><td><strong>${d.amount}</strong></td><td>${d.proof ? '<i class="fa-solid fa-image" style="color:#16a34a;"></i>' : '<i class="fa-regular fa-image" style="color:#94a3b8;"></i>'}</td><td><button class="action-btn" onclick="toast('Voir détail')"><i class="fa-regular fa-eye"></i></button></td></tr>
  `).join('');
}

function renderStock() {
  const tbody = document.getElementById('stockTable');
  if (!tbody) return;
  tbody.innerHTML = productsData.map((p, i) => `
    <tr><td>${p.name}</td><td>${p.cat}</td><td>Entrepôt principal</td><td>${500 - i*50}</td><td><span class="badge ${i===0 ? 'badge-red' : 'badge-green'}">${i===0 ? 'Faible' : 'OK'}</span></td></tr>
  `).join('');
}

function renderRecent() {
  const tbody = document.getElementById('dashboardRecent');
  if (!tbody) return;
  tbody.innerHTML = recentDeliveries.map(d => `
    <tr><td>${d.agent}</td><td>${d.client}</td><td>${d.zone}</td><td>${d.amount}</td><td><span class="badge badge-green">Terminé</span></td></tr>
  `).join('');
}

// ---- MODAL COMMANDE ----
function ouvrirModal() {
  const modal = document.getElementById('commandeModal');
  if (!modal) return;
  modal.classList.add('show');
  const dateInput = document.getElementById('cmd-date');
  if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
}

function fermerModal() {
  const modal = document.getElementById('commandeModal');
  if (!modal) return;
  modal.classList.remove('show');
  const form = document.getElementById('commandeForm');
  if (form) form.reset();
}

function ajouterCommande() {
  const client = document.getElementById('cmd-client')?.value.trim();
  const produits = document.getElementById('cmd-produits')?.value.trim();
  const agent = document.getElementById('cmd-agent')?.value;
  const date = document.getElementById('cmd-date')?.value;
  const statut = document.getElementById('cmd-statut')?.value;

  if (!client || !produits || !date) {
    toast('Veuillez remplir tous les champs obligatoires', 'error');
    return;
  }

  const maxId = ordersData.reduce((max, o) => {
    const num = parseInt(o.id.replace('CMD-', ''));
    return num > max ? num : max;
  }, 4520);
  const newId = `CMD-${maxId + 1}`;

  const newOrder = {
    id: newId,
    client: client,
    details: produits,
    agent: agent,
    date: date,
    status: statut
  };

  ordersData.push(newOrder);
  renderOrders();
  updateCounters();
  fermerModal();
  toast(`✅ Commande ${newId} ajoutée avec succès !`, 'success');
}

// ---- CARTE - SIMULATION ----
let movementInterval = null;

function simulateMovement() {
  const pins = document.querySelectorAll('.delivery-pin');
  if (!pins.length) return;
  
  if (movementInterval) {
    clearInterval(movementInterval);
    movementInterval = null;
    toast('⏹️ Simulation arrêtée', 'warning');
    return;
  }
  
  toast('▶️ Simulation de mouvement démarrée', 'info');
  
  movementInterval = setInterval(() => {
    const randomPin = pins[Math.floor(Math.random() * pins.length)];
    if (randomPin) {
      const currentClass = randomPin.className;
      const isDelivered = currentClass.includes('delivered');
      const isInProgress = currentClass.includes('in-progress');
      
      randomPin.className = 'delivery-pin';
      if (isDelivered) {
        randomPin.classList.add('in-progress');
        const label = randomPin.querySelector('.label');
        if (label) label.textContent = '🚚 En cours';
      } else if (isInProgress) {
        randomPin.classList.add('delivered');
        const label = randomPin.querySelector('.label');
        if (label) label.textContent = '✓ Livré';
      } else {
        randomPin.classList.add('in-progress');
        const label = randomPin.querySelector('.label');
        if (label) label.textContent = '🚚 En cours';
      }
      const ring = randomPin.querySelector('.pin-ring');
      if (ring) {
        ring.style.animation = 'none';
        setTimeout(() => { ring.style.animation = ''; }, 10);
      }
    }
    
    const updateTime = document.getElementById('updateTime');
    if (updateTime) {
      const now = new Date();
      updateTime.textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    
    pins.forEach((pin, i) => {
      const delay = i * 0.3;
      pin.style.animation = 'none';
      setTimeout(() => {
        pin.style.animation = `float ${2 + Math.random()}s ease-in-out ${delay}s infinite`;
      }, 10);
    });
    
    const landmarks = document.querySelectorAll('.landmark');
    landmarks.forEach(l => {
      l.style.opacity = 0.3 + Math.random() * 0.5;
    });
    
  }, 3000);
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  renderAgents();
  renderTricycles();
  renderOrders();
  renderDeliveries();
  renderStock();
  renderRecent();
  updateCounters();
  
  const updateTime = document.getElementById('updateTime');
  if (updateTime) {
    const now = new Date();
    updateTime.textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  
  // Démarrer la simulation sur la page dashboard
  setTimeout(() => {
    simulateMovement();
  }, 2000);
});