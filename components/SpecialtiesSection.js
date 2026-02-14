'use client'

export default function SpecialtiesSection() {
  const specialties = [
    {
      title: 'Self-Esteem',
      description:
        "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
      image:
        'https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/166607b6-21a7-4e30-8c74-9c911c9f33fb/milles-studio-GU-Q4-SQFTg-unsplash.jpg',
      focalPoint: '14.2% 57.6%',
    },
    {
      title: 'Relationships',
      description:
        "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
      image:
        'https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/f53aed66-5bd9-43e0-b00b-3a3537fed68d/ori-song-LPbKfdQJS2E-unsplash.jpg',
      focalPoint: '53.6% 100%',
    },
    {
      title: 'Burnout',
      description:
        "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
      image:
        'https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/515651b9-4001-47ae-8ca1-2a6ff8f2bef0/ivana-cajina--wn1PECo5-U-unsplash.jpg',
      focalPoint: '50% 50%',
    },
  ]

  return (
    <section className="specialties-section" style={{ backgroundColor: 'hsl(30, 55.56%, 96.47%)' }}>
      {/* Section Title */}
      <div className="specialties-title">
        <p>My Specialties</p>
      </div>

      {/* Cards Grid */}
      <ul className="specialties-grid">
        {specialties.map((item, index) => (
          <li key={index} className="specialties-card">
            {/* Text Content (content-first) */}
            <div className="specialties-card-content">
              <div className="specialties-card-text">
                <h2 className="specialties-card-title">{item.title}</h2>
                <div className="specialties-card-description">
                  <p>{item.description}</p>
                </div>
              </div>
            </div>

            {/* Circular Image */}
            <div className="specialties-card-media">
              <div className="specialties-card-media-inner">
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    display: 'block',
                    objectPosition: item.focalPoint,
                  }}
                  loading="lazy"
                />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .specialties-section {
          min-height: 100px;
          padding-top: 6.6vmax;
          padding-bottom: 6.6vmax;
          background-color: hsl(30, 55.56%, 96.47%) !important;
          color: hsla(95.29, 45.95%, 14.51%, 1);
        }

        .specialties-title {
          padding-bottom: 50px;
          text-align: center;
        }

        .specialties-title p {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(28px, 4vw, 48px);
          font-weight: 500;
          line-height: 1.2;
          color: hsla(95.29, 45.95%, 14.51%, 1);
        }

        .specialties-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          list-style: none;
          margin: 0 auto;
          padding: 0;
          max-width: 1500px;
          padding-left: 4vw;
          padding-right: 4vw;
        }

        @media (min-width: 576px) {
          .specialties-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 768px) {
          .specialties-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .specialties-card {
          padding: 20px;
          border: 1px solid hsla(95.29, 45.95%, 14.51%, 1);
          display: flex;
          flex-direction: column;
          align-items: stretch;
        }

        .specialties-card-content {
          flex: 1;
        }

        .specialties-card-text {
          width: 100%;
        }

        .specialties-card-title {
          font-family: 'Gopher', sans-serif;
          font-size: 1.2rem;
          font-weight: 500;
          line-height: 1.3;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          max-width: 100%;
          margin: 0;
        }

        .specialties-card-description {
          margin-top: 10%;
          max-width: 100%;
        }

        .specialties-card-description p {
          font-family: 'Gopher', sans-serif;
          font-size: 0.9rem;
          font-weight: 400;
          line-height: 1.6;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0;
        }

        .specialties-card-media {
          margin-top: 10%;
          width: 75%;
          align-self: center;
        }

        .specialties-card-media-inner {
          width: 100%;
          padding-bottom: 100%;
          position: relative;
          border-radius: 50%;
          overflow: hidden;
        }

        .specialties-card-media-inner img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      `}</style>
    </section>
  )
}
