"""
PlanSureAI Backend API
Simple Flask server that wraps the PlanSureAI engine
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os

# Add engine path (assumes backend is sibling to engine repo)
sys.path.append(os.path.join(os.path.dirname(__file__), "../plansureai-lender-readiness"))

from engine.evaluator import evaluate
from engine.models import (
    SiteInput,
    Site,
    Planning,
    Land,
    Technical,
    Financial,
    PlanningStatus,
    AccessRights,
    ContaminationRisk,
    FloodZone,
    GroundConditions,
    DrawingsSet,
)

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": ["https://plansureai-frontend.vercel.app", "https://financeready.co", "http://localhost:5173", "https://www.plansureai.com", "https://plansureai.com"]}})


@app.route("/health", methods=["GET"])
def health():
    """Health check endpoint"""
    return jsonify({"status": "ok", "service": "plansureai-api"})


@app.route("/api/evaluate", methods=["POST"])
def evaluate_site():
    """
    Evaluate lender readiness

    Request body: JSON matching SiteInput schema
    Response: VerdictOutput as JSON
    """
    try:
        data = request.json

        if not data:
            return (
                jsonify({"error": "invalid_request", "message": "Request body must be JSON"}),
                400,
            )

        try:
            site_input = SiteInput(
                site=Site(**data["site"]),
                planning=Planning(
                    status=PlanningStatus(data["planning"]["status"]),
                    reference=data["planning"].get("reference"),
                    conditions=data["planning"].get("conditions", []),
                    restrictions=data["planning"].get("restrictions", []),
                    planning_refused=data["planning"].get("planning_refused", False),
                    aonb=data["planning"].get("aonb", False),
                    tpo=data["planning"].get("tpo", False),
                    agricultural_restriction=data["planning"].get(
                        "agricultural_restriction", False
                    ),
                    section_106=data["planning"].get("section_106", "none"),
                ),
                land=Land(
                    ownership_confirmed=data["land"]["ownership_confirmed"],
                    title_number=data["land"].get("title_number"),
                    access_rights=AccessRights(data["land"]["access_rights"]),
                    contamination_risk=ContaminationRisk(data["land"]["contamination_risk"]),
                    flood_zone=FloodZone(data["land"]["flood_zone"]),
                    ground_conditions=GroundConditions(data["land"]["ground_conditions"]),
                    remediation_plan=data["land"].get("remediation_plan", False),
                    flood_mitigation=data["land"].get("flood_mitigation", False),
                ),
                technical=Technical(
                    cost_plan_exists=data["technical"]["cost_plan_exists"],
                    cost_plan_professional=data["technical"].get("cost_plan_professional"),
                    drawings_set=DrawingsSet(data["technical"]["drawings_set"]),
                    spec_document=data["technical"].get("spec_document", False),
                    cost_plan_age_months=data["technical"].get("cost_plan_age_months"),
                    drawings_complete=data["technical"].get("drawings_complete", False),
                ),
                financial=Financial(
                    budget_total=float(data["financial"]["budget_total"]),
                    equity_available=float(data["financial"]["equity_available"]),
                    income_verified=data["financial"]["income_verified"],
                    credit_check_passed=data["financial"].get("credit_check_passed"),
                    self_employed=data["financial"].get("self_employed", False),
                    trading_years=data["financial"].get("trading_years"),
                    credit_score=data["financial"].get("credit_score"),
                    debt_to_income_ratio=data["financial"].get("debt_to_income_ratio"),
                ),
            )
        except (KeyError, ValueError, TypeError) as exc:
            return (
                jsonify({"error": "invalid_input", "message": f"Invalid input data: {exc}"}),
                400,
            )

        result = evaluate(site_input)
        return jsonify(result)

    except Exception as exc:
        print(f"Error evaluating site: {exc}")
        return (
            jsonify({"error": "server_error", "message": "Internal server error during evaluation"}),
            500,
        )


@app.errorhandler(404)
def not_found(_):
    return jsonify({"error": "not_found", "message": "Endpoint not found"}), 404


@app.errorhandler(500)
def server_error(_):
    return jsonify({"error": "server_error", "message": "Internal server error"}), 500


if __name__ == "__main__":
    print("=" * 60)
    print("PlanSureAI Backend API")
    print("=" * 60)
    print("Starting server on http://localhost:5000")
    print("Health check: http://localhost:5000/health")
    print("API endpoint: http://localhost:5000/api/evaluate")
    print("=" * 60)

    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=True,
    )
