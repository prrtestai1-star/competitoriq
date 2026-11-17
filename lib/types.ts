export type Marketplace = 'amazon.in' | 'amazon.com' | 'amazon.co.uk' | 'amazon.ae'

export interface AnalysisRequest {
  productName: string
  marketplace: Marketplace
  category: string
  targetPrice: number
  asin?: string
  competitorAsins: string[]
  description?: string
  email: string
}

export type Verdict = 'Good Opportunity' | 'Moderate Opportunity' | 'Avoid'
export type Trend = 'up' | 'down' | 'flat'
export type DeliveryStatus = 'delivered' | 'pending' | 'failed' | 'not_configured'

export interface Competitor {
  asin: string
  name: string
  brand: string
  price: number
  mrp: number
  rating: number
  reviews: number
  bsr: number
  fulfilment: 'FBA' | 'Easy Ship' | 'Self Ship'
  features: string[]
  batteryHours: number
  hasAnc: boolean
  warrantyMonths: number
}

export interface PricePoint {
  date: string
  [series: string]: number | string
}

export interface ForecastPoint {
  date: string
  actual?: number
  forecast?: number
  band?: [number, number]
}

export interface ThemeShare {
  theme: string
  share: number
}

export interface Substitute {
  name: string
  type: string
  priceMin: number
  priceMax: number
  features: string[]
  pros: string[]
  cons: string[]
  opportunity: string
}

export interface AnalysisResult {
  id: string
  source: 'demo' | 'live'
  generatedAt: string
  request: AnalysisRequest
  executive: {
    opportunityScore: number
    marketAttractiveness: number
    competitiveIntensity: number
    productViability: number
    verdict: Verdict
    verdictSummary: string
    confidence: number
    evidenceCoverage: number
    dataPoints: number
    sourcesAnalysed: { label: string; count: number }[]
  }
  product: {
    details: { label: string; value: string }[]
    features: string[]
    strengths: string[]
    weaknesses: string[]
    differentiation: { title: string; detail: string }[]
  }
  competitors: Competitor[]
  price: {
    history: PricePoint[]
    avgCompetitorPrice: number
    lowestCompetitorPrice: number
    highestCompetitorPrice: number
    suggestedMin: number
    suggestedMax: number
    positioning: string
  }
  forecast: {
    horizonDays: number
    method: string
    points: ForecastPoint[]
    confidenceLevel: number
    notes: string[]
  }
  market: {
    demand: { label: string; value: string; trend: Trend; note: string }[]
    trends: { title: string; detail: string; trend: Trend }[]
    seasonality: { month: string; index: number }[]
    opportunities: string[]
    threats: string[]
  }
  voice: {
    sentiment: { positive: number; neutral: number; negative: number }
    reviewsAnalysed: number
    positives: ThemeShare[]
    complaints: ThemeShare[]
    painPoints: string[]
    unmetNeeds: string[]
  }
  substitutes: Substitute[]
  recommendations: {
    enter: boolean
    enterRationale: string
    recommendedPrice: number
    priceRationale: string
    improvements: string[]
    differentiation: string[]
    risks: string[]
    opportunities: string[]
    finalRecommendation: string
    evidence: { claim: string; source: string }[]
  }
  delivery: {
    telegram: { status: DeliveryStatus; destination?: string; updatedAt: string }
    email: { status: DeliveryStatus; destination?: string; updatedAt: string }
  }
}
