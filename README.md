# Trip Planning Application

A modern, interactive trip planning application built with Next.js that helps users organize and visualize their travel itineraries with an immersive 3D globe interface.

## Features

- 🌍 **Interactive 3D Globe** - Visualize your trips on a beautiful 3D globe
- 🗺️ **Location Mapping** - Add and manage multiple locations for each trip with geocoding support
- 📅 **Trip Management** - Create, edit, and organize trips with dates and descriptions
- 🔄 **Drag & Drop Itinerary** - Reorder locations in your itinerary with intuitive drag-and-drop
- 🖼️ **Image Uploads** - Add cover images to your trips with UploadThing integration
- 🔐 **Authentication** - Secure user authentication with NextAuth.js
- 📱 **Responsive Design** - Mobile-friendly interface built with Tailwind CSS

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) with [Prisma](https://www.prisma.io/) ORM
- **Authentication**: [NextAuth.js v5](https://authjs.dev/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) + Custom Components
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Maps**: 
  - [React Google Maps API](https://www.npmjs.com/package/@react-google-maps/api)
  - [Leaflet](https://leafletjs.com/) / [React Leaflet](https://react-leaflet.js.org/)
  - [React Globe.gl](https://github.com/vasturiano/react-globe.gl)
- **File Uploads**: [UploadThing](https://uploadthing.com/)
- **Drag & Drop**: [@dnd-kit](https://dndkit.com/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- PostgreSQL database
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd trip
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with the following variables:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/tripdb"

# NextAuth
AUTH_SECRET="your-auth-secret"
AUTH_TRUST_HOST=true

# OAuth Providers (configure as needed)
AUTH_GITHUB_ID="your-github-client-id"
AUTH_GITHUB_SECRET="your-github-secret"

# UploadThing
UPLOADTHING_TOKEN="your-uploadthing-token"

# Google Maps (optional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-google-maps-api-key"
```

4. Set up the database:
```bash
npx prisma migrate dev
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
trip/
├── app/                      # Next.js app router
│   ├── api/                 # API routes
│   │   ├── auth/           # NextAuth authentication
│   │   ├── trips/          # Trip endpoints
│   │   └── uploadthing/    # File upload handlers
│   ├── trips/              # Trip pages
│   │   ├── [tripid]/       # Dynamic trip detail pages
│   │   └── new/            # Create new trip
│   └── globe/              # Globe visualization
├── components/              # React components
│   ├── ui/                 # Reusable UI components
│   ├── Map.tsx             # Map component
│   ├── NewLocation.tsx     # Add location form
│   ├── SortItinerary.tsx   # Drag-drop itinerary
│   └── TripDetail.tsx      # Trip detail view
├── lib/                     # Utilities and actions
│   ├── actions/            # Server actions
│   │   ├── add-location.ts
│   │   ├── create-trip.ts
│   │   ├── geocode.ts
│   │   └── order-itinerary.ts
│   ├── generated/          # Prisma generated client
│   └── db.ts               # Database client
├── prisma/                  # Database schema and migrations
│   ├── schema.prisma       # Prisma schema
│   └── migrations/         # Database migrations
└── public/                  # Static assets
```

## Database Schema

The application uses the following main models:

- **User** - User accounts with authentication
- **Trip** - Travel trips with title, description, dates, and image
- **Location** - Locations within trips (ordered itinerary)
- **Account** - OAuth account connections
- **Session** - User sessions
- **VerificationToken** - Email verification tokens

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features in Detail

### Trip Management
- Create new trips with title, description, dates, and cover image
- View all your trips in a list or grid view
- Edit and delete trips
- Upload trip images using UploadThing

### Location & Itinerary
- Add locations to trips with geocoding support
- Visualize locations on interactive maps
- Reorder locations using drag-and-drop
- View trip routes and waypoints

### Globe Visualization
- 3D globe showing all your trip locations
- Interactive rotation and zoom
- Visual markers for each destination

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Globe visualization powered by [three.js](https://threejs.org/)
