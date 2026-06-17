import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft, User as UserIcon, Mail, MapPin, Shield, Star, Store } from 'lucide-react';

const UserDetailPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/admin/users/${id}`);
        if (res.data.success) {
          setUser(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch user details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetails();
  }, [id]);

  if (loading) return <div className="p-8 text-center">Loading user details...</div>;
  if (!user) return <div className="p-8 text-center text-red-500">User not found.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/admin" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ChevronLeft className="h-4 w-4 mr-1" /> Back to Dashboard
      </Link>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 bg-gray-50 border-b">
          <div className="flex items-center">
            <div className="h-16 w-16 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
              <UserIcon className="h-8 w-8" />
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold leading-6 text-gray-900">{user.name}</h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500 uppercase tracking-wider font-semibold">
                {user.role.replace('_', ' ')}
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200">
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 flex items-center"><Mail className="h-4 w-4 mr-2" /> Email</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.email}</dd>
            </div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 flex items-center"><MapPin className="h-4 w-4 mr-2" /> Address</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.address}</dd>
            </div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 flex items-center"><Shield className="h-4 w-4 mr-2" /> Account Type</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 capitalize">{user.role.replace('_', ' ')}</dd>
            </div>
          </dl>
        </div>
      </div>

      {user.role === 'store_owner' && user.Store && (
        <div className="mt-8 bg-white shadow overflow-hidden sm:rounded-lg border border-yellow-100">
          <div className="px-4 py-5 sm:px-6 bg-yellow-50 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-bold text-yellow-800 flex items-center">
              <Store className="h-5 w-5 mr-2" /> Owned Store Details
            </h3>
            <div className="flex items-center text-yellow-600 bg-white px-3 py-1 rounded-full border border-yellow-200 shadow-sm">
              <Star className="h-4 w-4 fill-current mr-1" />
              <span className="font-bold text-sm">{parseFloat(user.Store.averageRating || 0).toFixed(1)} Avg Rating</span>
            </div>
          </div>
          <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
            <dl className="sm:divide-y sm:divide-gray-200">
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500">Store Name</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.Store.name}</dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500">Store Email</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.Store.email}</dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500">Store Address</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.Store.address}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetailPage;
