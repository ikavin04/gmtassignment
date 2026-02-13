import Link from 'next/link'

export default function BlogList({ posts }) {
    return (
        <section className="bg-[#f5f2eb] pb-24">
            <div className="max-w-[1000px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {posts.map((post) => (
                        <Link href={post.slug} key={post.id} className="group block">
                            <div className="overflow-hidden mb-5">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <p className="font-body text-[11px] tracking-[2px] uppercase text-[#555] mb-3">
                                {post.date}
                            </p>
                            <h3 className="font-heading font-normal text-[24px] md:text-[28px] text-[#2d3319] leading-[1.3] group-hover:opacity-70 transition-opacity duration-300">
                                {post.title}
                            </h3>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
