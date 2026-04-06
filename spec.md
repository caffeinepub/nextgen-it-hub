# NextGen IT Hub

## Current State
- E-Commerce store with Flipkart-style UI, cart backed by backend (requires user login)
- Cart panel has a simple checkout button with no address form
- No order management — orders are not stored, admin cannot see orders
- No invoice generation
- No payment gateway integration
- No Google AdSense integration
- Admin panel has: Products, Jobs, Documents, Songs, Site Settings, Footer Settings, Theme Settings, Auth Certs
- Zubeen Garg tribute page has a text-based hero with no real photo
- Backend: Cart requires authenticated user (Principal-based)

## Requested Changes (Diff)

### Add
- **Order type** in backend: stores customer name, phone, email, full address (street, city, state, pincode), items, total, status (pending/confirmed/shipped/delivered), timestamp, payment method, payment status
- **placeOrder** backend function: no login required, anyone can place an order with address details
- **getAllOrders** backend function: returns all orders (admin use)
- **updateOrderStatus** backend function: admin can update order status and tracking info
- **AppSettings** type in backend: paymentGatewayKey (Razorpay), adsenseCode, shipmentApiKey, shipmentProvider
- **saveAppSettings / getAppSettings** backend functions
- **Checkout form** in CartPanel: customer fills name, phone, email, full address with pincode before placing order
- **Payment Gateway section**: Razorpay payment button shown at checkout (uses key from AppSettings, gracefully disabled if key not set)
- **Orders tab** in Admin Panel: shows all orders with customer details, items, total, status; admin can update status
- **Invoice generation**: clicking an order in admin shows a print-ready pre-filled invoice with order details, items, total, GST field, shipment info
- **App Settings tab** in Admin Panel: admin can enter Razorpay key, AdSense code, shipment API key
- **Google AdSense**: a placeholder script tag in index.html and a component that injects AdSense code from AppSettings
- **Zubeen Garg hero photo**: real Zubeen Garg photo generated/used as background in the tribute page hero section

### Modify
- CartPanel: replace direct checkout with address form flow (Step 1: review cart, Step 2: fill address + payment)
- CartPanel: cart operations work without login (use anonymous/session-based approach — store cart in localStorage fallback)
- Admin Panel: add "Orders" tab and "App Settings" tab to sidebar
- ZubeenGargTribute: add real photo to the hero section background/profile area

### Remove
- Cart login requirement — cart should work for all visitors without Internet Identity

## Implementation Plan
1. Regenerate backend with Order type, placeOrder/getAllOrders/updateOrderStatus, AppSettings save/get
2. Update CartPanel: multi-step checkout with address form (name, phone, email, street, city, state, pincode), call placeOrder
3. Generate Zubeen Garg photo via image generator
4. Update frontend: Admin Orders tab, Admin App Settings tab, Invoice popup, Razorpay integration placeholder, AdSense placeholder in ZubeenGargTribute hero
