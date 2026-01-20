// script.js (ES6+)
const productListEl = document.getElementById('productList');
const searchEl = document.getElementById('search');
const categoryEl = document.getElementById('category');
const sortEl = document.getElementById('sort');
const resetBtn = document.getElementById('reset');

let products = [];      // original fetched data
let activeProducts = []; // currently displayed set

// 1) Fetch JSON (local) and initialize app
const fetchProducts = async () => {
  try {
    const res = await fetch('./products.json'); // requires Live Server or http server
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    products = await res.json();
    activeProducts = [...products]; // copy (uses spread operator)
    renderProducts(activeProducts);
  } catch (err) {
    productListEl.innerHTML = `<p class="small">Failed to load products: ${err.message}</p>`;
    console.error(err);
  }
};

// 2) Render function uses destructuring & template literals
const renderProducts = (items = []) => {
  if (!items.length) {
    productListEl.innerHTML = `<p class="small">No products found.</p>`;
    return;
  }

  productListEl.innerHTML = items.map(item => {
    const {id, title, price, category, rating} = item; // destructuring
    return `
      <article class="card" data-id="${id}">
        <h3>${title}</h3>
        <div class="meta">Category: ${category} • Rating: ${rating}</div>
        <div class="small">Price: $${price.toFixed(2)}</div>
      </article>
    `;
  }).join('');
};

// 3) Filtering & sorting logic (pure functions)
const applyFilters = () => {
  const q = searchEl.value.trim().toLowerCase();
  const cat = categoryEl.value;
  const sortVal = sortEl.value;

  // chaining array transforms using arrow functions
  let result = products
    .filter(p => {
      // search by title
      const matchQuery = q ? p.title.toLowerCase().includes(q) : true;
      const matchCat = cat ? p.category === cat : true;
      return matchQuery && matchCat;
    });

  // sorting
  if (sortVal) {
    const [key, dir] = sortVal.split('-'); // destructuring assignment
    result = result.sort((a, b) => {
      if (key === 'price' || key === 'rating') {
        return dir === 'asc' ? a[key] - b[key] : b[key] - a[key];
      }
      if (key === 'title') {
        // localeCompare for strings
        return a.title.localeCompare(b.title) * (dir === 'asc' ? 1 : -1);
      }
      return 0;
    });
  }

  activeProducts = result;
  renderProducts(activeProducts);
};

// 4) Debounce helper (ES6)
const debounce = (fn, wait = 250) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
};

// 5) Event listeners
searchEl.addEventListener('input', debounce(applyFilters, 200));
categoryEl.addEventListener('change', applyFilters);
sortEl.addEventListener('change', applyFilters);
resetBtn.addEventListener('click', () => {
  searchEl.value = '';
  categoryEl.value = '';
  sortEl.value = '';
  activeProducts = [...products];
  renderProducts(activeProducts);
});

// 6) Start
fetchProducts();
