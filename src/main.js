import './style.css'

//Crear el arreglo de productos
let products = [
  { name: 'iPhone Duo (1TB)', price: 1850, category: 'iPhone' },
  { name: 'iPhone 18 Pro Max (512GB)', price: 1622, category: 'iPhone' },
  { name: 'iPhone 18 Pro (512GB)', price: 1400, category: 'iPhone' },
  { name: 'iPhone 17 Pro Max (512 GB)', price: 1268, category: 'iPhone' },
  { name: 'iPhone 17e (256GB)', price: 1139, category: 'iPhone' },
  { name: 'Samsung Galaxy Z Fold8 (1TB)', price: 2188, category: 'Samsung' },
  { name: 'Samsung Galaxy S26 Ultra (1TB)', price: 1799, category: 'Samsung' },
  { name: 'Samsung Galaxy S26 Plus (512GB)', price: 1547, category: 'Samsung' },
  { name: 'Samsung Galaxy S25 Plus (512GB)', price: 1278, category: 'Samsung' },
  { name: 'Samsung Galaxy S25 (256GB)', price: 899, category: 'Samsung' },
  { name: 'Redmi Note 17 Pro Max 5G (1TB)', price: 1654, category: 'Redmi' },
  { name: 'Redmi Note 16 pro (512GB)', price: 1130, category: 'Redmi' },
  { name: 'Redmi Note 15 (256 GB)', price: 840, category: 'Redmi' },
  { name: 'Redmi Note 14 (256 GB)', price: 499, category: 'Redmi' },
  { name: 'Redmi Note 13 Pro (256GB)', price: 245, category: 'Redmi' },
  { name: 'Honor Magic 9 Pro (256GB)', price: 1850, category: 'Honor' },
  { name: 'Honor 600e (256GB)', price: 523, category: 'Honor' },
  { name: 'Honor X9e S (128GB)', price: 199, category: 'Honor' }
]

// Estados de categoría y precio
let selectedCategory = 'All';
let isCategoryOpen = false;
let selectedPrice = 'All';
let maxPriceValue = '';
let isPriceOpen = false;

const pageHeader = document.querySelector("#page-header");

const render = () => {
  // Lógica de filtrado 
  const filteredProducts = products.filter(product => {
    // A. Filtro de Categoría
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

    // B. Filtro de Precio
    let matchesPrice = true;

    if (maxPriceValue !== '') {
      // Si hay un valor escrito en el input máximo, ignoramos los rangos
      matchesPrice = product.price <= Number(maxPriceValue);
    } else {
      // Si el input está vacío, evaluamos los rangos fijos del select
      if (selectedPrice === 'low') {
        matchesPrice = product.price < 500;
      } else if (selectedPrice === 'medium-low') {
        matchesPrice = product.price >= 500 && product.price < 1000;
      } else if (selectedPrice === 'medium-high') {
        matchesPrice = product.price >= 1000 && product.price < 1500;
      } else if (selectedPrice === 'high') {
        matchesPrice = product.price >= 1500;
      }
    }

    return matchesCategory && matchesPrice;
  });

  // Generar filas de la tabla
  let rowsHtml = filteredProducts.map(product => `
    <tr>
      <td>${product.name}</td>
      <td>$${product.price}</td>
      <td>${product.category}</td>
    </tr>
  `).join('');

  // filtros para Categoría
  const categoryHeaderControl = isCategoryOpen
    ? `
      <select id="category-select" class="filter-select">
        <option value="All" ${selectedCategory === 'All' ? 'selected' : ''}>Todas</option>
        <option value="iPhone" ${selectedCategory === 'iPhone' ? 'selected' : ''}>iPhone</option>
        <option value="Samsung" ${selectedCategory === 'Samsung' ? 'selected' : ''}>Samsung</option>
        <option value="Redmi" ${selectedCategory === 'Redmi' ? 'selected' : ''}>Redmi</option>
        <option value="Honor" ${selectedCategory === 'Honor' ? 'selected' : ''}>Honor</option>
      </select>
    `
    : `<button id="toggle-category-btn" class="filter-btn">🔽</button>`;

  // filtros para precio
  const priceHeaderControl = isPriceOpen
    ? `
      <div class="price-dropdown-menu">
        <input 
          type="number" 
          id="max-price-input" 
          class="filter-input" 
          placeholder="Precio máximo ($)" 
          value="${maxPriceValue}"
        />
        <select id="price-select" class="filter-select">
          <option value="All" ${selectedPrice === 'All' ? 'selected' : ''}>Cualquier precio</option>
          <option value="low" ${selectedPrice === 'low' ? 'selected' : ''}>Menor a $500</option>
          <option value="medium-low" ${selectedPrice === 'medium-low' ? 'selected' : ''}>$500 a $1,000</option>
          <option value="medium-high" ${selectedPrice === 'medium-high' ? 'selected' : ''}>$1,000 a $1,500</option>
          <option value="high" ${selectedPrice === 'high' ? 'selected' : ''}>Mayor a $1,500</option>
        </select>
      </div>
    `
    : `<button id="toggle-price-btn" class="filter-btn">🔽</button>`;

  // Renderizado general de la tabla
  pageHeader.innerHTML = `
    <h1 class="title">Inventario Interactivo</h1>
    <table class="product-table">
      <colgroup>
        <col style="width: 50%;">
        <col style="width: 25%;">
        <col style="width: 25%;">
      </colgroup>
      <thead>
        <tr>
          <th>Producto</th>
          <th>
            Precio 
            ${priceHeaderControl}
          </th>
          <th>
            Categoría 
            ${categoryHeaderControl}
          </th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>
  `;

  // Manejo de Eventos: Categoría
  if (isCategoryOpen) {
    const select = document.querySelector("#category-select");
    if (select) {
      select.focus();
      select.addEventListener("change", (e) => {
        selectedCategory = e.target.value;
        isCategoryOpen = false;
        render();
      });
      select.addEventListener("blur", () => {
        setTimeout(() => { isCategoryOpen = false; render(); }, 200);
      });
    }
  } else {
    const toggleBtn = document.querySelector("#toggle-category-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        isCategoryOpen = true;
        render();
      });
    }
  }

  // Manejo de Eventos: Precio
  if (isPriceOpen) {
    const priceSelect = document.querySelector("#price-select");
    const maxPriceInput = document.querySelector("#max-price-input");

    if (priceSelect) {
      priceSelect.addEventListener("change", (e) => {
        selectedPrice = e.target.value;
        maxPriceValue = ''; // Limpia el máximo si eligen un rango
        isPriceOpen = false;
        render();
      });
    }

    if (maxPriceInput) {
      // Usamos "input" solo para guardar el valor en la variable de estado SIN re-renderizar la tabla de golpe
      maxPriceInput.addEventListener("input", (e) => {
        maxPriceValue = e.target.value;
        selectedPrice = 'All'; // Resetea el select a "Cualquier rango"
      });

      // El filtro y la actualización de la tabla ocurren cuando el usuario termina de escribir o presiona Enter / pierde el foco
      maxPriceInput.addEventListener("change", () => {
        render();
      });
    }

    // Cerrar menú solo cuando el foco salga completamente del contenedor
    const container = document.querySelector(".price-dropdown-menu");
    if (container) {
      container.addEventListener("focusout", () => {
        setTimeout(() => {
          if (!container.contains(document.activeElement)) {
            isPriceOpen = false;
            render();
          }
        }, 150);
      });
    }

  } else {
    const toggleBtn = document.querySelector("#toggle-price-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        isPriceOpen = true;
        render();
      });
    }
  }
};

render();