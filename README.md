# Restaurant Website with Billing System

A complete restaurant website with menu management, shopping cart, billing, and sales reporting features.

## Features

- **Menu Display**: View all menu items with images and prices
- **Menu Management (CRUD)**: Add, edit, and delete menu items
- **Shopping Cart**: Add items to cart by clicking, update quantities, remove items
- **Billing**: Real-time total calculation and bill display
- **Payment QR Code**: Generate QR code with order details when payment is made
- **Bill Printing**: Print formatted bills
- **Monthly Sales Report**: View and filter sales by month
- **Export Reports**: Export sales reports as CSV or PDF

## Menu Items

Default menu includes:
- Idly
- Vada
- Puttu
- Dosa
- Coffee
- Tea
- Lemon Tea

## Setup

1. Simply open `index.html` in a web browser
2. No server or installation required - works entirely in the browser
3. All data is stored in browser's LocalStorage

## Usage

### Adding Items to Cart
- Click on any menu item to add it to the cart
- Use +/- buttons to adjust quantities
- Click "Remove" to remove items from cart

### Managing Menu
- Click "Manage Menu" button
- Add new items with name, price, and image URL
- Edit existing items
- Delete items from the menu

### Payment
- Click "Pay Now" to generate a QR code with order details
- The order is automatically saved to sales report
- Cart is cleared after payment

### Printing Bills
- Click "Print Bill" to print the current cart as a bill

### Sales Report
- Click "Sales Report" to view all orders
- Filter by month using the month selector
- Export as CSV or PDF

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- LocalStorage for data persistence
- QRCode.js for QR code generation
- jsPDF for PDF export
- FileSaver.js for CSV download

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- LocalStorage API
- CSS Grid

## Notes

- All data is stored locally in the browser
- Clearing browser data will reset all menu items and orders
- Images use placeholder URLs - you can replace them with your own image URLs in the menu management section



