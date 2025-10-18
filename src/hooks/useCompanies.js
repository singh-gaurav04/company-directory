import { useState, useEffect, useMemo, useCallback } from 'react';
import { useInfiniteScroll } from './useInfiniteScroll';
import companiesData from '../data/companies.json';

export const useCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);
  const [useInfiniteScrollMode, setUseInfiniteScrollMode] = useState(false);

  // Simulate API call with loading and error states
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setCompanies(companiesData);
      } catch (err) {
        setError('Failed to load companies data');
        console.error('Error fetching companies:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  // Get unique locations and industries for filter options
  const locations = useMemo(() => {
    const uniqueLocations = [...new Set(companies.map(company => company.location))];
    return uniqueLocations.sort();
  }, [companies]);

  const industries = useMemo(() => {
    const uniqueIndustries = [...new Set(companies.map(company => company.industry))];
    return uniqueIndustries.sort();
  }, [companies]);

  // Filter and sort companies
  const filteredAndSortedCompanies = useMemo(() => {
    let filtered = companies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = !locationFilter || company.location === locationFilter;
      const matchesIndustry = !industryFilter || company.industry === industryFilter;
      
      return matchesSearch && matchesLocation && matchesIndustry;
    });

    // Sort companies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'location-asc':
          return a.location.localeCompare(b.location);
        case 'location-desc':
          return b.location.localeCompare(a.location);
        case 'industry-asc':
          return a.industry.localeCompare(b.industry);
        case 'industry-desc':
          return b.industry.localeCompare(a.industry);
        case 'founded-asc':
          return a.founded - b.founded;
        case 'founded-desc':
          return b.founded - a.founded;
        default:
          return 0;
      }
    });

    return filtered;
  }, [companies, searchTerm, locationFilter, industryFilter, sortBy]);

  // Infinite scroll hook
  const {
    displayedItems: infiniteScrollItems,
    isLoading: infiniteScrollLoading,
    hasMore,
    loadMore,
    totalItems: infiniteScrollTotalItems,
  } = useInfiniteScroll(filteredAndSortedCompanies, itemsPerPage);

  // Pagination logic
  const totalPages = Math.ceil(filteredAndSortedCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCompanies = filteredAndSortedCompanies.slice(startIndex, endIndex);

  // Choose which companies to display based on mode
  const displayCompanies = useInfiniteScrollMode ? infiniteScrollItems : paginatedCompanies;

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, locationFilter, industryFilter, sortBy]);

  // Filter handlers
  const handleSearchChange = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  const handleLocationFilterChange = useCallback((value) => {
    setLocationFilter(value);
  }, []);

  const handleIndustryFilterChange = useCallback((value) => {
    setIndustryFilter(value);
  }, []);

  const handleSortChange = useCallback((value) => {
    setSortBy(value);
  }, []);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const clearFilters = useCallback(() => {
    setSearchTerm('');
    setLocationFilter('');
    setIndustryFilter('');
    setSortBy('name-asc');
    setCurrentPage(1);
  }, []);

  const toggleScrollMode = useCallback(() => {
    setUseInfiniteScrollMode(!useInfiniteScrollMode);
  }, [useInfiniteScrollMode]);

  return {
    // Data
    companies: displayCompanies,
    allCompanies: filteredAndSortedCompanies,
    loading,
    error,
    
    // Filter states
    searchTerm,
    locationFilter,
    industryFilter,
    sortBy,
    
    // Filter options
    locations,
    industries,
    
    // Pagination
    currentPage,
    totalPages,
    itemsPerPage,
    totalItems: filteredAndSortedCompanies.length,
    
    // Infinite scroll
    useInfiniteScrollMode,
    infiniteScrollLoading,
    hasMore,
    loadMore,
    
    // Handlers
    handleSearchChange,
    handleLocationFilterChange,
    handleIndustryFilterChange,
    handleSortChange,
    handlePageChange,
    clearFilters,
    toggleScrollMode,
  };
};
