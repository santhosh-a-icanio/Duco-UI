import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../contexts/AuthContext';
import { 
  Calculator, 
  Search, 
  Filter, 
  Star, 
  Shield, 
  Heart, 
  Car, 
  Plane, 
  Home,
  Save,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Upload,
  CreditCard,
  Smartphone,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  FileText,
  X,
  Plus
} from 'lucide-react';

interface QuoteParams {
  age: string;
  policyType: string;
  coverageAmount: string;
  term: string;
  city: string;
  gender: string;
}

interface PolicyQuote {
  id: number;
  name: string;
  provider: string;
  logo: string;
  premium: number;
  originalPremium?: number;
  discount?: number;
  coverage: string;
  term: string;
  rating: number;
  benefits: string[];
  features: string[];
  type: string;
}

interface SavedQuote {
  id: string;
  params: QuoteParams;
  timestamp: Date;
  policies: PolicyQuote[];
}

const QuotesPage: React.FC = () => {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState<'input' | 'results' | 'proposal' | 'payment' | 'success'>('input');
  const [proposalStep, setProposalStep] = useState(1);
  const [quoteParams, setQuoteParams] = useState<QuoteParams>({
    age: '',
    policyType: '',
    coverageAmount: '',
    term: '',
    city: '',
    gender: '',
  });
  
  const [filters, setFilters] = useState({
    premiumRange: { min: '', max: '' },
    insurers: [] as string[],
    minRating: ''
  });
  
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyQuote | null>(null);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>([]);
  const [showSavedQuotes, setShowSavedQuotes] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Personal Details Form
  const [personalDetails, setPersonalDetails] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    dob: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });
  
  // Documents
  const [documents, setDocuments] = useState({
    pan: null as File | null,
    aadhar: null as File | null,
    medical: null as File | null
  });
  
  // Payment Details
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  // Sample policy quotes based on parameters
  const generatePolicyQuotes = (params: QuoteParams): PolicyQuote[] => {
    const baseQuotes: PolicyQuote[] = [
      {
        id: 1,
        name: 'Star Health Red Carpet',
        provider: 'Star Health',
        logo: '🏥',
        premium: 15000,
        originalPremium: 18000,
        discount: 17,
        coverage: '₹5,00,000',
        term: '1 Year',
        rating: 4.5,
        benefits: ['Cashless Treatment', 'Pre & Post Hospitalization', 'Day Care Procedures', 'Ambulance Cover'],
        features: ['No Room Rent Limit', 'Maternity Cover', 'Mental Health'],
        type: 'health'
      },
      {
        id: 2,
        name: 'HDFC ERGO Health Suraksha',
        provider: 'HDFC ERGO',
        logo: '🛡️',
        premium: 12500,
        coverage: '₹3,00,000',
        term: '1 Year',
        rating: 4.3,
        benefits: ['Family Floater', 'Maternity Benefits', 'Critical Illness', 'Health Check-ups'],
        features: ['Worldwide Coverage', 'Telemedicine', 'Wellness Benefits'],
        type: 'health'
      },
      {
        id: 3,
        name: 'Bajaj Allianz Health Guard',
        provider: 'Bajaj Allianz',
        logo: '🏥',
        premium: 18000,
        originalPremium: 20000,
        discount: 10,
        coverage: '₹10,00,000',
        term: '1 Year',
        rating: 4.7,
        benefits: ['Global Coverage', 'Critical Illness', 'Health Check-ups', 'Telemedicine'],
        features: ['No Waiting Period', 'Pre-existing Diseases', 'AYUSH Treatment'],
        type: 'health'
      }
    ];

    // Filter based on policy type
    return baseQuotes.filter(quote => {
      if (params.policyType === 'health') return quote.type === 'health';
      return true;
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!quoteParams.age) newErrors.age = 'Age is required';
    if (!quoteParams.policyType) newErrors.policyType = 'Policy type is required';
    if (!quoteParams.coverageAmount) newErrors.coverageAmount = 'Coverage amount is required';
    if (!quoteParams.term) newErrors.term = 'Term is required';
    if (!quoteParams.city) newErrors.city = 'City is required';
    if (!quoteParams.gender) newErrors.gender = 'Gender is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGetQuotes = () => {
    if (validateForm()) {
      setCurrentStep('results');
    }
  };

  const handleSaveQuote = () => {
    const newQuote: SavedQuote = {
      id: Date.now().toString(),
      params: quoteParams,
      timestamp: new Date(),
      policies: generatePolicyQuotes(quoteParams)
    };
    setSavedQuotes([...savedQuotes, newQuote]);
    alert('Quote saved successfully!');
  };

  const handleProceedToProposal = (policy: PolicyQuote) => {
    setSelectedPolicy(policy);
    setCurrentStep('proposal');
    setProposalStep(1);
  };

  const handleNextProposalStep = () => {
    if (proposalStep < 3) {
      setProposalStep(proposalStep + 1);
    } else {
      setCurrentStep('payment');
    }
  };

  const handlePreviousProposalStep = () => {
    if (proposalStep > 1) {
      setProposalStep(proposalStep - 1);
    }
  };

  const handlePayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      setCurrentStep('success');
    }, 2000);
  };

  const handleFileUpload = (docType: keyof typeof documents, file: File) => {
    setDocuments({ ...documents, [docType]: file });
  };

  const filteredPolicies = generatePolicyQuotes(quoteParams).filter(policy => {
    const { premiumRange, insurers, minRating } = filters;
    
    if (premiumRange.min && policy.premium < parseInt(premiumRange.min)) return false;
    if (premiumRange.max && policy.premium > parseInt(premiumRange.max)) return false;
    if (insurers.length > 0 && !insurers.includes(policy.provider)) return false;
    if (minRating && policy.rating < parseFloat(minRating)) return false;
    
    return true;
  });

  const renderInputForm = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <Calculator className="mx-auto h-16 w-16 text-blue-600 mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Get Insurance Quotes</h2>
          <p className="text-gray-600">Enter your details to find the best insurance policies for you</p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
              <input
                type="number"
                value={quoteParams.age}
                onChange={(e) => setQuoteParams({ ...quoteParams, age: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.age ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter your age"
              />
              {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Policy Type *</label>
              <select
                value={quoteParams.policyType}
                onChange={(e) => setQuoteParams({ ...quoteParams, policyType: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.policyType ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select policy type</option>
                <option value="health">Health Insurance</option>
                <option value="motor">Motor Insurance</option>
                <option value="travel">Travel Insurance</option>
                <option value="home">Home Insurance</option>
              </select>
              {errors.policyType && <p className="text-red-500 text-sm mt-1">{errors.policyType}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Coverage Amount *</label>
              <select
                value={quoteParams.coverageAmount}
                onChange={(e) => setQuoteParams({ ...quoteParams, coverageAmount: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.coverageAmount ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select coverage</option>
                <option value="300000">₹3,00,000</option>
                <option value="500000">₹5,00,000</option>
                <option value="1000000">₹10,00,000</option>
                <option value="1500000">₹15,00,000</option>
                <option value="2000000">₹20,00,000</option>
              </select>
              {errors.coverageAmount && <p className="text-red-500 text-sm mt-1">{errors.coverageAmount}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Term *</label>
              <select
                value={quoteParams.term}
                onChange={(e) => setQuoteParams({ ...quoteParams, term: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.term ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select term</option>
                <option value="1">1 Year</option>
                <option value="2">2 Years</option>
                <option value="3">3 Years</option>
                <option value="5">5 Years</option>
              </select>
              {errors.term && <p className="text-red-500 text-sm mt-1">{errors.term}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
              <input
                type="text"
                value={quoteParams.city}
                onChange={(e) => setQuoteParams({ ...quoteParams, city: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter your city"
              />
              {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
              <select
                value={quoteParams.gender}
                onChange={(e) => setQuoteParams({ ...quoteParams, gender: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.gender ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
            </div>
          </div>

          <div className="flex justify-center pt-6">
            <button
              type="button"
              onClick={handleGetQuotes}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
            >
              <Calculator className="h-5 w-5 mr-2" />
              Get Quotes
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="flex gap-6">
      {/* Filter Sidebar */}
      <div className="w-80">
        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            <button
              onClick={() => setShowSavedQuotes(!showSavedQuotes)}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              Saved Quotes ({savedQuotes.length})
            </button>
          </div>

          {/* Premium Range */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Premium Range</h4>
            <div className="flex space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.premiumRange.min}
                onChange={(e) => setFilters({
                  ...filters,
                  premiumRange: { ...filters.premiumRange, min: e.target.value }
                })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.premiumRange.max}
                onChange={(e) => setFilters({
                  ...filters,
                  premiumRange: { ...filters.premiumRange, max: e.target.value }
                })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          {/* Insurers */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Insurers</h4>
            <div className="space-y-2">
              {['Star Health', 'HDFC ERGO', 'Bajaj Allianz', 'ICICI Lombard'].map((insurer) => (
                <label key={insurer} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.insurers.includes(insurer)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({
                          ...filters,
                          insurers: [...filters.insurers, insurer]
                        });
                      } else {
                        setFilters({
                          ...filters,
                          insurers: filters.insurers.filter(i => i !== insurer)
                        });
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{insurer}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Minimum Rating</h4>
            <select
              value={filters.minRating}
              onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option value="">Any Rating</option>
              <option value="4.5">4.5+ Stars</option>
              <option value="4.0">4.0+ Stars</option>
              <option value="3.5">3.5+ Stars</option>
            </select>
          </div>

          <button
            onClick={() => setFilters({ premiumRange: { min: '', max: '' }, insurers: [], minRating: '' })}
            className="w-full py-2 px-4 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="flex-1">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              {filteredPolicies.length} Policies Found
            </h2>
            <div className="flex space-x-4">
              <button
                onClick={handleSaveQuote}
                className="flex items-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Quote
              </button>
              <button
                onClick={() => setCurrentStep('input')}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Modify Search
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {filteredPolicies.map((policy) => (
            <div key={policy.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">{policy.logo}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{policy.name}</h3>
                    <p className="text-gray-600">{policy.provider}</p>
                    <div className="flex items-center mt-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{policy.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    {policy.originalPremium && (
                      <span className="text-gray-500 line-through">₹{policy.originalPremium.toLocaleString()}</span>
                    )}
                    <span className="text-2xl font-bold text-green-600">₹{policy.premium.toLocaleString()}</span>
                  </div>
                  {policy.discount && (
                    <span className="text-sm text-green-600">{policy.discount}% off</span>
                  )}
                  <p className="text-sm text-gray-500">{policy.term}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Key Benefits</h4>
                  <div className="space-y-1">
                    {policy.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <Shield className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {policy.features.map((feature, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <p className="text-sm text-gray-500">Coverage: <strong>{policy.coverage}</strong></p>
                </div>
                <div className="flex space-x-3">
                  <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                    View Details
                  </button>
                  <button
                    onClick={() => handleProceedToProposal(policy)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    Proceed to Proposal
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProposal = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Progress Indicator */}
        <div className="bg-gray-50 px-8 py-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Complete Your Proposal</h2>
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= proposalStep ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-12 h-1 mx-2 ${
                      step < proposalStep ? 'bg-blue-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <p className="text-gray-600">
              Step {proposalStep}: {
                proposalStep === 1 ? 'Personal Details' :
                proposalStep === 2 ? 'Documents Upload' :
                'Review & Confirm'
              }
            </p>
          </div>
        </div>

        <div className="p-8">
          {proposalStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={personalDetails.name}
                    onChange={(e) => setPersonalDetails({ ...personalDetails, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    value={personalDetails.email}
                    onChange={(e) => setPersonalDetails({ ...personalDetails, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    value={personalDetails.phone}
                    onChange={(e) => setPersonalDetails({ ...personalDetails, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    value={personalDetails.dob}
                    onChange={(e) => setPersonalDetails({ ...personalDetails, dob: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                  <textarea
                    value={personalDetails.address}
                    onChange={(e) => setPersonalDetails({ ...personalDetails, address: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                  <input
                    type="text"
                    value={personalDetails.city}
                    onChange={(e) => setPersonalDetails({ ...personalDetails, city: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">PIN Code *</label>
                  <input
                    type="text"
                    value={personalDetails.pincode}
                    onChange={(e) => setPersonalDetails({ ...personalDetails, pincode: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {proposalStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Upload Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { key: 'pan', label: 'PAN Card', required: true },
                  { key: 'aadhar', label: 'Aadhar Card', required: true },
                  { key: 'medical', label: 'Medical Reports', required: false }
                ].map((doc) => (
                  <div key={doc.key} className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                    <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">
                      {doc.label}
                      {doc.required && <span className="text-red-500 ml-1">*</span>}
                    </h4>
                    {documents[doc.key as keyof typeof documents] ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <CheckCircle className="h-5 w-5 text-green-600 mx-auto mb-2" />
                        <p className="text-sm text-green-800 font-medium">
                          {documents[doc.key as keyof typeof documents]?.name}
                        </p>
                      </div>
                    ) : (
                      <label className="cursor-pointer">
                        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors inline-flex items-center">
                          <Upload className="h-4 w-4 mr-2" />
                          Choose File
                        </div>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleFileUpload(doc.key as keyof typeof documents, file);
                          }}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {proposalStep === 3 && selectedPolicy && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Review & Confirm</h3>
              
              {/* Policy Summary */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Selected Policy</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{selectedPolicy.logo}</div>
                    <div>
                      <h5 className="font-semibold text-gray-900">{selectedPolicy.name}</h5>
                      <p className="text-gray-600">{selectedPolicy.provider}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">₹{selectedPolicy.premium.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">{selectedPolicy.term}</p>
                  </div>
                </div>
              </div>

              {/* Personal Details Summary */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Personal Details</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><strong>Name:</strong> {personalDetails.name}</div>
                  <div><strong>Email:</strong> {personalDetails.email}</div>
                  <div><strong>Phone:</strong> {personalDetails.phone}</div>
                  <div><strong>DOB:</strong> {personalDetails.dob}</div>
                </div>
              </div>

              {/* Documents Summary */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Uploaded Documents</h4>
                <div className="space-y-2">
                  {Object.entries(documents).map(([key, file]) => (
                    file && (
                      <div key={key} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                        <span className="capitalize">{key} Card: {file.name}</span>
                      </div>
                    )
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8 border-t border-gray-200">
            <button
              onClick={proposalStep === 1 ? () => setCurrentStep('results') : handlePreviousProposalStep}
              className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {proposalStep === 1 ? 'Back to Results' : 'Previous'}
            </button>
            <button
              onClick={handleNextProposalStep}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {proposalStep === 3 ? 'Proceed to Payment' : 'Next'}
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPayment = () => (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Details</h2>
        
        {/* Payment Summary */}
        {selectedPolicy && (
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Payment Summary</h3>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Premium Amount</span>
              <span className="text-xl font-bold text-gray-900">₹{selectedPolicy.premium.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-gray-600">GST (18%)</span>
              <span className="text-gray-900">₹{Math.round(selectedPolicy.premium * 0.18).toLocaleString()}</span>
            </div>
            <div className="border-t border-gray-200 mt-4 pt-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-900">Total Amount</span>
                <span className="text-2xl font-bold text-green-600">
                  ₹{Math.round(selectedPolicy.premium * 1.18).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Payment Methods */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Payment Method</h3>
          <div className="space-y-3">
            {[
              { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
              { id: 'netbanking', label: 'Net Banking', icon: Building2 },
              { id: 'upi', label: 'UPI', icon: Smartphone }
            ].map((method) => {
              const Icon = method.icon;
              return (
                <label key={method.id} className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <Icon className="h-5 w-5 text-gray-600 mx-3" />
                  <span className="font-medium text-gray-900">{method.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Card Details Form */}
        {paymentMethod === 'card' && (
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
              <input
                type="text"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                <input
                  type="text"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                  placeholder="MM/YY"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                <input
                  type="text"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                  placeholder="123"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
              <input
                type="text"
                value={cardDetails.name}
                onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        )}

        {/* Payment Button */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentStep('proposal')}
            className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Proposal
          </button>
          <button
            onClick={handlePayment}
            className="flex items-center px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <CreditCard className="h-5 w-5 mr-2" />
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="max-w-2xl mx-auto text-center">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="mb-6">
          <CheckCircle className="mx-auto h-16 w-16 text-green-600 mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Policy Activated Successfully!</h2>
          <p className="text-gray-600">Your insurance policy has been activated and added to your dashboard.</p>
        </div>

        {selectedPolicy && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Policy Details</h3>
            <div className="space-y-2 text-sm">
              <div><strong>Policy Number:</strong> POL{Date.now()}</div>
              <div><strong>Policy Name:</strong> {selectedPolicy.name}</div>
              <div><strong>Provider:</strong> {selectedPolicy.provider}</div>
              <div><strong>Premium:</strong> ₹{selectedPolicy.premium.toLocaleString()}</div>
              <div><strong>Coverage:</strong> {selectedPolicy.coverage}</div>
              <div><strong>Term:</strong> {selectedPolicy.term}</div>
            </div>
          </div>
        )}

        <div className="flex justify-center space-x-4">
          <button
            onClick={() => {
              setCurrentStep('input');
              setQuoteParams({
                age: '',
                policyType: '',
                coverageAmount: '',
                term: '',
                city: '',
                gender: '',
              });
              setSelectedPolicy(null);
            }}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get Another Quote
          </button>
          <button
            onClick={() => window.location.href = '/policies'}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            View My Policies
          </button>
        </div>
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
              <h1 className="text-3xl font-bold mb-2">Quotes & Calculator</h1>
              <p className="text-blue-100 text-lg">Get personalized insurance quotes in minutes</p>
            </div>
            <Calculator className="h-16 w-16 text-white opacity-80" />
          </div>
        </div>

        {/* Content based on current step */}
        {currentStep === 'input' && renderInputForm()}
        {currentStep === 'results' && renderResults()}
        {currentStep === 'proposal' && renderProposal()}
        {currentStep === 'payment' && renderPayment()}
        {currentStep === 'success' && renderSuccess()}

        {/* Saved Quotes Modal */}
        {showSavedQuotes && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Saved Quotes</h2>
                <button 
                  onClick={() => setShowSavedQuotes(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {savedQuotes.length === 0 ? (
                <div className="text-center py-12">
                  <Save className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No saved quotes</h3>
                  <p className="text-gray-500">Save quotes to access them later</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedQuotes.map((quote) => (
                    <div key={quote.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">
                          {quote.params.policyType} Insurance Quote
                        </h3>
                        <span className="text-sm text-gray-500">
                          {quote.timestamp.toLocaleDateString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                        <div>Age: {quote.params.age}</div>
                        <div>Coverage: ₹{parseInt(quote.params.coverageAmount).toLocaleString()}</div>
                        <div>Term: {quote.params.term} Year(s)</div>
                        <div>City: {quote.params.city}</div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          {quote.policies.length} policies found
                        </span>
                        <button
                          onClick={() => {
                            setQuoteParams(quote.params);
                            setCurrentStep('results');
                            setShowSavedQuotes(false);
                          }}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                          View Quote
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default QuotesPage;