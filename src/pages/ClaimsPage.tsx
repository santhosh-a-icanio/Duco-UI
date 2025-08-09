import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Upload,
  Eye,
  MessageSquare,
  Calendar,
  DollarSign
} from 'lucide-react';

const ClaimsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewClaimModal, setShowNewClaimModal] = useState(false);

  const claims = [
    {
      id: 1,
      claimNumber: 'CLM2024001234',
      policyName: 'Star Health Comprehensive',
      policyNumber: 'SH2024001234',
      claimAmount: '₹25,000',
      approvedAmount: '₹22,000',
      status: 'Approved',
      submittedDate: '2024-01-15',
      lastUpdated: '2024-01-20',
      description: 'Hospitalization for fever and infection',
      documents: ['Medical Bills', 'Discharge Summary', 'Prescription']
    },
    {
      id: 2,
      claimNumber: 'CLM2024005678',
      policyName: 'Bajaj Allianz Motor',
      policyNumber: 'BA2024005678',
      claimAmount: '₹45,000',
      approvedAmount: null,
      status: 'Under Review',
      submittedDate: '2024-01-25',
      lastUpdated: '2024-01-28',
      description: 'Vehicle damage due to accident',
      documents: ['FIR Copy', 'Vehicle Photos', 'Repair Estimate']
    },
    {
      id: 3,
      claimNumber: 'CLM2024009876',
      policyName: 'TATA AIG Travel Guard',
      policyNumber: 'TA2024009876',
      claimAmount: '₹8,000',
      approvedAmount: null,
      status: 'Rejected',
      submittedDate: '2024-01-10',
      lastUpdated: '2024-01-18',
      description: 'Flight cancellation compensation',
      documents: ['Flight Tickets', 'Cancellation Notice'],
      rejectionReason: 'Cancellation not covered under policy terms'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'Under Review': return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'Rejected': return <XCircle className="h-5 w-5 text-red-500" />;
      case 'Pending': return <AlertCircle className="h-5 w-5 text-blue-500" />;
      default: return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-green-100 text-green-800';
      case 'Under Review': return 'bg-yellow-100 text-yellow-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      case 'Pending': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredClaims = claims.filter(claim => {
    const matchesSearch = claim.claimNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.policyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'pending') return matchesSearch && (claim.status === 'Pending' || claim.status === 'Under Review');
    if (activeTab === 'approved') return matchesSearch && claim.status === 'Approved';
    if (activeTab === 'rejected') return matchesSearch && claim.status === 'Rejected';
    
    return matchesSearch;
  });

  const tabs = [
    { id: 'all', label: 'All Claims', count: claims.length },
    { id: 'pending', label: 'Pending', count: claims.filter(c => c.status === 'Pending' || c.status === 'Under Review').length },
    { id: 'approved', label: 'Approved', count: claims.filter(c => c.status === 'Approved').length },
    { id: 'rejected', label: 'Rejected', count: claims.filter(c => c.status === 'Rejected').length }
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Claims Management</h1>
              <p className="text-blue-100 text-lg">Track and manage your insurance claims</p>
            </div>
            <button 
              onClick={() => setShowNewClaimModal(true)}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              File New Claim
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Claims</p>
                <p className="text-2xl font-bold text-gray-900">{claims.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Approved</p>
                <p className="text-2xl font-bold text-green-600">{claims.filter(c => c.status === 'Approved').length}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Under Review</p>
                <p className="text-2xl font-bold text-yellow-600">{claims.filter(c => c.status === 'Under Review').length}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Claimed</p>
                <p className="text-2xl font-bold text-gray-900">₹78,000</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search claims..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              />
            </div>
            <button className="flex items-center px-6 py-3 bg-orange-400 text-white rounded-lg hover:bg-orange-500 transition-colors">
              <Filter className="h-5 w-5 mr-2" />
              Filters
            </button>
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

          {/* Claims List */}
          <div className="p-6">
            {filteredClaims.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No claims found</h3>
                <p className="text-gray-500">
                  {searchTerm ? 'Try adjusting your search terms' : 'You haven\'t filed any claims yet'}
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredClaims.map((claim) => (
                  <div key={claim.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(claim.status)}
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{claim.claimNumber}</h3>
                          <p className="text-gray-600 text-sm">{claim.policyName}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                        {claim.status}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-4">{claim.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Claim Amount</p>
                        <p className="font-medium text-gray-900">{claim.claimAmount}</p>
                      </div>
                      {claim.approvedAmount && (
                        <div>
                          <p className="text-sm text-gray-500">Approved Amount</p>
                          <p className="font-medium text-green-600">{claim.approvedAmount}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-gray-500">Submitted Date</p>
                        <p className="font-medium text-gray-900">{claim.submittedDate}</p>
                      </div>
                    </div>

                    {claim.rejectionReason && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                        <p className="text-sm text-red-800">
                          <strong>Rejection Reason:</strong> {claim.rejectionReason}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500">Documents:</span>
                        <div className="flex space-x-2">
                          {claim.documents.map((doc, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="flex items-center px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </button>
                        {claim.status === 'Under Review' && (
                          <button className="flex items-center px-3 py-2 text-sm text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                            <Upload className="h-4 w-4 mr-1" />
                            Upload Docs
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* New Claim Modal */}
        {showNewClaimModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">File New Claim</h2>
                <button 
                  onClick={() => setShowNewClaimModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Policy</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400">
                    <option>Star Health Comprehensive - SH2024001234</option>
                    <option>Bajaj Allianz Motor - BA2024005678</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Claim Amount</label>
                  <input 
                    type="text" 
                    placeholder="₹0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea 
                    rows={4}
                    placeholder="Describe the incident and reason for claim..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Upload Documents</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-600">Drag and drop files here, or click to browse</p>
                    <p className="text-sm text-gray-500 mt-2">Supported formats: PDF, JPG, PNG (Max 5MB each)</p>
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <button 
                    type="button"
                    onClick={() => setShowNewClaimModal(false)}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-6 py-3 bg-orange-400 text-white rounded-lg hover:bg-orange-500 transition-colors"
                  >
                    Submit Claim
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ClaimsPage;