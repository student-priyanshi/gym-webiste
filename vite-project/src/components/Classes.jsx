import './Classes.css'

export default function Classes() {
  const classes = [
    {
      id: 1,
      name: 'HIIT Training',
      duration: '45 min',
      level: 'Advanced',
      schedule: 'Mon, Wed, Fri - 6:00 PM',
      color: '#ff006e'
    },
    {
      id: 2,
      name: 'Yoga Flow',
      duration: '60 min',
      level: 'All Levels',
      schedule: 'Tue, Thu, Sat - 8:00 AM',
      color: '#8338ec'
    },
    {
      id: 3,
      name: 'Strength Training',
      duration: '50 min',
      level: 'Intermediate',
      schedule: 'Mon, Wed, Fri - 7:00 PM',
      color: '#ff006e'
    },
    {
      id: 4,
      name: 'Spinning Classes',
      duration: '45 min',
      level: 'All Levels',
      schedule: 'Daily - 6:30 PM',
      color: '#8338ec'
    },
    {
      id: 5,
      name: 'Boxing',
      duration: '55 min',
      level: 'Intermediate',
      schedule: 'Mon, Wed, Fri - 5:30 PM',
      color: '#ff006e'
    },
    {
      id: 6,
      name: 'Pilates',
      duration: '60 min',
      level: 'All Levels',
      schedule: 'Tue, Thu - 10:00 AM',
      color: '#8338ec'
    }
  ]

  return (
    <section className="classes" id="classes">
      <div className="classes-container">
        <h2 className="section-title">Our Classes</h2>
        <p className="section-subtitle">Choose from our diverse range of fitness classes</p>

        <div className="classes-grid">
          {classes.map(cls => (
            <div key={cls.id} className="class-card" style={{ borderColor: cls.color }}>
              <div className="class-header" style={{ backgroundColor: cls.color }}>
                <h3>{cls.name}</h3>
              </div>
              <div className="class-body">
                <div className="class-info">
                  <span className="info-label">Duration:</span>
                  <span className="info-value">{cls.duration}</span>
                </div>
                <div className="class-info">
                  <span className="info-label">Level:</span>
                  <span className="info-value">{cls.level}</span>
                </div>
                <div className="class-info">
                  <span className="info-label">Schedule:</span>
                  <span className="info-value">{cls.schedule}</span>
                </div>
                <button className="join-btn">Join Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
