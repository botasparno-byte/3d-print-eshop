async function loadProducts() {
  const grid = document.getElementById('product-grid');
  try {
    const res = await fetch('products.json');
    const products = await res.json();

    grid.innerHTML = products.map(p => `
      <div class="card">
        <h3>${p.name}</h3>
        <div class="meta">${p.material} • ${p.printTime}</div>
        <p>${p.description}</p>
        <div class="price">${p.price}</div>
      </div>
    `).join('');
  } catch (err) {
    grid.innerHTML = '<p style="color:#9aa0a6">Produkty se nepodařilo načíst (otevři stránku přes lokální server nebo GitHub Pages).</p>';
  }
}

document.getElementById('order-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const status = document.getElementById('form-status');
  status.textContent = 'Poptávka byla zaznamenána (demo režim – backend napojíme v další fázi).';
  e.target.reset();
});

loadProducts();
