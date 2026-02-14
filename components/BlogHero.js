'use client'

export default function BlogHero() {
    return (
        <section className="blog-hero-section">
            <div className="blog-hero-grid">
                {/* Left - Arched Image */}
                <div className="blog-hero-image-col">
                    <div className="blog-hero-image-mask">
                        <img
                            src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/f9e607c8-e9f3-4bfb-99e7-cc51c3e45c78/samantha-gades-U6ttcQ0cPRY-unsplash.jpg"
                            alt="Person reading with coffee"
                            loading="eager"
                        />
                    </div>
                </div>

                {/* Right - Text Content */}
                <div className="blog-hero-content">
                    <h1 className="blog-hero-heading">The Lilac Blog</h1>

                    <p className="blog-hero-text">
                        My tiny corner of the internet where I talk about all things healing, heart, and wholeness.
                    </p>

                    <p className="blog-hero-closing">Glad you{'\u2019'}re here.</p>
                </div>
            </div>

            <style jsx>{`
                .blog-hero-section {
                    background-color: hsl(30, 55.56%, 96.47%);
                    padding-top: 70px;
                    min-height: 100vh;
                }

                .blog-hero-grid {
                    display: flex;
                    flex-direction: column;
                    min-height: calc(100vh - 70px);
                }

                @media (min-width: 768px) {
                    .blog-hero-grid {
                        flex-direction: row;
                        align-items: stretch;
                    }
                }

                /* Left column - Image with left padding */
                .blog-hero-image-col {
                    position: relative;
                    width: 100%;
                    min-height: 400px;
                    padding: 20px 20px 0 4vw;
                }

                @media (min-width: 768px) {
                    .blog-hero-image-col {
                        width: 42%;
                        min-height: auto;
                        padding: 20px 0 0 4vw;
                    }
                }

                .blog-hero-image-mask {
                    width: 100%;
                    height: 100%;
                    overflow: hidden;
                    border-radius: 50% 50% 0 0 / 33% 33% 0 0;
                }

                .blog-hero-image-mask img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: 50% 50%;
                }

                /* Right column - Content */
                .blog-hero-content {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: flex-start;
                    padding: 50px 6vw;
                    flex: 1;
                }

                @media (min-width: 768px) {
                    .blog-hero-content {
                        width: 58%;
                        padding: 60px 6vw;
                    }
                }

                .blog-hero-heading {
                    font-family: 'Gopher', sans-serif;
                    font-size: clamp(40px, 5.5vw, 72px);
                    font-weight: 500;
                    line-height: 1.1;
                    color: hsla(95.29, 45.95%, 14.51%, 1);
                    margin: 0 0 32px 0;
                }

                .blog-hero-text {
                    font-family: 'Gopher', sans-serif;
                    font-size: clamp(16px, 1.3vw, 20px);
                    font-weight: 400;
                    line-height: 1.6;
                    color: hsla(95.29, 45.95%, 14.51%, 1);
                    margin: 0 0 32px 0;
                    max-width: 600px;
                }

                .blog-hero-closing {
                    font-family: 'Gopher', sans-serif;
                    font-size: clamp(16px, 1.3vw, 20px);
                    font-weight: 500;
                    line-height: 1.6;
                    color: hsla(95.29, 45.95%, 14.51%, 1);
                    margin: 0;
                }
            `}</style>
        </section>
    )
}
