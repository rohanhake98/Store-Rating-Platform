import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Star, MapPin } from 'lucide-react';

const StoreListing = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState({ name: '', address: '' });

  const fetchStores = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search.name) params.append('name', search.name);
      if (search.address) params.append('address', search.address);
      
      const res = await axios.get(`http://localhost:5000/api/stores?${params.toString()}`);
      if (res.data.success) {
        setStores(res.data.data.stores);
      }
    } catch (err) {
      console.error('Failed to fetch stores', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleRating = async (storeId, rating) => {
    try {
      const res = await axios.post(`http://localhost:5000/api/stores/${storeId}/rating`, { rating });
      if (res.data.success) {
        fetchStores(); // Refresh list to show updated ratings
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit rating');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Browse Stores</h1>
        <div className="mt-4 md:mt-0 flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500 text-sm"
              value={search.name}
              onChange={(e) => setSearch({ ...search, name: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && fetchStores()}
            />
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by address..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500 text-sm"
              value={search.address}
              onChange={(e) => setSearch({ ...search, address: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && fetchStores()}
            />
          </div>
          <button
            onClick={fetchStores}
            className="bg-yellow-500 text-white px-6 py-2 rounded-md hover:bg-yellow-600 transition duration-150 text-sm font-medium"
          >
            Search
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading stores...</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stores.map((store) => (
            <div key={store.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{store.name}</h3>
                <p className="text-gray-500 text-sm mb-4 flex items-start">
                  <MapPin className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" />
                  {store.address}
                </p>
                <div className="flex items-center mb-4">
                  <div className="flex items-center text-yellow-500 mr-2">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="ml-1 font-bold">{parseFloat(store.overallRating || 0).toFixed(1)}</span>
                  </div>
                  <span className="text-gray-400 text-xs">(Average Rating)</span>
                </div>
                
                <div className="border-t pt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    {store.userRating ? 'Your Rating:' : 'Rate this store:'}
                  </p>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRating(store.id, star)}
                        className={`p-1 hover:scale-110 transition-transform ${
                          star <= (store.userRating || 0) ? 'text-yellow-500' : 'text-gray-300 hover:text-yellow-400'
                        }`}
                      >
                        <Star className={`h-6 w-6 ${star <= (store.userRating || 0) ? 'fill-current' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {stores.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">No stores found matching your criteria.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default StoreListing;
