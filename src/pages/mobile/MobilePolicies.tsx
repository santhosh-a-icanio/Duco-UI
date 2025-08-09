import React, { useState } from 'react';
import MobileLayout from '../../components/mobile/MobileLayout';
import { 
  Search, 
  Filter, 
  Shield, 
  Heart, 
  Car, 
  Plane, 
  AlertTriangle,
  Home,
  Calendar,
  DollarSign,
  Eye,
  Download,
  RefreshCw,
  Star,
  ChevronDown,
  X,
  Calculator,
  ArrowLeftRight
} from 'lucide-react';

const MobilePolicies: React.FC = () => {
  const [activeMainTab, setActiveMainTab] = useState('my-policies');
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedForComparison, setSelectedForComparison] = useState<number[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    policyType: '',
    healthType: '',
    ageBand: '',
    coverageAmount: ''
  });

  // My existing policies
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

  // Policy offerings for Browse tab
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
      benefits: ['Cashless Treatment', 'Pre & Post Hospitalization', 'Day Care Procedures'],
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
      benefits: ['Family Floater', 'Maternity Benefits', 'Critical Illness'],
      features: ['Worldwide Coverage', 'Telemedicine', 'Wellness Benefits'],
      ageBand: '36-50',
      coverageAmount: '₹10L'
    },
    {
      id: 3,
      name: 'ICICI Lombard Travel Care',
      type: 'Travel',
      subType: 'International',
      provider: 'ICICI Lombard',
      logo: '✈️',
      premium: '₹3,500',
      term: 'Per Trip',
      coverage: '₹5,00,000',
      rating: 4.4,
      benefits: ['Medical Emergency', 'Trip Cancellation', 'Baggage Loss'],
      features: ['24/7 Assistance', 'Adventure Sports', 'COVID Coverage'],
      ageBand: '18-65',
      coverageAmount: '₹5L'
    }
  ];

  const policyTypes = [
    { id: 'health', name: 'Health', icon: Heart },
    { id: 'travel', name: 'Travel', icon: Plane },
    { id: 'auto', name: 'Auto', icon: Car },
    { id: 'home', name: 'Home', icon: Home }
  ];

  const healthSubFilters = {
    healthType: ['Individual', 'Family', 'Senior Citizen'],
    ageBand: ['18-35', '36-50', '51-65', '60+'],
    coverageAmount: ['₹5L', '₹10L', '₹15L', '₹5L & Above']
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Expiring Soon': return 'bg-orange-100 text-orange-800';
      case 'Expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = [
    { id: 'all', label: 'All', count: myPolicies.length },
    { id: 'active', label: 'Active', count: myPolicies.filter(p => p.status === 'Active').length },
    { id: 'expiring', label: 'Expiring', count: myPolicies.filter(p => p.status === 'Expiring Soon').length }
  ];

  const filteredMyPolicies = myPolicies.filter(policy => {
    const matchesSearch = policy.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'active') return matchesSearch && policy.status === 'Active';
    if (activeTab === 'expiring') return matchesSearch && policy.status === 'Expiring Soon';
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
    
    return matchesSearch && matchesPolicyType && matchesHealthType && 
           matchesAgeBand && matchesCoverage;
  });

  const togglePolicyComparison = (policyId: number) => {
    setSelectedForComparison(prev => 
      prev.includes(policyId) 
        ? prev.filter(id => id !== policyId)
        : [...prev, policyId].slice(0, 2) // Max 2 policies for mobile comparison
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

  const clearFilters = () => {
    setSelectedFilters({
      policyType: '',
      healthType: '',
      ageBand: '',
      coverageAmount: ''
    });
  };

  const renderMyPolicies = () => (
    <>
      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          placeholder="Search policies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
        />
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <DollarSign className="h-6 w-6 text-green-600 mx-auto mb-2" />
          <p className="text-lg font-bold text-gray-900">₹26K</p>
          <p className="text-xs text-gray-500">Total Premium</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <Shield className="h-6 w-6 text-blue-600 mx-auto mb-2" />
          <p className="text-lg font-bold text-gray-900">₹15L</p>
          <p className="text-xs text-gray-500">Total Coverage</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <Calendar className="h-6 w-6 text-orange-600 mx-auto mb-2" />
          <p className="text-lg font-bold text-gray-900">Oct 20</p>
          <p className="text-xs text-gray-500">Next Renewal</p>
        </div>
      </div>

      {/* Policies List */}
      <div className="space-y-4">
        {filteredMyPolicies.map((policy) => {
          const Icon = policy.icon;
          return (
            <div key={policy.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`${policy.bgColor} p-2 rounded-lg`}>
                      <Icon className={`h-5 w-5 ${policy.color}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">{policy.name}</h3>
                      <p className="text-gray-600 text-xs">{policy.provider}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                    {policy.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs">Policy Number</p>
                    <p className="font-medium text-gray-900">{policy.policyNumber}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Coverage</p>
                    <p className="font-medium text-green-600">{policy.coverage}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Premium</p>
                    <p className="font-medium text-gray-900">{policy.premium}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Expires</p>
                    <p className="font-medium text-gray-900">{policy.endDate}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex space-x-3">
                    <button className="flex items-center text-blue-600 text-sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </button>
                    <button className="flex items-center text-gray-600 text-sm">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </button>
                  </div>
                  {policy.status === 'Active' && (
                    <button className="flex items-center bg-orange-400 text-white text-sm px-3 py-1 rounded-lg">
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Renew
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  const renderBrowsePolicies = () => (
    <>
      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          placeholder="Search policy offerings..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
        />
      </div>

      {/* Filter Button */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="w-full flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg mb-4"
      >
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <span className="font-medium text-gray-700">Filters</span>
        </div>
        <ChevronDown className={`h-5 w-5 text-gray-400 transform transition-transform ${showFilters ? 'rotate-180' : ''}`} />
      </button>

      {/* Filter Options */}
      {showFilters && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4 space-y-4">
          {/* Policy Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Policy Type</label>
            <div className="grid grid-cols-2 gap-2">
              {policyTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => handleFilterChange('policyType', type.id)}
                    className={`flex items-center space-x-2 p-2 rounded-lg border transition-colors ${
                      selectedFilters.policyType === type.id
                        ? 'border-orange-400 bg-orange-50 text-orange-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{type.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Health Sub-filters */}
          {selectedFilters.policyType === 'health' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Health Type</label>
                <div className="space-y-1">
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

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age Band</label>
                <div className="grid grid-cols-2 gap-2">
                  {healthSubFilters.ageBand.map((age) => (
                    <button
                      key={age}
                      onClick={() => handleFilterChange('ageBand', age)}
                      className={`p-2 rounded text-sm transition-colors ${
                        selectedFilters.ageBand === age
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      {age}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Coverage Amount</label>
                <div className="grid grid-cols-2 gap-2">
                  {healthSubFilters.coverageAmount.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => handleFilterChange('coverageAmount', amount)}
                      className={`p-2 rounded text-sm transition-colors ${
                        selectedFilters.coverageAmount === amount
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <button
            onClick={clearFilters}
            className="w-full py-2 px-4 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Policy Cards */}
      <div className="space-y-4">
        {filteredPolicyOfferings.map((policy) => (
          <div key={policy.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{policy.logo}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{policy.name}</h3>
                    <p className="text-gray-600 text-xs">{policy.provider}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 ml-1">{policy.rating}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-3">
                <div>
                  <p className="text-xl font-bold text-green-600">{policy.premium}</p>
                  <p className="text-xs text-gray-500">{policy.term}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{policy.coverage}</p>
                  <p className="text-xs text-gray-500">coverage</p>
                </div>
              </div>

              <div className="mb-3">
                <h4 className="font-medium text-gray-900 mb-2 text-sm">Key Benefits</h4>
                <div className="space-y-1">
                  {policy.benefits.slice(0, 2).map((benefit, index) => (
                    <div key={index} className="flex items-center text-xs text-gray-600">
                      <Shield className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <div className="flex flex-wrap gap-1">
                  {policy.features.slice(0, 2).map((feature, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-white border border-orange-400 text-orange-600 py-2 px-4 rounded-lg hover:bg-orange-50 transition-colors font-medium text-sm">
                  View Quote
                </button>
                <button className="flex-1 bg-orange-400 text-white py-2 px-4 rounded-lg hover:bg-orange-500 transition-colors font-medium text-sm">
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
    </>
  );
  const renderComparison = () => {
    const comparisonPolicies = getComparisonPolicies();
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Compare Policies</h2>
              <button 
                onClick={() => setShowComparison(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>
          
          <div className="p-4">
            <div className="space-y-6">
              {comparisonPolicies.map((policy, index) => (
                <div key={policy.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{policy.logo}</div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{policy.name}</h3>
                        <p className="text-gray-600 text-xs">{policy.provider}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">{policy.premium}</div>
                      <div className="text-xs text-gray-500">{policy.term}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                    <div>
                      <p className="text-gray-500 text-xs">Coverage</p>
                      <p className="font-medium text-gray-900">{policy.coverage}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Rating</p>
                      <div className="flex items-center">
                        <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                        <span className="font-medium">{policy.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <h4 className="font-medium text-gray-900 mb-2 text-sm">Key Benefits</h4>
                    <div className="space-y-1">
                      {policy.benefits.slice(0, 3).map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center text-xs text-gray-600">
                          <Shield className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full bg-orange-400 text-white py-2 rounded-lg hover:bg-orange-500 transition-colors font-medium text-sm">
                    Buy Now
                  </button>
                </div>
              ))}
            </div>
            
            {/* Premium Difference Analysis */}
            {comparisonPolicies.length === 2 && (
              <div className="mt-4 bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Premium Difference</h3>
                <div className="text-xs text-gray-700">
                  <p>
                    <strong>{comparisonPolicies[0].name}</strong> is{' '}
                    {parseInt(comparisonPolicies[0].premium.replace(/[₹,]/g, '')) > parseInt(comparisonPolicies[1].premium.replace(/[₹,]/g, '')) ? 'more expensive' : 'cheaper'} by{' '}
                    <strong>₹{Math.abs(parseInt(comparisonPolicies[0].premium.replace(/[₹,]/g, '')) - parseInt(comparisonPolicies[1].premium.replace(/[₹,]/g, ''))).toLocaleString()}</strong>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <MobileLayout>
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
          <h1 className="text-2xl font-bold mb-2">Insurance Policies</h1>
          <p className="text-blue-100">Manage policies and discover new offerings</p>
        </div>

        {/* Main Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveMainTab('my-policies')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeMainTab === 'my-policies'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            My Policies
          </button>
          <button
            onClick={() => setActiveMainTab('browse-policies')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeMainTab === 'browse-policies'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            Browse Policies
          </button>
        </div>

        {/* Content */}
        {activeMainTab === 'my-policies' ? renderMyPolicies() : renderBrowsePolicies()}
      </div>

      {/* Comparison Bar */}
      {selectedForComparison.length > 0 && (
        <div className="fixed bottom-20 left-4 right-4 bg-white border border-gray-200 rounded-lg p-4 shadow-lg z-40">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-medium text-gray-900 text-sm">
                {selectedForComparison.length} selected
              </span>
              <button
                onClick={clearComparison}
                className="text-red-600 hover:text-red-700 text-xs ml-2"
              >
                Clear
              </button>
            </div>
            {selectedForComparison.length >= 2 && (
              <button
                onClick={() => setShowComparison(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm flex items-center"
              >
                <Calculator className="h-4 w-4 mr-1" />
                Compare
              </button>
            )}
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {showComparison && renderComparison()}
    </MobileLayout>
  );
};

export default MobilePolicies;