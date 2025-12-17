import React from 'react';
import PropTypes from 'prop-types';

const MatrixGrid = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 relative z-10">
      {/* Glassmorphism Container */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
        
        {/* Header with Gradient Line */}
        <div className="relative px-6 py-5 border-b border-slate-700/50 bg-slate-900/50">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
          <h3 className="text-xl font-bold text-white tracking-wide">
            Matrix Visualization
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Live coordinates and values
          </p>
        </div>
        
        {/* The Grid */}
        <div className="p-8 flex justify-center">
          <div 
            className="grid gap-4"
            style={{ gridTemplateColumns: `repeat(${data[0].length}, minmax(0, 1fr))` }}
          >
            {data.map((row, rowIndex) => (
              row.map((symbol, colIndex) => (
                <div 
                  key={`${rowIndex}-${colIndex}`}
                  className="group relative flex items-center justify-center w-20 h-20 
                             bg-slate-700/30 border border-slate-600 rounded-xl 
                             hover:bg-slate-700/80 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] 
                             hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  {/* The Symbol */}
                  <span className="text-2xl font-bold text-slate-300 group-hover:text-blue-400 transition-colors">
                    {symbol}
                  </span>
                  
                  {/* Glowing Corner Accents (Decorations) */}
                  <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-blue-400 transition-colors" />
                  
                  {/* Tooltip */}
                  <div className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform duration-200 bg-slate-900 text-white text-xs font-mono py-1.5 px-3 rounded-lg border border-slate-700 shadow-xl whitespace-nowrap z-20">
                    R{rowIndex + 1} : C{colIndex + 1}
                  </div>
                </div>
              ))
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

MatrixGrid.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.arrayOf(PropTypes.string)
  ).isRequired,
};

export default MatrixGrid;