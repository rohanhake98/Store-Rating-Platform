import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Star, Users, MapPin, Calendar } from 'lucide-react';

const OwnerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/store-owner/dashboard');
        if (res.data.success) {
          setData(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch dashboard', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;
  if (!data) return <div className="p-8 text-center text-red-500">Failed to load dashboard data.</div>;

  const { store, ratings } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{store.name}</h1>
            <p className="mt-2 text-gray-500 flex items-center">
              <MapPin className="h-4 w-4 mr-1" /> {store.address}
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center bg-yellow-50 px-6 py-4 rounded-xl border border-yellow-100">
            <div className="mr-4">
              <p className="text-sm font-medium text-yellow-800 uppercase tracking-wider">Overall Rating</p>
              <p className="text-4xl font-black text-yellow-600">
                {parseFloat(store.averageRating || 0).toFixed(1)}
              </p>
            </div>
            <Star className="h-10 w-10 text-yellow-500 fill-current" />
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <Users className="h-5 w-5 mr-2" /> Recent Ratings
      </h2>
      
      <div className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {ratings.map((r) => (
              <tr key={r.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{r.User.name}</div>
                  <div className="text-xs text-gray-500">{r.User.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={`h-4 w-4 ${star <= r.rating ? 'fill-current' : 'text-gray-200'}`} />
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(r.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {ratings.length === 0 && (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-500 italic">
                  No ratings submitted yet for your store.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OwnerDashboard;
