# Villa del Sol - Gastronomic Experiences Website

A modern, responsive website for Villa del Sol gastronomic experiences in Máncora, Perú. Built with Next.js, Sanity CMS, and deployed on Vercel.

## Features

- 🚀 **Next.js 14** with App Router
- 🎨 **Tailwind CSS** for styling
- 📱 **Fully Responsive** design
- 🎭 **Framer Motion** animations
- 📝 **Sanity CMS** for content management
- ⚡ **Vercel** deployment ready
- 🔧 **TypeScript** for type safety
- 🏄‍♂️ **Activity-focused** design

## Pages

- **Home** - Hero section, featured activities, experiences, and categories
- **Activities** - Browse and filter activities with search functionality
- **Experiences** - Special experience packages (romantic dinners, cooking classes, etc.)
- **About** - Company story, team, values, and location information
- **Contact** - Contact form and booking system

## Activity Types

### Activities
- Surfing Lessons
- Cooking Classes
- Kayaking Tours
- Horseback Riding
- Fishing Trips
- Yoga Sessions

### Experiences
- Romantic Dinners (Basic, Silver, Premium packages)
- Seafood Experience Dinners
- Personalized Cooking Classes
- Group Adventure Packages

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Sanity account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd activity-agency
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your Sanity project credentials to `.env.local`:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Sanity CMS Setup

1. Install Sanity CLI globally:
```bash
npm install -g @sanity/cli
```

2. Login to Sanity:
```bash
sanity login
```

3. Create a new Sanity project:
```bash
sanity init
```

4. Start the Sanity Studio:
```bash
npm run sanity:dev
```

5. Open [http://localhost:3333](http://localhost:3333) to access the Sanity Studio.

## Content Management

The website uses Sanity CMS for content management. You can:

- Create and manage activities
- Set up experience packages
- Manage bookings and reservations
- Upload images and media
- Manage testimonials
- Set up locations

## Booking System

The website includes a comprehensive booking system with:

- Activity/Experience selection
- Date and time booking
- Participant count
- Contact information
- Special requests
- Payment information (50% advance payment)

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
4. Deploy!

### Manual Deployment

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/
│   ├── activities/
│   ├── contact/
│   ├── experiences/
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── layout/           # Header, Footer
│   ├── sections/         # Page sections
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and configurations
│   ├── sanity.ts         # Sanity client
│   └── utils.ts          # Utility functions
sanity/                   # Sanity CMS configuration
├── schemas/              # Content schemas
└── sanity.config.ts      # Sanity configuration
```

## Content Schemas

- **Activity** - Individual activities with pricing, duration, difficulty
- **Experience** - Experience packages with different tiers
- **Category** - Activity categories with icons and colors
- **Booking** - Booking and reservation management
- **Testimonial** - Customer reviews and ratings
- **Location** - Location information and amenities

## Customization

### Colors and Branding

The website uses an orange and red gradient theme inspired by sunsets and adventure. To customize:

1. Update colors in `tailwind.config.js`
2. Modify gradient classes in components
3. Update the logo in the Header component

### Content

All content is managed through Sanity CMS. You can:

- Edit activity descriptions and pricing
- Upload images and media
- Manage experience packages
- Set up booking requirements
- Manage testimonials and reviews

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Sanity CMS** - Content management
- **Lucide React** - Icons
- **Vercel** - Deployment

## License

This project is licensed under the MIT License.

## Support

For support, contact +51 967 979 316 or email info@activityhub.com.