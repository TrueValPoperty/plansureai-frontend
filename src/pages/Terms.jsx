import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/" className="text-blue-600 hover:text-blue-800 text-sm mb-4 inline-block">
        ← Back to Home
      </Link>
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      <p className="text-gray-600 mb-4">
        FinanceReady provides development finance readiness assessments for informational purposes only.
      </p>
      <p className="text-gray-600 mb-4">
        By using this service, you acknowledge that assessments are not financial advice and should not be relied upon as a guarantee of lending approval.
      </p>
      <p className="text-gray-600">
        For questions: <a href="mailto:william@plansureai.com" className="text-blue-600">william@plansureai.com</a>
      </p>
    </div>
  );
}
