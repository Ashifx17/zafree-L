import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, Shield, Phone, CheckCircle, X, Menu, ChevronDown } from 'lucide-react';

// Insurance plans data with updated categories
const insurancePlans = {
  "individual_plans": [
    {
      "plan_id": "IND001",
      "plan_name": "ICICI Pru iProtect Smart",
      "plan_type": "Life Insurance",
      "category": "life",
      "coverage": "₹1 Crore",
      "premium": "₹800/month",
      "premium_numeric": 800,
      "coverage_numeric": 10000000,
      "claim_ratio": "99%",
      "claim_ratio_numeric": 99,
      "benefits": [
        "Flexible payout options",
        "Critical illness rider",
        "Trusted brand"
      ]
    },
    {
      "plan_id": "IND002",
      "plan_name": "Max Life Smart Secure Plus",
      "plan_type": "Life Insurance",
      "category": "life",
      "coverage": "₹75 Lakh",
      "premium": "₹750/month",
      "premium_numeric": 750,
      "coverage_numeric": 7500000,
      "claim_ratio": "98%",
      "claim_ratio_numeric": 98,
      "benefits": [
        "Increasing life cover",
        "Return of premium option",
        "Tax benefits under 80C"
      ]
    },
    {
      "plan_id": "IND003",
      "plan_name": "HDFC ERGO Optima Secure",
      "plan_type": "Health Insurance",
      "category": "health",
      "coverage": "₹10 Lakh",
      "premium": "₹1,700/month",
      "premium_numeric": 1700,
      "coverage_numeric": 1000000,
      "claim_ratio": "99%",
      "claim_ratio_numeric": 99,
      "benefits": [
        "Sum insured doubles automatically",
        "No room rent limits",
        "Wide hospital network"
      ]
    },
    {
      "plan_id": "IND004",
      "plan_name": "Care Supreme Plan",
      "plan_type": "Health Insurance",
      "category": "health",
      "coverage": "₹15 Lakh",
      "premium": "₹1,900/month",
      "premium_numeric": 1900,
      "coverage_numeric": 1500000,
      "claim_ratio": "98%",
      "claim_ratio_numeric": 98,
      "benefits": [
        "500% cumulative bonus",
        "No sub-limits",
        "OPD and cashless hospitals"
      ]
    },
    {
      "plan_id": "IND005",
      "plan_name": "Bajaj Allianz Car Insurance",
      "plan_type": "Car Insurance",
      "category": "car",
      "coverage": "Own Damage + Third Party",
      "premium": "₹12,000/year",
      "premium_numeric": 1000,
      "coverage_numeric": 500000,
      "claim_ratio": "96%",
      "claim_ratio_numeric": 96,
      "benefits": [
        "Zero depreciation cover",
        "Roadside assistance",
        "Cashless garage network"
      ]
    },
    {
      "plan_id": "IND006",
      "plan_name": "HDFC ERGO Two Wheeler Insurance",
      "plan_type": "Bike Insurance",
      "category": "bike",
      "coverage": "Own Damage + Third Party",
      "premium": "₹2,500/year",
      "premium_numeric": 208,
      "coverage_numeric": 200000,
      "claim_ratio": "95%",
      "claim_ratio_numeric": 95,
      "benefits": [
        "Personal accident cover",
        "Engine protection",
        "Quick claim settlement"
      ]
    },
    {
      "plan_id": "IND007",
      "plan_name": "ICICI Lombard Travel Insurance",
      "plan_type": "Travel Insurance",
      "category": "travel",
      "coverage": "₹5 Lakh",
      "premium": "₹500/trip",
      "premium_numeric": 500,
      "coverage_numeric": 500000,
      "claim_ratio": "97%",
      "claim_ratio_numeric": 97,
      "benefits": [
        "Medical emergency cover",
        "Trip cancellation",
        "Baggage protection"
      ]
    },
    {
      "plan_id": "IND008",
      "plan_name": "Oriental Pet Insurance",
      "plan_type": "Pet Insurance",
      "category": "pet",
      "coverage": "₹2 Lakh",
      "premium": "₹800/month",
      "premium_numeric": 800,
      "coverage_numeric": 200000,
      "claim_ratio": "94%",
      "claim_ratio_numeric": 94,
      "benefits": [
        "Vet consultation cover",
        "Surgery & treatment",
        "Vaccination coverage"
      ]
    }
  ],
  "corporate_plans": [
    {
      "plan_id": "CORP001",
      "plan_name": "Group Term Insurance – ICICI Prudential",
      "plan_type": "Corporate Life",
      "category": "life",
      "coverage": "₹25 Lakh/employee",
      "premium": "₹350/employee/month",
      "premium_numeric": 350,
      "coverage_numeric": 2500000,
      "claim_ratio": "97%",
      "claim_ratio_numeric": 97,
      "benefits": [
        "Family financial security",
        "Accidental death benefit",
        "Salary-based premium"
      ]
    },
    {
      "plan_id": "CORP002",
      "plan_name": "Employee Health Cover – HDFC ERGO",
      "plan_type": "Corporate Health",
      "category": "health",
      "coverage": "₹3 Lakh/employee",
      "premium": "₹500/employee/month",
      "premium_numeric": 500,
      "coverage_numeric": 300000,
      "claim_ratio": "98%",
      "claim_ratio_numeric": 98,
      "benefits": [
        "Cashless India-wide",
        "Wellness programs",
        "Tailored group pricing"
      ]
    },
    {
      "plan_id": "CORP003",
      "plan_name": "SME Business Protection – Bajaj Allianz",
      "plan_type": "SME Insurance",
      "category": "sme",
      "coverage": "₹2 Crore",
      "premium": "₹2,500/month",
      "premium_numeric": 2500,
      "coverage_numeric": 20000000,
      "claim_ratio": "94%",
      "claim_ratio_numeric": 94,
      "benefits": [
        "Fire/theft coverage",
        "Third-party liability",
        "Business interruption cover"
      ]
    }
  ]
};

const ZafreeInsurance = () => {
  const [activeSection, setActiveSection] = useState('individual');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('premium');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedPlans, setSelectedPlans] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [modalType, setModalType] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [toast, setToast] = useState('');
  const [showPremiums, setShowPremiums] = useState({});

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  // Toggle premium visibility for a specific plan
  const togglePremium = (planId) => {
    setShowPremiums(prev => ({
      ...prev,
      [planId]: !prev[planId]
    }));
  };

  // Get current plans based on active section
  const getCurrentPlans = () => {
    return activeSection === 'individual' 
      ? insurancePlans.individual_plans 
      : insurancePlans.corporate_plans;
  };

  // Filter and sort plans
  const getFilteredAndSortedPlans = () => {
    let plans = getCurrentPlans();
    
    // Filter by category
    if (filterCategory !== 'all') {
      plans = plans.filter(plan => plan.category === filterCategory);
    }
    
    // Filter by search term
    if (searchTerm) {
      plans = plans.filter(plan => 
        plan.plan_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.plan_type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort plans
    plans = [...plans].sort((a, b) => {
      switch (sortBy) {
        case 'premium':
          return a.premium_numeric - b.premium_numeric;
        case 'coverage':
          return b.coverage_numeric - a.coverage_numeric;
        case 'trust':
          return b.claim_ratio_numeric - a.claim_ratio_numeric;
        default:
          return 0;
      }
    });
    
    return plans;
  };

  // Toggle plan selection for comparison
  const togglePlanSelection = (plan) => {
    if (selectedPlans.find(p => p.plan_id === plan.plan_id)) {
      setSelectedPlans(selectedPlans.filter(p => p.plan_id !== plan.plan_id));
    } else if (selectedPlans.length < 3) {
      setSelectedPlans([...selectedPlans, plan]);
    }
  };

  // AI Recommendations
  const getAIRecommendations = (type) => {
    let plans = getCurrentPlans();
    let sortedPlans = [];
    
    switch (type) {
      case 'cheapest':
        sortedPlans = [...plans].sort((a, b) => a.premium_numeric - b.premium_numeric);
        break;
      case 'coverage':
        sortedPlans = [...plans].sort((a, b) => b.coverage_numeric - a.coverage_numeric);
        break;
      case 'trusted':
        sortedPlans = [...plans].sort((a, b) => b.claim_ratio_numeric - a.claim_ratio_numeric);
        break;
      default:
        sortedPlans = plans;
    }
    
    setAiRecommendations(sortedPlans.slice(0, 3));
  };

  // Handle modal opening
  const openModal = (plan, type) => {
    setSelectedPlan(plan);
    setModalType(type);
    setShowModal(true);
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      setToast('Please fill in all required fields');
      setTimeout(() => setToast(''), 3000);
      return;
    }
    
    const submissionData = {
      data: [{
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        plan: selectedPlan.plan_name,
        type: selectedPlan.plan_type,
        timestamp: new Date().toISOString()
      }]
    };

    try {
      // Submit to SheetDB
      const response = await fetch('https://sheetdb.io/api/v1/cv83s7s3xndu0', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData)
      });

      if (response.ok) {
        // Show toast
        setToast('Saved! Opening WhatsApp...');
        
        // Redirect to WhatsApp
        const whatsappUrl = `https://wa.me/918384028905?text=Hi,%20I%20want%20to%20purchase%20${encodeURIComponent(selectedPlan.plan_type)}%20-%20${encodeURIComponent(selectedPlan.plan_name)}%20My%20Name%20is%20${encodeURIComponent(formData.name)},%20Contact:%20${encodeURIComponent(formData.phone)}`;
        
        window.open(whatsappUrl, '_blank');
        
        // Close modal and reset form
        setShowModal(false);
        setFormData({ name: '', email: '', phone: '' });
        
        setTimeout(() => setToast(''), 3000);
      } else {
        throw new Error('Failed to save data');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setToast('Error saving data. Please try again.');
      setTimeout(() => setToast(''), 3000);
    }
  };

  // Scroll to plans section
  const scrollToPlans = () => {
    document.getElementById('plans').scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (selectedPlans.length > 0) {
      setShowCompare(true);
    } else {
      setShowCompare(false);
    }
  }, [selectedPlans]);

  return (
    <div className="min-h-screen bg-white">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {toast}
        </div>
      )}

      {/* Navbar */}
      <nav className="sticky top-0 bg-white shadow-md z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Shield className="h-8 w-8 text-blue-600 mr-2" />
              <span className="text-2xl font-bold text-gray-900">Zafree Insurance</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button onClick={scrollToPlans} className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                  Plans
                </button>
                <button 
                  onClick={() => setShowCompare(true)} 
                  className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Compare
                </button>
                <button 
                  onClick={() => setShowAI(true)} 
                  className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                >
                  Get AI Recommendation
                </button>
                <a href="#contact" className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                  Contact
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-900 hover:text-blue-600"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
                <button onClick={scrollToPlans} className="block text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium w-full text-left">
                  Plans
                </button>
                <button 
                  onClick={() => setShowCompare(true)} 
                  className="block text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium w-full text-left"
                >
                  Compare
                </button>
                <button 
                  onClick={() => setShowAI(true)} 
                  className="block bg-blue-600 text-white px-3 py-2 rounded-md text-base font-medium w-full text-left"
                >
                  Get AI Recommendation
                </button>
                <a href="#contact" className="block text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium">
                  Contact
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Secure Your Future with <span className="text-blue-600">Zafree Insurance</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Individual & Corporate insurance plans made simple.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={scrollToPlans}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Explore Plans
              </button>
              <button 
                onClick={() => setShowAI(true)}
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Get AI Recommendation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg p-2 shadow-md">
              <button
                onClick={() => setActiveSection('individual')}
                className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                  activeSection === 'individual' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Individual Plans
              </button>
              <button
                onClick={() => setActiveSection('corporate')}
                className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                  activeSection === 'corporate' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Corporate Plans
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search plans..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="health">❤️ Health</option>
                <option value="car">🚗 Car</option>
                <option value="bike">🏍️ Bike</option>
                <option value="life">☂️ Life</option>
                <option value="sme">🏢 SME</option>
                <option value="travel">✈️ Travel</option>
                <option value="pet">🐕 Pet</option>
              </select>
              <ChevronDown className="absolute right-2 top-3 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="premium">Sort by Price</option>
                <option value="coverage">Sort by Coverage</option>
                <option value="trust">Sort by Trust</option>
              </select>
              <ChevronDown className="absolute right-2 top-3 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Compare Button */}
          {selectedPlans.length > 0 && (
            <div className="mb-6">
              <button
                onClick={() => setShowCompare(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Compare ({selectedPlans.length}/3)
              </button>
            </div>
          )}

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredAndSortedPlans().map((plan) => (
              <div key={plan.plan_id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.plan_name}</h3>
                    <span className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {plan.plan_type}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={selectedPlans.some(p => p.plan_id === plan.plan_id)}
                    onChange={() => togglePlanSelection(plan)}
                    disabled={!selectedPlans.some(p => p.plan_id === plan.plan_id) && selectedPlans.length >= 3}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Coverage:</span>
                    <span className="font-semibold">{plan.coverage}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Premium:</span>
                    <div className="flex items-center">
                      {showPremiums[plan.plan_id] ? (
                        <span className="font-semibold text-blue-600">{plan.premium}</span>
                      ) : (
                        <button
                          onClick={() => togglePremium(plan.plan_id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm hover:bg-blue-600 transition-colors"
                        >
                          Show Price
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Claim Ratio:</span>
                    <span className="font-semibold text-green-600">{plan.claim_ratio}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
                  <ul className="space-y-1">
                    {plan.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => openModal(plan, 'call')}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Book Call
                  </button>
                  <button
                    onClick={() => openModal(plan, 'buy')}
                    className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare Modal */}
      {showCompare && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-2xl font-bold">Compare Plans ({selectedPlans.length}/3)</h2>
              <button onClick={() => setShowCompare(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {selectedPlans.length > 0 ? (
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Feature</th>
                        {selectedPlans.map(plan => (
                          <th key={plan.plan_id} className="text-left py-3 px-4 font-semibold min-w-48">
                            {plan.plan_name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Type</td>
                        {selectedPlans.map(plan => (
                          <td key={plan.plan_id} className="py-3 px-4">{plan.plan_type}</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Coverage</td>
                        {selectedPlans.map(plan => (
                          <td key={plan.plan_id} className="py-3 px-4 font-semibold">{plan.coverage}</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Premium</td>
                        {selectedPlans.map(plan => (
                          <td key={plan.plan_id} className="py-3 px-4 font-semibold text-blue-600">{plan.premium}</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Claim Ratio</td>
                        {selectedPlans.map(plan => (
                          <td key={plan.plan_id} className="py-3 px-4 font-semibold text-green-600">{plan.claim_ratio}</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Benefits</td>
                        {selectedPlans.map(plan => (
                          <td key={plan.plan_id} className="py-3 px-4">
                            <ul className="space-y-1">
                              {plan.benefits.map((benefit, index) => (
                                <li key={index} className="text-sm flex items-start">
                                  <CheckCircle className="h-3 w-3 text-green-500 mr-1 mt-1 flex-shrink-0" />
                                  {benefit}
                                </li>
                              ))}
                            </ul>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Action</td>
                        {selectedPlans.map(plan => (
                          <td key={plan.plan_id} className="py-3 px-4">
                            <button
                              onClick={() => openModal(plan, 'call')}
                              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                            >
                              Book Call
                            </button>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-gray-500">
                <p>No plans selected for comparison. Select up to 3 plans to compare.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Recommendation Panel */}
      {showAI && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-5xl w-full max-h-[95vh] overflow-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-2xl font-bold">🤖 AI Personalized Recommendations</h2>
              <button onClick={() => setShowAI(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              {/* User Profile Form */}
              {aiRecommendations.length === 0 && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-6">
                  <h3 className="text-xl font-bold mb-4">Tell us about yourself for personalized recommendations</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
                      <input
                        type="number"
                        value={aiUserProfile.age}
                        onChange={(e) => setAiUserProfile({...aiUserProfile, age: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your age"
                        min="18" max="80"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Annual Salary *</label>
                      <select
                        value={aiUserProfile.salary}
                        onChange={(e) => setAiUserProfile({...aiUserProfile, salary: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select salary range</option>
                        <option value="300000">₹3-5 Lakh</option>
                        <option value="750000">₹5-10 Lakh</option>
                        <option value="1250000">₹10-15 Lakh</option>
                        <option value="2000000">₹15-25 Lakh</option>
                        <option value="3500000">₹25+ Lakh</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Do you smoke? *</label>
                      <select
                        value={aiUserProfile.smoking}
                        onChange={(e) => setAiUserProfile({...aiUserProfile, smoking: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select option</option>
                        <option value="no">No, I don't smoke</option>
                        <option value="yes">Yes, I smoke</option>
                        <option value="occasionally">Occasionally</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Primary Insurance Goal *</label>
                      <select
                        value={aiUserProfile.goals}
                        onChange={(e) => setAiUserProfile({...aiUserProfile, goals: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select your goal</option>
                        <option value="high_security">🛡️ Maximum Security (Term/Life)</option>
                        <option value="high_return">📈 High Returns (ULIP/Investment)</option>
                        <option value="stable_return">📊 Stable Returns (Balanced)</option>
                        <option value="vehicle_protection">🚗 Vehicle Protection</option>
                        <option value="health_priority">❤️ Health Priority</option>
                        <option value="family_security">👨‍👩‍👧‍👦 Family Security</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Number of Dependents</label>
                      <select
                        value={aiUserProfile.dependents}
                        onChange={(e) => setAiUserProfile({...aiUserProfile, dependents: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select dependents</option>
                        <option value="0">None</option>
                        <option value="1">1 person</option>
                        <option value="2">2 people</option>
                        <option value="3">3 people</option>
                        <option value="4+">4+ people</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Risk Tolerance</label>
                      <select
                        value={aiUserProfile.riskTolerance}
                        onChange={(e) => setAiUserProfile({...aiUserProfile, riskTolerance: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select risk level</option>
                        <option value="low">🟢 Low Risk (Safety first)</option>
                        <option value="medium">🟡 Medium Risk (Balanced)</option>
                        <option value="high">🔴 High Risk (High returns)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                      <select
                        value={aiUserProfile.budgetRange}
                        onChange={(e) => setAiUserProfile({...aiUserProfile, budgetRange: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select budget</option>
                        <option value="budget">💰 Budget Friendly (&lt;₹1,000/month)</option>
                        <option value="moderate">💵 Moderate (₹1,000-₹3,000/month)</option>
                        <option value="premium">💎 Premium (&gt;₹3,000/month)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Existing Insurance</label>
                      <select
                        value={aiUserProfile.existingInsurance}
                        onChange={(e) => setAiUserProfile({...aiUserProfile, existingInsurance: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select option</option>
                        <option value="none">No existing insurance</option>
                        <option value="basic">Basic coverage only</option>
                        <option value="comprehensive">Comprehensive coverage</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={getPersonalizedRecommendations}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-colors"
                    >
                      🤖 Get My Personalized Recommendations
                    </button>
                  </div>
                </div>
              )}

              {/* AI Recommendations Results */}
              {aiRecommendations.length > 0 && (
                <div>
                  <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-6">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-green-700">
                          Based on your profile, here are your top 3 personalized insurance recommendations:
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    {aiRecommendations.map((plan, index) => (
                      <div key={plan.plan_id} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors relative">
                        <div className="absolute -top-3 left-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                          {index === 0 ? '🥇 Best Match' : index === 1 ? '🥈 Great Option' : '🥉 Good Choice'}
                        </div>
                        
                        <div className="mt-2 mb-4">
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.plan_name}</h3>
                          <span className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            {plan.plan_type}
                          </span>
                          <div className="mt-2">
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                              AI Score: {plan.aiScore}%
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Coverage:</span>
                            <span className="font-semibold">{plan.coverage}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Premium:</span>
                            <span className="font-semibold text-blue-600">{plan.premium}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Claim Ratio:</span>
                            <span className="font-semibold text-green-600">{plan.claim_ratio}</span>
                          </div>
                        </div>

                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-900 mb-2">Why this is perfect for you:</h4>
                          <ul className="space-y-1">
                            {plan.reasons?.slice(0, 3).map((reason, reasonIndex) => (
                              <li key={reasonIndex} className="flex items-start text-sm text-gray-600">
                                <CheckCircle className="h-3 w-3 text-green-500 mr-1 mt-1 flex-shrink-0" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-900 mb-2">Key Benefits:</h4>
                          <ul className="space-y-1">
                            {plan.benefits.slice(0, 2).map((benefit, benefitIndex) => (
                              <li key={benefitIndex} className="flex items-start text-sm text-gray-600">
                                <Star className="h-3 w-3 text-yellow-500 mr-1 mt-1 flex-shrink-0" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          onClick={() => openModal(plan, 'call')}
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-colors"
                        >
                          Get This Plan
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <button
                      onClick={() => {
                        setAiRecommendations([]);
                        setAiUserProfile({
                          age: '', salary: '', smoking: '', goals: '', 
                          dependents: '', existingInsurance: '', riskTolerance: '', budgetRange: ''
                        });
                      }}
                      className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                    >
                      Start Over
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lead Capture Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold">
                {modalType === 'call' ? 'Book a Call' : 'Buy Now'} - {selectedPlan?.plan_name}
              </h2>
              <button onClick={() => setShowModal(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Selected Plan:</h4>
                  <p className="text-sm text-gray-600">{selectedPlan?.plan_name}</p>
                  <p className="text-sm text-gray-600">{selectedPlan?.plan_type}</p>
                  <p className="text-sm font-semibold text-blue-600">{selectedPlan?.premium}</p>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-colors flex items-center justify-center"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  {modalType === 'call' ? 'Book Call via WhatsApp' : 'Buy via WhatsApp'}
                </button>

                {/* Direct WhatsApp button for testing */}
                <button
                  onClick={() => {
                    const directMessage = `Hi, my name is ${formData.name || 'Guest'}, I'm looking for ${selectedPlan.plan_name}. Please contact me.`;
                    const directUrl = `https://wa.me/918384028905?text=${encodeURIComponent(directMessage)}`;
                    window.open(directUrl, '_blank');
                    setShowModal(false);
                  }}
                  className="w-full bg-green-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center mt-2"
                >
                  Quick WhatsApp (Skip Form)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Shield className="h-8 w-8 text-blue-400 mr-2" />
                <span className="text-2xl font-bold">Zafree Insurance</span>
              </div>
              <p className="text-gray-400">
                Making insurance simple and accessible for everyone.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="text-gray-400 space-y-2">
                <p>📞 +91 8384028905</p>
                <p>📧 support@zafree.com</p>
                <p>🏢 Delhi, India</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Zafree Insurance – All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ZafreeInsurance;