import React, { useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Search, Loader2, Sparkles, Save,Download } from 'lucide-react';
import MatrixGrid from './components/MatrixGrid';
import { fetchConfiguration, updateRemark } from './services/api';


function App() {
  const [configId, setConfigId] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [remark, setRemark] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleDownload = () => {
    if (!data) return;
    const fileData = JSON.stringify({ configId, data, remark, exportedAt: new Date() }, null, 2);
    const blob = new Blob([fileData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `config-${configId}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Configuration Exported');
  };

  const handleFetch = async (e) => {
    e.preventDefault();
    if (!configId.trim()) {
      toast.error('Please enter a Configuration ID');
      return;
    }
    setLoading(true);
    try {
      const result = await fetchConfiguration(configId);
      setData(result);
      toast.success('System Configuration Synced');
    } catch (error) {
      toast.error(error.toString());
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!remark.trim()) {
      toast.error('Remark cannot be empty');
      return;
    }
    setIsUpdating(true);
    try {
      await updateRemark(configId, remark);
      toast.success('Remark Logged Successfully');
      setRemark('');
    } catch (error) {
      toast.error('Failed to update remark');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Background Decor (Glow Effects) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#fff',
            border: '1px solid #334155',
          },
        }} 
      />

      <div className="relative z-10 max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-slate-800/50 rounded-2xl mb-4 border border-slate-700 shadow-lg">
            <Sparkles className="w-6 h-6 text-blue-400" />
          </div>
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 tracking-tight">
            System Configurator
          </h1>
          <p className="text-lg text-slate-400 max-w-lg mx-auto">
            Securely fetch and modify system matrix parameters.
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-slate-800/40 backdrop-blur-lg rounded-2xl p-8 border border-slate-700 shadow-xl transition-all hover:border-slate-600">
          <form onSubmit={handleFetch} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="configId" className="text-sm font-medium text-slate-300 uppercase tracking-wider">
                Configuration ID
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                </div>
                <input
                  type="text"
                  id="configId"
                  className="block w-full pl-11 pr-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none"
                  placeholder="Enter ID (e.g., qwertyuiop)"
                  value={configId}
                  onChange={(e) => setConfigId(e.target.value)}
                />
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 focus:ring-4 focus:ring-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-900/20"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin h-5 w-5" />
                  Syncing Database...
                </span>
              ) : (
                'Initialize Fetch'
              )}
            </button>
          </form>
        </div>

        {/* Results Section */}
        {data && (
          <div className="animate-fade-in-up space-y-8">
            <MatrixGrid data={data} />
            
            {/* Update Remark Section */}
            <div className="bg-slate-800/40 backdrop-blur-lg rounded-2xl p-8 border border-slate-700 shadow-xl">
              
              {/* --- THIS IS THE NEW HEADER WITH THE BUTTON --- */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Save className="w-5 h-5 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">Log Observation</h3>
                </div>
                
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 py-2 px-4 text-sm font-medium text-slate-300 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 rounded-lg transition-all"
                  title="Download Configuration"
                >
                  <Download className="w-4 h-4" />
                  Export JSON
                </button>
              </div>
              {/* ---------------------------------------------- */}
              
              <form onSubmit={handleUpdate} className="space-y-4">
                <textarea
                  rows={3}
                  className="block w-full p-4 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none resize-none transition-all"
                  placeholder="Record your findings here..."
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="py-3 px-6 rounded-lg font-semibold text-white bg-slate-700 hover:bg-slate-600 border border-slate-600 hover:border-slate-500 transition-all flex items-center gap-2"
                  >
                    {isUpdating ? (
                      <Loader2 className="animate-spin h-4 w-4" />
                    ) : (
                      'Save to Database'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;