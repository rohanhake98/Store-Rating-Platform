import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Store as StoreIcon, Star, Filter, Plus, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('users');
  const [data, setData] = useState({ users: [], stores: [], total: 0, pages: 1 });
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/dashboard');
      if (res.data.success) setStats(res.data.data);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const endpoint = activeTab === 'users' ? 'users' : 'stores';
      const params = new URLSearchParams({ page, limit: 10, ...filters });
      const res = await axios.get(`http://localhost:5000/api/admin/${endpoint}?${params}`);
      if (res.data.success) {
        setData({
          [activeTab]: res.data.data[activeTab],
          total: res.data.data.total,
          pages: res.data.data.pages,
        });
      }
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    fetchData();
  }, [activeTab, page]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    setPage(1);
    fetchData();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Console</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <div className="bg-white p-5 shadow rounded-lg flex items-center">
          <div className="bg-blue-500 rounded-md p-3"><Users className="h-6 w-6 text-white" /></div>
          <div className="ml-5"><p className="text-sm font-medium text-gray-500">Total Users</p><p className="text-lg font-bold">{stats.totalUsers}</p></div>
        </div>
        <div className="bg-white p-5 shadow rounded-lg flex items-center">
          <div className="bg-green-500 rounded-md p-3"><StoreIcon className="h-6 w-6 text-white" /></div>
          <div className="ml-5"><p className="text-sm font-medium text-gray-500">Total Stores</p><p className="text-lg font-bold">{stats.totalStores}</p></div>
        </div>
        <div className="bg-white p-5 shadow rounded-lg flex items-center">
          <div className="bg-yellow-500 rounded-md p-3"><Star className="h-6 w-6 text-white" /></div>
          <div className="ml-5"><p className="text-sm font-medium text-gray-500">Total Ratings</p><p className="text-lg font-bold">{stats.totalRatings}</p></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => { setActiveTab('users'); setPage(1); }}
            className={`${activeTab === 'users' ? 'border-yellow-500 text-yellow-600' : 'border-transparent text-gray-500 hover:text-gray-700'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            User Management
          </button>
          <button
            onClick={() => { setActiveTab('stores'); setPage(1); }}
            className={`${activeTab === 'stores' ? 'border-yellow-500 text-yellow-600' : 'border-transparent text-gray-500 hover:text-gray-700'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Store Management
          </button>
        </nav>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 shadow rounded-t-lg border-b flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Name</label>
          <input name="name" value={filters.name} onChange={handleFilterChange} className="border rounded px-2 py-1 text-sm w-40" placeholder="Filter by name..." />
        </div>
        {activeTab === 'users' && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Email</label>
              <input name="email" value={filters.email} onChange={handleFilterChange} className="border rounded px-2 py-1 text-sm w-40" placeholder="Filter by email..." />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Role</label>
              <select name="role" value={filters.role} onChange={handleFilterChange} className="border rounded px-2 py-1 text-sm w-40">
                <option value="">All Roles</option>
                <option value="admin">Admin</option>
                <option value="normal_user">Normal User</option>
                <option value="store_owner">Store Owner</option>
              </select>
            </div>
          </>
        )}
        <button onClick={applyFilters} className="bg-gray-800 text-white px-4 py-1.5 rounded text-sm hover:bg-gray-700">Apply Filters</button>
      </div>

      {/* Data Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-b-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 text-xs font-medium text-gray-500 uppercase">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              {activeTab === 'users' ? (
                <>
                  <th className="px-6 py-3 text-left">Role</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </>
              ) : (
                <>
                  <th className="px-6 py-3 text-left">Address</th>
                  <th className="px-6 py-3 text-left">Avg Rating</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan="4" className="px-6 py-4 text-center">Loading...</td></tr>
            ) : data[activeTab].length === 0 ? (
              <tr><td colSpan="4" className="px-6 py-4 text-center">No results found</td></tr>
            ) : (
              data[activeTab].map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{item.email}</td>
                  {activeTab === 'users' ? (
                    <>
                      <td className="px-6 py-4 text-sm text-gray-500"><span className="capitalize">{item.role.replace('_', ' ')}</span></td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        <Link to={`/admin/users/${item.id}`} className="text-yellow-600 hover:text-yellow-900 flex items-center"><Eye className="h-4 w-4 mr-1" /> View</Link>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs">{item.address}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        <div className="flex items-center text-yellow-500"><Star className="h-4 w-4 fill-current mr-1" /> {parseFloat(item.averageRating || 0).toFixed(1)}</div>
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex justify-between sm:hidden">
            <button disabled={page === 1} onClick={() => setPage(page - 1)} className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50">Previous</button>
            <button disabled={page === data.pages} onClick={() => setPage(page + 1)} className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50">Next</button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div><p className="text-sm text-gray-700">Showing page <span className="font-medium">{page}</span> of <span className="font-medium">{data.pages}</span></p></div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                <button disabled={page === 1} onClick={() => setPage(page - 1)} className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"><ChevronLeft className="h-5 w-5" /></button>
                <button disabled={page === data.pages} onClick={() => setPage(page + 1)} className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"><ChevronRight className="h-5 w-5" /></button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
