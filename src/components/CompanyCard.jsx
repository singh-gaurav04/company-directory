import { motion } from 'framer-motion';

const CompanyCard = ({ company, index }) => {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const getIndustryColor = (industry) => {
    const colors = {
      'Technology': 'bg-blue-100 text-blue-800',
      'Energy': 'bg-green-100 text-green-800',
      'Healthcare': 'bg-red-100 text-red-800',
      'Finance': 'bg-yellow-100 text-yellow-800',
      'Education': 'bg-purple-100 text-purple-800',
      'Retail': 'bg-pink-100 text-pink-800',
      'Automotive': 'bg-gray-100 text-gray-800',
      'Food & Beverage': 'bg-orange-100 text-orange-800',
      'Real Estate': 'bg-indigo-100 text-indigo-800',
      'Entertainment': 'bg-rose-100 text-rose-800',
      'Logistics': 'bg-cyan-100 text-cyan-800',
      'Cybersecurity': 'bg-emerald-100 text-emerald-800',
      'Agriculture': 'bg-lime-100 text-lime-800',
      'Travel & Tourism': 'bg-sky-100 text-sky-800',
      'Sports': 'bg-amber-100 text-amber-800',
      'Fashion': 'bg-fuchsia-100 text-fuchsia-800',
      'Construction': 'bg-stone-100 text-stone-800',
      'Media': 'bg-violet-100 text-violet-800',
      'Legal': 'bg-slate-100 text-slate-800',
      'Insurance': 'bg-teal-100 text-teal-800'
    };
    return colors[industry] || 'bg-gray-100 text-gray-800';
  };

  const getEmployeeSizeColor = (employees) => {
    if (employees === '1000+') return 'text-green-600 font-semibold';
    if (employees === '500-1000') return 'text-blue-600 font-semibold';
    return 'text-gray-600';
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
    >
      <div className="p-6">
        {/* Company Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-2">
              {company.name}
            </h3>
            <div className="flex items-center text-gray-600 mb-2">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm">{company.location}</span>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${getIndustryColor(company.industry)}`}>
            {company.industry}
          </div>
        </div>

        {/* Company Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {company.description}
        </p>

        {/* Company Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-500 mb-1">Employees</div>
            <div className={`text-sm font-medium ${getEmployeeSizeColor(company.employees)}`}>
              {company.employees}
            </div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-500 mb-1">Founded</div>
            <div className="text-sm font-medium text-gray-700">
              {company.founded}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <motion.a
          href={company.website}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Visit Website
        </motion.a>
      </div>
    </motion.div>
  );
};

export default CompanyCard;
