# ComicsBS - Comics Buy & Sell Marketplace

A mobile-first marketplace for buying and selling comic books in the Philippines.

## Features

- 📱 Mobile-responsive design optimized for phone usage
- 📸 Camera integration for easy photo uploads
- 💰 GCash payment integration
- 💬 Messenger chat integration
- 🔍 Comic search with Metron API integration
- 🗄️ Supabase backend for real-time data

## Tech Stack

- **Frontend**: React 19, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Comic Data**: Metron API
- **Deployment**: Vercel
- **Payment**: GCash
- **Messaging**: Facebook Messenger

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd comics-marketplace
npm install
```

### 2. Set Up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the schema from `supabase-schema.sql`
4. Get your project URL and anon key from Settings > API

### 3. Set Up Metron API

1. Sign up for a free account at [metron.cloud](https://metron.cloud)
2. Note your username and password for API authentication

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_SUPABASE_URL=your-supabase-project-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
REACT_APP_METRON_API_URL=https://metron.cloud/api
REACT_APP_METRON_USERNAME=your-metron-username
REACT_APP_METRON_PASSWORD=your-metron-password
```

### 5. Run Development Server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### 6. Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" and import your GitHub repository
4. Add environment variables in Vercel project settings
5. Deploy!

## Database Schema

See `supabase-schema.sql` for the complete database structure including:

- Users/Profiles
- Comics Listings
- Offers
- Transactions
- Messages
- Storage buckets for images

## Mobile Features

- **Photo Upload**: Optimized for mobile cameras with `capture="environment"` attribute
- **Touch-Friendly UI**: All buttons and inputs are sized for easy mobile interaction
- **Responsive Tables**: Card-based layouts on mobile, tables on desktop
- **Bottom Sheet Modals**: Native mobile feel with bottom-sliding modals

## Payment Flow

1. Buyer submits offer (no payment required)
2. Seller reviews and accepts/rejects
3. If accepted, seller's GCash QR code is shared
4. Buyer pays via GCash and uploads proof
5. Seller confirms payment and ships item

## Project Structure

```
src/
├── ComicsMarketplace.js    # Main application component
├── supabaseClient.js       # Supabase configuration
├── services/
│   └── metronAPI.js        # Metron API integration
├── App.js                  # Root component
└── index.js                # Entry point
```

## Environment Variables for Vercel

When deploying to Vercel, add these environment variables:

- `REACT_APP_SUPABASE_URL`
- `REACT_APP_SUPABASE_ANON_KEY`
- `REACT_APP_METRON_API_URL`
- `REACT_APP_METRON_USERNAME`
- `REACT_APP_METRON_PASSWORD`

## License

MIT

## Contributing

Pull requests are welcome! For major changes, please open an issue first.
