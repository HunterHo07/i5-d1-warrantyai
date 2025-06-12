'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import TypingEffect from '../../components/effects/TypingEffect';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    plan: 'Pro',
    joinDate: '2024-01-15',
  };

  // Mock warranty data
  const warranties = [
    {
      id: 1,
      product: 'iPhone 15 Pro',
      brand: 'Apple',
      category: 'Electronics',
      purchaseDate: '2024-01-15',
      warrantyExpiry: '2025-01-15',
      value: '$1,199',
      status: 'active',
      daysLeft: 365,
      image: '📱',
    },
    {
      id: 2,
      product: 'Samsung Refrigerator',
      brand: 'Samsung',
      category: 'Home Appliances',
      purchaseDate: '2023-06-10',
      warrantyExpiry: '2033-06-10',
      value: '$2,299',
      status: 'active',
      daysLeft: 3287,
      image: '🏠',
    },
    {
      id: 3,
      product: 'MacBook Pro M3',
      brand: 'Apple',
      category: 'Electronics',
      purchaseDate: '2023-11-20',
      warrantyExpiry: '2024-12-20',
      value: '$2,499',
      status: 'expiring',
      daysLeft: 30,
      image: '💻',
    },
    {
      id: 4,
      product: 'Tesla Model 3',
      brand: 'Tesla',
      category: 'Vehicles',
      purchaseDate: '2020-03-15',
      warrantyExpiry: '2024-03-15',
      value: '$42,990',
      status: 'expired',
      daysLeft: -90,
      image: '🚗',
    },
  ];

  const categories = ['all', 'Electronics', 'Home Appliances', 'Vehicles', 'Food & Consumables'];

  const filteredWarranties = warranties.filter(warranty => {
    const matchesSearch = warranty.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         warranty.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || warranty.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-cyber-400 bg-cyber-500/20';
      case 'expiring': return 'text-yellow-400 bg-yellow-500/20';
      case 'expired': return 'text-red-400 bg-red-500/20';
      default: return 'text-neural-400 bg-neural-500/20';
    }
  };

  const stats = {
    total: warranties.length,
    active: warranties.filter(w => w.status === 'active').length,
    expiring: warranties.filter(w => w.status === 'expiring').length,
    expired: warranties.filter(w => w.status === 'expired').length,
    totalValue: warranties.reduce((sum, w) => sum + parseFloat(w.value.replace('$', '').replace(',', '')), 0),
  };

  const handleAddWarranty = () => {
    window.location.href = '/demo';
  };

  const handleViewWarranty = (id: number) => {
    console.log(`View warranty ${id}`);
    // Simulate warranty detail view
  };

  const handleSetReminder = (id: number) => {
    console.log(`Set reminder for warranty ${id}`);
    // Simulate reminder setup
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="section-padding border-b border-neural-700/30">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gradient mb-2">
                <TypingEffect text={`Welcome back, ${user.name}!`} speed={50} />
              </h1>
              <p className="text-neural-300">
                Manage your warranties and never miss an expiration again.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Button variant="primary" size="lg" glow onClick={handleAddWarranty}>
                + Add Warranty
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <div className="card-3d text-center">
              <div className="text-2xl font-bold text-primary-400">{stats.total}</div>
              <div className="text-sm text-neural-400">Total Items</div>
            </div>
            <div className="card-3d text-center">
              <div className="text-2xl font-bold text-cyber-400">{stats.active}</div>
              <div className="text-sm text-neural-400">Active</div>
            </div>
            <div className="card-3d text-center">
              <div className="text-2xl font-bold text-yellow-400">{stats.expiring}</div>
              <div className="text-sm text-neural-400">Expiring Soon</div>
            </div>
            <div className="card-3d text-center">
              <div className="text-2xl font-bold text-red-400">{stats.expired}</div>
              <div className="text-sm text-neural-400">Expired</div>
            </div>
            <div className="card-3d text-center">
              <div className="text-2xl font-bold text-accent-400">${stats.totalValue.toLocaleString()}</div>
              <div className="text-sm text-neural-400">Total Value</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-8">
            {[
              { id: 'overview', name: 'Overview' },
              { id: 'warranties', name: 'All Warranties' },
              { id: 'reminders', name: 'Reminders' },
              { id: 'analytics', name: 'Analytics' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                    : 'bg-neural-800/50 text-neural-300 hover:bg-neural-700/50'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Content */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Quick Actions */}
              <div className="card-3d">
                <h3 className="text-xl font-bold text-primary-400 mb-6">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button variant="primary" className="h-16" onClick={handleAddWarranty}>
                    📄 Upload Receipt
                  </Button>
                  <Button variant="secondary" className="h-16" onClick={() => setActiveTab('warranties')}>
                    📊 View All Items
                  </Button>
                  <Button variant="cyber" className="h-16" onClick={() => setActiveTab('reminders')}>
                    🔔 Set Reminders
                  </Button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="card-3d">
                <h3 className="text-xl font-bold text-accent-400 mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {[
                    { action: 'Added iPhone 15 Pro warranty', time: '2 hours ago', type: 'add' },
                    { action: 'MacBook Pro warranty expiring in 30 days', time: '1 day ago', type: 'warning' },
                    { action: 'Set reminder for Samsung Refrigerator', time: '3 days ago', type: 'reminder' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-neural-800/30 rounded-lg">
                      <div className={`w-3 h-3 rounded-full ${
                        activity.type === 'add' ? 'bg-cyber-500' :
                        activity.type === 'warning' ? 'bg-yellow-500' :
                        'bg-primary-500'
                      }`}></div>
                      <div className="flex-1">
                        <div className="text-white">{activity.action}</div>
                        <div className="text-sm text-neural-400">{activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'warranties' && (
            <div className="space-y-6">
              {/* Search and Filter */}
              <div className="card-3d">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Search warranties..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white placeholder-neural-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Warranties Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredWarranties.map((warranty) => (
                  <div key={warranty.id} className="card-3d group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-3xl">{warranty.image}</div>
                      <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(warranty.status)}`}>
                        {warranty.status.toUpperCase()}
                      </div>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-white mb-2">{warranty.product}</h4>
                    <p className="text-sm text-neural-400 mb-4">{warranty.brand} • {warranty.category}</p>
                    
                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex justify-between">
                        <span className="text-neural-400">Value:</span>
                        <span className="text-cyber-400 font-semibold">{warranty.value}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neural-400">Expires:</span>
                        <span className="text-white">{warranty.warrantyExpiry}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neural-400">Days left:</span>
                        <span className={warranty.daysLeft > 0 ? 'text-cyber-400' : 'text-red-400'}>
                          {warranty.daysLeft > 0 ? warranty.daysLeft : 'Expired'}
                        </span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleViewWarranty(warranty.id)}
                      >
                        View
                      </Button>
                      <Button 
                        variant="primary" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleSetReminder(warranty.id)}
                      >
                        Remind
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reminders' && (
            <div className="card-3d">
              <h3 className="text-xl font-bold text-primary-400 mb-6">Upcoming Reminders</h3>
              <div className="space-y-4">
                {warranties.filter(w => w.status === 'expiring').map((warranty) => (
                  <div key={warranty.id} className="flex items-center justify-between p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl">{warranty.image}</div>
                      <div>
                        <h4 className="font-semibold text-white">{warranty.product}</h4>
                        <p className="text-sm text-yellow-400">Expires in {warranty.daysLeft} days</p>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">
                      Snooze
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card-3d">
                <h3 className="text-xl font-bold text-accent-400 mb-6">Warranty Distribution</h3>
                <div className="space-y-4">
                  {categories.slice(1).map((category) => {
                    const count = warranties.filter(w => w.category === category).length;
                    const percentage = (count / warranties.length) * 100;
                    return (
                      <div key={category}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-neural-300">{category}</span>
                          <span className="text-white">{count} items</span>
                        </div>
                        <div className="w-full bg-neural-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="card-3d">
                <h3 className="text-xl font-bold text-cyber-400 mb-6">Value Insights</h3>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gradient mb-2">
                      ${stats.totalValue.toLocaleString()}
                    </div>
                    <div className="text-sm text-neural-400">Total Protected Value</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-cyber-400">
                        ${warranties.filter(w => w.status === 'active').reduce((sum, w) => sum + parseFloat(w.value.replace('$', '').replace(',', '')), 0).toLocaleString()}
                      </div>
                      <div className="text-xs text-neural-400">Active Value</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-yellow-400">
                        ${warranties.filter(w => w.status === 'expiring').reduce((sum, w) => sum + parseFloat(w.value.replace('$', '').replace(',', '')), 0).toLocaleString()}
                      </div>
                      <div className="text-xs text-neural-400">At Risk Value</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
