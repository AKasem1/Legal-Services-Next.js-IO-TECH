// app/blog/page.tsx
'use client';

import { useHydrationSafeTranslation } from '@/hooks/useHydrationSafeTranslation';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    slug: 'first-post',
    title: 'blog.posts.first.title',
    excerpt: 'blog.posts.first.excerpt',
    imageUrl: '/api/placeholder/400/250',
    date: '2024-03-15',
    readTime: '5 min read',
    category: 'Legal Advice'
  },
  {
    slug: 'second-post',
    title: 'blog.posts.second.title',
    excerpt: 'blog.posts.second.excerpt',
    imageUrl: '/api/placeholder/400/250',
    date: '2024-03-10',
    readTime: '7 min read',
    category: 'Investment'
  },
  {
    slug: 'third-post',
    title: 'blog.posts.third.title',
    excerpt: 'blog.posts.third.excerpt',
    imageUrl: '/api/placeholder/400/250',
    date: '2024-03-05',
    readTime: '6 min read',
    category: 'Corporate'
  },
];

const BlogPage = () => {
  const { t } = useHydrationSafeTranslation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t('blog.title')}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t('blog.description') || 'Stay informed with the latest legal insights, industry updates, and expert advice from our team.'}
            </p>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article 
              key={post.slug} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={post.imageUrl} 
                  alt={t(post.title)}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-amber-600 transition-colors">
                  <Link href={`/blog/${post.slug}`}>
                    {t(post.title)}
                  </Link>
                </h2>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {t(post.excerpt)}
                </p>

                {/* Read More Link */}
                <Link 
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-amber-600 hover:text-amber-700 font-semibold transition-colors group"
                >
                  {t('blog.readMore')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center">
            {t('blog.loadMore') || 'Load More Articles'}
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
