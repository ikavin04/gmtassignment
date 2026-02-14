'use client'

export default function BlogList({ posts }) {
    return (
        <section className="blog-list-section">
            <div className="blog-list-container">
                <div className="blog-list-grid">
                    {posts.map((post) => (
                        <a href={post.slug} key={post.id} className="blog-card">
                            <div className="blog-card-image">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                />
                            </div>
                            <div className="blog-card-content">
                                <p className="blog-card-date">{post.date}</p>
                                <h3 className="blog-card-title">{post.title}</h3>
                                <div className="blog-card-link">
                                    <span>Read More</span>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .blog-list-section {
                    background-color: hsl(35, 25%, 82%);
                    padding: 80px 0 120px;
                }

                .blog-list-container {
                    max-width: 1500px;
                    margin: 0 auto;
                    padding: 0 4vw;
                }

                .blog-list-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 60px 40px;
                }

                @media (min-width: 768px) {
                    .blog-list-grid {
                        grid-template-columns: repeat(2, 1fr);
                        gap: 80px 60px;
                    }
                }

                .blog-card {
                    display: block;
                    text-decoration: none;
                    cursor: pointer;
                }

                .blog-card-image {
                    width: 100%;
                    height: 400px;
                    overflow: hidden;
                    margin-bottom: 24px;
                }

                @media (min-width: 768px) {
                    .blog-card-image {
                        height: 450px;
                    }
                }

                .blog-card-image img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                    transition: transform 0.8s cubic-bezier(0.22, 0.61, 0.36, 1);
                }

                .blog-card:hover .blog-card-image img {
                    transform: scale(1.05);
                }

                .blog-card-content {
                    display: flex;
                    flex-direction: column;
                }

                .blog-card-date {
                    font-family: 'Gopher', sans-serif;
                    font-size: 11px;
                    font-weight: 400;
                    letter-spacing: 1.5px;
                    text-transform: uppercase;
                    color: hsla(95.29, 45.95%, 14.51%, 1);
                    margin: 0 0 16px 0;
                }

                .blog-card-title {
                    font-family: 'Gopher', sans-serif;
                    font-size: clamp(28px, 3vw, 36px);
                    font-weight: 500;
                    line-height: 1.2;
                    color: hsla(95.29, 45.95%, 14.51%, 1);
                    margin: 0 0 20px 0;
                    transition: opacity 0.4s cubic-bezier(0.22, 0.61, 0.36, 1);
                }

                .blog-card:hover .blog-card-title {
                    opacity: 0.6;
                }

                .blog-card-link {
                    position: relative;
                    display: inline-block;
                }

                .blog-card-link span {
                    font-family: 'Gopher', sans-serif;
                    font-size: 11px;
                    font-weight: 500;
                    letter-spacing: 1.5px;
                    text-transform: uppercase;
                    color: hsla(95.29, 45.95%, 14.51%, 1);
                    position: relative;
                    padding-bottom: 2px;
                }

                .blog-card-link span::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 1px;
                    background-color: hsla(95.29, 45.95%, 14.51%, 1);
                    transition: width 0.6s cubic-bezier(0.22, 0.61, 0.36, 1);
                }

                .blog-card:hover .blog-card-link span::after {
                    width: 100%;
                }
            `}</style>
        </section>
    )
}
