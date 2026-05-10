# 🚀 Step-by-Step Guide: Integrating Payments & Delivering PDFs

Since your portfolio is a static frontend (React/Vite) without a dedicated backend database, the easiest and most secure way to sell your blueprints is using the **"No-Code" Method**.

Platforms like **Instamojo** and **Cosmofeed** are perfect for this because they natively support uploading a file (PDF/ZIP). The user gets the file _automatically sent to their email_ only after a successful payment.

Here is your exact step-by-step implementation guide:

---

## 📦 Step 1: Prepare Your Digital Products

Before going to the payment gateway, you need to package your materials based on your new 4 pricing tiers:

1. **Frontend_Blueprint.zip**: Contains all Frontend PDFs and practice code.
2. **Backend_Blueprint.zip**: Contains all Backend PDFs and practice code.
3. **FullStack_Pro_Bundle.zip**: Contains both Frontend and Backend PDFs + all core code.
4. **Mentorship_Package.zip**: Contains the Pro Bundle + a Welcome PDF with instructions or a Calendly link on how to schedule the 1-on-1 resume review and mentorship calls.

_(Tip: Compressing them into `.zip` files makes it extremely easy for the user to download everything in one single click)._

---

## 💳 Step 2: Set Up the Payment Platform

We highly recommend **Instamojo** or **Cosmofeed** for Indian creators, as they handle digital file delivery natively.

1. Create a free account on [Instamojo](https://www.instamojo.com/) or [Cosmofeed](https://cosmofeed.com/).
2. Complete your KYC (Bank account details) to receive payouts.
3. Go to your dashboard and select **"Create New Product"** -> **"Digital Product"**.
4. You will create **4 separate products** matching your pricing page:
   - **Product 1:** Frontend Mastery Blueprint (Set price to **₹299**)
   - **Product 2:** Backend Engineering Blueprint (Set price to **₹299**)
   - **Product 3:** Pro Full-Stack Blueprint (Set price to **₹499**)
   - **Product 4:** Pro Bundle + Mentorship (Set price to **₹999**)

---

## 🚚 Step 3: Automate the PDF Delivery

This is where the magic happens without you having to write any backend code:

1. Inside each product's setup page on Instamojo/Cosmofeed, look for the **"File Upload"** section (sometimes called "Files to deliver" or "Add attachments").
2. Upload the corresponding `.zip` file you organized in Step 1 to each product.
3. Add a nice description and a cover image for each product to make it look professional.
4. **Publish** the products.

_How it works: When a user pays successfully, the gateway automatically displays a "Download Now" button to them, and immediately emails them a secure receipt that also contains the file download link._

---

## 🔗 Step 4: Connect the Links to Your React App

Once you publish the 4 products, the platform will give you 4 unique **Payment Links** (e.g., `https://imjo.in/abcd` or `https://cosmofeed.com/vp/1234`).

Copy those links, open `src/components/BlueprintSalesPage.jsx`, and replace the placeholder `href` links inside your Pricing Section:

```jsx
{
  /* Frontend Tier */
}
<a
  href="YOUR_FRONTEND_PAYMENT_LINK_HERE"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-colors mb-8 mt-auto text-center inline-block"
>
  Buy Frontend
</a>;

{
  /* Backend Tier */
}
<a
  href="YOUR_BACKEND_PAYMENT_LINK_HERE"
  target="_blank"
  rel="noopener noreferrer"
  className="..."
>
  Buy Backend
</a>;
```

_Note: Always keep `target="_blank"` so the checkout portal opens securely in a new browser tab. You don't want them losing their place on your portfolio!_

---

## 🔒 Security & Piracy Considerations

- **Google Drive Alternative:** If your overall `.zip` files are too large (100MB+) for the payment gateway's limit, upload them to Google Drive (set to "Anyone with the link can view"). Then, instead of uploading a file to Instamojo, use their **"Redirect URL after payment"** feature to send successful buyers directly to the hidden Google Drive folder.
- **Future Course Updates:** If you ever update the PDFs or code, you don't need to modify your React app. Just log into Instamojo/Cosmofeed and replace the attached `.zip` file. All new buyers will instantly receive the updated version.
