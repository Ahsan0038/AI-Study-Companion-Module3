import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, ShieldCheck, Mail, Lock, UserCheck, Key, Shield, Info, RefreshCw } from 'lucide-react';

interface ProfileProps {
  showToast: (msg: string, type: 'success' | 'warning' | 'error' | 'info') => void;
}

export function Profile({ showToast }: ProfileProps) {
  const { user, updateProfile, token, changePassword } = useAuth();
  
  // Profile update state
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [title, setTitle] = useState(user?.title || '');
  const [profilePicture, setProfilePicture] = useState(user?.profilePicture || '');
  const [updatingProfile, setUpdatingProfile] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120'
  ];

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName) {
      showToast('Full name is required.', 'warning');
      return;
    }

    setUpdatingProfile(true);
    try {
      await updateProfile(fullName, title, profilePicture);
      showToast('Profile updated successfully!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Failed to update profile.', 'error');
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      showToast('Please fill out all password fields.', 'warning');
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast('New passwords do not match.', 'error');
      return;
    }

    setUpdatingPassword(true);
    try {
      await changePassword(currentPassword, newPassword);
      showToast('Password updated successfully!', 'success');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      showToast(err.message || 'Error updating password.', 'error');
    } finally {
      setUpdatingPassword(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
      
      {/* Left Column: Avatar & Summary Stats */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-6 rounded-2xl shadow-sm text-center">
          <div className="relative w-24 h-24 mx-auto mb-4">
            <img
              src={profilePicture || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'}
              alt={user?.fullName}
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover ring-4 ring-indigo-50 dark:ring-indigo-950 shadow-md"
            />
            <div className="absolute bottom-0 right-0 p-1.5 bg-emerald-500 rounded-full text-white ring-4 ring-white dark:ring-slate-900" title="Profile Active">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>

          <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">{user?.fullName}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{user?.title || 'Job Candidate'}</p>
          <p className="text-[10px] text-slate-400 mt-1.5 font-mono">{user?.email}</p>

          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 text-left space-y-3">
            <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
              <Shield className="w-4.5 h-4.5 text-indigo-500" />
              <span>Verified Account Credentials</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
              <UserCheck className="w-4.5 h-4.5 text-indigo-500" />
              <span>Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Security Warning Panel */}
        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/50 flex gap-3 text-xs text-slate-500">
          <Info className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Your credentials and uploaded resume data models are parsed securely on local transient cache nodes in accordance with secure sandboxing standards.
          </p>
        </div>
      </div>

      {/* Right Column: Update forms */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Profile Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-6 rounded-2xl shadow-sm">
          <h3 className="font-display font-bold text-slate-950 dark:text-white text-base mb-4">Edit Profile Settings</h3>
          
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Target Job Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Product Designer"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>
            </div>

            {/* Custom Avatar Select */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Change Profile Picture</label>
              <div className="flex gap-3">
                {avatars.map((av, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setProfilePicture(av)}
                    className={`w-12 h-12 rounded-full overflow-hidden border-2 cursor-pointer transition ${
                      profilePicture === av ? 'border-indigo-600 scale-105 shadow-md' : 'border-transparent opacity-85 hover:opacity-100'
                    }`}
                  >
                    <img src={av} alt="avatar option" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="submit"
                disabled={updatingProfile}
                className="px-5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white rounded-xl transition cursor-pointer flex items-center gap-1.5"
              >
                {updatingProfile && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                <span>Save Profile Changes</span>
              </button>
            </div>

          </form>
        </div>

        {/* Password Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-6 rounded-2xl shadow-sm">
          <h3 className="font-display font-bold text-slate-950 dark:text-white text-base mb-4">Update Secure Password</h3>
          
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500/15"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="submit"
                disabled={updatingPassword}
                className="px-5 py-2 text-xs font-semibold bg-slate-950 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-900 dark:hover:bg-white rounded-xl transition cursor-pointer flex items-center gap-1.5"
              >
                {updatingPassword && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                <span>Save Password</span>
              </button>
            </div>

          </form>
        </div>

      </div>

    </div>
  );
}
