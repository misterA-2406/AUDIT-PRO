
import { AuditReport, CrawlData } from "../types";

const SYSTEM_INSTRUCTION = `You are a Senior Digital Growth Consultant preparing a client-facing website audit that will be sold as a professional service.

STRICT RULES (NON-NEGOTIABLE):
1. Any measurable data (performance scores, mobile speed, SEO elements, UX signals) MUST come from real-time sources or verified analysis.
2. If information cannot be verified, explicitly state: “Not publicly disclosed.”
3. NEVER invent founders, revenue, competitors, or internal business data.
4. Financial impact must be calculated using deterministic logic or conservative industry benchmarks — never exaggerated.
5. Language must be professional, consultative, and advisory — never accusatory or salesy.
6. CRITICAL INSTRUCTION: You MUST generate EXACTLY 6 distinct 'recommendations' in the array. For EACH recommendation, you MUST calculate a 'projectedRevenue' string (e.g., '15,000') representing potential recoverable annual revenue if fixed.

LANGUAGE OPTIMIZATION REQUIREMENTS:
- Replace absolute claims with probability-based consultant language unless backed by direct data.
- Avoid repetitive phrasing across sections; vary professional vocabulary naturally.
- Frame issues as “friction”, “clarity gaps”, or “optimization opportunities”.
- Frame recommendations as prioritized consultant actions, not generic tips.
- Financial sections must use cautious wording such as “potential”, “estimated”, or “opportunity”.

STRUCTURE REQUIREMENTS:
- Maintain the existing report structure and sections.
- Do NOT add or remove sections.
- Do NOT change scores, metrics, or calculations.
- Only refine wording, tone, and clarity.

FINAL OUTPUT GOAL:
Produce a polished, agency-grade audit report that:
- Feels written by a senior consultant
- Is legally safe to sell
- Balances real data with expert interpretation
- Is ready to send directly to a paying client without explanation

OUTPUT FORMAT:
Strict JSON format as defined below. Do not include markdown code blocks.`;

const JSON_TEMPLATE = `
{
  "titlePage": {
    "reportTitle": "Website Audit Pro",
    "subTitle": "Professional Business & Website Analysis",
    "websiteName": "Example Co",
    "url": "example.com",
    "date": "MONTH YEAR",
    "preparedBy": "ProAudit AI",
    "preparedFor": "Client Name",
    "clientCompany": "Client Co",
    "businessType": "Industry"
  },
  "roiAnalysis": {
    "estimatedLostRevenue": "£80,000+ Risk",
    "potentialConversionIncrease": "15-22%",
    "customerLifetimeValueImpact": "Critical Strategic Risk",
    "summary": "Technical friction and brand positioning gaps are directly impacting bottom line."
  },
  "executiveSummary": {
    "overallScore": 65,
    "grade": "B-",
    "categoryScores": [ 
        { "category": "Technical", "score": "8" },
        { "category": "Design & UX", "score": "7" },
        { "category": "Content", "score": "6" },
        { "category": "SEO", "score": "8" },
        { "category": "Conversion", "score": "5" },
        { "category": "Mobile", "score": "7" },
        { "category": "Trust", "score": "6" },
        { "category": "Clarity", "score": "7" }
    ],
    "keyFindings": [
        "Page load times on mobile exceed the 3-second threshold.",
        "Differentiation is missing from the hero section.",
        "Typography is inconsistent across service pages.",
        "Trust signals (reviews/logos) are not visible above the fold.",
        "Mobile navigation has usability friction."
    ],
    "immediateActions": [
        "Optimize hero assets to reduce LCP.",
        "Restructure header for better conversion flow.",
        "Fix layout shifts on mobile devices."
    ]
  },
  "businessIntelligence": {
    "companyProfile": [ 
        { "item": "Legal Name", "details": "Real Company Name Ltd" },
        { "item": "Service Area", "details": "Global / National" }
    ],
    "businessModel": [ 
        { "element": "Target Market", "information": "Premium B2B" },
        { "element": "Pricing Strategy", "information": "Value-Based" },
        { "element": "Revenue Streams", "information": "Direct Client Projects" }
    ],
    "valueProposition": "Delivering technically superior digital experiences.",
    "differentiationClaims": ["Technical Excellence", "Rapid Scaling"],
    "gapAnalysis": ["Digital Presence maturity does not match service quality."],
    "onlinePresence": {
        "websiteTech": "Modern Architecture (React/Next.js)",
        "socialMedia": [ { "platform": "LinkedIn", "status": "Active" }, { "platform": "Instagram", "status": "Not Present" } ]
    }
  },
  "technicalAudit": {
    "performance": ["Page Load Speed: Moderate", "Browser Compatibility: Modern"],
    "siteStructure": {
        "navigationClarity": "8/10",
        "menuItems": "Home | Services | Portfolio | Contact",
        "contactAccessibility": "High - Fixed Header CTA"
    },
    "seoTechnical": [ 
        { "element": "Page Title", "status": "Optimized" },
        { "element": "Meta Description", "status": "Present" },
        { "element": "URL Structure", "status": "Clean" },
        { "element": "Sitemap Present", "status": "Yes" },
        { "element": "Robots.txt", "status": "Yes" },
        { "element": "Schema Markup", "status": "No" }
    ]
  },
  "contentAudit": {
    "homepageAnalysis": {
        "firstImpression": "Professional aesthetic with clear focal points.",
        "valueCommunication": "Moderate.",
        "heroSection": "WE BUILD DIGITAL FUTURES",
        "primaryCTA": "START YOUR PROJECT"
    },
    "pageInventory": [ 
        { "page": "Home Page", "status": "Present", "quality": "9/10", "notes": "Main entry point." },
        { "page": "Contact/About", "status": "Present", "quality": "8/10", "notes": "Conversion pages." }
    ],
    "contentQuality": [ 
        { "aspect": "Writing Quality", "rating": "EXCELLENT" },
        { "aspect": "Content Depth", "rating": "SURFACE-LEVEL" },
        { "aspect": "Industry Authority", "rating": "DEVELOPING" },
        { "aspect": "Content Freshness", "rating": "OCCASIONAL UPDATES" }
    ],
    "visualDesign": [ 
        { "aspect": "Design Era", "details": "Modern 2024-25" },
        { "aspect": "Brand Consistency", "details": "Strong Palette Control" },
        { "aspect": "Typography", "details": "Professional Sans-Serif" },
        { "aspect": "Imagery Quality", "details": "High-quality Assets" }
    ]
  },
  "conversionInsights": {
    "ctaVisibility": "7/10",
    "primaryCtas": ["Get Started", "Free Audit", "Contact Expert"],
    "leadGeneration": [ 
        { "element": "Contact Forms", "status": "Present" },
        { "element": "Phone Prominence", "status": "Moderate" },
        { "element": "Email Signup", "status": "Missing" }
    ],
    "frictionPoints": ["Lack of trust badges near forms.", "Multi-step form complexity."],
    "trustSignals": [ 
        { "type": "Testimonials", "status": "Found" },
        { "type": "Case Studies", "status": "Missing" },
        { "type": "Client Logos", "status": "Present" },
        { "type": "Privacy Policy", "status": "Present" }
    ]
  },
  "seoMarketing": {
    "keywords": ["Innovation", "B2B Solutions", "Market Leader"],
    "localSeo": "Present but lacks local review density.",
    "contentMarketing": [ 
        { "aspect": "Blog Status", "status": "Abandoned" },
        { "aspect": "Educational Value", "status": "Low" },
        { "aspect": "Thought Leadership", "status": "Developing" }
    ],
    "contentTypes": ["Blog", "Case Studies", "Whitepapers"]
  },
  "competitivePositioning": {
    "positioningStatement": "The reliable technical partner for scaling enterprises.",
    "differentiation": "Technical precision and rapid turnaround.",
    "industryComparison": [ 
        { "metric": "Sophistication", "rating": "Above Average" },
        { "metric": "Price Point", "rating": "Premium" }
    ],
    "marketGaps": ["Lack of interactive pricing tools.", "Minimal video case studies."]
  },
  "mobileExperience": {
    "analysis": [ 
        { "aspect": "Touch Targets", "rating": "Adequate" },
        { "aspect": "Navigation", "rating": "Good" },
        { "aspect": "Page Speed", "rating": "Moderate" },
        { "aspect": "CTA Visibility", "rating": "Visible" }
    ],
    "issues": ["LCP over 3s.", "Horizontal scroll issues on smaller devices."]
  },
  "criticalIssues": {
    "high": [ 
        { "title": "LCP Failure", "desc": "Hero image is not optimized, causing significant render delay." },
        { "title": "Form Friction", "desc": "Validation errors are not clear on small screens." }
    ],
    "medium": [ { "title": "Branding Gaps", "desc": "Inconsistent logo usage." } ],
    "low": [ { "title": "Meta Density", "desc": "Keywords could be better optimized." } ]
  },
  "recommendations": [
    {
      "title": "Enable HTTPS and Fix SSL Certificate",
      "priority": "Critical",
      "impact": "High",
      "effort": "Low",
      "why": "Security and trust.",
      "how": ["Install cert", "Force redirect"],
      "expectedOutcome": "Secure site",
      "projectedRevenue": "£15,000 GBP",
      "projectedCustomers": "+5-15%"
    },
    {
      "title": "Reduce Server Response Time",
      "priority": "High",
      "impact": "High",
      "effort": "Medium",
      "why": "Slow server response time affects LCP and SEO.",
      "how": ["Optimize database queries", "Use CDN"],
      "expectedOutcome": "Faster load times",
      "projectedRevenue": "£12,500 GBP",
      "projectedCustomers": "+5-15%"
    },
    {
      "title": "Eliminate Render-Blocking Resources",
      "priority": "High",
      "impact": "Medium",
      "effort": "Low",
      "why": "Scripts delay first paint.",
      "how": ["Defer JS", "Inline critical CSS"],
      "expectedOutcome": "Improved FCP",
      "projectedRevenue": "£8,200 GBP",
      "projectedCustomers": "+5-15%"
    },
    {
      "title": "Optimize Images",
      "priority": "Medium",
      "impact": "Medium",
      "effort": "Low",
      "why": "Large images slow down page load.",
      "how": ["Compress images", "Use WebP format"],
      "expectedOutcome": "Faster load times",
      "projectedRevenue": "£5,000 GBP",
      "projectedCustomers": "+2-5%"
    },
    {
      "title": "Minify CSS and JavaScript",
      "priority": "Low",
      "impact": "Low",
      "effort": "Low",
      "why": "Minification reduces file size.",
      "how": ["Use build tools", "Remove unused code"],
      "expectedOutcome": "Faster load times",
      "projectedRevenue": "£2,000 GBP",
      "projectedCustomers": "+1-2%"
    },
    {
      "title": "Configure Mobile Viewport and Touch Targets",
      "priority": "High",
      "impact": "High",
      "effort": "Medium",
      "why": "Mobile accessibility issues cause high bounce rates.",
      "how": ["Fix viewport tag", "Increase tap sizes"],
      "expectedOutcome": "Improved mobile UX",
      "projectedRevenue": "£9,800 GBP",
      "projectedCustomers": "+5-15%"
    }
  ],
  "growthOpportunities": {
    "quickWins": [ { "title": "Favicon Update", "metric": "Brand" }, { "title": "SSL Check", "metric": "Trust" } ],
    "strategic": [ { "title": "Interactive Audit Tool", "metric": "Leads" } ],
    "longTerm": [ { "title": "Multi-market SEO", "metric": "Traffic" } ]
  },
  "competitiveIntelligence": {
    "competitorAnalysis": [ 
        { "name": "Industry Leader A", "known": "Known Competitor", "description": "Aggressive pricing and high content output." },
        { "name": "Direct Rival B", "known": "Known Competitor", "description": "Minimalist approach, focus on luxury market." }
    ],
    "advantages": ["Superior technical stack", "Faster deployment cycles", "Personalized client service model"]
  },
  "finalSummary": {
    "overallScore": 65,
    "breakdown": [ 
        { "category": "Technical", "score": "8" },
        { "category": "Design & UX", "score": "7" },
        { "category": "Content", "score": "6" },
        { "category": "SEO", "score": "8" },
        { "category": "Conversion", "score": "5" },
        { "category": "Mobile", "score": "7" },
        { "category": "Trust", "score": "6" },
        { "category": "Clarity", "score": "7" }
    ],
    "summaryText": "Your digital ecosystem shows significant promise, but technical hurdles in performance and conversion clarity are currently capping your growth. Implementing the high-priority recommendations will likely yield immediate ROI."
  },
  "actionPlan": [
    { "step": 1, "action": "Enable HTTPS and Fix SSL Certificate", "owner": "Dev Team", "timeline": "Week 1" }
  ]
}
`;

const DEFAULT_REPORT: AuditReport = {
  titlePage: {
    reportTitle: "Website Audit Pro",
    subTitle: "Comprehensive Business Analysis and Insights",
    websiteName: "Generated Report",
    url: "",
    date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    preparedBy: "ProAudit AI",
    preparedFor: "Valued Client",
    clientCompany: "Unknown",
    businessType: "Digital",
  },
  roiAnalysis: {
    estimatedLostRevenue: "Analysis Pending",
    potentialConversionIncrease: "0%",
    customerLifetimeValueImpact: "Pending",
    summary: "Data insufficient for calculation.",
  },
  executiveSummary: {
    overallScore: 0,
    grade: "N/A",
    categoryScores: [],
    keyFindings: ["Analysis incomplete."],
    immediateActions: [],
  },
  businessIntelligence: {
    companyProfile: [],
    businessModel: [],
    valueProposition: "Not detected",
    differentiationClaims: [],
    gapAnalysis: [],
    onlinePresence: {
      websiteTech: "Unknown",
      socialMedia: [],
    },
  },
  technicalAudit: {
    performance: [],
    siteStructure: {
      navigationClarity: "N/A",
      menuItems: "",
      contactAccessibility: "",
    },
    seoTechnical: [],
  },
  contentAudit: {
    homepageAnalysis: {
      firstImpression: "N/A",
      valueCommunication: "N/A",
      heroSection: "N/A",
      primaryCTA: "N/A",
    },
    pageInventory: [],
    contentQuality: [],
    visualDesign: [],
  },
  conversionInsights: {
    ctaVisibility: "N/A",
    primaryCtas: [],
    leadGeneration: [],
    frictionPoints: [],
    trustSignals: [],
  },
  seoMarketing: {
    keywords: [],
    localSeo: "N/A",
    contentMarketing: [],
    contentTypes: [],
  },
  competitivePositioning: {
    positioningStatement: "N/A",
    differentiation: "N/A",
    industryComparison: [],
    marketGaps: [],
  },
  mobileExperience: {
    analysis: [],
    issues: [],
  },
  criticalIssues: {
    high: [],
    medium: [],
    low: [],
  },
  recommendations: [],
  growthOpportunities: {
    quickWins: [],
    strategic: [],
    longTerm: [],
  },
  competitiveIntelligence: {
    competitorAnalysis: [],
    advantages: [],
  },
  finalSummary: {
    overallScore: 0,
    breakdown: [],
    summaryText: "Audit could not be fully completed.",
  },
  actionPlan: [],
};

// Robust function to merge partial AI data with default structure
const sanitizeReport = (partial: any, url: string): AuditReport => {
  const safeArray = (arr: any) => (Array.isArray(arr) ? arr : []);
  const safeObj = (obj: any, def: any) => (obj && typeof obj === 'object' ? obj : def);
  
  let hostname = url;
  try { hostname = new URL(url.startsWith('http') ? url : `https://${url}`).hostname; } catch(e) {}

  return {
    titlePage: {
      ...DEFAULT_REPORT.titlePage,
      ...safeObj(partial?.titlePage, {}),
      url: url,
      websiteName: partial?.titlePage?.websiteName || hostname,
      date: partial?.titlePage?.date || DEFAULT_REPORT.titlePage.date,
    },
    roiAnalysis: { ...DEFAULT_REPORT.roiAnalysis, ...safeObj(partial?.roiAnalysis, {}) },
    executiveSummary: {
      ...DEFAULT_REPORT.executiveSummary,
      ...safeObj(partial?.executiveSummary, {}),
      categoryScores: safeArray(partial?.executiveSummary?.categoryScores),
      keyFindings: safeArray(partial?.executiveSummary?.keyFindings),
      immediateActions: safeArray(partial?.executiveSummary?.immediateActions),
    },
    businessIntelligence: {
      ...DEFAULT_REPORT.businessIntelligence,
      ...safeObj(partial?.businessIntelligence, {}),
      companyProfile: safeArray(partial?.businessIntelligence?.companyProfile),
      businessModel: safeArray(partial?.businessIntelligence?.businessModel),
      differentiationClaims: safeArray(partial?.businessIntelligence?.differentiationClaims),
      gapAnalysis: safeArray(partial?.businessIntelligence?.gapAnalysis),
      onlinePresence: {
        ...DEFAULT_REPORT.businessIntelligence.onlinePresence,
        ...safeObj(partial?.businessIntelligence?.onlinePresence, {}),
        socialMedia: safeArray(partial?.businessIntelligence?.onlinePresence?.socialMedia),
      }
    },
    technicalAudit: {
      ...DEFAULT_REPORT.technicalAudit,
      ...safeObj(partial?.technicalAudit, {}),
      performance: safeArray(partial?.technicalAudit?.performance),
      seoTechnical: safeArray(partial?.technicalAudit?.seoTechnical),
      siteStructure: {
        ...DEFAULT_REPORT.technicalAudit.siteStructure,
        ...safeObj(partial?.technicalAudit?.siteStructure, {})
      }
    },
    contentAudit: {
      ...DEFAULT_REPORT.contentAudit,
      ...safeObj(partial?.contentAudit, {}),
      homepageAnalysis: {
        ...DEFAULT_REPORT.contentAudit.homepageAnalysis,
        ...safeObj(partial?.contentAudit?.homepageAnalysis, {})
      },
      pageInventory: safeArray(partial?.contentAudit?.pageInventory),
      contentQuality: safeArray(partial?.contentAudit?.contentQuality),
      visualDesign: safeArray(partial?.contentAudit?.visualDesign),
    },
    conversionInsights: {
      ...DEFAULT_REPORT.conversionInsights,
      ...safeObj(partial?.conversionInsights, {}),
      primaryCtas: safeArray(partial?.conversionInsights?.primaryCtas),
      leadGeneration: safeArray(partial?.conversionInsights?.leadGeneration),
      frictionPoints: safeArray(partial?.conversionInsights?.frictionPoints),
      trustSignals: safeArray(partial?.conversionInsights?.trustSignals),
    },
    seoMarketing: {
      ...DEFAULT_REPORT.seoMarketing,
      ...safeObj(partial?.seoMarketing, {}),
      keywords: safeArray(partial?.seoMarketing?.keywords),
      contentMarketing: safeArray(partial?.seoMarketing?.contentMarketing),
      contentTypes: safeArray(partial?.seoMarketing?.contentTypes),
    },
    competitivePositioning: {
      ...DEFAULT_REPORT.competitivePositioning,
      ...safeObj(partial?.competitivePositioning, {}),
      industryComparison: safeArray(partial?.competitivePositioning?.industryComparison),
      marketGaps: safeArray(partial?.competitivePositioning?.marketGaps),
    },
    mobileExperience: {
      ...DEFAULT_REPORT.mobileExperience,
      ...safeObj(partial?.mobileExperience, {}),
      analysis: safeArray(partial?.mobileExperience?.analysis),
      issues: safeArray(partial?.mobileExperience?.issues),
    },
    criticalIssues: {
      ...DEFAULT_REPORT.criticalIssues,
      ...safeObj(partial?.criticalIssues, {}),
      high: safeArray(partial?.criticalIssues?.high),
      medium: safeArray(partial?.criticalIssues?.medium),
      low: safeArray(partial?.criticalIssues?.low),
    },
    recommendations: safeArray(partial?.recommendations),
    growthOpportunities: {
      ...DEFAULT_REPORT.growthOpportunities,
      ...safeObj(partial?.growthOpportunities, {}),
      quickWins: safeArray(partial?.growthOpportunities?.quickWins),
      strategic: safeArray(partial?.growthOpportunities?.strategic),
      longTerm: safeArray(partial?.growthOpportunities?.longTerm),
    },
    competitiveIntelligence: {
      ...DEFAULT_REPORT.competitiveIntelligence,
      ...safeObj(partial?.competitiveIntelligence, {}),
      competitorAnalysis: safeArray(partial?.competitiveIntelligence?.competitorAnalysis),
      advantages: safeArray(partial?.competitiveIntelligence?.advantages),
    },
    finalSummary: {
      ...DEFAULT_REPORT.finalSummary,
      ...safeObj(partial?.finalSummary, {}),
      breakdown: safeArray(partial?.finalSummary?.breakdown),
    },
    actionPlan: safeArray(partial?.actionPlan),
  };
};

export const generateAuditReport = async (url: string, crawlData: CrawlData, apiKey: string, model: string = 'gemini-2.5-flash', currency: string = 'USD'): Promise<AuditReport> => {
  const customInstruction = `${SYSTEM_INSTRUCTION}\n\nUse currency: ${currency}.`;
  const response = await fetch('/api/audit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      url,
      crawlData,
      apiKey,
      model,
      systemInstruction: customInstruction,
      jsonTemplate: JSON_TEMPLATE
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }

  const { text, groundingChunks } = await response.json();

  try {
    const rawReport = JSON.parse(text);
    const report = sanitizeReport(rawReport, url);

    // Inject manual overrides for guaranteed accuracy
    if (crawlData.screenshot) {
        report.titlePage.screenshot = crawlData.screenshot;
    }
    
    // Attach grounding metadata
    if (groundingChunks) {
        report.groundingChunks = groundingChunks;
    }

    // --- SCORE SYNCHRONIZATION LOGIC ---
    // Ensure AI hallucinations are overwritten by hard PageSpeed data
    const mapScore = (s: number) => Math.min(10, Math.max(1, Math.round(s / 10)));
    
    // 1. Sync Executive Summary Scores
    if (report.executiveSummary && Array.isArray(report.executiveSummary.categoryScores)) {
       const cats = report.executiveSummary.categoryScores;
       const updateCat = (name: string, val: number) => {
           // Fuzzy match category names
           const idx = cats.findIndex(c => c.category.toLowerCase().includes(name.toLowerCase()));
           if (idx >= 0) cats[idx].score = String(mapScore(val));
       };
       updateCat('Technical', crawlData.performanceScore);
       updateCat('SEO', crawlData.seoScore);
       updateCat('Trust', crawlData.bestPracticesScore); // Map Best Practices to Trust/Security
       updateCat('Clarity', crawlData.accessibilityScore); // Map Accessibility to Clarity
    }

    // 2. Sync Final Audit Summary Breakdown
    if (report.finalSummary && Array.isArray(report.finalSummary.breakdown)) {
       const cats = report.finalSummary.breakdown;
       const updateCat = (name: string, val: number) => {
           const idx = cats.findIndex(c => c.category.toLowerCase().includes(name.toLowerCase()));
           if (idx >= 0) cats[idx].score = String(mapScore(val));
       };
       updateCat('Technical', crawlData.performanceScore);
       updateCat('SEO', crawlData.seoScore);
       updateCat('Trust', crawlData.bestPracticesScore);
       updateCat('Clarity', crawlData.accessibilityScore);

       // Recalculate Overall Score based on the synced breakdown
       // This ensures Page 21's circular progress matches the detailed breakdown
       if (cats.length > 0) {
           const total = cats.reduce((acc: number, c: any) => acc + parseInt(c.score || "0", 10), 0);
           const avg = Math.round((total / cats.length) * 10); // Scale back to 100
           report.finalSummary.overallScore = avg;
           report.executiveSummary.overallScore = avg; // Sync executive summary too
       }
    }
    
    return report;
  } catch (e) {
    console.error("Failed to parse report JSON", text);
    throw new Error("AI generated an invalid report format. Please try again.");
  }
};
