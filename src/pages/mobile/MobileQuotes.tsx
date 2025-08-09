import React, { useState } from 'react';
import MobileLayout from '../../components/mobile/MobileLayout';
import { 
  Calculator, 
  Search, 
  Filter, 
  Star, 
  Shield, 
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Upload,
  CreditCard,
  Smartphone,
  Building2,
  Save,
  X,
  ChevronDown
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

const MobileQuotes: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'input' | 'results' | 'proposal' | 'payment' | 'success'>('input');
  const [proposalStep, setProposalStep] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [quoteParams, setQuoteParams] = useState<QuoteParams>({
    age: '',
    policyType: '',
    coverageAmount: '',
    term: '',
    city: '',
    gender: '',
  });
  
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyQuote | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Personal Details Form
  const [personalDetails, setPersonalDetails] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    city: '',
    pincode: ''
  });

  // Sample policy quotes
  const generatePolicyQuotes = (params: QuoteParams): PolicyQuote[] => {
    return [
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
        benefits: ['Cashless Treatment', 'Pre & Post Hospitalization', 'Day Care Procedures'],
        features: ['No Room Rent Limit', 'Maternity Cover'],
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
        benefits: ['Family Floater', 'Maternity Benefits', 'Critical Illness'],
        features: ['Worldwide Coverage', 'Telemedicine'],
        type: 'health'
      }
    ];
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

  const handlePayment = () => {
    setTimeout(() => {
      setCurrentStep('success');
    }, 2000);
  };

  const renderInputForm = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="text-center mb-6">
          <Calculator className="mx-auto h-12 w-12 text-blue-600 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Get Insurance Quotes</h2>
          <p className="text-gray-600">Enter your details to find the best policies</p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
              <input
                type="number"
                value={quoteParams.age}
                onChange={(e) => setQuoteParams({ ...quoteParams, age: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.age ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter age"
              />
              {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Policy Type *</label>
              <select
                value={quoteParams.policyType}
                onChange={(e) => setQuoteParams({ ...quoteParams, policyType: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.policyType ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select type</option>
                <option value="health">Health</option>
                <option value="motor">Motor</option>
                <option value="travel">Travel</option>
              </select>
              {errors.policyType && <p className="text-red-500 text-xs mt-1">{errors.policyType}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Coverage Amount *</label>
            <select
              value={quoteParams.coverageAmount}
              onChange={(e) => setQuoteParams({ ...quoteParams, coverageAmount: e.target.value })}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.coverageAmount ? 'border-red-500' : 'border-gray-300'}`}
            >
              <option value="">Select coverage</option>
              <option value="300000">₹3,00,000</option>
              <option value="500000">₹5,00,000</option>
              <option value="1000000">₹10,00,000</option>
            </select>
            {errors.coverageAmount && <p className="text-red-500 text-xs mt-1">{errors.coverageAmount}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Term *</label>
              <select
                value={quoteParams.term}
                onChange={(e) => setQuoteParams({ ...quoteParams, term: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.term ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select term</option>
                <option value="1">1 Year</option>
                <option value="2">2 Years</option>
                <option value="3">3 Years</option>
              </select>
              {errors.term && <p className="text-red-500 text-xs mt-1">{errors.term}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
              <select
                value={quoteParams.gender}
                onChange={(e) => setQuoteParams({ ...quoteParams, gender: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.gender ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
            <input
              type="text"
              value={quoteParams.city}
              onChange={(e) => setQuoteParams({ ...quoteParams, city: e.target.value })}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Enter your city"
            />
            {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
          </div>


          <button
            onClick={handleGetQuotes}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
          >
            <Calculator className="h-5 w-5 mr-2" />
            Get Quotes
          </button>
        </div>
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">
            {generatePolicyQuotes(quoteParams).length} Policies Found
          </h2>
          <button
            onClick={() => setCurrentStep('input')}
            className="flex items-center px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Modify
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {generatePolicyQuotes(quoteParams).map((policy) => (
          <div key={policy.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{policy.logo}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{policy.name}</h3>
                    <p className="text-gray-600 text-xs">{policy.provider}</p>
                    <div className="flex items-center mt-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-gray-600 ml-1">{policy.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    {policy.originalPremium && (
                      <span className="text-gray-500 line-through text-xs">₹{policy.originalPremium.toLocaleString()}</span>
                    )}
                    <span className="text-lg font-bold text-green-600">₹{policy.premium.toLocaleString()}</span>
                  </div>
                  {policy.discount && (
                    <span className="text-xs text-green-600">{policy.discount}% off</span>
                  )}
                  <p className="text-xs text-gray-500">{policy.term}</p>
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

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500">Coverage: <strong>{policy.coverage}</strong></p>
                </div>
                <button
                  onClick={() => handleProceedToProposal(policy)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center"
                >
                  Proceed
                  <ArrowRight className="h-3 w-3 ml-1" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProposal = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Complete Proposal</h2>
          <div className="flex items-center space-x-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                step <= proposalStep ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                {step}
              </div>
            ))}
          </div>
        </div>
        <p className="text-gray-600 text-sm">
          Step {proposalStep}: {
            proposalStep === 1 ? 'Personal Details' :
            proposalStep === 2 ? 'Documents Upload' :
            'Review & Confirm'
          }
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4">
        {proposalStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Personal Details</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={personalDetails.name}
                  onChange={(e) => setPersonalDetails({ ...personalDetails, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  value={personalDetails.email}
                  onChange={(e) => setPersonalDetails({ ...personalDetails, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <input
                  type="tel"
                  value={personalDetails.phone}
                  onChange={(e) => setPersonalDetails({ ...personalDetails, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                <input
                  type="date"
                  value={personalDetails.dob}
                  onChange={(e) => setPersonalDetails({ ...personalDetails, dob: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                <textarea
                  value={personalDetails.address}
                  onChange={(e) => setPersonalDetails({ ...personalDetails, address: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {proposalStep === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Upload Documents</h3>
            <div className="space-y-4">
              {[
                { key: 'pan', label: 'PAN Card', required: true },
                { key: 'aadhar', label: 'Aadhar Card', required: true },
                { key: 'medical', label: 'Medical Reports', required: false }
              ].map((doc) => (
                <div key={doc.key} className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                  <h4 className="font-medium text-gray-900 mb-1">
                    {doc.label}
                    {doc.required && <span className="text-red-500 ml-1">*</span>}
                  </h4>
                  <label className="cursor-pointer">
                    <div className="bg-blue-50 text-blue-600 px-3 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors inline-flex items-center text-sm">
                      <Upload className="h-4 w-4 mr-1" />
                      Choose File
                    </div>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {proposalStep === 3 && selectedPolicy && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Review & Confirm</h3>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Selected Policy</h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{selectedPolicy.logo}</div>
                  <div>
                    <h5 className="font-semibold text-gray-900 text-sm">{selectedPolicy.name}</h5>
                    <p className="text-gray-600 text-xs">{selectedPolicy.provider}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">₹{selectedPolicy.premium.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">{selectedPolicy.term}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Personal Details</h4>
              <div className="space-y-1 text-sm">
                <div><strong>Name:</strong> {personalDetails.name}</div>
                <div><strong>Email:</strong> {personalDetails.email}</div>
                <div><strong>Phone:</strong> {personalDetails.phone}</div>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-4 border-t border-gray-200">
          <button
            onClick={proposalStep === 1 ? () => setCurrentStep('results') : () => setProposalStep(proposalStep - 1)}
            className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            {proposalStep === 1 ? 'Back' : 'Previous'}
          </button>
          <button
            onClick={handleNextProposalStep}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {proposalStep === 3 ? 'Proceed to Payment' : 'Next'}
            <ArrowRight className="h-4 w-4 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderPayment = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm p-4">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Details</h2>
        
        {selectedPolicy && (
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-2">Payment Summary</h3>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Premium Amount</span>
              <span className="text-lg font-bold text-gray-900">₹{selectedPolicy.premium.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-gray-600 text-sm">GST (18%)</span>
              <span className="text-gray-900 text-sm">₹{Math.round(selectedPolicy.premium * 0.18).toLocaleString()}</span>
            </div>
            <div className="border-t border-gray-200 mt-2 pt-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-900">Total Amount</span>
                <span className="text-xl font-bold text-green-600">
                  ₹{Math.round(selectedPolicy.premium * 1.18).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Payment Method</h3>
          {[
            { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
            { id: 'netbanking', label: 'Net Banking', icon: Building2 },
            { id: 'upi', label: 'UPI', icon: Smartphone }
          ].map((method) => {
            const Icon = method.icon;
            return (
              <label key={method.id} className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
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

        <div className="flex justify-between pt-4 border-t border-gray-200">
          <button
            onClick={() => setCurrentStep('proposal')}
            className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </button>
          <button
            onClick={handlePayment}
            className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <CreditCard className="h-4 w-4 mr-1" />
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm p-6 text-center">
        <CheckCircle className="mx-auto h-16 w-16 text-green-600 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Policy Activated!</h2>
        <p className="text-gray-600 mb-6">Your insurance policy has been activated successfully.</p>

        {selectedPolicy && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Policy Details</h3>
            <div className="space-y-1 text-sm">
              <div><strong>Policy Number:</strong> POL{Date.now()}</div>
              <div><strong>Policy Name:</strong> {selectedPolicy.name}</div>
              <div><strong>Provider:</strong> {selectedPolicy.provider}</div>
              <div><strong>Premium:</strong> ₹{selectedPolicy.premium.toLocaleString()}</div>
            </div>
          </div>
        )}

        <div className="space-y-3">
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
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get Another Quote
          </button>
          <button
            onClick={() => window.location.href = '/policies'}
            className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            View My Policies
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <MobileLayout>
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">Quotes & Calculator</h1>
              <p className="text-blue-100">Get personalized insurance quotes</p>
            </div>
            <Calculator className="h-12 w-12 text-white opacity-80" />
          </div>
        </div>

        {/* Content based on current step */}
        {currentStep === 'input' && renderInputForm()}
        {currentStep === 'results' && renderResults()}
        {currentStep === 'proposal' && renderProposal()}
        {currentStep === 'payment' && renderPayment()}
        {currentStep === 'success' && renderSuccess()}
      </div>
    </MobileLayout>
  );
};

export default MobileQuotes;