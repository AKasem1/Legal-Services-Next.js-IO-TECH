# IO Tech Assessment - Frontend Application

This is a frontend application built as part of a technical assessment. The application is developed using Next.js and features internationalization support.

## Project Structure

```
IO TECH ASSESSMENT/
├── frontend/                 # Frontend application
│   ├── public/               # Static files
│   ├── src/                  # Source code
│   │   ├── app/              # Next.js app directory
│   │   ├── components/       # Reusable components
│   │   ├── hooks/            # Custom React hooks
│   │   └── i18n.ts           # Internationalization configuration
│   ├── package.json          # Dependencies and scripts
│   └── ...
└── README.md                 # This file
```

## Features

- Multi-language support (English and Arabic)
- Responsive design
- Service pages with dynamic routing
- Blog section
- Contact page

## Getting Started

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Note About Backend

This project is frontend-only and does not include a backend implementation. All data is currently managed through client-side state and mock data. For a production environment, you would need to connect it to a backend service or API.

## Available Scripts

- `dev` - Start the development server
- `build` - Build the application for production
- `start` - Start the production server
- `lint` - Run ESLint

## Dependencies

- Next.js
- React
- TypeScript
- Tailwind CSS
- i18next (for internationalization)
- Lucide React (for icons)

## Browser Support

The application is tested on the latest versions of:
- Chrome
- Firefox
- Safari
- Edge
