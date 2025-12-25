import './Trainers.css'

export default function Trainers() {
  const trainers = [
    {
      id: 1,
      name: 'Alex Johnson',
      specialty: 'Strength Training',
      image: '👨‍🏫',
      bio: '10+ years experience in competitive weightlifting'
    },
    {
      id: 2,
      name: 'Sarah Smith',
      specialty: 'HIIT & Cardio',
      image: '👩‍🏫',
      bio: 'Certified fitness instructor and marathon runner'
    },
    {
      id: 3,
      name: 'Mike Chen',
      specialty: 'Yoga & Flexibility',
      image: '👨‍🏫',
      bio: 'Expert in mind-body fitness and wellness'
    },
    {
      id: 4,
      name: 'Emily Davis',
      specialty: 'Nutrition & Wellness',
      image: '👩‍🏫',
      bio: 'Certified nutritionist and health coach'
    }
  ]

  return (
    <section className="trainers" id="trainers">
      <div className="trainers-container">
        <h2 className="section-title">Meet Our Expert Trainers</h2>
        <p className="section-subtitle">Learn from the best in the fitness industry</p>

        <div className="trainers-grid">
          {trainers.map(trainer => (
            <div key={trainer.id} className="trainer-card">
              <div className="trainer-image">{trainer.image}</div>
              <h3>{trainer.name}</h3>
              <p className="trainer-specialty">{trainer.specialty}</p>
              <p className="trainer-bio">{trainer.bio}</p>
              <button className="trainer-btn">Book Session</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
