import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BlogHero from '@/components/BlogHero'
import BlogList from '@/components/BlogList'
import SubscribeSection from '@/components/SubscribeSection'

// Sample data for blog posts (using placeholders)
const blogPosts = [
    {
        id: 1,
        title: 'The art of finding peace in chaos',
        date: 'OCTOBER 15, 2023',
        slug: '/blog/art-of-finding-peace',
        image: 'https://images.unsplash.com/photo-1499750310159-5254f3615481?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80', // Books/Coffee/Cozy
    },
    {
        id: 2,
        title: 'Why slow living matters more than ever',
        date: 'SEPTEMBER 28, 2023',
        slug: '/blog/slow-living-matters',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80', // Reading/Relaxing
    },
    {
        id: 3,
        title: 'Healing is not linear',
        date: 'AUGUST 10, 2023',
        slug: '/blog/healing-is-not-linear',
        image: 'https://images.unsplash.com/photo-1516541196185-394c2bc3ddee?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80', // Flowers/Nature
    },
    {
        id: 4,
        title: 'Practicing gratitude daily',
        date: 'JULY 22, 2023',
        slug: '/blog/practicing-gratitude',
        image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80', // Journaling/Writing
    },
]

export default function BlogPage() {
    return (
        <main className="min-h-screen">
            <Header />
            <BlogHero />
            <BlogList posts={blogPosts} />
            <SubscribeSection />
            <Footer />
        </main>
    )
}
