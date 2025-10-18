# Companies Directory

A responsive and modern frontend application built with React.js, Vite, and Tailwind CSS. This application displays a directory of companies with advanced filtering, sorting, and pagination capabilities.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on all device sizes
- **Advanced Filtering**: Search by company name, filter by location and industry
- **Multiple Sorting Options**: Sort by name, location, industry, or founding year
- **Dual Navigation Modes**: 
  - Traditional pagination
  - Infinite scroll with smooth loading
- **Smooth Animations**: Beautiful transitions and animations using Framer Motion
- **Loading States**: Elegant loading spinners and error handling
- **Modern UI**: Clean, professional design with Tailwind CSS

## 🛠️ Tech Stack

- **React.js** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Custom Hooks** - For state management and data fetching

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd companies-directory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── CompanyCard.jsx   # Individual company card component
│   ├── Filters.jsx       # Filter and search controls
│   ├── Pagination.jsx    # Pagination component
│   ├── LoadingSpinner.jsx # Loading state component
│   ├── ErrorState.jsx    # Error state component
│   ├── EmptyState.jsx    # Empty state component
│   └── InfiniteScrollSentinel.jsx # Infinite scroll trigger
├── hooks/               # Custom React hooks
│   ├── useCompanies.js  # Main data management hook
│   └── useInfiniteScroll.js # Infinite scroll logic
├── data/               # Static data files
│   └── companies.json  # Mock company data
├── App.jsx            # Main application component
├── main.jsx           # Application entry point
└── index.css          # Global styles and Tailwind imports
```

## 🎯 Key Components

### CompanyCard
- Displays company information in an attractive card layout
- Includes company name, location, industry, description, and stats
- Animated hover effects and smooth transitions

### Filters
- Search bar for company names
- Dropdown filters for location and industry
- Sort options with visual feedback
- Active filter display with quick removal

### Pagination
- Traditional page-based navigation
- Page size information
- Quick jump to specific pages
- Responsive design

### Infinite Scroll
- Smooth loading of additional content
- Intersection Observer API for performance
- Loading indicators and end-of-list states

## 🎨 Design Features

- **Color-coded Industries**: Each industry has a unique color scheme
- **Smooth Animations**: Framer Motion provides fluid transitions
- **Responsive Grid**: Adapts from 1 column on mobile to 3 columns on desktop
- **Modern Typography**: Clean, readable fonts with proper hierarchy
- **Interactive Elements**: Hover effects and micro-interactions

## 🔧 Customization

### Adding New Companies
Edit `src/data/companies.json` to add or modify company data:

```json
{
  "id": 21,
  "name": "Your Company",
  "location": "Your City, State",
  "industry": "Your Industry",
  "description": "Company description...",
  "employees": "100-500",
  "founded": 2023,
  "website": "https://yourcompany.com"
}
```

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Component-specific styles are in individual component files

### Adding New Industries
When adding new industries, update the color mapping in `CompanyCard.jsx`:

```javascript
const colors = {
  'Your Industry': 'bg-your-color-100 text-your-color-800',
  // ... existing colors
};
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (1 column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (3 columns)

## 🚀 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 🧪 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue in the repository.
