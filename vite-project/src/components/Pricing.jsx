import './Pricing.css'

export default function Pricing() {
  const plans = [
    {
      id: 1,
      name: 'Basic',
      price: '$29',
      period: '/month',
      features: [
        'Gym access 5 days/week',
        'Basic equipment access',
        'Email support',
        'Monthly progress check-in'
      ],
      popular: false
    },
    {
      id: 2,
      name: 'Premium',
      price: '$79',
      period: '/month',
      features: [
        '24/7 gym access',
        'All equipment access',
        'Personal trainer session x2',
        'Nutrition plan included',
        'Mobile app access',
        'Priority support'
      ],
      popular: true
    },
    {
      id: 3,
      name: 'Elite',
      price: '$129',
      period: '/month',
      features: [
        'All Premium features',
        'Personal trainer x4/week',
        'One-on-one nutrition coaching',
        'Custom workout plans',
        'Recovery coaching',
        'VIP lounge access'
      ],
      popular: false
    }
  ]

  return (
    <section className="pricing" id="pricing">
      <div className="pricing-container">
        <h2 className="section-title">Our Pricing Plans</h2>
        <p className="section-subtitle">Choose the perfect plan for your fitness journey</p>

        <div className="pricing-grid">
          {plans.map(plan => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <div className="price">
                <span className="amount">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              <button className={`pricing-btn ${plan.popular ? 'popular-btn' : ''}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
