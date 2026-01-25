import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/" className="text-blue-600 hover:text-blue-800 text-sm mb-4 inline-block">
        ← Back to Home
      </Link>
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-gray-600 mb-4">
        FinanceReady collects site and financial information solely to provide lender readiness assessments.
      </p>
      <p className="text-gray-600 mb-4">
        We do not share your data with third parties without your consent.
      </p>
      <p className="text-gray-600">
        Questions? Email: <a href="mailto:william@plansureai.com" className="text-blue-600">william@plansureai.com</a>
      </p>
    </div>
  );
}
