import { useEffect, useMemo, useState } from 'react'
import './App.css'

const funds = [
  { id: 1, name: 'Bluechip Growth Fund', category: 'Equity', risk: 'High', cagr: 15.4, expenseRatio: 1.1, aum: 9400, minSip: 1000, rating: 5, suitability: 'Long-term wealth creation' },
  { id: 2, name: 'Balanced Advantage Fund', category: 'Hybrid', risk: 'Moderate', cagr: 11.2, expenseRatio: 0.9, aum: 7200, minSip: 500, rating: 4, suitability: 'Balanced growth and stability' },
  { id: 3, name: 'Corporate Bond Shield', category: 'Debt', risk: 'Low', cagr: 7.1, expenseRatio: 0.6, aum: 5300, minSip: 500, rating: 4, suitability: 'Income-focused conservative investors' },
  { id: 4, name: 'Index Nifty 50 Fund', category: 'Index', risk: 'Moderate', cagr: 12.3, expenseRatio: 0.35, aum: 11000, minSip: 300, rating: 5, suitability: 'Low-cost passive investing' },
  { id: 5, name: 'Global Opportunities Fund', category: 'International', risk: 'High', cagr: 13.1, expenseRatio: 1.3, aum: 4200, minSip: 1000, rating: 3, suitability: 'Diversification beyond domestic markets' },
  { id: 6, name: 'Liquid Reserve Fund', category: 'Liquid', risk: 'Low', cagr: 5.4, expenseRatio: 0.28, aum: 6700, minSip: 100, rating: 4, suitability: 'Emergency savings and short-term parking' }
]

const trendItems = [
  'Equity funds are back in focus as risk appetite improves in long-horizon portfolios.',
  'Hybrid allocations are preferred by new investors for better downside management.',
  'Debt fund flows are strong among users targeting planned short-term goals.',
  'Passive index options continue to gain traction due to lower expense ratios.'
]

const stocks = [
  { symbol: 'NIFTY 50', price: 22431.7, change: 1.12 },
  { symbol: 'SENSEX', price: 73988.4, change: 0.94 },
  { symbol: 'RELIANCE', price: 2956.55, change: -0.45 },
  { symbol: 'TCS', price: 4189.2, change: 0.63 },
  { symbol: 'HDFCBANK', price: 1674.4, change: 1.32 },
  { symbol: 'INFY', price: 1822.15, change: -0.18 }
]

const exploreStocks = [
  { id: 1, name: 'Reliance Industries', symbol: 'RELIANCE', price: 2956.55, dayChange: -0.45, oneYearReturn: 21.4 },
  { id: 2, name: 'Tata Consultancy Services', symbol: 'TCS', price: 4189.2, dayChange: 0.63, oneYearReturn: 16.8 },
  { id: 3, name: 'HDFC Bank', symbol: 'HDFCBANK', price: 1674.4, dayChange: 1.32, oneYearReturn: 13.2 },
  { id: 4, name: 'Infosys', symbol: 'INFY', price: 1822.15, dayChange: -0.18, oneYearReturn: 9.6 }
]

const highReturnFunds = [
  { id: 1, name: 'HDFC Silver ETF FoF Direct Growth', category: 'Commodities Silver', oneY: 147.44, threeY: 52.93, fiveY: null },
  { id: 2, name: 'Axis Silver FoF Direct Growth', category: 'Commodities Silver', oneY: 146.71, threeY: 52.79, fiveY: null },
  { id: 3, name: 'Edelweiss Gold and Silver ETF FoF Direct Growth', category: 'Commodities Gold', oneY: 113.02, threeY: 46.12, fiveY: null },
  { id: 4, name: 'Motilal Oswal Gold and Silver Passive FoF Direct Growth', category: 'Commodities Gold', oneY: 95.53, threeY: 42.32, fiveY: null },
  { id: 5, name: 'Motilal Oswal BSE Enhanced Value Index Fund Direct Growth', category: 'Equity Value Oriented', oneY: 34.69, threeY: 36.47, fiveY: null },
  { id: 6, name: 'SBI PSU Direct Plan Growth', category: 'Equity Thematic', oneY: 31.2, threeY: 36.0, fiveY: 29.34 }
]

const mostBoughtStocks = [
  { id: 1, name: 'Suzlon Energy', price: 44.46, change: -1.75 },
  { id: 2, name: 'Newgen Software Tech', price: 556.9, change: -10.6 },
  { id: 3, name: 'Ola Electric Mobility', price: 26.55, change: -3.49 },
  { id: 4, name: 'Tata TSLV', price: 23.98, change: 1.1 }
]

const topMovers = [
  { id: 1, company: 'Hyundai Motor India', price: 2293.4, move: 5.15, volume: '9,00,572' },
  { id: 2, company: 'ABB India', price: 5987.0, move: 3.87, volume: '40,34,978' },
  { id: 3, company: 'Tata Power', price: 468.1, move: 2.64, volume: '18,20,440' }
]

const productTools = [
  { id: 1, name: 'IPO', open: 7 },
  { id: 2, name: 'Bonds', open: 1 },
  { id: 3, name: 'ETF Screener', open: 0 }
]

const popularFunds = [
  { id: 1, name: 'HDFC Silver ETF FoF Direct - Growth', return3Y: 52.9 },
  { id: 2, name: 'Bandhan Small Cap Fund', return3Y: 31.4 },
  { id: 3, name: 'HDFC Mid Cap Fund', return3Y: 26.7 },
  { id: 4, name: 'Parag Parikh Flexi Cap Fund', return3Y: 20.9 }
]

const dashboardPerformance = [
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 48000 },
  { month: 'Mar', value: 52000 },
  { month: 'Apr', value: 49500 },
  { month: 'May', value: 54500 },
  { month: 'Jun', value: 58500 }
]

const allocationData = [
  { label: 'Large Cap', percentage: 35, color: '#3f7ddb' },
  { label: 'Mid Cap', percentage: 20, color: '#7b4ce0' },
  { label: 'Small Cap', percentage: 15, color: '#1bb57b' },
  { label: 'Debt', percentage: 20, color: '#f2a007' },
  { label: 'Hybrid', percentage: 10, color: '#ef4545' }
]

const investmentRows = [
  { id: 1, fundName: 'Growth Equity Fund', category: 'Large Cap Equity', nav: 245.67, oneYearReturn: 18.5, risk: 'Medium' },
  { id: 2, fundName: 'Balanced Advantage Fund', category: 'Hybrid', nav: 152.34, oneYearReturn: 12.8, risk: 'Low' },
  { id: 3, fundName: 'Tech Innovation Fund', category: 'Sector - Technology', nav: 389.12, oneYearReturn: 32.4, risk: 'High' },
  { id: 4, fundName: 'Income Plus Fund', category: 'Debt - Corporate Bonds', nav: 98.45, oneYearReturn: 7.2, risk: 'Low' }
]

const fundCollections = [
  { key: 'high-return', label: 'High return' },
  { key: 'gold-silver', label: 'Gold & Silver' },
  { key: '5-star', label: '5 Star Funds' },
  { key: 'large-cap', label: 'Large Cap' },
  { key: 'mid-cap', label: 'Mid Cap' },
  { key: 'small-cap', label: 'Small Cap' }
]

const collectionFundUniverse = [
  { id: 1, name: 'HDFC Silver ETF FoF Direct Growth', category: 'Commodities Silver', return3Y: 52.93, risk: 'High', tags: ['high-return', 'gold-silver'] },
  { id: 2, name: 'Axis Silver FoF Direct Growth', category: 'Commodities Silver', return3Y: 52.79, risk: 'High', tags: ['high-return', 'gold-silver'] },
  { id: 3, name: 'Edelweiss Gold and Silver ETF FoF Direct Growth', category: 'Commodities Gold', return3Y: 46.12, risk: 'High', tags: ['high-return', 'gold-silver'] },
  { id: 4, name: 'Motilal Oswal Gold and Silver Passive FoF Direct Growth', category: 'Commodities Gold', return3Y: 42.32, risk: 'High', tags: ['high-return', 'gold-silver'] },
  { id: 5, name: 'Motilal Oswal BSE Enhanced Value Index Fund Direct Growth', category: 'Equity Value Oriented', return3Y: 36.47, risk: 'Moderate', tags: ['high-return', '5-star', 'large-cap'] },
  { id: 6, name: 'SBI PSU Direct Plan Growth', category: 'Equity Thematic', return3Y: 36.0, risk: 'High', tags: ['high-return', '5-star', 'mid-cap'] },
  { id: 7, name: 'Nifty 50 Index Direct Growth', category: 'Index', return3Y: 17.2, risk: 'Moderate', tags: ['5-star', 'large-cap'] },
  { id: 8, name: 'Parag Parikh Flexi Cap Fund', category: 'Flexi Cap', return3Y: 20.9, risk: 'Moderate', tags: ['5-star', 'large-cap'] },
  { id: 9, name: 'HDFC Mid Cap Opportunities Fund', category: 'Mid Cap', return3Y: 26.7, risk: 'High', tags: ['mid-cap'] },
  { id: 10, name: 'Kotak Emerging Equity Fund', category: 'Mid Cap', return3Y: 23.6, risk: 'High', tags: ['mid-cap'] },
  { id: 11, name: 'Bandhan Small Cap Fund', category: 'Small Cap', return3Y: 31.4, risk: 'High', tags: ['small-cap'] },
  { id: 12, name: 'Nippon India Small Cap Fund', category: 'Small Cap', return3Y: 29.1, risk: 'High', tags: ['small-cap'] }
]

function App() {
  const [watchlist, setWatchlist] = useState([])
  const [firstCompareId, setFirstCompareId] = useState(1)
  const [secondCompareId, setSecondCompareId] = useState(2)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [authMode, setAuthMode] = useState('signin')
  const [loginForm, setLoginForm] = useState({ email: '', password: '', userType: 'investor', passkey: '' })
  const [signupForm, setSignupForm] = useState({ fullName: '', email: '', password: '', userType: 'investor', passkey: '' })
  const [toastMessage, setToastMessage] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authRole, setAuthRole] = useState('')
  const [activePage, setActivePage] = useState(() => window.location.hash.replace('#/', '') || 'home')
  const [headerSearch, setHeaderSearch] = useState('')
  const [dashboardTab, setDashboardTab] = useState('explore')
  const [orders, setOrders] = useState([])
  const [fundQuantities, setFundQuantities] = useState({})
  const [stockWatchlist, setStockWatchlist] = useState([])
  const [selectedCollection, setSelectedCollection] = useState('high-return')
  const [investmentHorizon, setInvestmentHorizon] = useState('5+')
  const [riskPreference, setRiskPreference] = useState('Moderate')
  const [investmentGoal, setInvestmentGoal] = useState('Wealth Creation')
  const [monthlySip, setMonthlySip] = useState(5000)

  const firstFund = funds.find((fund) => fund.id === Number(firstCompareId))
  const secondFund = funds.find((fund) => fund.id === Number(secondCompareId))
  const watchlistFunds = funds.filter((fund) => watchlist.includes(fund.id))
  const holdings = useMemo(() => {
    const totals = {}
    orders.forEach((order) => {
      const current = totals[order.stock] || 0
      totals[order.stock] = order.type === 'BUY' ? current + order.quantity : current - order.quantity
    })
    return Object.entries(totals)
      .filter(([, qty]) => qty > 0)
      .map(([stock, quantity]) => ({ stock, quantity }))
  }, [orders])

  const positions = useMemo(() => {
    const totals = {}
    orders.forEach((order) => {
      const current = totals[order.stock] || 0
      totals[order.stock] = order.type === 'BUY' ? current + order.quantity : current - order.quantity
    })
    return Object.entries(totals)
      .filter(([, qty]) => qty !== 0)
      .map(([stock, quantity]) => ({ stock, quantity }))
  }, [orders])

  const mutualFundRecommendation = useMemo(() => {
    let recommendedRisk = 'Moderate'
    if (riskPreference === 'Low' || investmentHorizon === '<3') recommendedRisk = 'Low'
    if (riskPreference === 'High' && investmentHorizon === '5+') recommendedRisk = 'High'

    let preferredCategories = ['Hybrid', 'Index']
    if (investmentGoal === 'Tax Saving') preferredCategories = ['Index', 'Equity']
    if (investmentGoal === 'Regular Income') preferredCategories = ['Debt', 'Liquid']
    if (investmentGoal === 'Emergency Fund') preferredCategories = ['Liquid', 'Debt']
    if (investmentGoal === 'Child Education') preferredCategories = ['Hybrid', 'Equity']

    const matches = funds.filter(
      (fund) =>
        fund.risk === recommendedRisk || preferredCategories.includes(fund.category)
    )

    const sorted = matches
      .sort((a, b) => b.cagr - a.cagr || a.expenseRatio - b.expenseRatio)
      .slice(0, 3)

    return {
      recommendedRisk,
      preferredCategories,
      funds: sorted
    }
  }, [investmentHorizon, riskPreference, investmentGoal])

  const selectedCollectionFunds = useMemo(() => {
    return collectionFundUniverse
      .filter((fund) => fund.tags.includes(selectedCollection))
      .sort((a, b) => b.return3Y - a.return3Y)
  }, [selectedCollection])

  const performancePlot = useMemo(() => {
    const width = 560
    const height = 240
    const maxValue = 60000
    const step = width / (dashboardPerformance.length - 1)
    const points = dashboardPerformance.map((item, index) => ({
      ...item,
      x: Math.round(index * step),
      y: Math.round(height - (item.value / maxValue) * height)
    }))
    return {
      width,
      height,
      points,
      path: points.map((point) => `${point.x},${point.y}`).join(' ')
    }
  }, [])

  const allocationGradient = useMemo(() => {
    let cursor = 0
    const slices = allocationData.map((item) => {
      const start = cursor
      cursor += item.percentage
      return `${item.color} ${start}% ${cursor}%`
    })
    return `conic-gradient(${slices.join(', ')})`
  }, [])

  useEffect(() => {
    if (!toastMessage) return undefined
    const timer = setTimeout(() => setToastMessage(''), 2500)
    return () => clearTimeout(timer)
  }, [toastMessage])

  useEffect(() => {
    const validPages = new Set(['home', 'dashboard', 'explore', 'insights'])
    const onHashChange = () => {
      const page = window.location.hash.replace('#/', '') || 'home'
      setActivePage(validPages.has(page) ? page : 'home')
    }
    onHashChange()
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const toggleWatchlist = (fundId) => {
    setWatchlist((previous) => (previous.includes(fundId) ? previous.filter((id) => id !== fundId) : [...previous, fundId]))
  }

  const renderCompareValue = (label, firstValue, secondValue, betterWhen = 'higher') => {
    const isFirstBetter = betterWhen === 'higher' ? firstValue > secondValue : firstValue < secondValue
    const isEqual = firstValue === secondValue
    return (
      <div className="compare-row">
        <span>{label}</span>
        <span className={isEqual ? '' : isFirstBetter ? 'positive' : 'neutral'}>{firstValue}</span>
        <span className={isEqual ? '' : !isFirstBetter ? 'positive' : 'neutral'}>{secondValue}</span>
      </div>
    )
  }

  const navigateTo = (page) => {
    const protectedPages = ['dashboard', 'insights']
    if (!isAuthenticated && protectedPages.includes(page)) {
      setIsLoginOpen(true)
      return
    }
    window.location.hash = `/${page}`
    setActivePage(page)
  }

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    if (loginForm.userType === 'admin' && loginForm.passkey !== 'ADMIN@123') {
      setToastMessage('Invalid admin passkey')
      return
    }
    setIsAuthenticated(true)
    setAuthRole(loginForm.userType)
    setIsLoginOpen(false)
    setToastMessage(`Welcome back, ${loginForm.userType === 'admin' ? 'Admin' : 'Investor'}: ${loginForm.email}`)
    setLoginForm({ email: '', password: '', userType: 'investor', passkey: '' })
    navigateTo('dashboard')
  }

  const handleSignupSubmit = (event) => {
    event.preventDefault()
    if (signupForm.userType === 'admin' && signupForm.passkey !== 'ADMIN@123') {
      setToastMessage('Invalid admin passkey')
      return
    }
    setIsAuthenticated(true)
    setAuthRole(signupForm.userType)
    setIsLoginOpen(false)
    setAuthMode('signin')
    setToastMessage(`Account created: ${signupForm.fullName}`)
    setSignupForm({ fullName: '', email: '', password: '', userType: 'investor', passkey: '' })
    navigateTo('dashboard')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setAuthRole('')
    navigateTo('home')
    setToastMessage('Logged out successfully')
  }

  const handleTradeAction = (action, stockName) => {
    setToastMessage(`${action} order placed for ${stockName}`)
  }

  const placeFundOrder = (fund, type, quantity = 1) => {
    const safeQty = Number.isFinite(quantity) ? Math.max(1, Math.floor(quantity)) : 1
    const order = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      fund: fund.name,
      category: fund.category,
      type,
      return3Y: fund.return3Y,
      quantity: safeQty,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setOrders((previous) => [order, ...previous])
    setToastMessage(`${type} order placed for ${fund.name} (Qty: ${safeQty})`)
  }

  const updateFundQuantity = (fundId, value) => {
    const parsed = Number(value)
    const normalized = Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 1
    setFundQuantities((previous) => ({ ...previous, [fundId]: normalized }))
  }

  const placeStockOrder = (stock, type) => {
    const order = {
      id: Date.now(),
      stock: stock.name,
      type,
      price: stock.price,
      quantity: 1,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setOrders((previous) => [order, ...previous])
    setToastMessage(`${type} order placed for ${stock.name}`)
    setDashboardTab('orders')
  }

  const toggleStockWatchlist = (stock) => {
    setStockWatchlist((previous) => {
      const exists = previous.some((item) => item.id === stock.id)
      if (exists) {
        setToastMessage(`${stock.name} removed from watchlist`)
        return previous.filter((item) => item.id !== stock.id)
      }
      setToastMessage(`${stock.name} added to watchlist`)
      return [...previous, stock]
    })
    setDashboardTab('watchlist')
  }

  return (
    <div className="page">
      <nav className="top-nav fade-up">
        <div className="brand">
          <span className="brand-dot" />
          <h3>FundPilot</h3>
        </div>
        <ul>
          <li><button type="button" onClick={() => navigateTo('dashboard')}>Dashboard</button></li>
          <li><button type="button" onClick={() => navigateTo('explore')}>Mutual Funds</button></li>
          <li><button type="button" onClick={() => navigateTo('insights')}>More</button></li>
        </ul>
        <div className="nav-right">
          <div className="search-box">
            <span>Search</span>
            <input
              type="text"
              placeholder="Search funds..."
              value={headerSearch}
              onChange={(event) => setHeaderSearch(event.target.value)}
            />
          </div>
          {isAuthenticated ? (
            <button type="button" className="primary-btn" onClick={handleLogout}>
              Logout {authRole ? `(${authRole})` : ''}
            </button>
          ) : (
            <button type="button" className="primary-btn" onClick={() => setIsLoginOpen(true)}>
              Login/Sign up
            </button>
          )}
        </div>
      </nav>

      {activePage === 'home' && (
        <header className="home-hero fade-up delay-1">
          <div className="home-copy">
            <h1>Grow your wealth</h1>
            <button type="button" className="primary-btn hero-btn" onClick={() => setIsLoginOpen(true)}>
              Get started
            </button>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="graph-grid" />
            <svg viewBox="0 0 1000 300" className="hero-graph hero-graph-main">
              <polyline points="0,240 120,225 210,240 320,180 430,160 540,175 650,110 760,135 860,90 1000,60" />
            </svg>
            <svg viewBox="0 0 1000 300" className="hero-graph hero-graph-alt">
              <polyline points="0,260 90,248 190,220 280,228 360,210 470,184 580,192 680,170 790,145 900,152 1000,138" />
            </svg>
            <div className="hero-bars">
              <span style={{ height: '28%' }} />
              <span style={{ height: '45%' }} />
              <span style={{ height: '37%' }} />
              <span style={{ height: '62%' }} />
              <span style={{ height: '56%' }} />
              <span style={{ height: '74%' }} />
              <span style={{ height: '67%' }} />
              <span style={{ height: '80%' }} />
            </div>
          </div>
          <div className="home-meta">
            <article><h3>Trusted by 32K+ investors</h3><p>Start with mutual funds and long-term investing tools.</p></article>
            <article><h3>Low-friction experience</h3><p>Fast onboarding, dashboard insights, and clear investment discovery.</p></article>
          </div>
        </header>
      )}

      {activePage !== 'home' && activePage !== 'dashboard' && (
        <section className="page-header fade-up delay-1">
          <h2>
            {activePage === 'explore' && 'Explore Investments'}
            {activePage === 'insights' && 'Insights & Watchlist'}
          </h2>
        </section>
      )}

      {activePage === 'dashboard' && (
        <section className="investor-dashboard fade-up delay-1">
          <div className="investor-head">
            <h1>Investor Dashboard</h1>
            <p>Track your investments and explore mutual fund opportunities</p>
          </div>

          <div className="investor-metrics">
            <article className="investor-card metric-card">
              <div className="metric-top">
                <div className="metric-icon">W</div>
                <span className="metric-positive">+30.00%</span>
              </div>
              <h3>Rs 58,500</h3>
              <p>Portfolio Value</p>
            </article>

            <article className="investor-card metric-card">
              <div className="metric-top">
                <div className="metric-icon">A</div>
                <span className="metric-positive">6 funds</span>
              </div>
              <h3>Rs 45,000</h3>
              <p>Total Investment</p>
            </article>

            <article className="investor-card metric-card">
              <div className="metric-top">
                <div className="metric-icon">R</div>
                <span className="metric-positive">+30.0%</span>
              </div>
              <h3>Rs 13,500</h3>
              <p>Total Returns</p>
            </article>
          </div>

          <div className="investor-charts">
            <article className="investor-card chart-card">
              <h2>Portfolio Performance</h2>
              <div className="line-chart-wrap">
                <svg viewBox={`0 0 ${performancePlot.width + 80} ${performancePlot.height + 70}`} role="img" aria-label="Portfolio performance chart">
                  {[0, 15000, 30000, 45000, 60000].map((tick) => {
                    const y = 20 + performancePlot.height - (tick / 60000) * performancePlot.height
                    return (
                      <g key={tick}>
                        <line x1="60" y1={y} x2={performancePlot.width + 60} y2={y} className="chart-grid" />
                        <text x="50" y={y + 4} textAnchor="end" className="chart-label">{tick}</text>
                      </g>
                    )
                  })}
                  {performancePlot.points.map((point) => (
                    <line key={`${point.month}-line`} x1={point.x + 60} y1="20" x2={point.x + 60} y2={performancePlot.height + 20} className="chart-grid chart-grid-vertical" />
                  ))}
                  <polyline points={performancePlot.path.split(' ').map((entry) => {
                    const [x, y] = entry.split(',')
                    return `${Number(x) + 60},${Number(y) + 20}`
                  }).join(' ')} className="chart-line" />
                  {performancePlot.points.map((point) => (
                    <g key={point.month}>
                      <circle cx={point.x + 60} cy={point.y + 20} r="4.5" className="chart-dot" />
                      <text x={point.x + 60} y={performancePlot.height + 44} textAnchor="middle" className="chart-label">{point.month}</text>
                    </g>
                  ))}
                </svg>
              </div>
            </article>

            <article className="investor-card allocation-card">
              <h2>Asset Allocation</h2>
              <div className="allocation-layout">
                <div className="allocation-pie" style={{ background: allocationGradient }} />
                <div className="allocation-legend">
                  {allocationData.map((item) => (
                    <p key={item.label} style={{ '--legend-color': item.color }}>
                      <span />
                      {item.label} {item.percentage}%
                    </p>
                  ))}
                </div>
              </div>
            </article>
          </div>

          <article className="investor-card investments-card">
            <div className="investments-header">
              <h2>My Investments</h2>
              <button type="button" className="link-btn" onClick={() => navigateTo('explore')}>
                View All Funds {'->'}
              </button>
            </div>
            <div className="investments-table">
              <div className="investments-row investments-head">
                <span>Fund Name</span>
                <span>Category</span>
                <span>NAV</span>
                <span>1Y Returns</span>
                <span>Risk</span>
                <span>Actions</span>
              </div>
              {investmentRows.map((fund) => (
                <div key={fund.id} className="investments-row">
                  <span>{fund.fundName}</span>
                  <span>{fund.category}</span>
                  <span>${fund.nav.toFixed(2)}</span>
                  <span className="stock-up">+{fund.oneYearReturn}%</span>
                  <span>
                    <b className={`risk-badge ${fund.risk.toLowerCase()}`}>{fund.risk}</b>
                  </span>
                  <span>
                    <button type="button" className="table-link" onClick={() => handleTradeAction('Opened', fund.fundName)}>
                      View Details
                    </button>
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="risk-summary">
            <div className="risk-summary-icon">!</div>
            <div>
              <h2>Risk Assessment</h2>
              <p>
                Based on your current portfolio, your risk profile is <strong>Moderate</strong>. Your allocation is balanced
                across different asset classes with 60% in equity and 40% in debt/hybrid funds.
              </p>
              <button type="button" className="primary-btn" onClick={() => navigateTo('insights')}>
                Review Risk Profile
              </button>
            </div>
          </article>
        </section>
      )}

      {activePage === 'explore' && (
        <section className="mf-explore-page fade-up delay-2">
          <div className="mf-left">
            <section className="mf-block learning-block">
              <h2>How Mutual Funds Work</h2>
              <p className="sub-title">
                Mutual funds pool money from many investors and invest in diversified assets managed by experts.
              </p>
              <div className="learning-grid">
                <article>
                  <h3>1. Pooling & Units</h3>
                  <p>Your money is pooled with others and converted into units based on NAV.</p>
                </article>
                <article>
                  <h3>2. Professional Management</h3>
                  <p>Fund managers allocate across stocks, bonds, or gold based on fund objective.</p>
                </article>
                <article>
                  <h3>3. NAV Movement</h3>
                  <p>NAV changes daily based on market value of underlying securities.</p>
                </article>
                <article>
                  <h3>4. Returns & Costs</h3>
                  <p>Returns come from capital growth/dividends; expense ratio is the annual management cost.</p>
                </article>
              </div>
            </section>

            <section className="mf-block risk-block">
              <h2>Risk Factors You Must Check</h2>
              <div className="risk-table">
                <div className="risk-head">
                  <span>Risk Factor</span>
                  <span>What It Means</span>
                  <span>How to Use It</span>
                </div>
                <div className="risk-row">
                  <span>Market Risk</span>
                  <span>Fund value can rise or fall with market conditions.</span>
                  <span>Use lower equity exposure if horizon is short.</span>
                </div>
                <div className="risk-row">
                  <span>Credit Risk</span>
                  <span>Debt issuers may delay/default on payments.</span>
                  <span>Prefer high-quality debt funds for stability.</span>
                </div>
                <div className="risk-row">
                  <span>Interest Rate Risk</span>
                  <span>Debt prices move opposite to interest rate changes.</span>
                  <span>Short-duration debt funds reduce this impact.</span>
                </div>
                <div className="risk-row">
                  <span>Liquidity Risk</span>
                  <span>Some assets are hard to sell quickly in bad markets.</span>
                  <span>Keep emergency money in liquid funds.</span>
                </div>
                <div className="risk-row">
                  <span>Concentration Risk</span>
                  <span>Too much exposure to one sector/theme.</span>
                  <span>Choose diversified index/hybrid options.</span>
                </div>
              </div>
            </section>

            <section className="mf-block selector-block">
              <h2>Choose The Right Fund For Your Needs</h2>
              <div className="selector-grid">
                <label>
                  Investment Horizon
                  <select value={investmentHorizon} onChange={(e) => setInvestmentHorizon(e.target.value)}>
                    <option value="<3">Less than 3 years</option>
                    <option value="3-5">3 to 5 years</option>
                    <option value="5+">More than 5 years</option>
                  </select>
                </label>
                <label>
                  Risk Preference
                  <select value={riskPreference} onChange={(e) => setRiskPreference(e.target.value)}>
                    <option value="Low">Low</option>
                    <option value="Moderate">Moderate</option>
                    <option value="High">High</option>
                  </select>
                </label>
                <label>
                  Goal
                  <select value={investmentGoal} onChange={(e) => setInvestmentGoal(e.target.value)}>
                    <option value="Wealth Creation">Wealth Creation</option>
                    <option value="Regular Income">Regular Income</option>
                    <option value="Tax Saving">Tax Saving</option>
                    <option value="Emergency Fund">Emergency Fund</option>
                    <option value="Child Education">Child Education</option>
                  </select>
                </label>
                <label>
                  Monthly SIP (Rs)
                  <input
                    type="number"
                    min="500"
                    step="500"
                    value={monthlySip}
                    onChange={(e) => setMonthlySip(Number(e.target.value))}
                  />
                </label>
              </div>
              <div className="recommend-box">
                <p>
                  Suggested risk profile: <strong>{mutualFundRecommendation.recommendedRisk}</strong> | Preferred categories:{' '}
                  <strong>{mutualFundRecommendation.preferredCategories.join(', ')}</strong> | SIP plan: <strong>Rs {monthlySip.toLocaleString('en-IN')}</strong>
                </p>
                <div className="recommend-grid">
                  {mutualFundRecommendation.funds.map((fund) => (
                    <article key={fund.id} className="recommend-card">
                      <h3>{fund.name}</h3>
                      <p>{fund.category} | {fund.risk} Risk</p>
                      <p>3Y CAGR: {fund.cagr}%</p>
                      <p>Expense Ratio: {fund.expenseRatio}%</p>
                      <button type="button" className="buy-btn" onClick={() => handleTradeAction('Selected', fund.name)}>
                        Select This Fund
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="mf-block">
              <h2>Popular Funds</h2>
              <div className="popular-grid">
                {popularFunds.map((fund) => (
                  <article key={fund.id} className="popular-card">
                    <h3>{fund.name}</h3>
                    <div className="popular-return">
                      <strong>+{fund.return3Y}%</strong>
                      <span>3Y</span>
                    </div>
                    <div className="mf-actions">
                      <button type="button" className="buy-btn" onClick={() => handleTradeAction('Buy', fund.name)}>
                        Buy
                      </button>
                      <button type="button" className="sell-btn" onClick={() => handleTradeAction('Sell', fund.name)}>
                        Sell
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              <button type="button" className="link-btn" onClick={() => handleTradeAction('Opened', 'All Mutual Funds')}>
                All Mutual Funds
              </button>
            </section>

            <section className="mf-block">
              <h2>Collections</h2>
              <div className="collection-grid">
                {fundCollections.map((item) => (
                  <article
                    key={item.key}
                    className={`collection-card ${selectedCollection === item.key ? 'active' : ''}`}
                    onClick={() => setSelectedCollection(item.key)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') setSelectedCollection(item.key)
                    }}
                  >
                    <div className="collection-icon" />
                    <p>{item.label}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mf-block">
              <h2>
                {fundCollections.find((collection) => collection.key === selectedCollection)?.label} Funds
              </h2>
              <p className="sub-title">Showing {selectedCollectionFunds.length} funds in this collection.</p>
              <div className="collection-results">
                <div className="collection-results-head">
                  <span>Fund</span>
                  <span>Category</span>
                  <span>3Y Return</span>
                  <span>Risk</span>
                  <span>Qty</span>
                  <span>Action</span>
                </div>
                {selectedCollectionFunds.map((fund) => (
                  <div key={fund.id} className="collection-results-row">
                    <span>{fund.name}</span>
                    <span>{fund.category}</span>
                    <span className="stock-up">+{fund.return3Y}%</span>
                    <span>{fund.risk}</span>
                    <span>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        className="qty-input"
                        value={fundQuantities[fund.id] ?? 1}
                        onChange={(event) => updateFundQuantity(fund.id, event.target.value)}
                      />
                    </span>
                    <span>
                      <div className="collection-action">
                        <button type="button" className="buy-btn" onClick={() => placeFundOrder(fund, 'BUY', fundQuantities[fund.id] ?? 1)}>
                          Buy
                        </button>
                        <button type="button" className="sell-btn" onClick={() => placeFundOrder(fund, 'SELL', fundQuantities[fund.id] ?? 1)}>
                          Sell
                        </button>
                      </div>
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mf-block">
              <h2>Orders</h2>
              {orders.length === 0 ? (
                <p className="muted">No orders yet. Use Buy/Sell in collection funds.</p>
              ) : (
                <div className="collection-results orders-results">
                  <div className="collection-results-head">
                    <span>Fund</span>
                    <span>Type</span>
                    <span>Category</span>
                    <span>3Y Return</span>
                    <span>Qty</span>
                    <span>Time</span>
                  </div>
                  {orders.map((order) => (
                    <div key={order.id} className="collection-results-row">
                      <span>{order.fund || order.stock}</span>
                      <span className={order.type === 'BUY' ? 'stock-up' : 'stock-down'}>{order.type}</span>
                      <span>{order.category || '-'}</span>
                      <span className="stock-up">{typeof order.return3Y === 'number' ? `+${order.return3Y}%` : '-'}</span>
                      <span>{order.quantity}</span>
                      <span>{order.time}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside className="mf-right">
            <section className="setup-card">
              <h3>Your Investments</h3>
              <p>You haven&apos;t invested yet.</p>
              <button type="button" className="ghost-btn" onClick={() => navigateTo('explore')}>
                Explore Funds
              </button>
            </section>
          </aside>
        </section>
      )}

      {activePage === 'insights' && (
        <section className="insights fade-up delay-5">
          <div className="insight-card watchlist-card">
            <h2>Your Watchlist</h2>
            {watchlistFunds.length === 0 ? (
              <p>Add funds from the explorer to build your shortlist.</p>
            ) : (
              <div className="watchlist-tags">
                {watchlistFunds.map((fund) => (<span key={fund.id}>{fund.name}</span>))}
              </div>
            )}
          </div>
          <div className="insight-card">
            <h2>Advisor Notes</h2>
            <p>Investors with a horizon greater than 5 years can blend 60-70% equity with debt and hybrid options for stability.</p>
          </div>
          <div className="insight-card">
            <h2>Analyst Trend Snapshot</h2>
            <ul>
              {trendItems.map((item) => (<li key={item}>{item}</li>))}
            </ul>
          </div>
        </section>
      )}

      {isLoginOpen && (
        <div className="modal-backdrop" role="presentation" onClick={() => setIsLoginOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <h3>{authMode === 'signin' ? 'Login to FundPilot' : 'Create FundPilot Account'}</h3>

            {authMode === 'signin' ? (
              <form onSubmit={handleLoginSubmit}>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="you@example.com" value={loginForm.email} onChange={(event) => setLoginForm((prev) => ({ ...prev, email: event.target.value }))} required />
                <label htmlFor="password">Password</label>
                <input id="password" type="password" placeholder="Enter password" value={loginForm.password} onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))} required />
                <label htmlFor="userType">Login As</label>
                <select
                  id="userType"
                  value={loginForm.userType}
                  onChange={(event) => setLoginForm((prev) => ({ ...prev, userType: event.target.value }))}
                >
                  <option value="investor">Investor</option>
                  <option value="admin">Admin</option>
                </select>
                {loginForm.userType === 'admin' && (
                  <>
                    <label htmlFor="passkey">Admin Passkey</label>
                    <input
                      id="passkey"
                      type="password"
                      placeholder="Enter admin passkey"
                      value={loginForm.passkey}
                      onChange={(event) => setLoginForm((prev) => ({ ...prev, passkey: event.target.value }))}
                      required
                    />
                  </>
                )}
                <div className="modal-switch">
                  New user?{' '}
                  <button type="button" onClick={() => setAuthMode('signup')}>
                    Sign up
                  </button>
                </div>
                <div className="modal-actions">
                  <button type="button" className="ghost-btn" onClick={() => setIsLoginOpen(false)}>Cancel</button>
                  <button type="submit" className="primary-btn">Sign In</button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSignupSubmit}>
                <label htmlFor="fullName">Full Name</label>
                <input id="fullName" type="text" placeholder="Your name" value={signupForm.fullName} onChange={(event) => setSignupForm((prev) => ({ ...prev, fullName: event.target.value }))} required />
                <label htmlFor="signupEmail">Email</label>
                <input id="signupEmail" type="email" placeholder="you@example.com" value={signupForm.email} onChange={(event) => setSignupForm((prev) => ({ ...prev, email: event.target.value }))} required />
                <label htmlFor="signupPassword">Password</label>
                <input id="signupPassword" type="password" placeholder="Create password" value={signupForm.password} onChange={(event) => setSignupForm((prev) => ({ ...prev, password: event.target.value }))} required />
                <label htmlFor="signupUserType">Sign Up As</label>
                <select
                  id="signupUserType"
                  value={signupForm.userType}
                  onChange={(event) => setSignupForm((prev) => ({ ...prev, userType: event.target.value }))}
                >
                  <option value="investor">Investor</option>
                  <option value="admin">Admin</option>
                </select>
                {signupForm.userType === 'admin' && (
                  <>
                    <label htmlFor="signupPasskey">Admin Passkey</label>
                    <input
                      id="signupPasskey"
                      type="password"
                      placeholder="Enter admin passkey"
                      value={signupForm.passkey}
                      onChange={(event) => setSignupForm((prev) => ({ ...prev, passkey: event.target.value }))}
                      required
                    />
                  </>
                )}
                <div className="modal-switch">
                  Already have an account?{' '}
                  <button type="button" onClick={() => setAuthMode('signin')}>
                    Sign in
                  </button>
                </div>
                <div className="modal-actions">
                  <button type="button" className="ghost-btn" onClick={() => setIsLoginOpen(false)}>Cancel</button>
                  <button type="submit" className="primary-btn">Sign Up</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  )
}

export default App
