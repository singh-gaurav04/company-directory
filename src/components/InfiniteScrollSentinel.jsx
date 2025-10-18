import { motion } from 'framer-motion';

const InfiniteScrollSentinel = ({ isLoading, hasMore }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  if (!hasMore) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center justify-center py-8"
      >
        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mb-3">
          <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-sm text-gray-600 font-medium">
          You've reached the end of the list
        </p>
        <p className="text-xs text-gray-500 mt-1">
          All companies have been loaded
        </p>
      </motion.div>
    );
  }

  return (
    <div id="infinite-scroll-sentinel" className="py-8">
      {isLoading ? (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center"
        >
          <motion.div
            variants={spinnerVariants}
            animate="animate"
            className="w-8 h-8 border-2 border-primary-200 border-t-primary-600 rounded-full mb-3"
          />
          <p className="text-sm text-gray-600 font-medium">
            Loading more companies...
          </p>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center"
        >
          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mb-3">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
          <p className="text-sm text-gray-600 font-medium">
            Scroll down to load more
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default InfiniteScrollSentinel;
