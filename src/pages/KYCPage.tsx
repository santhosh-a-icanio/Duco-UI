import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/layout/Layout';
import { Upload, CheckCircle, AlertCircle, FileText, Camera, X } from 'lucide-react';

const KYCPage: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [documents, setDocuments] = useState({
    aadhaar: null as File | null,
    pan: null as File | null,
    photo: null as File | null,
    address: null as File | null
  });
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (docType: keyof typeof documents, file: File) => {
    setDocuments({ ...documents, [docType]: file });
  };

  const removeDocument = (docType: keyof typeof documents) => {
    setDocuments({ ...documents, [docType]: null });
  };

  const handleSubmit = async () => {
    setUploading(true);
    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await updateProfile({ kycStatus: 'verified' });
      alert('KYC documents submitted successfully! Verification is in progress.');
    } catch (error) {
      alert('Failed to submit KYC documents');
    }
    setUploading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  const DocumentUploadCard = ({ 
    title, 
    description, 
    docType, 
    icon: Icon, 
    required = true 
  }: {
    title: string;
    description: string;
    docType: keyof typeof documents;
    icon: any;
    required?: boolean;
  }) => {
    const file = documents[docType];
    
    return (
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors">
        <div className="text-center">
          <Icon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {title}
            {required && <span className="text-red-500 ml-1">*</span>}
          </h3>
          <p className="text-sm text-gray-500 mb-4">{description}</p>
          
          {file ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm text-green-800 font-medium">{file.name}</span>
                </div>
                <button
                  onClick={() => removeDocument(docType)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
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
                  if (file) handleFileUpload(docType, file);
                }}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">KYC Verification</h1>
                <p className="text-blue-100 mt-2">Complete your KYC to access all features</p>
              </div>
              <div className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(user?.kycStatus || 'pending')}`}>
                {user?.kycStatus?.toUpperCase() || 'PENDING'}
              </div>
            </div>
          </div>

          <div className="p-8">
            {user?.kycStatus === 'verified' ? (
              <div className="text-center py-12">
                <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">KYC Verified</h2>
                <p className="text-gray-600">Your identity has been successfully verified!</p>
              </div>
            ) : user?.kycStatus === 'rejected' ? (
              <div className="text-center py-12">
                <AlertCircle className="mx-auto h-16 w-16 text-red-500 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">KYC Rejected</h2>
                <p className="text-gray-600 mb-4">Please re-upload your documents with correct information.</p>
              </div>
            ) : null}

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Required Documents</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DocumentUploadCard
                  title="Aadhaar Card"
                  description="Upload clear image of your Aadhaar card (front & back)"
                  docType="aadhaar"
                  icon={FileText}
                />
                
                <DocumentUploadCard
                  title="PAN Card"
                  description="Upload clear image of your PAN card"
                  docType="pan"
                  icon={FileText}
                />
                
                <DocumentUploadCard
                  title="Profile Photo"
                  description="Upload a recent passport-size photograph"
                  docType="photo"
                  icon={Camera}
                />
                
                <DocumentUploadCard
                  title="Address Proof"
                  description="Upload utility bill or bank statement (optional)"
                  docType="address"
                  icon={FileText}
                  required={false}
                />
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">Important Guidelines</h3>
                  <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside space-y-1">
                    <li>Ensure all documents are clear and readable</li>
                    <li>Maximum file size: 5MB per document</li>
                    <li>Accepted formats: JPG, PNG, PDF</li>
                    <li>Documents should not be expired</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={uploading || !documents.aadhaar || !documents.pan || !documents.photo}
                className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center"
              >
                {uploading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Upload className="h-5 w-5 mr-2" />
                    Submit for Verification
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default KYCPage;