import React from 'react';
import { MapPin, Phone, Mail, LogOut } from 'lucide-react';

const ProfilePage = ({ userProfile, setActiveTab }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Profile</h2>
      {userProfile ? (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {userProfile.name.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold">{userProfile.name}</h3>
                <p className="text-gray-600">{userProfile.email}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <span>{userProfile.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span>{userProfile.email}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-bold mb-4">Saved Addresses</h3>
            <div className="space-y-4">
              {userProfile.addresses.map(address => (
                <div key={address.id} className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                  <div>
                    <p className="font-medium">{address.type}</p>
                    <p className="text-gray-600 text-sm">{address.address}</p>
                    {address.landmark && (
                      <p className="text-gray-500 text-sm">Near {address.landmark}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('home')}
            className="w-full bg-red-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">Loading profile...</p>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;