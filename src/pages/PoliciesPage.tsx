import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../contexts/AuthContext';
import { 
  Shield, 
  Calendar, 
  DollarSign, 
  Download, 
  Eye, 
  RefreshCw,
  Filter,
  Search,
  Plus,
  Heart,
  Car,
  Plane,
  AlertTriangle,
  Home,
  Star,
  ChevronDown,
  ChevronRight,
  X,
  Calculator,
  ArrowLeftRight
} from 'lucide-react';

const PoliciesPage: React.FC = () => {
  const { user } = useAuth();
  const [activeMainTab, setActiveMainTab] = useState('my-policies');
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [selectedForComparison, setSelectedForComparison] = useState<number[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    policyType: '',
    healthType: '',
    ageBand: '',
    coverageAmount: '',
    brand: []
  });

  // My existing policies data
  const myPolicies = [
    {
      id: 1,
      name: 'Star Health Comprehensive',
      type: 'Health Insurance',
      provider: 'Star Health',
      policyNumber: 'SH2024001234',
      premium: '₹15,000',
      coverage: '₹5,00,000',
      startDate: '2024-01-15',
      endDate: '2024-12-15',
      status: 'Active',
      icon: Heart,
      color: 'text-red-500',
      bgColor: 'bg-red-50'
    },
    {
      id: 2,
      name: 'Bajaj Allianz Motor',
      type: 'Motor Insurance',
      provider: 'Bajaj Allianz',
      policyNumber: 'BA2024005678',
      premium: '₹8,500',
      coverage: '₹8,00,000',
      startDate: '2024-03-01',
      endDate: '2024-10-20',
      status: 'Expiring Soon',
      icon: Car,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      id: 3,
      name: 'TATA AIG Travel Guard',
      type: 'Travel Insurance',
      provider: 'TATA AIG',
      policyNumber: 'TA2024009876',
      premium: '₹2,500',
      coverage: '₹2,00,000',
      startDate: '2024-06-15',
      endDate: '2024-07-15',
      status: 'Expired',
      icon: Plane,
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    }
  ];

  // Browse policies data (policy offerings)
  const policyOfferings = [
    {
      id: 1,
      name: 'Star Health Red Carpet',
      type: 'Health',
      subType: 'Individual',
      provider: 'Star Health',
      logo: '🏥',
      premium: '₹12,500',
      term: '1 Year',
      coverage: '₹5,00,000',
      rating: 4.5,
      benefits: ['Cashless Treatment', 'Pre & Post Hospitalization', 'Day Care Procedures', 'Ambulance Cover'],
      features: ['No Room Rent Limit', 'Maternity Cover', 'Mental Health'],
      ageBand: '18-35',
      coverageAmount: '₹5L'
    },
    {
      id: 2,
      name: 'HDFC ERGO Health Suraksha',
      type: 'Health',
      subType: 'Family',
      provider: 'HDFC ERGO',
      logo: '🛡️',
      premium: '₹18,000',
      term: '1 Year',
      coverage: '₹10,00,000',
      rating: 4.3,
      benefits: ['Family Floater', 'Maternity Benefits', 'Critical Illness', 'Health Check-ups'],
      features: ['Worldwide Coverage', 'Telemedicine', 'Wellness Benefits'],
      ageBand: '36-50',
      coverageAmount: '₹10L'
    },
    {
      id: 3,
      name: 'Bajaj Allianz Silver Health',
      type: 'Health',
      subType: 'Senior Citizen',
      provider: 'Bajaj Allianz',
      logo: '👴',
      premium: '₹25,000',
      term: '1 Year',
      coverage: '₹15,00,000',
      rating: 4.7,
      benefits: ['Senior Citizen Friendly', 'Pre-existing Diseases', 'Domiciliary Treatment', 'AYUSH Treatment'],
      features: ['No Medical Tests', 'Lifetime Renewability', 'Global Coverage'],
      ageBand: '60+',
      coverageAmount: '₹15L'
    },
    {
      id: 4,
      name: 'ICICI Lombard Travel Care',
      type: 'Travel',
      subType: 'International',
      provider: 'ICICI Lombard',
      logo: '✈️',
      premium: '₹3,500',
      term: 'Per Trip',
      coverage: '₹5,00,000',
      rating: 4.4,
      benefits: ['Medical Emergency', 'Trip Cancellation', 'Baggage Loss', 'Flight Delay'],
      features: ['24/7 Assistance', 'Adventure Sports', 'COVID Coverage'],
      ageBand: '18-65',
      coverageAmount: '₹5L'
    },
    {
      id: 5,
      name: 'Bajaj Allianz Motor Package',
      type: 'Auto',
      subType: 'Comprehensive',
      provider: 'Bajaj Allianz',
      logo: '🚗',
      premium: '₹8,500',
      term: '1 Year',
      coverage: '₹8,00,000',
      rating: 4.2,
      benefits: ['Zero Depreciation', 'Engine Protection', 'Roadside Assistance', 'Key Replacement'],
      features: ['Cashless Garages', 'Personal Accident', 'Return to Invoice'],
      ageBand: '18-65',
      coverageAmount: '₹8L'
    },
    {
      id: 6,
      name: 'HDFC ERGO Home Shield',
      type: 'Home',
      subType: 'Comprehensive',
      provider: 'HDFC ERGO',
      logo: '🏠',
      premium: '₹6,500',
      term: '1 Year',
      coverage: '₹25,00,000',
      rating: 4.6,
      benefits: ['Structure Cover', 'Contents Cover', 'Personal Liability', 'Temporary Accommodation'],
      features: ['Natural Disasters', 'Theft Protection', 'Electronic Equipment'],
      ageBand: '18-65',
      coverageAmount: '₹25L'
    }
  ];

  const policyTypes = [
    { id: 'health', name: 'Health Insurance', icon: Heart, count: 3 },
    { id: 'travel', name: 'Travel Insurance', icon: Plane, count: 1 },
    { id: 'auto', name: 'Auto Insurance', icon: Car, count: 1 },
    { id: 'home', name: 'Home Insurance', icon: Home, count: 1 }
  ];

  const healthSubFilters = {
    healthType: ['Individual', 'Family', 'Senior Citizen'],
    ageBand: ['18-35', '36-50', '51-65', '60+'],
    coverageAmount: ['₹5L', '₹10L', '₹15L', '₹5L & Above']
  };

  const brands = ['Star Health', 'HDFC ERGO', 'Bajaj Allianz', 'ICICI Lombard', 'TATA AIG', 'LIC', 'New India Assurance'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Expiring Soon': return 'bg-orange-100 text-orange-800';
      case 'Expired': return 'bg-red-100 text-red-800';
      case 'Cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const filteredMyPolicies = myPolicies.filter(policy => {
    const matchesSearch = policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.policyNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'active') return matchesSearch && policy.status === 'Active';
    if (activeTab === 'expiring') return matchesSearch && policy.status === 'Expiring Soon';
    if (activeTab === 'expired') return matchesSearch && policy.status === 'Expired';
    
    return matchesSearch;
  });

  const filteredPolicyOfferings = policyOfferings.filter(policy => {
    const matchesSearch = policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.provider.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPolicyType = !selectedFilters.policyType || 
                             policy.type.toLowerCase() === selectedFilters.policyType.toLowerCase();
    
    const matchesHealthType = !selectedFilters.healthType || 
                             policy.subType === selectedFilters.healthType;
    
    const matchesAgeBand = !selectedFilters.ageBand || 
                          policy.ageBand === selectedFilters.ageBand;
    
    const matchesCoverage = !selectedFilters.coverageAmount || 
                           policy.coverageAmount === selectedFilters.coverageAmount;
    
    const matchesBrand = selectedFilters.brand.length === 0 || 
                        selectedFilters.brand.includes(policy.provider);
    
    return matchesSearch && matchesPolicyType && matchesHealthType && 
           matchesAgeBand && matchesCoverage && matchesBrand;
  });

  const togglePolicyComparison = (policyId: number) => {
    setSelectedForComparison(prev => 
      prev.includes(policyId) 
        ? prev.filter(id => id !== policyId)
        : [...prev, policyId].slice(0, 3) // Max 3 policies for comparison
    );
  };

  const clearComparison = () => {
    setSelectedForComparison([]);
    setShowComparison(false);
  };

  const getComparisonPolicies = () => {
    return policyOfferings.filter(policy => selectedForComparison.includes(policy.id));
  };
  const handleFilterChange = (filterType: string, value: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType] === value ? '' : value
    }));
  };

  const handleBrandChange = (brand: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      brand: prev.brand.includes(brand) 
        ? prev.brand.filter(b => b !== brand)
        : [...prev.brand, brand]
    }));
  };

  const clearFilters = () => {
    setSelectedFilters({
      policyType: '',
      healthType: '',
      ageBand: '',
      coverageAmount: '',
      brand: []
    });
  };

  const tabs = [
    { id: 'all', label: 'All Policies', count: myPolicies.length },
    { id: 'active', label: 'Active', count: myPolicies.filter(p => p.status === 'Active').length },
    { id: 'expiring', label: 'Expiring Soon', count: myPolicies.filter(p => p.status === 'Expiring Soon').length },
    { id: 'expired', label: 'Expired', count: myPolicies.filter(p => p.status === 'Expired').length }
  ];

  const renderMyPolicies = () => (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search policies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
            />
          </div>
          {user?.role === 'customer' && (
            <button className="bg-orange-400 text-white px-6 py-3 rounded-lg hover:bg-orange-500 transition-colors font-medium flex items-center">
              <Plus className="h-5 w-5 mr-2" />
              Buy New Policy
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-orange-100 text-orange-600'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Policies List */}
        <div className="p-6">
          {filteredMyPolicies.length === 0 ? (
            <div className="text-center py-12">
              <Shield className="mx-auto h-12 w-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No policies found</h3>
              <p className="text-gray-500">
                {searchTerm ? 'Try adjusting your search terms' : 'You don\'t have any policies yet'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredMyPolicies.map((policy) => {
                const Icon = policy.icon;
                return (
                  <div key={policy.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`${policy.bgColor} p-3 rounded-lg`}>
                          <Icon className={`h-6 w-6 ${policy.color}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{policy.name}</h3>
                          <p className="text-gray-600 text-sm">{policy.provider}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                        {policy.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Policy Number</p>
                        <p className="font-medium text-gray-900">{policy.policyNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Coverage</p>
                        <p className="font-medium text-green-600">{policy.coverage}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Premium</p>
                        <p className="font-medium text-gray-900">{policy.premium}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Expires</p>
                        <p className="font-medium text-gray-900">{policy.endDate}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex space-x-2">
                        <button className="flex items-center px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </button>
                        <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </button>
                      </div>
                      {policy.status === 'Active' && (
                        <button className="flex items-center px-4 py-2 bg-orange-400 text-white text-sm rounded-lg hover:bg-orange-500 transition-colors">
                          <RefreshCw className="h-4 w-4 mr-1" />
                          Renew
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Premium Paid</p>
              <p className="text-2xl font-bold text-gray-900">₹26,000</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Coverage</p>
              <p className="text-2xl font-bold text-gray-900">₹15,00,000</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Next Renewal</p>
              <p className="text-2xl font-bold text-gray-900">Oct 20</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderComparison = () => {
    const comparisonPolicies = getComparisonPolicies();
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Compare Policies</h2>
              <button 
                onClick={() => setShowComparison(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 font-medium text-gray-900">Features</th>
                    {comparisonPolicies.map((policy) => (
                      <th key={policy.id} className="text-center py-4 px-4 min-w-[250px]">
                        <div className="text-center">
                          <div className="text-2xl mb-2">{policy.logo}</div>
                          <h3 className="font-semibold text-gray-900 text-sm">{policy.name}</h3>
                          <p className="text-gray-600 text-xs">{policy.provider}</p>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium text-gray-900">Premium</td>
                    {comparisonPolicies.map((policy) => (
                      <td key={policy.id} className="py-4 px-4 text-center">
                        <div className="text-xl font-bold text-green-600">{policy.premium}</div>
                        <div className="text-xs text-gray-500">{policy.term}</div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium text-gray-900">Coverage</td>
                    {comparisonPolicies.map((policy) => (
                      <td key={policy.id} className="py-4 px-4 text-center">
                        <div className="font-semibold text-gray-900">{policy.coverage}</div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium text-gray-900">Rating</td>
                    {comparisonPolicies.map((policy) => (
                      <td key={policy.id} className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                          <span className="font-medium">{policy.rating}</span>
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium text-gray-900">Key Benefits</td>
                    {comparisonPolicies.map((policy) => (
                      <td key={policy.id} className="py-4 px-4">
                        <div className="space-y-1">
                          {policy.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center text-xs text-gray-600">
                              <Shield className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                              {benefit}
                            </div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium text-gray-900">Features</td>
                    {comparisonPolicies.map((policy) => (
                      <td key={policy.id} className="py-4 px-4">
                        <div className="flex flex-wrap gap-1">
                          {policy.features.map((feature, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-4 font-medium text-gray-900">Action</td>
                    {comparisonPolicies.map((policy) => (
                      <td key={policy.id} className="py-4 px-4 text-center">
                        <button className="bg-orange-400 text-white px-4 py-2 rounded-lg hover:bg-orange-500 transition-colors font-medium">
                          Buy Now
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            
            {/* Premium Difference Analysis */}
            {comparisonPolicies.length === 2 && (
              <div className="mt-6 bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Premium Difference Analysis</h3>
                <div className="text-sm text-gray-700">
                  <p>
                    <strong>{comparisonPolicies[0].name}</strong> is{' '}
                    {parseInt(comparisonPolicies[0].premium.replace(/[₹,]/g, '')) > parseInt(comparisonPolicies[1].premium.replace(/[₹,]/g, '')) ? 'more expensive' : 'cheaper'} by{' '}
                    <strong>₹{Math.abs(parseInt(comparisonPolicies[0].premium.replace(/[₹,]/g, '')) - parseInt(comparisonPolicies[1].premium.replace(/[₹,]/g, ''))).toLocaleString()}</strong>{' '}
                    compared to <strong>{comparisonPolicies[1].name}</strong>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };
  const renderBrowsePolicies = () => (
    <div className="flex gap-6">
      {/* Amazon-Style Filter Sidebar */}
      <div className={`${showFilters ? 'w-80' : 'w-0'} transition-all duration-300 overflow-hidden`}>
        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            <button
              onClick={() => setShowFilters(false)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X className="h-4 w-4 text-gray-500" />
            </button>
          </div>

          {/* Policy Type Filter */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Policy Type</h4>
            <div className="space-y-2">
              {policyTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => handleFilterChange('policyType', type.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-colors ${
                      selectedFilters.policyType === type.id
                        ? 'border-orange-400 bg-orange-50 text-orange-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{type.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">({type.count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Health Sub-filters */}
          {selectedFilters.policyType === 'health' && (
            <>
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Health Type</h4>
                <div className="space-y-2">
                  {healthSubFilters.healthType.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleFilterChange('healthType', type)}
                      className={`w-full text-left p-2 rounded text-sm transition-colors ${
                        selectedFilters.healthType === type
                          ? 'bg-orange-100 text-orange-700'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Age Band</h4>
                <div className="space-y-2">
                  {healthSubFilters.ageBand.map((age) => (
                    <button
                      key={age}
                      onClick={() => handleFilterChange('ageBand', age)}
                      className={`w-full text-left p-2 rounded text-sm transition-colors ${
                        selectedFilters.ageBand === age
                          ? 'bg-orange-100 text-orange-700'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      {age}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Coverage Amount</h4>
                <div className="space-y-2">
                  {healthSubFilters.coverageAmount.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => handleFilterChange('coverageAmount', amount)}
                      className={`w-full text-left p-2 rounded text-sm transition-colors ${
                        selectedFilters.coverageAmount === amount
                          ? 'bg-orange-100 text-orange-700'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Brand Filter */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Brand</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {brands.map((brand) => (
                <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedFilters.brand.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                    className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={clearFilters}
            className="w-full py-2 px-4 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Search and Toggle */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4">
            {!showFilters && (
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="h-4 w-4 mr-2" />
                Show Filters
              </button>
            )}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search policy offerings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              />
            </div>
          </div>
        </div>

        {/* Policy Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPolicyOfferings.map((policy) => (
            <div key={policy.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{policy.logo}</div>
                    <div>
                      <h3 className="font-bold text-gray-900">{policy.name}</h3>
                      <p className="text-gray-600 text-sm">{policy.provider}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{policy.rating}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-2xl font-bold text-green-600">{policy.premium}</p>
                    <p className="text-sm text-gray-500">{policy.term}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{policy.coverage}</p>
                    <p className="text-sm text-gray-500">coverage</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">Key Benefits</h4>
                  <div className="space-y-1">
                    {policy.benefits.slice(0, 3).map((benefit, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <Shield className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {policy.features.slice(0, 3).map((feature, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-white border border-orange-400 text-orange-600 py-2 px-4 rounded-lg hover:bg-orange-50 transition-colors font-medium">
                    View Quote
                  </button>
                  <button
                    onClick={() => togglePolicyComparison(policy.id)}
                    className={`px-3 py-2 rounded-lg transition-colors font-medium ${
                      selectedForComparison.includes(policy.id)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </button>
                  <button className="flex-1 bg-orange-400 text-white py-2 px-4 rounded-lg hover:bg-orange-500 transition-colors font-medium">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPolicyOfferings.length === 0 && (
          <div className="text-center py-12">
            <Shield className="mx-auto h-12 w-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No policies found</h3>
            <p className="text-gray-500">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Insurance Policies</h1>
              <p className="text-blue-100 text-lg">Manage your policies and discover new offerings</p>
            </div>
          </div>
        </div>

        {/* Main Tabs */}
        <div className="bg-white rounded-xl shadow-lg">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveMainTab('my-policies')}
                className={`py-4 px-1 border-b-2 font-medium text-lg transition-colors ${
                  activeMainTab === 'my-policies'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Policies
              </button>
              <button
                onClick={() => setActiveMainTab('browse-policies')}
                className={`py-4 px-1 border-b-2 font-medium text-lg transition-colors ${
                  activeMainTab === 'browse-policies'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Browse Policies
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeMainTab === 'my-policies' ? renderMyPolicies() : renderBrowsePolicies()}
          </div>
        </div>
      </div>
      {/* Comparison Bar */}
      {selectedForComparison.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-40">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="font-medium text-gray-900">
                {selectedForComparison.length} polic{selectedForComparison.length > 1 ? 'ies' : 'y'} selected for comparison
              </span>
              <button
                onClick={clearComparison}
                className="text-red-600 hover:text-red-700 text-sm"
              >
                Clear all
              </button>
            </div>
            <div className="flex space-x-2">
              {selectedForComparison.length >= 2 && (
                <button
                  onClick={() => setShowComparison(true)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Compare Policies
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {showComparison && renderComparison()}
    </Layout>
  );
};

export default PoliciesPage;