// LocalStorage Utilities
const Storage = {
    get: (key) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },
    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    remove: (key) => {
        localStorage.removeItem(key);
    }
};

// Default menu items with suitable food images
// const defaultMenu = [
//     { id: 1, name: 'Idly', price: 30, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&h=500&fit=crop&q=80' },
//     { id: 2, name: 'Vada', price: 25, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&h=500&fit=crop&q=80' },
//     { id: 3, name: 'Puttu', price: 40, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&h=500&fit=crop&q=80' },
//     { id: 4, name: 'Dosa', price: 50, image: 'https://images.unsplash.com/photo-1614879007146-9a17d7c0f3e3?w=500&h=500&fit=crop&q=80' },
//     { id: 5, name: 'Coffee', price: 20, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&h=500&fit=crop&q=80' },
//     { id: 6, name: 'Tea', price: 15, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&h=500&fit=crop&q=80' },
//     { id: 7, name: 'Lemon Tea', price: 18, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=500&fit=crop&q=80' }
// ];
const defaultMenu = [
    { id: 1, name: 'Idly', price: 30, image: 'images/idly.jpg' },
    { id: 2, name: 'Vada', price: 25, image: 'images/vada.jpg' },
    { id: 3, name: 'Puttu', price: 40, image: 'images/puttu.jpg' },
    { id: 4, name: 'Dosa', price: 50, image: 'images/dosa.jpg' },
    { id: 5, name: 'Coffee', price: 20, image: 'images/cappuccino.jpg' },
    { id: 6, name: 'Tea', price: 15, image: 'images/tea.jpg' },
    { id: 7, name: 'Lemon Tea', price: 18, image: 'images/lemon_tea.jpg' }
];
// Initialize data
function initData() {
    if (!Storage.get('menu')) {
        Storage.set('menu', defaultMenu);
    }
    if (!Storage.get('orders')) {
        Storage.set('orders', []);
    }
    if (!Storage.get('cart')) {
        Storage.set('cart', []);
    }
}

// Menu Management
function getMenu() {
    return Storage.get('menu') || [];
}

function saveMenu(menu) {
    Storage.set('menu', menu);
}

function addMenuItem(item) {
    const menu = getMenu();
    const newId = menu.length > 0 ? Math.max(...menu.map(m => m.id)) + 1 : 1;
    menu.push({ ...item, id: newId });
    saveMenu(menu);
    return newId;
}

function updateMenuItem(id, item) {
    const menu = getMenu();
    const index = menu.findIndex(m => m.id === id);
    if (index !== -1) {
        menu[index] = { ...item, id };
        saveMenu(menu);
        return true;
    }
    return false;
}

function deleteMenuItem(id) {
    const menu = getMenu();
    const filtered = menu.filter(m => m.id !== id);
    saveMenu(filtered);
}

// Cart Management
function getCart() {
    return Storage.get('cart') || [];
}

function saveCart(cart) {
    Storage.set('cart', cart);
}

function addToCart(item) {
    const cart = getCart();
    const existingItem = cart.find(c => c.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }
    
    saveCart(cart);
    updateCartDisplay();
}

function updateCartQuantity(id, change) {
    const cart = getCart();
    const item = cart.find(c => c.id === id);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
        saveCart(cart);
        updateCartDisplay();
    }
}

function removeFromCart(id) {
    const cart = getCart();
    const filtered = cart.filter(c => c.id !== id);
    saveCart(filtered);
    updateCartDisplay();
}

function clearCart() {
    Storage.set('cart', []);
    updateCartDisplay();
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Display Functions
function displayMenu() {
    const menu = getMenu();
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    menu.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <img src="${item.image || 'https://via.placeholder.com/300'}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/300'">
            <h3>${item.name}</h3>
            <div class="price">₹${item.price.toFixed(2)}</div>
        `;
        menuItem.addEventListener('click', () => addToCart(item));
        menuGrid.appendChild(menuItem);
    });
}

function updateCartDisplay() {
    const cart = getCart();
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartBadge = document.getElementById('cartBadge');
    
    // Update cart badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) {
        if (totalItems > 0) {
            cartBadge.textContent = totalItems;
            cartBadge.style.display = 'flex';
        } else {
            cartBadge.style.display = 'none';
        }
    }
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toFixed(2)} × ${item.quantity}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = getCartTotal().toFixed(2);
}

function displayMenuList() {
    const menu = getMenu();
    const menuListItems = document.getElementById('menuListItems');
    menuListItems.innerHTML = '';
    
    menu.forEach(item => {
        const listItem = document.createElement('div');
        listItem.className = 'menu-list-item';
        listItem.innerHTML = `
            <div class="menu-list-item-info">
                <strong>${item.name}</strong> - ₹${item.price.toFixed(2)}
            </div>
            <div class="menu-list-item-actions">
                <button class="btn btn-secondary" onclick="editMenuItem(${item.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn btn-danger" onclick="handleDeleteMenuItem(${item.id})"><i class="fas fa-trash"></i> Delete</button>
            </div>
        `;
        menuListItems.appendChild(listItem);
    });
}

// Order Management
function createOrder() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Cart is empty!');
        return null;
    }
    
    const order = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
        })),
        total: getCartTotal()
    };
    
    const orders = Storage.get('orders') || [];
    orders.push(order);
    Storage.set('orders', orders);
    
    return order;
}

// NOTE: Dummy QR generation removed. The app will display a user-provided image when available.
// If a QR generation library is present, `generateQRCode` will still attempt to use it.

// QR Code Generation
function generateQRCode(order) {
    try {
        // Create generic QR code text with order information
        const orderTotal = order.total.toFixed(2);
        const orderId = order.id;
        const orderDate = new Date(order.date).toLocaleString();
        
        // Simple text format for QR code
        const qrText = `Order ID: ${orderId}\nTotal Amount: ₹${orderTotal}\nDate: ${orderDate}\nRestaurant Payment`;
        
        const qrContainer = document.getElementById('qrCodeContainer');
        if (!qrContainer) {
            console.error('QR Code container not found');
            return;
        }
        
        qrContainer.innerHTML = '<p style="text-align: center; padding: 20px;">Generating QR Code...</p>';
        
        // Check if QRCode is available (try multiple possible names)
        const QRCodeLib = window.QRCode || window.qrcode;
        
        if (!QRCodeLib) {
            // No QR library available. Keep container clear — we'll rely on user-provided image instead.
            console.warn('QRCode library not available. Skipping programmatic QR generation.');
            qrContainer.innerHTML = '<p style="text-align:center;padding:20px;color:#666;">No QR library available. If you provided a QR image, it will be shown instead.</p>';
            return;
        }
        
        // Clear container first
        qrContainer.innerHTML = '';
        
        // Try different QRCode library methods
        if (QRCodeLib.toCanvas) {
            // Method 1: Direct toCanvas with container
            QRCodeLib.toCanvas(qrContainer, qrText, {
                width: 350,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                },
                errorCorrectionLevel: 'M'
            }, (error) => {
                if (error) {
                    console.error('QR Code generation error:', error);
                    // Try alternative method
                    try {
                        const canvas = document.createElement('canvas');
                        QRCodeLib.toCanvas(canvas, qrText, {
                            width: 350,
                            margin: 2,
                            color: {
                                dark: '#000000',
                                light: '#FFFFFF'
                            }
                        }, (err) => {
                            if (err) {
                                qrContainer.innerHTML = '<p style="text-align: center; color: red; padding: 20px;">Error generating QR code. Please refresh the page.</p>';
                            } else {
                                qrContainer.appendChild(canvas);
                            }
                        });
                    } catch (e) {
                        qrContainer.innerHTML = '<p style="text-align: center; color: red; padding: 20px;">Error: ' + e.message + '</p>';
                    }
                } else {
                    console.log('QR Code generated successfully');
                }
            });
        } else if (QRCodeLib.toString) {
            // Method 2: Generate as data URL
            QRCodeLib.toString(qrText, {
                width: 350,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                }
            }, (error, string) => {
                if (error) {
                    console.error('QR Code generation error:', error);
                    qrContainer.innerHTML = '<p style="text-align: center; color: red; padding: 20px;">Error generating QR code.</p>';
                } else {
                    qrContainer.innerHTML = string;
                }
            });
        } else {
            qrContainer.innerHTML = '<p style="text-align: center; color: red; padding: 20px;">QR Code library API not recognized. Please check the library version.</p>';
        }
        
        // Update order details
        const orderIdDisplay = document.getElementById('orderIdDisplay');
        const orderAmountDisplay = document.getElementById('orderAmountDisplay');
        const orderDateDisplay = document.getElementById('orderDateDisplay');
        
        if (orderIdDisplay) orderIdDisplay.textContent = order.id;
        if (orderAmountDisplay) orderAmountDisplay.textContent = order.total.toFixed(2);
        if (orderDateDisplay) orderDateDisplay.textContent = new Date(order.date).toLocaleString();
        
    } catch (error) {
        console.error('Error in generateQRCode:', error);
        const qrContainer = document.getElementById('qrCodeContainer');
        if (qrContainer) {
            qrContainer.innerHTML = '<p style="text-align: center; color: red; padding: 20px;">Error: ' + error.message + '</p>';
        }
    }
}

// Print Bill
function printBill() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    
    const total = getCartTotal();
    const date = new Date().toLocaleString();
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Bill</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 20px;
                        max-width: 600px;
                        margin: 0 auto;
                    }
                    .bill-header {
                        text-align: center;
                        margin-bottom: 20px;
                        border-bottom: 2px solid #333;
                        padding-bottom: 10px;
                    }
                    .bill-info {
                        margin-bottom: 20px;
                    }
                    .bill-items {
                        margin: 20px 0;
                    }
                    .bill-item {
                        display: flex;
                        justify-content: space-between;
                        padding: 8px 0;
                        border-bottom: 1px solid #eee;
                    }
                    .bill-total {
                        margin-top: 20px;
                        padding-top: 10px;
                        border-top: 2px solid #333;
                        text-align: right;
                        font-size: 1.3em;
                        font-weight: bold;
                    }
                    @media print {
                        body { margin: 0; }
                    }
                </style>
            </head>
            <body>
                <div class="bill-header">
                    <h1>Restaurant Bill</h1>
                </div>
                <div class="bill-info">
                    <p><strong>Date:</strong> ${date}</p>
                </div>
                <div class="bill-items">
                    <h3>Items:</h3>
                    ${cart.map(item => `
                        <div class="bill-item">
                            <span>${item.name} × ${item.quantity}</span>
                            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="bill-total">
                    <strong>Total: ₹${total.toFixed(2)}</strong>
                </div>
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Sales Report
function displaySalesReport(monthFilter = null) {
    const orders = Storage.get('orders') || [];
    let filteredOrders = orders;
    
    if (monthFilter) {
        const [year, month] = monthFilter.split('-');
        filteredOrders = orders.filter(order => {
            const orderDate = new Date(order.date);
            return orderDate.getFullYear() == year && 
                   (orderDate.getMonth() + 1) == month;
        });
    }
    
    const reportBody = document.getElementById('salesReportBody');
    reportBody.innerHTML = '';
    
    let totalSales = 0;
    
    filteredOrders.forEach(order => {
        const row = document.createElement('tr');
        const date = new Date(order.date);
        const itemsList = order.items.map(i => `${i.name} (${i.quantity})`).join(', ');
        
        row.innerHTML = `
            <td>${date.toLocaleDateString()}</td>
            <td>${order.id}</td>
            <td>${itemsList}</td>
            <td>₹${order.total.toFixed(2)}</td>
        `;
        reportBody.appendChild(row);
        totalSales += order.total;
    });
    
    document.getElementById('totalSales').textContent = totalSales.toFixed(2);
}

// Export Functions
function exportCSV() {
    const orders = Storage.get('orders') || [];
    const monthFilter = document.getElementById('monthFilter').value;
    
    let filteredOrders = orders;
    if (monthFilter) {
        const [year, month] = monthFilter.split('-');
        filteredOrders = orders.filter(order => {
            const orderDate = new Date(order.date);
            return orderDate.getFullYear() == year && 
                   (orderDate.getMonth() + 1) == month;
        });
    }
    
    const headers = ['Date', 'Order ID', 'Items', 'Total (₹)'];
    const rows = filteredOrders.map(order => {
        const date = new Date(order.date).toLocaleDateString();
        const itemsList = order.items.map(i => `${i.name} (${i.quantity})`).join('; ');
        return [date, order.id, itemsList, order.total.toFixed(2)];
    });
    
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `sales_report_${monthFilter || 'all'}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function exportPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const orders = Storage.get('orders') || [];
    const monthFilter = document.getElementById('monthFilter').value;
    
    let filteredOrders = orders;
    if (monthFilter) {
        const [year, month] = monthFilter.split('-');
        filteredOrders = orders.filter(order => {
            const orderDate = new Date(order.date);
            return orderDate.getFullYear() == year && 
                   (orderDate.getMonth() + 1) == month;
        });
    }
    
    doc.setFontSize(16);
    doc.text('Monthly Sales Report', 14, 20);
    
    if (monthFilter) {
        doc.setFontSize(12);
        doc.text(`Month: ${monthFilter}`, 14, 30);
    }
    
    let y = 40;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 14;
    const rowHeight = 10;
    
    // Headers
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.text('Date', margin, y);
    doc.text('Order ID', margin + 40, y);
    doc.text('Items', margin + 80, y);
    doc.text('Total', margin + 150, y);
    
    y += rowHeight;
    doc.setFont(undefined, 'normal');
    
    let totalSales = 0;
    filteredOrders.forEach(order => {
        if (y > pageHeight - 20) {
            doc.addPage();
            y = 20;
        }
        
        const date = new Date(order.date).toLocaleDateString();
        const itemsList = order.items.map(i => `${i.name}(${i.quantity})`).join(', ');
        const total = order.total.toFixed(2);
        totalSales += order.total;
        
        doc.text(date, margin, y);
        doc.text(order.id.substring(0, 10), margin + 40, y);
        doc.text(itemsList.substring(0, 30), margin + 80, y);
        doc.text(`₹${total}`, margin + 150, y);
        
        y += rowHeight;
    });
    
    // Total
    y += 5;
    doc.setFont(undefined, 'bold');
    doc.text(`Total Sales: ₹${totalSales.toFixed(2)}`, margin, y);
    
    doc.save(`sales_report_${monthFilter || 'all'}.pdf`);
}

// Menu Form Management
function openManageMenu() {
    const modal = document.getElementById('manageMenuModal');
    modal.style.display = 'block';
    displayMenuList();
    document.getElementById('menuForm').reset();
    document.getElementById('menuItemId').value = '';
}

function closeManageMenu() {
    const modal = document.getElementById('manageMenuModal');
    modal.style.display = 'none';
}

function editMenuItem(id) {
    const menu = getMenu();
    const item = menu.find(m => m.id === id);
    if (item) {
        document.getElementById('menuItemId').value = item.id;
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemPrice').value = item.price;
        document.getElementById('itemImage').value = item.image || '';
    }
}

function handleDeleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        deleteMenuItem(id);
        displayMenuList();
        displayMenu();
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initData();
    displayMenu();
    updateCartDisplay();
    
    // Check if QRCode library is loaded
    const checkQRCodeLibrary = () => {
        if (typeof QRCode !== 'undefined' || typeof qrcode !== 'undefined') {
            console.log('QRCode library is available');
        } else {
            console.warn('QRCode library not loaded - will attempt to load when needed');
        }
    };
    
    // Check after a short delay
    setTimeout(checkQRCodeLibrary, 2000);
    
    // Manage Menu Modal
    const manageMenuBtn = document.getElementById('manageMenuBtn');
    const manageMenuModal = document.getElementById('manageMenuModal');
    const closeManageMenuBtn = manageMenuModal.querySelector('.close');
    const cancelMenuBtn = document.getElementById('cancelMenuBtn');
    
    manageMenuBtn.addEventListener('click', openManageMenu);
    closeManageMenuBtn.addEventListener('click', closeManageMenu);
    cancelMenuBtn.addEventListener('click', closeManageMenu);
    
    window.addEventListener('click', (e) => {
        if (e.target === manageMenuModal) {
            closeManageMenu();
        }
    });
    
    // Menu Form
    const menuForm = document.getElementById('menuForm');
    menuForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('menuItemId').value;
        const name = document.getElementById('itemName').value;
        const price = parseFloat(document.getElementById('itemPrice').value);
        const image = document.getElementById('itemImage').value || 'https://via.placeholder.com/300';
        
        if (id) {
            updateMenuItem(parseInt(id), { name, price, image });
        } else {
            addMenuItem({ name, price, image });
        }
        
        displayMenuList();
        displayMenu();
        menuForm.reset();
        document.getElementById('menuItemId').value = '';
    });
    
    // Sales Report Modal
    const salesReportBtn = document.getElementById('salesReportBtn');
    const salesReportModal = document.getElementById('salesReportModal');
    const closeSalesReportBtn = salesReportModal.querySelector('.close');
    
    salesReportBtn.addEventListener('click', () => {
        salesReportModal.style.display = 'block';
        displaySalesReport();
    });
    
    closeSalesReportBtn.addEventListener('click', () => {
        salesReportModal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === salesReportModal) {
            salesReportModal.style.display = 'none';
        }
    });
    
    // Month Filter
    const monthFilter = document.getElementById('monthFilter');
    monthFilter.addEventListener('change', () => {
        displaySalesReport(monthFilter.value);
    });
    
    // Export Buttons
    document.getElementById('exportCSVBtn').addEventListener('click', exportCSV);
    document.getElementById('exportPDFBtn').addEventListener('click', exportPDF);
    
    // Mobile Cart Toggle - Define variables first
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartSection = document.getElementById('cartSection');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    
    // Cart Actions
    document.getElementById('clearCartBtn').addEventListener('click', () => {
        if (confirm('Clear cart?')) {
            clearCart();
        }
    });
    
    // Show QR modal, populate order details and add Print button when Pay Now clicked
    const payNowBtn = document.getElementById('payNowBtn');
    if (payNowBtn) {
        payNowBtn.addEventListener('click', () => {
            const cart = getCart();
            if (!cart || cart.length === 0) {
                alert('Cart is empty! Please add items to cart first.');
                return;
            }

            const order = createOrder(); // must return { id, date, items, total }
            if (!order) {
                alert('Failed to create order. Please try again.');
                return;
            }

            // Use the existing QR modal and image element from index.html
            const qrModal = document.getElementById('qrModal');
            const qrImg = document.getElementById('qrImage');
            const qrPlaceholder = document.getElementById('qrPlaceholder');

            // Ensure user provided the image src in the img tag
            if (!qrImg || !qrImg.getAttribute('src')) {
                alert('No QR image found. Please set the QR image path in the <img id="qrImage"> tag in your HTML.');
                return;
            }

            // Populate order details
            const orderIdEl = document.getElementById('orderIdDisplay');
            const orderAmountEl = document.getElementById('orderAmountDisplay');
            const orderDateEl = document.getElementById('orderDateDisplay');

            if (orderIdEl) orderIdEl.textContent = order.id;
            if (orderAmountEl) orderAmountEl.textContent = order.total.toFixed(2);
            if (orderDateEl) orderDateEl.textContent = new Date(order.date).toLocaleString('en-IN');

            // Show the provided QR image and hide placeholder
            qrImg.style.display = 'block';
            if (qrPlaceholder) qrPlaceholder.style.display = 'none';

            // Add/attach Print Bill button inside .qr-modal-actions
            const actions = qrModal.querySelector('.qr-modal-actions');
            let printBtn = document.getElementById('printBillModalBtn');
            if (!printBtn) {
                printBtn = document.createElement('button');
                printBtn.id = 'printBillModalBtn';
                printBtn.className = 'btn btn-primary';
                printBtn.innerHTML = '<i class="fas fa-print"></i> Print Bill';
                actions.appendChild(printBtn);
            }
            // Ensure single handler that uses current order snapshot
            printBtn.onclick = () => {
                printBillWindow(order, qrImg.getAttribute('src'));
                // optionally close modal after triggering print window
                qrModal.style.display = 'none';
            };

            // show modal
            qrModal.style.display = 'block';

            // Close handler (ensure it works)
            const closeBtn = qrModal.querySelector('.close');
            if (closeBtn) {
                closeBtn.onclick = () => { qrModal.style.display = 'none'; };
            }

            // Clear cart display now that order created
            clearCart();
            updateCartDisplay();
        });
    } else {
        console.error('Pay Now button not found in DOM');
    }
    
    document.getElementById('printBillBtn').addEventListener('click', printBill);
    
    // QR Modal
    /*
    const qrModal = document.getElementById('qrModal');
    const closeQRBtn = qrModal.querySelector('.close');
    const backToMenuBtn = document.getElementById('backToMenuBtn');
    
    closeQRBtn.addEventListener('click', () => {
        qrModal.style.display = 'none';
    });
    
    if (backToMenuBtn) {
        backToMenuBtn.addEventListener('click', () => {
            qrModal.style.display = 'none';
            // Scroll to top of page to show menu
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === qrModal) {
            qrModal.style.display = 'none';
        }
    });
    */
    
    if (cartToggleBtn) {
        cartToggleBtn.addEventListener('click', () => {
            cartSection.classList.add('active');
            if (cartCloseBtn) cartCloseBtn.style.display = 'block';
        });
    }
    
    if (cartCloseBtn) {
        cartCloseBtn.addEventListener('click', () => {
            cartSection.classList.remove('active');
            cartCloseBtn.style.display = 'none';
        });
    }
    
    // Close cart when clicking outside on mobile
    if (cartSection) {
        cartSection.addEventListener('click', (e) => {
            if (e.target === cartSection && window.innerWidth <= 968) {
                cartSection.classList.remove('active');
                if (cartCloseBtn) cartCloseBtn.style.display = 'none';
            }
        });
    }
    
});

// Make functions available globally for onclick handlers
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.editMenuItem = editMenuItem;
window.deleteMenuItem = handleDeleteMenuItem;

// Print window function (opens print-ready window, runs print, then closes it)
function printBillWindow(order, qrSrc) {
    const billHTML = `
    <!doctype html>
    <html>
    <head>
      <meta charset="utf-8"/>
      <title>Bill - Order #${order.id}</title>
      <style>
        *{box-sizing:border-box}
        body{font-family: Arial, Helvetica, sans-serif; padding:20px; color:#111}
        .bill{max-width:520px;margin:0 auto}
        h1{font-size:20px;margin-bottom:8px}
        .qr{text-align:center;margin:16px 0}
        .qr img{max-width:280px;height:auto;border:2px solid #222;padding:6px;border-radius:8px}
        .items{margin:10px 0}
        .row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px dashed #ccc}
        .total{font-weight:700;font-size:16px;padding-top:10px}
        .meta{font-size:13px;color:#333;margin-top:8px}
        @media print{body{padding:0}}
      </style>
    </head>
    <body>
      <div class="bill">
        <h1>Restaurant Bill</h1>
        <div class="meta">Order #${order.id} &nbsp; | &nbsp; ${new Date(order.date).toLocaleString('en-IN')}</div>
        <div class="qr">
          <img src="${qrSrc}" alt="QR Code">
        </div>

        <div class="items">
          ${order.items.map(it => `<div class="row"><div>${it.name} x${it.quantity}</div><div>₹${(it.price*it.quantity).toFixed(2)}</div></div>`).join('')}
        </div>

        <div class="total">Total: ₹${order.total.toFixed(2)}</div>

        <div style="text-align:center;margin-top:18px;font-size:13px;color:#555">
          Please scan the QR code above to complete payment.
        </div>
      </div>

      <script>
        window.onload = function() {
          window.print();
        };
        window.addEventListener('afterprint', function() {
          try { window.close(); } catch(e) {}
        });
      </script>
    </body>
    </html>
    `;

    const w = window.open('', '_blank', 'width=700,height=800');
    if (!w) {
        alert('Popup blocked. Please allow popups for this site to print the bill.');
        return;
    }
    w.document.open();
    w.document.write(billHTML);
    w.document.close();
}

