import './Features.css'

export default function Features() {
  const features = [
    {
      id: 1,
      icon: '💪',
      title: 'Professional Trainers',
      description: 'Expert trainers with years of experience to guide you'
    },
    {
      id: 2,
      icon: '🏋️',
      title: 'Modern Equipment',
      description: 'State-of-the-art gym equipment for all fitness levels'
    },
    {
      id: 3,
      icon: '📱',
      title: 'Mobile App',
      description: 'Track your progress with our advanced fitness app'
    },
    {
      id: 4,
      icon: '🥗',
      title: 'Nutrition Plans',
      description: 'Personalized diet plans designed by nutritionists'
    },
    {
      id: 5,
      icon: '👥',
      title: 'Community',
      description: 'Join a supportive community of fitness enthusiasts'
    },
    {
      id: 6,
      icon: '⏱️',
      title: '24/7 Access',
      description: 'Access the gym anytime that works for you'
    }
  ]

  return (
    <section className="features">
      <div className="features-container">
        <h2 className="section-title">Why Choose FitForce?</h2>
        <p className="section-subtitle">Experience premium fitness training like never before</p>

        <div className="features-grid">
          {features.map(feature => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
