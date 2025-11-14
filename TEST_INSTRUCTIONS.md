# QR Payment Feature - Test Instructions

## Setup
1. Open `index.html` in your web browser
2. The restaurant menu should load with default items

## Test Scenario: Display User-Provided QR Image on Payment

### Step 1: Prepare a QR Image
- Have a QR code image file ready (JPG, PNG, or any image format)
- You can use any QR code image or create one online (e.g., qr-code-generator.com)
- Save it on your computer

### Step 2: Select QR Image
1. Scroll down to the **Cart** section (right sidebar, or mobile toggle)
2. You'll see a label: **"Select QR image to display when paying:"**
3. Click the **file input** below the label
4. Select your QR image file from your computer
5. The file name should appear in the input field

### Step 3: Add Items to Cart
1. Click on any menu item (e.g., "Idly", "Dosa", etc.)
2. Add multiple items if desired
3. Watch the cart update on the right side

### Step 4: Click Pay Now
1. Click the **"Pay Now"** button (blue button with credit card icon)
2. An order will be created (Order ID, Amount, Date shown)

### Step 5: Verify QR Image Display
✅ **Expected Results:**
- A modal popup appears titled "Restaurant" with payment details
- Your selected QR image is displayed in the center
- Below the image, you should see:
  - **Order ID:** (a numeric timestamp)
  - **Amount:** ₹ (total amount in rupees)
  - **Date:** (current date and time)
- A **"Back to Menu"** button appears at the bottom

### Step 6: Verify Cart Clearing
- Click **"Back to Menu"** to close the payment modal
- Return to the cart section
- The cart should now be **empty** with message "Cart is empty"

## Troubleshooting

### QR Image Not Showing
- **Check 1:** Did you select a valid image file? (JPG, PNG, WebP, etc.)
- **Check 2:** Open browser Developer Tools (F12) and check the Console tab for errors
- **Check 3:** Ensure the image file is not corrupted

### File Input Not Visible
- Scroll down in the Cart section to see the label and file input
- On mobile devices, toggle the cart with the floating cart button

### Modal Not Appearing
- Check browser console for JavaScript errors
- Ensure cart is not empty before clicking Pay Now
- Try refreshing the page and try again

## Expected Behavior Summary
| Action | Expected Result |
|--------|-----------------|
| Select QR image file | File input shows selected filename |
| Add items to cart | Items appear in cart list with prices |
| Click Pay Now | Payment modal opens with QR image displayed |
| Order details show | Order ID, Amount, Date visible below image |
| Click Back to Menu | Modal closes, cart is empty |

## Testing Different Scenarios

### Scenario A: QR Image with Multiple Items
1. Select QR image
2. Add 3-4 different items to cart
3. Click Pay Now
4. Verify total amount is correct
5. Verify QR image displays
✅ Should work perfectly

### Scenario B: No QR Image Selected
1. **Don't** select a file
2. Add items to cart
3. Click Pay Now
4. Verify a message appears saying no QR image was uploaded
✅ Fallback message should display

### Scenario C: Empty Cart
1. Don't add any items
2. Click Pay Now
✅ Should show error: "Cart is empty! Please add items to cart first."

## Notes
- The QR image is displayed as-is from your file (no scaling or distortion)
- The image is read using FileReader API (works in all modern browsers)
- Order information (ID, amount, date) is automatically generated and stored
- Each order is saved to localStorage for sales reports
