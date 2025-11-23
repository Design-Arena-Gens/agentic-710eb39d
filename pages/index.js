import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [selectedModel, setSelectedModel] = useState(null)
  const [showROI, setShowROI] = useState(false)

  const businessModels = [
    {
      id: 1,
      title: "FTTH Installation & Maintenance Service",
      category: "Service Provider",
      difficulty: "Low",
      investment: "50,000 - 150,000 DZD",
      revenue: "150,000 - 400,000 DZD/month",
      description: "Offer professional fiber optic installation, testing, and maintenance services to ISPs, businesses, and residential complexes in In Salah.",
      strengths: [
        "Growing internet demand in southern Algeria",
        "Limited competition in In Salah region",
        "Government push for digital infrastructure (Algeria 2030)",
        "Your existing technical expertise"
      ],
      opportunities: [
        "Partner with Algérie Télécom for subcontracting",
        "Service oil & gas companies in the region",
        "Government building contracts",
        "New residential developments"
      ],
      implementation: [
        "Register as micro-enterprise (CNRC registration)",
        "Obtain necessary certifications (fiber optic certification)",
        "Purchase essential equipment: fusion splicer, OTDR, power meter",
        "Build network with AT, local ISPs, construction companies",
        "Offer 24/7 emergency repair services at premium rates"
      ],
      pricing: [
        "Residential FTTH installation: 8,000 - 15,000 DZD per unit",
        "Business installation: 20,000 - 50,000 DZD",
        "Monthly maintenance contracts: 5,000 - 20,000 DZD",
        "Emergency repairs: 10,000 - 30,000 DZD per call"
      ],
      risks: [
        "Seasonal work fluctuations",
        "Equipment investment required",
        "Payment delays from large contracts"
      ]
    },
    {
      id: 2,
      title: "Smart Security & Surveillance Solutions",
      category: "B2B Service",
      difficulty: "Medium",
      investment: "100,000 - 300,000 DZD",
      revenue: "200,000 - 600,000 DZD/month",
      description: "Design and install complete security camera systems with network infrastructure for businesses, government buildings, and residential complexes.",
      strengths: [
        "High security concerns in commercial sector",
        "Growing retail and hospitality in In Salah",
        "Combined hardware + network expertise is rare",
        "Recurring revenue from maintenance"
      ],
      opportunities: [
        "Hotels and restaurants along N1 highway",
        "Retail shops and shopping centers",
        "Schools and public institutions",
        "Agricultural facilities and warehouses",
        "Sonatrach facilities and contractor offices"
      ],
      implementation: [
        "Partner with camera equipment suppliers (Hikvision, Dahua distributors in Algeria)",
        "Create package offerings (Basic/Standard/Premium)",
        "Develop showcase installation for marketing",
        "Offer cloud storage integration services",
        "Provide training to security personnel"
      ],
      pricing: [
        "Basic package (4 cameras + NVR): 80,000 - 120,000 DZD",
        "Standard package (8-16 cameras): 180,000 - 300,000 DZD",
        "Enterprise (20+ cameras): 400,000+ DZD",
        "Monthly monitoring service: 8,000 - 25,000 DZD"
      ],
      risks: [
        "High initial equipment costs",
        "Technical support demands",
        "Competition from Algiers-based companies"
      ]
    },
    {
      id: 3,
      title: "Network Infrastructure Consulting",
      category: "Consulting",
      difficulty: "Low",
      investment: "20,000 - 50,000 DZD",
      revenue: "100,000 - 300,000 DZD/month",
      description: "Provide expert consulting services for network design, troubleshooting, and optimization to local businesses and organizations.",
      strengths: [
        "Minimal startup investment",
        "High profit margins",
        "Leverage existing knowledge",
        "Flexible schedule"
      ],
      opportunities: [
        "Audit existing networks for businesses",
        "Design network infrastructure for new buildings",
        "Troubleshoot connectivity issues",
        "Train IT staff for local organizations",
        "Energy sector contractors need network expertise"
      ],
      implementation: [
        "Create professional service packages",
        "Build portfolio with case studies",
        "Network with business owners and managers",
        "Offer free initial assessments",
        "Partner with IT equipment suppliers"
      ],
      pricing: [
        "Hourly consulting: 3,000 - 6,000 DZD/hour",
        "Network design project: 50,000 - 200,000 DZD",
        "Site survey and audit: 30,000 - 80,000 DZD",
        "Troubleshooting service: 8,000 - 20,000 DZD per visit"
      ],
      risks: [
        "Income variability",
        "Building reputation takes time",
        "Limited market size in In Salah"
      ]
    },
    {
      id: 4,
      title: "Structured Cabling Contractor",
      category: "B2B Service",
      difficulty: "Medium",
      investment: "80,000 - 200,000 DZD",
      revenue: "180,000 - 500,000 DZD/month",
      description: "Complete structured cabling solutions for offices, schools, hospitals, and commercial buildings including Cat6/Cat7 Ethernet and fiber optic backbone.",
      strengths: [
        "Infrastructure development in southern Algeria",
        "New administrative buildings being constructed",
        "Schools upgrading IT infrastructure",
        "Your cabling expertise"
      ],
      opportunities: [
        "Government building projects",
        "School digitalization program",
        "New hotels and tourism facilities",
        "Medical facilities expansion",
        "Commercial real estate developments"
      ],
      implementation: [
        "Get certified in structured cabling standards (TIA/EIA)",
        "Purchase cable testing and certification equipment",
        "Build relationships with construction companies",
        "Submit bids for public contracts (ARMP portal)",
        "Offer 20-25 year warranty on installations"
      ],
      pricing: [
        "Cat6 installation: 1,200 - 2,000 DZD per point",
        "Fiber backbone: 5,000 - 12,000 DZD per drop",
        "Complete office (20-50 points): 150,000 - 400,000 DZD",
        "Large facility: 800,000 - 3,000,000 DZD"
      ],
      risks: [
        "Competition from large contractors",
        "Payment terms on government contracts",
        "Material cost fluctuations"
      ]
    },
    {
      id: 5,
      title: "ISP Service Provider (WISP Model)",
      category: "Service Provider",
      difficulty: "High",
      investment: "500,000 - 2,000,000 DZD",
      revenue: "300,000 - 1,500,000 DZD/month",
      description: "Start a Wireless Internet Service Provider (WISP) offering high-speed internet to underserved areas in and around In Salah using point-to-point wireless technology.",
      strengths: [
        "Internet penetration still growing in South",
        "Underserved neighborhoods and suburbs",
        "Recurring monthly revenue model",
        "High demand for reliable connectivity"
      ],
      opportunities: [
        "Serve areas without fiber coverage",
        "Target residential complexes with bulk deals",
        "Offer business-grade connections",
        "Partner with local entrepreneurs for distribution",
        "Expand to nearby towns (Aoulef, Arak)"
      ],
      implementation: [
        "Obtain ISP license from ARPT (regulatory requirement)",
        "Establish fiber uplink agreement with Algérie Télécom",
        "Install base station with high-gain antennas",
        "Deploy CPE equipment to subscribers",
        "Set up billing and customer management system",
        "Hire technical support staff"
      ],
      pricing: [
        "Basic plan (10 Mbps): 2,500 - 3,500 DZD/month",
        "Standard (20 Mbps): 4,000 - 5,500 DZD/month",
        "Premium (50 Mbps): 7,000 - 10,000 DZD/month",
        "Business plans: 12,000 - 25,000 DZD/month"
      ],
      risks: [
        "High regulatory requirements",
        "Significant upfront investment",
        "Competition from established ISPs",
        "Technical maintenance demands"
      ]
    },
    {
      id: 6,
      title: "Smart Home Installation Service",
      category: "Residential Service",
      difficulty: "Medium",
      investment: "70,000 - 180,000 DZD",
      revenue: "120,000 - 350,000 DZD/month",
      description: "Install integrated smart home systems combining security cameras, WiFi optimization, smart lighting, and access control for middle to upper-class homes.",
      strengths: [
        "Growing middle class in In Salah",
        "Unique offering in the region",
        "Combines your camera and network skills",
        "High perceived value service"
      ],
      opportunities: [
        "Target new villa developments",
        "Energy sector professionals (high income)",
        "Renovation projects",
        "Vacation homes of Algiers residents",
        "Package with solar integration companies"
      ],
      implementation: [
        "Partner with smart device distributors",
        "Create tiered packages (Starter/Complete/Luxury)",
        "Build demonstration setup",
        "Use social media for marketing (Facebook, Instagram)",
        "Offer system management training"
      ],
      pricing: [
        "Starter package: 120,000 - 200,000 DZD",
        "Complete package: 280,000 - 450,000 DZD",
        "Luxury package: 600,000+ DZD",
        "Monthly monitoring: 5,000 - 12,000 DZD"
      ],
      risks: [
        "Limited target market size",
        "Higher sales cycle",
        "Import challenges for equipment"
      ]
    }
  ]

  const regionalFactors = {
    advantages: [
      "Limited local competition in specialized services",
      "Growing infrastructure investments in southern Algeria",
      "Strategic location on N1 highway (tourism and logistics)",
      "Energy sector presence (Sonatrach and contractors)",
      "Government incentives for businesses in southern regions"
    ],
    challenges: [
      "Smaller market size compared to northern cities",
      "Equipment procurement may require travel to larger cities",
      "Limited access to training and certification programs",
      "Seasonal temperature extremes affecting outdoor work"
    ],
    marketSize: {
      population: "≈43,000 in In Salah wilaya",
      businesses: "Estimated 500-800 registered businesses",
      growth: "Infrastructure development accelerating 2023-2030"
    }
  }

  const getStartedSteps = [
    {
      step: 1,
      title: "Legal Registration",
      items: [
        "Register at CNRC (Centre National du Registre de Commerce)",
        "Choose business structure (micro-entreprise recommended for start)",
        "Obtain tax identification (NIF)",
        "Register with CASNOS for social security"
      ]
    },
    {
      step: 2,
      title: "Certifications & Training",
      items: [
        "Get fiber optic certification (available in Algiers or online)",
        "Obtain security system installation certification",
        "Consider BICSI certification for structured cabling",
        "Manufacturer certifications (Hikvision, Huawei, etc.)"
      ]
    },
    {
      step: 3,
      title: "Equipment & Tools",
      items: [
        "Essential: Fusion splicer, OTDR, cable tester, crimping tools",
        "For surveillance: IP camera tester, PoE tester, NVR configuration tools",
        "Transportation: Reliable vehicle for equipment transport",
        "Safety equipment for outdoor installations"
      ]
    },
    {
      step: 4,
      title: "Marketing & Networking",
      items: [
        "Create Facebook business page (primary platform in Algeria)",
        "Join local business associations",
        "Network with construction companies and architects",
        "Build relationships with Algérie Télécom local office",
        "Attend regional business forums"
      ]
    }
  ]

  return (
    <>
      <Head>
        <title>Telecom Business Models - In Salah, Algeria</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header className="header">
          <h1>🌐 Telecom Business Opportunities</h1>
          <p className="subtitle">For FTTH & Camera Installation Specialists in In Salah, Algeria</p>
        </header>

        <section className="intro-section">
          <div className="regional-context">
            <h2>📍 Regional Context: In Salah</h2>
            <div className="context-grid">
              <div className="context-card advantages">
                <h3>✅ Advantages</h3>
                <ul>
                  {regionalFactors.advantages.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="context-card challenges">
                <h3>⚠️ Challenges</h3>
                <ul>
                  {regionalFactors.challenges.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="context-card market">
                <h3>📊 Market Size</h3>
                <ul>
                  <li><strong>Population:</strong> {regionalFactors.marketSize.population}</li>
                  <li><strong>Businesses:</strong> {regionalFactors.marketSize.businesses}</li>
                  <li><strong>Growth:</strong> {regionalFactors.marketSize.growth}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="models-section">
          <h2>💼 Business Model Options</h2>
          <p className="section-description">Click on any model to see detailed implementation plan</p>

          <div className="models-grid">
            {businessModels.map((model) => (
              <div
                key={model.id}
                className={`model-card ${selectedModel?.id === model.id ? 'selected' : ''}`}
                onClick={() => setSelectedModel(model)}
              >
                <div className="model-header">
                  <h3>{model.title}</h3>
                  <span className={`category-badge ${model.category.toLowerCase().replace(/\s+/g, '-')}`}>
                    {model.category}
                  </span>
                </div>
                <div className="model-meta">
                  <span className={`difficulty difficulty-${model.difficulty.toLowerCase()}`}>
                    {model.difficulty} Entry
                  </span>
                  <span className="investment">💰 {model.investment}</span>
                </div>
                <p className="model-description">{model.description}</p>
                <div className="revenue-estimate">
                  <strong>Est. Revenue:</strong> {model.revenue}
                </div>
              </div>
            ))}
          </div>
        </section>

        {selectedModel && (
          <section className="detail-section">
            <div className="detail-container">
              <button className="close-btn" onClick={() => setSelectedModel(null)}>✕</button>

              <h2>{selectedModel.title}</h2>
              <p className="detail-description">{selectedModel.description}</p>

              <div className="detail-grid">
                <div className="detail-card">
                  <h3>💪 Your Strengths</h3>
                  <ul>
                    {selectedModel.strengths.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-card">
                  <h3>🎯 Key Opportunities</h3>
                  <ul>
                    {selectedModel.opportunities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-card">
                  <h3>📋 Implementation Steps</h3>
                  <ol>
                    {selectedModel.implementation.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ol>
                </div>

                <div className="detail-card">
                  <h3>💵 Pricing Strategy</h3>
                  <ul>
                    {selectedModel.pricing.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-card risks">
                  <h3>⚠️ Risk Factors</h3>
                  <ul>
                    {selectedModel.risks.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="getting-started">
          <h2>🚀 Getting Started Guide</h2>
          <div className="steps-grid">
            {getStartedSteps.map((section) => (
              <div key={section.step} className="step-card">
                <div className="step-number">Step {section.step}</div>
                <h3>{section.title}</h3>
                <ul>
                  {section.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="recommendations">
          <h2>🎯 Recommended Approach</h2>
          <div className="recommendation-cards">
            <div className="rec-card best">
              <h3>🥇 Best Starting Point</h3>
              <h4>FTTH Installation & Maintenance Service</h4>
              <p><strong>Why:</strong></p>
              <ul>
                <li>Lowest barrier to entry</li>
                <li>Matches your existing skills exactly</li>
                <li>Immediate market demand</li>
                <li>Quick cash flow generation</li>
                <li>Build reputation and client base</li>
              </ul>
              <p><strong>Start with:</strong> Partner with Algérie Télécom as subcontractor while building direct client base.</p>
            </div>

            <div className="rec-card next">
              <h3>🥈 Next Expansion (6-12 months)</h3>
              <h4>Smart Security & Surveillance Solutions</h4>
              <p><strong>Why:</strong></p>
              <ul>
                <li>Leverage existing client relationships</li>
                <li>Higher margins than FTTH installation</li>
                <li>Recurring revenue from maintenance</li>
                <li>Less competition in In Salah</li>
              </ul>
              <p><strong>Strategy:</strong> Cross-sell to FTTH clients, package with network installations.</p>
            </div>

            <div className="rec-card avoid">
              <h3>⏳ Avoid Initially</h3>
              <h4>ISP Service Provider (WISP Model)</h4>
              <p><strong>Why:</strong></p>
              <ul>
                <li>High capital requirement</li>
                <li>Complex licensing process</li>
                <li>Significant ongoing operational costs</li>
                <li>Best pursued after establishing market presence</li>
              </ul>
              <p><strong>Consider:</strong> Only after 2-3 years of successful operations and accumulated capital.</p>
            </div>
          </div>
        </section>

        <section className="resources">
          <h2>📚 Key Resources for Algeria</h2>
          <div className="resources-grid">
            <div className="resource-card">
              <h3>Government & Regulatory</h3>
              <ul>
                <li><strong>CNRC:</strong> Business registration (cnrc.dz)</li>
                <li><strong>ARPT:</strong> Telecom regulatory authority</li>
                <li><strong>ARMP:</strong> Public procurement portal</li>
                <li><strong>ANSEJ:</strong> Youth entrepreneurship support (if eligible)</li>
              </ul>
            </div>
            <div className="resource-card">
              <h3>Key Partners</h3>
              <ul>
                <li><strong>Algérie Télécom:</strong> Main fiber infrastructure owner</li>
                <li><strong>Local distributors:</strong> Equipment suppliers in Algiers/Oran</li>
                <li><strong>Construction companies:</strong> For subcontracting opportunities</li>
                <li><strong>Chamber of Commerce:</strong> Networking and support</li>
              </ul>
            </div>
            <div className="resource-card">
              <h3>Online Communities</h3>
              <ul>
                <li>Facebook groups for Algerian entrepreneurs</li>
                <li>LinkedIn Algeria Tech Network</li>
                <li>Local WhatsApp business groups</li>
                <li>FTTH installation forums (international)</li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="footer">
          <p>💡 <strong>Next Action:</strong> Choose your starting model, register your business, and begin networking with local construction companies and Algérie Télécom.</p>
          <p className="footer-note">This analysis is based on Algeria's telecom market conditions as of 2025 and regional characteristics of In Salah.</p>
        </footer>
      </div>
    </>
  )
}
