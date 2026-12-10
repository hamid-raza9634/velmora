# VELMORA PREMIUM WEAR

Premium single-brand fashion storefront built with Next.js App Router, JavaScript, Tailwind CSS and MongoDB/Mongoose.

## Requirements
- Node.js 20.9 or newer
- MongoDB Atlas database (or local MongoDB)

## Run locally
1. Extract the ZIP and open this folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your MongoDB connection string to `MONGODB_URI`.
5. Change `AUTH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
6. Run `npm run dev` and open http://localhost:3000.

## Included functionality
- Responsive branded storefront with Men, Women and Kids collections.
- Product listing, category filters, search, product detail, size/color selection.
- Persistent browser cart and server-side checkout price/stock validation.
- MongoDB product and order models, product API and order API.
- Admin sign-in and protected product management API.
- Shipping: Rs. 200 under Rs. 5,000; free shipping at/above Rs. 5,000.
- Payment choices are displayed as configurable placeholders. COD is the only method that this starter marks as ready; bank transfer and online gateways require your verified merchant details and integration.

## Admin
Open `/admin`. Sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env.local`. Change these credentials before deployment. The admin interface supports adding and deleting catalog products.

## Important production checklist
This is a working starter foundation, not a claim that every enterprise feature in the original master prompt is already production-certified. Before taking real orders, add email verification/password reset, rate limiting, CSRF review, payment provider webhooks, Cloudinary upload signing, order status workflow, returns, coupons, customer accounts, inventory transaction strategy, tests, privacy/terms review, and security review. Never publish secrets or commit `.env.local`.

## Vercel
1. Push the project to a private GitHub repository.
2. Import it into Vercel.
3. Add the environment variables from `.env.example` in Vercel Project Settings.
4. Set `NEXT_PUBLIC_SITE_URL` to your deployed URL.
5. Deploy. Ensure Atlas Network Access allows Vercel's connection as appropriate.

## Notes
- Demo products are shown when the database has no products, so the storefront is not blank on first launch.
- To populate the database, sign in at `/admin` and add products.
- Payment integrations are deliberately not faked.
