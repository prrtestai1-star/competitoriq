import type { AnalysisRequest, AnalysisResult, Competitor, ForecastPoint, PricePoint } from './types'

const DEMO_COMPETITORS: Competitor[] = [
  {
    asin: 'B0DEMO0001',
    name: 'SonicWave Buds X2 ANC',
    brand: 'SonicWave (demo)',
    price: 2299,
    mrp: 5999,
    rating: 4.1,
    reviews: 18432,
    bsr: 14,
    fulfilment: 'FBA',
    features: ['32dB ANC', '40h total playback', 'Quad mic ENx', 'BT 5.3', 'IPX4'],
    batteryHours: 40,
    hasAnc: true,
    warrantyMonths: 12,
  },
  {
    asin: 'B0DEMO0002',
    name: 'Auralite Pods Air 3',
    brand: 'Auralite (demo)',
    price: 1799,
    mrp: 4499,
    rating: 3.9,
    reviews: 9210,
    bsr: 31,
    fulfilment: 'FBA',
    features: ['ENC calls', '50h total playback', 'Low-latency game mode', 'BT 5.3'],
    batteryHours: 50,
    hasAnc: false,
    warrantyMonths: 12,
  },
  {
    asin: 'B0DEMO0003',
    name: 'Nordic Beat Pro ANC',
    brand: 'Nordic Beat (demo)',
    price: 3499,
    mrp: 7999,
    rating: 4.3,
    reviews: 5640,
    bsr: 58,
    fulfilment: 'FBA',
    features: ['45dB Hybrid ANC', 'LDAC Hi-Res', '36h playback', 'Wireless charging', 'IPX5'],
    batteryHours: 36,
    hasAnc: true,
    warrantyMonths: 18,
  },
  {
    asin: 'B0DEMO0004',
    name: 'Volt Tune Max',
    brand: 'Volt (demo)',
    price: 1499,
    mrp: 3999,
    rating: 3.7,
    reviews: 22105,
    bsr: 22,
    fulfilment: 'Easy Ship',
    features: ['ENC calls', '60h total playback', 'Fast charge 10m=2h', 'IPX4'],
    batteryHours: 60,
    hasAnc: false,
    warrantyMonths: 6,
  },
]

const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']

function buildPriceHistory(target: number): PricePoint[] {
  const waves = [
    [0, 120, 60, -40, -90, 20, 80, 40, -60, -150, -320, -120],
    [0, 80, 100, 40, -20, 60, 90, 50, -30, -110, -260, -60],
    [0, 150, 200, 120, 80, 150, 210, 160, 50, -120, -400, -150],
    [0, 60, 40, 10, -30, 20, 50, 30, -40, -90, -200, -50],
  ]
  return MONTHS.map((month, i) => {
    const point: PricePoint = { date: `${month} ${i === 0 ? "'25" : "'26"}`, target }
    DEMO_COMPETITORS.forEach((c, ci) => {
      point[c.asin] = c.price + waves[ci][i]
    })
    return point
  })
}

function buildForecast(avg: number): ForecastPoint[] {
  const actual = [2320, 2290, 2260, 2240, 2180, 2050]
  const labels = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']
  const projected = [
    { date: 'Dec', forecast: 2150, spread: 120 },
    { date: 'Jan', forecast: 2210, spread: 190 },
    { date: 'Feb', forecast: 2180, spread: 260 },
  ]
  const scale = avg / 2274
  const points: ForecastPoint[] = labels.map((date, i) => ({ date, actual: Math.round(actual[i] * scale) }))
  points[points.length - 1].forecast = points[points.length - 1].actual
  points[points.length - 1].band = [points[points.length - 1].actual!, points[points.length - 1].actual!]
  projected.forEach((p) => {
    const f = Math.round(p.forecast * scale)
    const s = Math.round(p.spread * scale)
    points.push({ date: p.date, forecast: f, band: [f - s, f + s] })
  })
  return points
}

export function buildDemoAnalysis(request: AnalysisRequest): AnalysisResult {
  const prices = DEMO_COMPETITORS.map((c) => c.price)
  const avg = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
  const now = new Date().toISOString()

  return {
    id: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    source: 'demo',
    generatedAt: now,
    request,
    executive: {
      opportunityScore: 72,
      marketAttractiveness: 81,
      competitiveIntensity: 68,
      productViability: 74,
      verdict: 'Good Opportunity',
      verdictSummary:
        'Demand is strong and growing, but the mid-price ANC segment is crowded. Entry is viable with clear differentiation on call quality, fit comfort and after-sales service.',
      confidence: 78,
      evidenceCoverage: 84,
      dataPoints: 12480,
      sourcesAnalysed: [
        { label: 'Competitor listings', count: 4 },
        { label: 'Price observations', count: 1460 },
        { label: 'Customer reviews', count: 10850 },
        { label: 'Search & trend signals', count: 166 },
      ],
    },
    product: {
      details: [
        { label: 'Product', value: request.productName },
        { label: 'Marketplace', value: request.marketplace },
        { label: 'Category', value: request.category },
        { label: 'Target price', value: `₹${request.targetPrice.toLocaleString('en-IN')}` },
        { label: 'ASIN', value: request.asin || 'Not yet listed' },
        { label: 'Competitors tracked', value: String(DEMO_COMPETITORS.length) },
      ],
      features: [
        'Hybrid active noise cancellation',
        '40h combined battery life',
        'Bluetooth 5.3 multipoint',
        'Low-latency gaming mode',
        'IPX5 sweat resistance',
        'App-based EQ',
      ],
      strengths: [
        'Feature set matches category leaders at a lower price',
        'Multipoint connectivity is rare below ₹2,500',
        'IPX5 rating exceeds most direct competitors',
      ],
      weaknesses: [
        'No established brand recall or review base',
        'Battery life trails budget leaders (50-60h)',
        'App ecosystem requires ongoing maintenance',
      ],
      differentiation: [
        { title: 'Call clarity', detail: '27% of competitor complaints cite poor mic quality in noisy settings.' },
        { title: 'Fit & comfort', detail: 'Ship three tip sizes plus memory foam; ear fatigue is a recurring complaint.' },
        { title: 'Service promise', detail: '18-month replacement warranty with doorstep pickup addresses after-sales distrust.' },
      ],
    },
    competitors: DEMO_COMPETITORS,
    price: {
      history: buildPriceHistory(request.targetPrice),
      avgCompetitorPrice: avg,
      lowestCompetitorPrice: Math.min(...prices),
      highestCompetitorPrice: Math.max(...prices),
      suggestedMin: 1999,
      suggestedMax: 2399,
      positioning: 'Upper-mid value tier: priced below the ANC leader, above budget ENC-only models.',
    },
    forecast: {
      horizonDays: 90,
      method: 'Seasonal ARIMA ensemble on 12-month competitor price history (demo)',
      points: buildForecast(avg),
      confidenceLevel: 80,
      notes: [
        'Projected values are AI-generated estimates, not guaranteed future prices.',
        'A post-festive recovery is expected in January, followed by stabilisation.',
        'The band widens over time as uncertainty increases.',
      ],
    },
    market: {
      demand: [
        { label: 'Monthly search volume', value: '1.2M', trend: 'up', note: '+18% YoY' },
        { label: 'Category growth', value: '22%', trend: 'up', note: 'TWS segment, YoY' },
        { label: 'Avg. units / top listing', value: '9.4K', trend: 'flat', note: 'per month' },
        { label: 'New entrants (90d)', value: '37', trend: 'up', note: 'rising saturation' },
      ],
      trends: [
        { title: 'ANC moving downmarket', detail: 'ANC is becoming standard below ₹2,500, compressing premiums.', trend: 'up' },
        { title: 'Gaming latency focus', detail: 'Searches for "low latency earbuds" grew sharply among 18-24 buyers.', trend: 'up' },
        { title: 'Budget ENC fatigue', detail: 'Buyers are trading up from sub-₹1,500 models after quality issues.', trend: 'down' },
      ],
      seasonality: [
        { month: 'Jan', index: 82 }, { month: 'Feb', index: 74 }, { month: 'Mar', index: 79 },
        { month: 'Apr', index: 71 }, { month: 'May', index: 76 }, { month: 'Jun', index: 80 },
        { month: 'Jul', index: 92 }, { month: 'Aug', index: 88 }, { month: 'Sep', index: 96 },
        { month: 'Oct', index: 100 }, { month: 'Nov', index: 94 }, { month: 'Dec', index: 85 },
      ],
      opportunities: [
        'Festive (Sep-Nov) demand peak supports a launch with lightning deals',
        'Few listings combine multipoint, ANC and IPX5 below ₹2,500',
        'Tier-2/3 city demand is growing faster than metros',
      ],
      threats: [
        'Established brands run frequent deep discounts during sale events',
        'High return rates (8-11%) in the category erode margins',
        'Review velocity of incumbents makes ranking difficult early on',
      ],
    },
    voice: {
      sentiment: { positive: 61, neutral: 17, negative: 22 },
      reviewsAnalysed: 10850,
      positives: [
        { theme: 'Value for money', share: 38 },
        { theme: 'Battery life', share: 29 },
        { theme: 'Bass & sound', share: 24 },
        { theme: 'Quick pairing', share: 16 },
        { theme: 'Design & case', share: 12 },
      ],
      complaints: [
        { theme: 'Mic / call quality', share: 27 },
        { theme: 'Connectivity drops', share: 19 },
        { theme: 'Weak ANC', share: 15 },
        { theme: 'Ear fatigue / fit', share: 13 },
        { theme: 'Warranty claims', share: 11 },
      ],
      painPoints: [
        'Callers cannot hear clearly in traffic or offices',
        'One earbud stops charging after 4-6 months',
        'Slow, unresponsive warranty service',
      ],
      unmetNeeds: [
        'Reliable multipoint for laptop + phone switching',
        'Comfortable fit for 3+ hour use',
        'Transparent, fast replacement process',
      ],
    },
    substitutes: [
      {
        name: 'Neckband earphones',
        type: 'Direct substitute',
        priceMin: 899,
        priceMax: 1999,
        features: ['Long battery (30-40h)', 'Magnetic buds', 'Fast charge'],
        pros: ['Lower price', 'Hard to lose', 'Long battery'],
        cons: ['Less portable', 'Dated style', 'Rarely ANC'],
        opportunity: 'Position TWS as a portable upgrade for neckband owners.',
      },
      {
        name: 'Over-ear ANC headphones',
        type: 'Premium substitute',
        priceMin: 2999,
        priceMax: 8999,
        features: ['Strong ANC', 'Larger drivers', 'Long battery'],
        pros: ['Better ANC', 'Comfort for long use', 'Sound quality'],
        cons: ['Bulky', 'Hot in Indian summers', 'Higher price'],
        opportunity: 'Market "over-ear ANC in your pocket" for commuters.',
      },
      {
        name: 'Wired earphones (Type-C)',
        type: 'Budget substitute',
        priceMin: 299,
        priceMax: 999,
        features: ['No charging', 'Zero latency', 'In-line mic'],
        pros: ['Cheapest', 'Reliable', 'No battery'],
        cons: ['Cables', 'No ANC', 'Phones lacking ports'],
        opportunity: 'Highlight low-latency mode to win wired gamers.',
      },
    ],
    recommendations: {
      enter: true,
      enterRationale:
        'Strong demand and a clear feature gap in the ₹2,000-2,400 band outweigh the competitive pressure, provided the launch is differentiated.',
      recommendedPrice: 2199,
      priceRationale: `₹2,199 sits ${Math.round(((avg - 2199) / avg) * 100)}% below the average competitor price of ₹${avg.toLocaleString('en-IN')} while staying above budget ENC-only models.`,
      improvements: [
        'Upgrade to a 6-mic ENC array for call clarity',
        'Include three silicone tip sizes plus memory foam tips',
        'Extend total playback to 45h+',
        'Offer an 18-month warranty with doorstep replacement',
      ],
      differentiation: [
        'Lead messaging with "crystal-clear calls in traffic"',
        'Bundle a premium case and a 90-day comfort guarantee',
        'Use A+ content with call-quality comparison videos',
      ],
      risks: [
        'Price wars during sale events may compress margins below 18%',
        'A slow review ramp may limit visibility for 60-90 days',
        'Supplier quality variance on ANC chipsets',
      ],
      opportunities: [
        'Launch before the festive peak with Vine and coupon programmes',
        'Target Tier-2/3 cities with regional-language listings',
        'Cross-sell to gaming audiences through low-latency mode',
      ],
      finalRecommendation:
        'Enter the market at ₹2,199 with a call-quality-first positioning, 18-month warranty and festive-window launch. Re-evaluate after 60 days using conversion and return-rate data.',
      evidence: [
        { claim: 'Mic quality is the #1 complaint (27% of negative reviews)', source: 'Customer review analysis (demo)' },
        { claim: 'Avg. competitor price ₹' + avg.toLocaleString('en-IN'), source: 'Price history, 12 months (demo)' },
        { claim: 'Search volume +18% YoY', source: 'Search trend signals (demo)' },
        { claim: 'Festive months index 94-100', source: 'Seasonality model (demo)' },
      ],
    },
    delivery: {
      telegram: { status: 'not_configured', updatedAt: now },
      email: { status: 'pending', destination: request.email, updatedAt: now },
    },
  }
}

export const DEMO_REQUEST: AnalysisRequest = {
  productName: 'AeroPulse ANC Wireless Earbuds',
  marketplace: 'amazon.in',
  category: 'Electronics › Headphones › True Wireless Earbuds',
  targetPrice: 2499,
  asin: '',
  competitorAsins: DEMO_COMPETITORS.map((c) => c.asin),
  description: 'Hybrid ANC earbuds with multipoint Bluetooth 5.3 and IPX5 rating.',
  email: 'seller@example.com',
}
