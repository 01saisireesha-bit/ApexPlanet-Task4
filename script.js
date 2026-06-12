// ========== TO-DO LIST (localStorage) ==========
let todos = [];

function loadTodos() {
  const stored = localStorage.getItem('todos');
  if (stored) {
    todos = JSON.parse(stored);
  } else {
    todos = [
      { id: 1, text: "Review portfolio design", completed: false },
      { id: 2, text: "Test responsive layout", completed: true },
      { id: 3, text: "Add more projects", completed: false }
    ];
  }
  renderTodoList();
}

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodoList() {
  const todoList = document.getElementById('todoList');
  if (!todoList) return;
  
  if (todos.length === 0) {
    todoList.innerHTML = '<li style="text-align:center;">No tasks. Add one above!</li>';
    return;
  }
  
  todoList.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';
    li.innerHTML = `
      <span onclick="toggleComplete(${todo.id})">${todo.text}</span>
      <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
    `;
    todoList.appendChild(li);
  });
}

function addTodo() {
  const input = document.getElementById('todoInput');
  const text = input.value.trim();
  if (!text) {
    alert('Please enter a task');
    return;
  }
  todos.push({
    id: Date.now(),
    text: text,
    completed: false
  });
  saveTodos();
  renderTodoList();
  input.value = '';
}

function toggleComplete(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    renderTodoList();
  }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  renderTodoList();
}

// ========== PRODUCT LISTING (Filter & Sort) ==========
const products = [
  { id: 1, name: "Wireless Headphones", category: "electronics", price: 79.99, rating: 4.7 },
  { id: 2, name: "Cotton T-Shirt", category: "clothing", price: 19.99, rating: 4.2 },
  { id: 3, name: "JavaScript Book", category: "books", price: 29.99, rating: 4.8 },
  { id: 4, name: "Smart Watch", category: "electronics", price: 199.99, rating: 4.5 },
  { id: 5, name: "Denim Jacket", category: "clothing", price: 89.99, rating: 4.4 },
  { id: 6, name: "CSS Guide", category: "books", price: 24.99, rating: 4.6 },
  { id: 7, name: "Bluetooth Speaker", category: "electronics", price: 49.99, rating: 4.3 },
  { id: 8, name: "Running Shoes", category: "clothing", price: 119.99, rating: 4.6 }
];

function filterAndSortProducts() {
  let filtered = [...products];
  
  const category = document.getElementById('categoryFilter')?.value;
  const maxPrice = parseFloat(document.getElementById('priceFilter')?.value);
  const sortBy = document.getElementById('sortBy')?.value;
  
  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }
  
  if (maxPrice && !isNaN(maxPrice)) {
    filtered = filtered.filter(p => p.price <= maxPrice);
  }
  
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }
  
  renderProducts(filtered);
}

function renderProducts(productsArray) {
  const container = document.getElementById('productsContainer');
  if (!container) return;
  
  if (productsArray.length === 0) {
    container.innerHTML = '<p style="text-align:center;">No products found</p>';
    return;
  }
  
  container.innerHTML = '';
  productsArray.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <h4>${product.name}</h4>
      <div class="product-category">${product.category}</div>
      <div class="product-price">$${product.price.toFixed(2)}</div>
      <div class="product-rating">⭐ ${product.rating}/5</div>
    `;
    container.appendChild(card);
  });
}

// ========== CONTACT FORM ==========
function setupContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    const msgDiv = document.getElementById('formMessage');
    msgDiv.innerHTML = `✅ Thanks ${name}! Your message has been sent.`;
    msgDiv.style.background = '#d4edda';
    msgDiv.style.color = '#155724';
    
    form.reset();
    
    setTimeout(() => {
      msgDiv.innerHTML = '';
    }, 3000);
  });
}

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', () => {
  // Check if we're on the todo page
  if (document.getElementById('todoList')) {
    loadTodos();
    const addBtn = document.getElementById('addBtn');
    if (addBtn) {
      addBtn.addEventListener('click', addTodo);
    }
    const todoInput = document.getElementById('todoInput');
    if (todoInput) {
      todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
      });
    }
  }
  
  // Check if we're on the projects page
  if (document.getElementById('productsContainer')) {
    filterAndSortProducts();
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortBy = document.getElementById('sortBy');
    
    if (categoryFilter) categoryFilter.addEventListener('change', filterAndSortProducts);
    if (priceFilter) priceFilter.addEventListener('input', filterAndSortProducts);
    if (sortBy) sortBy.addEventListener('change', filterAndSortProducts);
  }
  
  setupContactForm();
});
