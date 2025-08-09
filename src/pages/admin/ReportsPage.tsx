import React, { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar, 
  Filter,
  Users,
  Shield,
  CreditCard,
  DollarSign,
  Eye,
  FileText
} from 'lucide-react';

const ReportsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedReport, setSelectedReport] = useState('overview');

  const reportTypes = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'users', name: 'User Analytics', icon: Users },
    { id: 'policies', name: 'Policy Reports', icon: Shield },
    { id: 'claims', name: 'Claims Analysis', icon: CreditCard },
    { id: 'revenue', name: 'Revenue Reports', icon: DollarSign }
  ];

  const overviewStats = [
    { label: 'Total Revenue', value: '₹15.2L', change: '+18%', color: 'text-green-600' },
    { label: 'New Users', value: '1,234', change: '+12%', color: 'text-blue-600' },
    { label: 'Policies Sold', value: '456', change: '+8%', color: 'text-purple-600' },
    { label: 'Claims Processed', value: '89', change: '-5%', color: 'text-red-600' }
  ];

  const recentReports = [
    { id: 1, name: 'Monthly Revenue Report', type: 'Revenue', date: '2024-01-20', size: '2.4 MB' },
    { id: 2, name: 'User Growth Analysis', type: 'Users', date: '2024-01-19', size: '1.8 MB' },
    { id: 3, name: 'Claims Processing Report', type: 'Claims', date: '2024-01-18', size: '3.1 MB' },
    { id: 4, name: 'Policy Performance Report', type: 'Policies', date: '2024-01-17', size: '2.7 MB' }
  ];

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    revenue: [120000, 135000, 148000, 162000, 145000, 152000],
    users: [450, 520, 680, 750, 890, 1234],
    policies: [45, 52, 68, 75, 89, 95],
    claims: [12, 15, 18, 22, 19, 23]
  };

  const renderOverviewReport = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <span className={`text-sm font-medium ${stat.color}`}>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Revenue chart visualization</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">User growth chart visualization</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Policies */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Policies</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Policy Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sales</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">Health Insurance</td>
                <td className="px-4 py-3 text-sm text-gray-600">156 policies</td>
                <td className="px-4 py-3 text-sm text-gray-600">₹8.5L</td>
                <td className="px-4 py-3 text-sm text-green-600">+15%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">Motor Insurance</td>
                <td className="px-4 py-3 text-sm text-gray-600">89 policies</td>
                <td className="px-4 py-3 text-sm text-gray-600">₹4.2L</td>
                <td className="px-4 py-3 text-sm text-green-600">+8%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">Travel Insurance</td>
                <td className="px-4 py-3 text-sm text-gray-600">45 policies</td>
                <td className="px-4 py-3 text-sm text-gray-600">₹1.8L</td>
                <td className="px-4 py-3 text-sm text-blue-600">+22%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderReportContent = () => {
    switch (selectedReport) {
      case 'overview':
        return renderOverviewReport();
      case 'users':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">User Analytics Report</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">User analytics visualization</p>
              </div>
            </div>
          </div>
        );
      case 'policies':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Policy Reports</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Shield className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Policy reports visualization</p>
              </div>
            </div>
          </div>
        );
      case 'claims':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Claims Analysis</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Claims analysis visualization</p>
              </div>
            </div>
          </div>
        );
      case 'revenue':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Reports</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Revenue reports visualization</p>
              </div>
            </div>
          </div>
        );
      default:
        return renderOverviewReport();
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Reports & Analytics</h1>
              <p className="text-blue-100 text-lg">Comprehensive insights and data analysis</p>
            </div>
            <div className="flex space-x-4">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-300"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
              <button className="bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium flex items-center">
                <Download className="h-5 w-5 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Report Types Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Types</h2>
              <nav className="space-y-2">
                {reportTypes.map((report) => {
                  const Icon = report.icon;
                  return (
                    <button
                      key={report.id}
                      onClick={() => setSelectedReport(report.id)}
                      className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                        selectedReport === report.id
                          ? 'bg-orange-50 text-orange-700 border-r-4 border-orange-500'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <Icon className={`mr-3 h-5 w-5 ${selectedReport === report.id ? 'text-orange-700' : 'text-gray-400'}`} />
                      {report.name}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Recent Reports */}
            <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h2>
              <div className="space-y-3">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{report.name}</p>
                        <p className="text-xs text-gray-500">{report.date} • {report.size}</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {renderReportContent()}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ReportsPage;