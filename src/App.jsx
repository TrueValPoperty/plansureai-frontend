import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Main App Component
export default function FinanceReadyApp() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Site details
    address: '',
    postcode: '',
    local_authority: '',

    // Planning
    planning_status: 'UNKNOWN',
    planning_reference: '',
    planning_conditions: '',
    planning_refused: false,
    aonb: false,
    tpo: false,
    agricultural_restriction: false,
    section_106: 'none',

    // Land
    ownership_confirmed: false,
    title_number: '',
    access_rights: 'UNCLEAR',
    contamination_risk: 'UNKNOWN',
    flood_zone: 'UNKNOWN',
    ground_conditions: 'UNKNOWN',
    remediation_plan: false,
    flood_mitigation: false,

    // Technical
    cost_plan_exists: false,
    cost_plan_professional: null,
    drawings_set: 'NONE',
    spec_document: false,
    cost_plan_age_months: null,
    drawings_complete: false,

    // Financial
    budget_total: '',
    equity_available: '',
    income_verified: false,
    credit_check_passed: null,
    self_employed: false,
    trading_years: null,
    credit_score: null,
    debt_to_income_ratio: null,
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 6));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      // Transform form data to match engine schema
      const payload = {
        site: {
          address: formData.address,
          postcode: formData.postcode,
          local_authority: formData.local_authority,
        },
        planning: {
          status: formData.planning_status,
          reference: formData.planning_reference || null,
          conditions: formData.planning_conditions
            ? formData.planning_conditions.split('\n').filter(Boolean)
            : [],
          restrictions: [],
          planning_refused: formData.planning_refused,
          aonb: formData.aonb,
          tpo: formData.tpo,
          agricultural_restriction: formData.agricultural_restriction,
          section_106: formData.section_106,
        },
        land: {
          ownership_confirmed: formData.ownership_confirmed,
          title_number: formData.title_number || null,
          access_rights: formData.access_rights,
          contamination_risk: formData.contamination_risk,
          flood_zone: formData.flood_zone,
          ground_conditions: formData.ground_conditions,
          remediation_plan: formData.remediation_plan,
          flood_mitigation: formData.flood_mitigation,
        },
        technical: {
          cost_plan_exists: formData.cost_plan_exists,
          cost_plan_professional: formData.cost_plan_professional,
          drawings_set: formData.drawings_set,
          spec_document: formData.spec_document,
          cost_plan_age_months: formData.cost_plan_age_months
            ? parseInt(formData.cost_plan_age_months, 10)
            : null,
          drawings_complete: formData.drawings_complete,
        },
        financial: {
          budget_total: parseFloat(formData.budget_total),
          equity_available: parseFloat(formData.equity_available),
          income_verified: formData.income_verified,
          credit_check_passed: formData.credit_check_passed,
          self_employed: formData.self_employed,
          trading_years: formData.trading_years
            ? parseInt(formData.trading_years, 10)
            : null,
          credit_score: formData.credit_score
            ? parseInt(formData.credit_score, 10)
            : null,
          debt_to_income_ratio: formData.debt_to_income_ratio
            ? parseFloat(formData.debt_to_income_ratio)
            : null,
        },
      };

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));
      const hasValidationErrors = Array.isArray(data.errors) && data.errors.length > 0;

      if (!response.ok || data.error) {
        setError({
          title: hasValidationErrors ? 'Validation Error' : 'Evaluation Error',
          message: data.message || data.error || 'Evaluation failed',
          details: hasValidationErrors ? data.errors : [],
        });
        setStep(7);
      } else {
        setResult(data);
        setStep(7); // Move to results page
      }
    } catch (err) {
      setError({
        title: 'Connection Error',
        message: 'Failed to connect to evaluation service: ' + err.message,
        details: [],
      });
      setStep(7);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900">FinanceReady</div>
            <nav className="flex gap-6 text-sm">
              <a href="#about" className="text-gray-600 hover:text-gray-900">About</a>
              <a href="mailto:william@plansureai.com" className="text-gray-600 hover:text-gray-900">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 to-white py-12" id="about">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Know if you're finance-ready in 10 minutes
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Get an instant assessment before approaching lenders
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>Instant verdict</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>Clear action plan</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>Free to try</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto py-8 px-4">

        {/* Progress Bar */}
        {step < 7 && (
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              {['Site', 'Planning', 'Land', 'Technical', 'Financial', 'Review'].map((label, idx) => (
                <div
                  key={idx}
                  className={`text-sm ${
                    step > idx + 1
                      ? 'text-blue-600 font-semibold'
                      : step === idx + 1
                      ? 'text-blue-600 font-bold'
                      : 'text-gray-400'
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 6) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Form Steps */}
        <div className="bg-white rounded-lg shadow-md p-8">
          {step === 1 && <SiteDetailsStep formData={formData} updateField={updateField} />}
          {step === 2 && <PlanningStep formData={formData} updateField={updateField} />}
          {step === 3 && <LandStep formData={formData} updateField={updateField} />}
          {step === 4 && <TechnicalStep formData={formData} updateField={updateField} />}
          {step === 5 && <FinancialStep formData={formData} updateField={updateField} />}
          {step === 6 && <ReviewStep formData={formData} />}
          {step === 7 && (
            <ResultsStep
              result={result}
              error={error}
              onFixErrors={() => setStep(6)}
            />
          )}

          {/* Navigation */}
          {step < 7 && (
            <div className="flex justify-between mt-8 pt-6 border-t">
              {step > 1 && (
                <button
                  onClick={prevStep}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Previous
                </button>
              )}
              {step < 6 && (
                <button
                  onClick={nextStep}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 ml-auto"
                >
                  Next
                </button>
              )}
              {step === 6 && (
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold ml-auto disabled:opacity-50"
                >
                  {loading ? 'Evaluating...' : 'Get My Verdict'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>© 2026 FinanceReady | Built for UK property developers</div>
            <div className="flex gap-6">
              <Link to="/terms" className="hover:text-gray-900">Terms</Link>
              <Link to="/privacy" className="hover:text-gray-900">Privacy</Link>
              <a href="mailto:william@plansureai.com" className="hover:text-gray-900">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Step 1: Site Details
function SiteDetailsStep({ formData, updateField }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Site Details</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Site Address *
        </label>
        <input
          type="text"
          value={formData.address}
          onChange={(e) => updateField('address', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="123 Example Road"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Postcode *
        </label>
        <input
          type="text"
          value={formData.postcode}
          onChange={(e) => updateField('postcode', e.target.value.toUpperCase())}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="SW1A 1AA"
        />
        <p className="text-xs text-gray-500 mt-1">UK postcode format</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Local Authority *
        </label>
        <input
          type="text"
          value={formData.local_authority}
          onChange={(e) => updateField('local_authority', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Westminster"
        />
        <p className="text-xs text-gray-500 mt-1">The council that covers your site</p>
      </div>
    </div>
  );
}

// Step 2: Planning
function PlanningStep({ formData, updateField }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Planning Permission</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Planning Status *
        </label>
        <select
          value={formData.planning_status}
          onChange={(e) => updateField('planning_status', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="UNKNOWN">I don't know</option>
          <option value="GRANTED">Granted</option>
          <option value="PENDING">Pending (application submitted)</option>
          <option value="NONE">Not applied yet</option>
        </select>
      </div>

      {formData.planning_status === 'GRANTED' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Planning Reference Number
          </label>
          <input
            type="text"
            value={formData.planning_reference}
            onChange={(e) => updateField('planning_reference', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="PP/2024/12345"
          />
        </div>
      )}

      {formData.planning_status === 'GRANTED' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Planning Conditions (one per line)
          </label>
          <textarea
            value={formData.planning_conditions}
            onChange={(e) => updateField('planning_conditions', e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Materials approval required\nLandscaping plan to be submitted\nDrainage details to be approved"
          />
          <p className="text-xs text-gray-500 mt-1">Leave blank if no conditions or unknown</p>
        </div>
      )}

      <div className="space-y-3">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.planning_refused}
            onChange={(e) => updateField('planning_refused', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">Planning permission was refused</span>
        </label>

        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.aonb}
            onChange={(e) => updateField('aonb', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">
            Site is in Area of Outstanding Natural Beauty (AONB)
          </span>
        </label>

        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.tpo}
            onChange={(e) => updateField('tpo', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">Site has Tree Preservation Order (TPO)</span>
        </label>

        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.agricultural_restriction}
            onChange={(e) => updateField('agricultural_restriction', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">Agricultural occupancy restriction</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Section 106 Agreement
        </label>
        <select
          value={formData.section_106}
          onChange={(e) => updateField('section_106', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="none">None / Not applicable</option>
          <option value="completed">Signed and completed</option>
          <option value="pending">In progress</option>
          <option value="unclear">Unclear / Need to check</option>
        </select>
      </div>
    </div>
  );
}

// Step 3: Land & Title
function LandStep({ formData, updateField }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Land & Title</h2>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.ownership_confirmed}
            onChange={(e) => updateField('ownership_confirmed', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm font-medium text-gray-700">
            I own this land (or have legal right to purchase)
          </span>
        </label>
      </div>

      {formData.ownership_confirmed && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Land Registry Title Number
          </label>
          <input
            type="text"
            value={formData.title_number}
            onChange={(e) => updateField('title_number', e.target.value.toUpperCase())}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="AB123456"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Access Rights *
        </label>
        <select
          value={formData.access_rights}
          onChange={(e) => updateField('access_rights', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="UNCLEAR">Unclear / Not verified</option>
          <option value="CONFIRMED">Confirmed legal access</option>
          <option value="NONE">No access rights</option>
        </select>
        <p className="text-xs text-gray-500 mt-1">Do you have legal right of way to the site?</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Contamination Risk *
        </label>
        <select
          value={formData.contamination_risk}
          onChange={(e) => updateField('contamination_risk', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="UNKNOWN">Unknown / Not tested</option>
          <option value="LOW">Low (tested and clear)</option>
          <option value="MEDIUM">Medium (some concerns)</option>
          <option value="HIGH">High (contaminated)</option>
        </select>
      </div>

      {(formData.contamination_risk === 'MEDIUM' || formData.contamination_risk === 'HIGH') && (
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.remediation_plan}
              onChange={(e) => updateField('remediation_plan', e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Remediation plan in place</span>
          </label>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Flood Zone *
        </label>
        <select
          value={formData.flood_zone}
          onChange={(e) => updateField('flood_zone', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="UNKNOWN">Unknown / Not checked</option>
          <option value="1">Zone 1 (Low risk)</option>
          <option value="2">Zone 2 (Medium risk)</option>
          <option value="3">Zone 3 (High risk)</option>
        </select>
        <p className="text-xs text-gray-500 mt-1">Check on Environment Agency website</p>
      </div>

      {formData.flood_zone === '2' && (
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.flood_mitigation}
              onChange={(e) => updateField('flood_mitigation', e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">
              Flood Risk Assessment & mitigation plan completed
            </span>
          </label>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Ground Conditions *
        </label>
        <select
          value={formData.ground_conditions}
          onChange={(e) => updateField('ground_conditions', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="UNKNOWN">Unknown / Not surveyed</option>
          <option value="SURVEYED">Surveyed (desktop study done)</option>
          <option value="TESTED">Tested (full ground investigation)</option>
        </select>
      </div>
    </div>
  );
}

// Step 4: Technical Pack
function TechnicalStep({ formData, updateField }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Technical Pack</h2>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.cost_plan_exists}
            onChange={(e) => updateField('cost_plan_exists', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm font-medium text-gray-700">I have a cost plan</span>
        </label>
      </div>

      {formData.cost_plan_exists && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Was it prepared by a professional? *
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={formData.cost_plan_professional === true}
                  onChange={() => updateField('cost_plan_professional', true)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">
                  Yes (by Quantity Surveyor or architect)
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={formData.cost_plan_professional === false}
                  onChange={() => updateField('cost_plan_professional', false)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">No (I created it myself)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How old is the cost plan? (months)
            </label>
            <input
              type="number"
              value={formData.cost_plan_age_months || ''}
              onChange={(e) => updateField('cost_plan_age_months', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="6"
              min="0"
            />
          </div>
        </>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Architectural Drawings *
        </label>
        <select
          value={formData.drawings_set}
          onChange={(e) => updateField('drawings_set', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="NONE">None yet</option>
          <option value="PARTIAL">Partial set (missing some)</option>
          <option value="FULL">Full set (plans, elevations, sections, site plan)</option>
        </select>
      </div>

      {formData.drawings_set === 'FULL' && (
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.drawings_complete}
              onChange={(e) => updateField('drawings_complete', e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">
              All details complete (windows, construction details, etc.)
            </span>
          </label>
        </div>
      )}

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.spec_document}
            onChange={(e) => updateField('spec_document', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm font-medium text-gray-700">
            I have a specification document (materials, finishes, systems)
          </span>
        </label>
      </div>
    </div>
  );
}

// Step 5: Financial
function FinancialStep({ formData, updateField }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Financial Details</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Total Project Budget (£) *
        </label>
        <input
          type="number"
          value={formData.budget_total}
          onChange={(e) => updateField('budget_total', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="400000"
          min="0"
        />
        <p className="text-xs text-gray-500 mt-1">
          Total build cost including land (if not already owned)
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Equity / Deposit (£) *
        </label>
        <input
          type="number"
          value={formData.equity_available}
          onChange={(e) => updateField('equity_available', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="120000"
          min="0"
        />
        <p className="text-xs text-gray-500 mt-1">Cash you have available for the project</p>
        {formData.budget_total && formData.equity_available && (
          <p className="text-sm text-gray-600 mt-2">
            LTV:{' '}
            {(
              ((parseFloat(formData.budget_total) - parseFloat(formData.equity_available)) /
                parseFloat(formData.budget_total)) *
              100
            ).toFixed(1)}
            %
            {(parseFloat(formData.budget_total) - parseFloat(formData.equity_available)) /
              parseFloat(formData.budget_total) > 0.75 && (
              <span className="text-red-600 ml-2 font-semibold">⚠️ Over 75% LTV limit</span>
            )}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.income_verified}
            onChange={(e) => updateField('income_verified', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm font-medium text-gray-700">
            My income has been verified (payslips, SA302, accounts)
          </span>
        </label>
      </div>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.self_employed}
            onChange={(e) => updateField('self_employed', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">I am self-employed</span>
        </label>
      </div>

      {formData.self_employed && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Years trading</label>
          <input
            type="number"
            value={formData.trading_years || ''}
            onChange={(e) => updateField('trading_years', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="5"
            min="0"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Have you run a credit check?
        </label>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              checked={formData.credit_check_passed === true}
              onChange={() => updateField('credit_check_passed', true)}
              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Yes, passed</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              checked={formData.credit_check_passed === false}
              onChange={() => updateField('credit_check_passed', false)}
              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Yes, but concerns identified</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              checked={formData.credit_check_passed === null}
              onChange={() => updateField('credit_check_passed', null)}
              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Not yet</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Credit Score (optional)
        </label>
        <input
          type="number"
          value={formData.credit_score || ''}
          onChange={(e) => updateField('credit_score', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="700"
          min="300"
          max="850"
        />
        <p className="text-xs text-gray-500 mt-1">300-850 range (check Experian/Equifax)</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Debt-to-Income Ratio (optional)
        </label>
        <input
          type="number"
          step="0.01"
          value={formData.debt_to_income_ratio || ''}
          onChange={(e) => updateField('debt_to_income_ratio', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="0.3"
          min="0"
          max="2"
        />
        <p className="text-xs text-gray-500 mt-1">
          Monthly debt payments / monthly income (e.g., 0.3 = 30%)
        </p>
      </div>
    </div>
  );
}

// Step 6: Review
function ReviewStep({ formData }) {
  const ltv = formData.budget_total && formData.equity_available
    ? (
        ((parseFloat(formData.budget_total) - parseFloat(formData.equity_available)) /
          parseFloat(formData.budget_total)) *
        100
      ).toFixed(1)
    : 'N/A';

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Review Your Information</h2>

      <div className="space-y-4">
        <Section title="Site">
          <Item label="Address" value={formData.address} />
          <Item label="Postcode" value={formData.postcode} />
          <Item label="Local Authority" value={formData.local_authority} />
        </Section>

        <Section title="Planning">
          <Item label="Status" value={formData.planning_status} />
          {formData.planning_status === 'GRANTED' && (
            <Item label="Reference" value={formData.planning_reference || 'Not provided'} />
          )}
          <Item label="Refused" value={formData.planning_refused ? 'Yes' : 'No'} />
        </Section>

        <Section title="Land">
          <Item label="Ownership Confirmed" value={formData.ownership_confirmed ? 'Yes' : 'No'} />
          <Item label="Access Rights" value={formData.access_rights} />
          <Item label="Contamination Risk" value={formData.contamination_risk} />
          <Item label="Flood Zone" value={formData.flood_zone} />
          <Item label="Ground Conditions" value={formData.ground_conditions} />
        </Section>

        <Section title="Technical">
          <Item label="Cost Plan" value={formData.cost_plan_exists ? 'Yes' : 'No'} />
          {formData.cost_plan_exists && (
            <Item label="Professional" value={formData.cost_plan_professional ? 'Yes' : 'No'} />
          )}
          <Item label="Drawings" value={formData.drawings_set} />
          <Item label="Specification" value={formData.spec_document ? 'Yes' : 'No'} />
        </Section>

        <Section title="Financial">
          <Item label="Budget" value={`£${parseFloat(formData.budget_total).toLocaleString()}`} />
          <Item label="Equity" value={`£${parseFloat(formData.equity_available).toLocaleString()}`} />
          <Item label="LTV" value={`${ltv}%`} />
          <Item label="Income Verified" value={formData.income_verified ? 'Yes' : 'No'} />
        </Section>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
        <p className="text-sm text-blue-900">
          ✓ Review your information above. When ready, click "Get My Verdict" to receive your lender-readiness assessment.
        </p>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <h3 className="font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Item({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-600">{label}:</span>
      <span className="text-gray-900 font-medium">{value}</span>
    </div>
  );
}

// Step 7: Results
function ResultsStep({ result, error, onFixErrors }) {
  if (error) {
    const normalizedError =
      typeof error === 'string'
        ? { title: 'Evaluation Error', message: error, details: [] }
        : error?.error
        ? {
            title: 'Validation Error',
            message: error.error.message || error.message || 'Evaluation failed',
            details: error.error.details || error.details || error.errors || [],
          }
        : error?.message
        ? {
            title: error.error || 'Evaluation Error',
            message: error.message,
            details: error.errors || error.details || [],
          }
        : error;
    const details = Array.isArray(normalizedError.details) ? normalizedError.details : [];
    const formatFieldLabel = field =>
      field
        ? field
            .replace(/\./g, ' ')
            .replace(/_/g, ' ')
            .replace(/\b\w/g, char => char.toUpperCase())
        : null;

    return (
      <div className="text-center py-12">
        <div className="text-red-600 text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {normalizedError.title || 'Evaluation Error'}
        </h2>
        <p className="text-gray-600 mb-6">{normalizedError.message}</p>
        {details.length > 0 && (
          <div className="max-w-xl mx-auto text-left bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="font-semibold text-red-800 mb-2">Please fix these issues:</p>
            <ul className="list-disc list-inside text-red-700 space-y-1">
              {details.map((detail, idx) => {
                const label = formatFieldLabel(detail.field);
                const message =
                  typeof detail.message === 'string'
                    ? detail.message
                    : detail.message?.message || 'Invalid value';
                return (
                  <li key={`${detail.field || 'error'}-${idx}`}>
                    {label ? `${label}: ${message}` : message}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={onFixErrors}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Fix and Resubmit
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const verdictConfig = {
    PASS: {
      icon: '✅',
      color: 'green',
      title: "You're Lender-Ready!",
    },
    GATING: {
      icon: '🚧',
      color: 'yellow',
      title: "You're Blocked by Critical Items",
    },
    FIXABLE: {
      icon: '🔧',
      color: 'orange',
      title: "You're Close - Items Need Fixing",
    },
    FATAL: {
      icon: '❌',
      color: 'red',
      title: 'This Site Is Not Fundable',
    },
  };

  const config = verdictConfig[result.verdict];

  return (
    <div className="space-y-6">
      {/* Verdict Header */}
      <div
        className={`text-center py-8 rounded-lg bg-${config.color}-50 border-2 border-${config.color}-200`}
      >
        <div className="text-6xl mb-4">{config.icon}</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{config.title}</h2>
        <p className="text-xl text-gray-700">{result.summary}</p>
        <div className="mt-4">
          <span
            className={`inline-block px-4 py-2 rounded-full text-sm font-semibold bg-${config.color}-100 text-${config.color}-800`}
          >
            {result.confidence}% Confidence ({result.confidence_level})
          </span>
        </div>
      </div>

      {/* Blocking Items */}
      {result.blocking_items && result.blocking_items.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900">What You Need to Fix:</h3>
          {result.blocking_items.map((item, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4 bg-white">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{item.issue}</h4>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    item.severity === 'fatal'
                      ? 'bg-red-100 text-red-800'
                      : item.severity === 'gating'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-orange-100 text-orange-800'
                  }`}
                >
                  {item.severity.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">{item.action_required}</p>
              <div className="flex gap-4 text-xs text-gray-500">
                <span>⏱️ {item.estimated_time}</span>
                <span>💰 {item.estimated_cost}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 border border-amber-200 bg-amber-50 rounded-lg p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <button
            onClick={() => window.alert('Coming soon')}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-black"
          >
            Unlock Full Report - £99
          </button>
          <button
            onClick={() => window.alert('Coming soon')}
            className="px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50"
          >
            Talk to a Broker
          </button>
        </div>
        <h3 className="text-lg font-bold text-blue-900 mb-2">Need Help Getting Finance-Ready?</h3>
        <p className="text-sm text-blue-800 mb-4">
          Connect with a specialist development finance broker.
        </p>
        <button
          onClick={() => window.alert('Coming soon')}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
        >
          Get Introduced - Free
        </button>
      </div>

      {/* Data Gaps */}
      {result.data_gaps && result.data_gaps.length > 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="font-semibold text-gray-900 mb-2">Information Gaps:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {result.data_gaps.map((gap, idx) => (
              <li key={idx}>• {gap.impact}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Next Steps */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="font-semibold text-blue-900 mb-2">Next Steps:</h4>
        {result.verdict === 'PASS' && (
          <p className="text-sm text-blue-800">
            You're ready to approach lenders. Consider speaking with a self-build mortgage broker to find the best rates.
          </p>
        )}
        {(result.verdict === 'GATING' || result.verdict === 'FIXABLE') && (
          <p className="text-sm text-blue-800">
            Address the items listed above, then run this assessment again to get your updated verdict.
          </p>
        )}
        {result.verdict === 'FATAL' && (
          <p className="text-sm text-blue-800">
            Consider alternative funding sources, site modifications, or speak with a specialist broker about your options.
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-4">
        <button
          onClick={() => window.location.reload()}
          className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
        >
          Start New Assessment
        </button>
        <button
          onClick={() => window.print()}
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
        >
          Download / Print Verdict
        </button>
      </div>
    </div>
  );
}
