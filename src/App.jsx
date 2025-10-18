import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCompanies } from './hooks/useCompanies';
import CompanyCard from './components/CompanyCard';
import Filters from './components/Filters';
import Pagination from './components/Pagination';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorState from './components/ErrorState';
import EmptyState from './components/EmptyState';
import InfiniteScrollSentinel from './components/InfiniteScrollSentinel';

function App() {
  const {
    companies,
    allCompanies,
    loading,
    error,
    searchTerm,
    locationFilter,
    industryFilter,
    sortBy,
    locations,
    industries,
    currentPage,
    totalPages,
    totalItems,
    useInfiniteScrollMode,
    infiniteScrollLoading,
    hasMore,
    loadMore,
    handleSearchChange,
    handleLocationFilterChange,
    handleIndustryFilterChange,
    handleSortChange,
    handlePageChange,
    clearFilters,
    toggleScrollMode,
  } = useCompanies();

  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Retry function for error state
  const handleRetry = () => {
    window.location.reload();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gray-50"
    >
      {/* Header */}
      <motion.header
        variants={headerVariants}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
            : 'bg-white shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center"
            >
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gray-900">
                  Companies Directory
                </h1>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center space-x-4"
            >
              <div className="text-sm text-gray-600">
                {!loading && !error && (
                  <span className="font-medium text-primary-600">{totalItems}</span>
                )}
                <span className="ml-1">Companies</span>
              </div>
              
              {/* Scroll Mode Toggle */}
              {!loading && !error && (
                <motion.button
                  onClick={toggleScrollMode}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors duration-200 ${
                    useInfiniteScrollMode
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {useInfiniteScrollMode ? 'Infinite Scroll' : 'Pagination'}
                </motion.button>
              )}
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={contentVariants}
            className="space-y-8"
          >
            {/* Filters Section */}
            {!loading && !error && (
              <Filters
                searchTerm={searchTerm}
                locationFilter={locationFilter}
                industryFilter={industryFilter}
                sortBy={sortBy}
                locations={locations}
                industries={industries}
                onSearchChange={handleSearchChange}
                onLocationFilterChange={handleLocationFilterChange}
                onIndustryFilterChange={handleIndustryFilterChange}
                onSortChange={handleSortChange}
                onClearFilters={clearFilters}
                totalItems={totalItems}
              />
            )}

            {/* Content Section */}
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <LoadingSpinner />
                </motion.div>
              ) : error ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ErrorState error={error} onRetry={handleRetry} />
                </motion.div>
              ) : companies.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <EmptyState onClearFilters={clearFilters} />
                </motion.div>
              ) : (
                <motion.div
                  key="companies"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {/* Companies Grid */}
                  <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    <AnimatePresence>
                      {companies.map((company, index) => (
                        <CompanyCard
                          key={company.id}
                          company={company}
                          index={index}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>

                  {/* Pagination or Infinite Scroll */}
                  {useInfiniteScrollMode ? (
                    <InfiniteScrollSentinel
                      isLoading={infiniteScrollLoading}
                      hasMore={hasMore}
                    />
                  ) : (
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                      totalItems={totalItems}
                      itemsPerPage={6}
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="bg-white border-t border-gray-200 mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-sm text-gray-600">
              © 2025 Companies Directory. Built with React, Vite, and Tailwind CSS by Saloni Kumari.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Featuring {allCompanies.length} companies across {industries.length} industries
            </p>
          </div>
        </div>
      </motion.footer>
    </motion.div>
  );
}

export default App;
