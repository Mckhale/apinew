import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRandomData = async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      // Using a random quote API
      const response = await fetch('https://api.quotable.io/random');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const result = await response.json();
      setData({
        text: result.content,
        author: result.author,
        category: result.tags?.[0] || 'General'
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      y: -50,
      scale: 0.9,
      transition: {
        duration: 0.4,
        ease: "easeIn"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.95,
      transition: {
        duration: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
          Random Quote Generator
        </h1>
        <p className="text-white/80 text-lg">
          Discover inspiring quotes with beautiful animations
        </p>
      </motion.div>

      <motion.button
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        onClick={fetchRandomData}
        disabled={loading}
        className="bg-white text-purple-600 font-semibold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mb-8"
      >
        {loading ? (
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            <span>Loading...</span>
          </div>
        ) : (
          'Fetch Random Data'
        )}
      </motion.button>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            key="error"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-red-500/90 backdrop-blur-sm text-white p-6 rounded-2xl shadow-xl max-w-md w-full"
          >
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">!</span>
              </div>
              <div>
                <h3 className="font-semibold">Error</h3>
                <p className="text-red-100">{error}</p>
              </div>
            </div>
          </motion.div>
        )}

        {data && !error && (
          <motion.div
            key="data"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-lg w-full transform hover:scale-105 transition-transform duration-300"
          >
            <div className="text-center">
              <div className="mb-4">
                <span className="inline-block bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
                  {data.category}
                </span>
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mb-6"
              >
                <p className="text-gray-800 text-xl leading-relaxed font-medium italic">
                  "{data.text}"
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex items-center justify-center space-x-2"
              >
                <div className="w-8 h-px bg-gray-300"></div>
                <p className="text-gray-600 font-semibold">— {data.author}</p>
                <div className="w-8 h-px bg-gray-300"></div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!data && !loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center text-white/60"
        >
          <div className="w-16 h-16 mx-auto mb-4 opacity-50">
            <svg fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
          </div>
          <p>Click the button to get your first quote!</p>
        </motion.div>
      )}
    </div>
  );
}

export default App;