async function loadItems() {
    const res = await fetch('/api/items');
    const items = await res.json();
    const list = document.getElementById('items');
    
    if (!list) return; 
    
    list.innerHTML = '';
    items.forEach(item => {
        const li = document.createElement('li');
        li.className = 'card';
        li.innerHTML = `
            <strong>${item.title}</strong>
            <p>${item.description}</p>
            <button onclick="editItem('${item._id}', '${item.title}', '${item.description}')">Edit</button>
            <button onclick="deleteItem('${item._id}')" style="background: #ff4d4d; color: white;">Delete</button>
        `;
        list.appendChild(li);
    });
}

async function addItem() {
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;

    if (!title || !description) return alert("Please fill all fields");

    await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
    });

    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    loadItems();
}

async function deleteItem(id) {
    if (confirm("Are you sure?")) {
        await fetch(`/api/items/${id}`, { method: 'DELETE' });
        loadItems();
    }
}

async function editItem(id, currentTitle, currentDesc) {
    const newTitle = prompt("Edit Title:", currentTitle);
    const newDesc = prompt("Edit Description:", currentDesc);

    if (newTitle && newDesc) {
        await fetch(`/api/items/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTitle, description: newDesc })
        });
        loadItems();
    }
}

loadItems();