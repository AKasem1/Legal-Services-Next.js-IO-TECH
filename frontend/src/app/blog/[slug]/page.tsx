// app/blog/[slug]/page.tsx
'use client';

import { useHydrationSafeTranslation } from '@/hooks/useHydrationSafeTranslation';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, Share2, Tag } from 'lucide-react';

const BlogPostPage = ({ params }: { params: { slug: string } }) => {
  const { t } = useHydrationSafeTranslation();

  // In a real app, you would fetch the post content based on the slug
  const post = {
    title: t(`blog.posts.first.title`),
    content: t(`blog.posts.first.content`),
    imageUrl: `/api/placeholder/800/400`,
    date: '2024-03-15',
    readTime: '5 min read',
    category: 'Legal Advice',
    author: 'Legal Team',
    tags: ['Legal Consultation', 'Business Law', 'Expert Advice']
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Article Header */}
      <article className="bg-white">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Link 
            href="/blog" 
            className="inline-flex items-center text-amber-600 hover:text-amber-700 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            {t('blog.backToBlog') || 'Back to Blog'}
          </Link>

          {/* Category & Meta */}
          <div className="mb-6">
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center text-gray-600 mb-8 space-x-6">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              <span>{new Date(post.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center">
              <span>By {post.author}</span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative rounded-2xl overflow-hidden mb-12">
            <img 
              src={post.imageUrl} 
              alt={post.title}
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>
      </article>

      {/* Article Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="prose prose-lg max-w-none">
                <div className="text-gray-700 leading-relaxed space-y-6">
                  {post.content.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="border-t pt-8 mt-12">
                <div className="flex items-center mb-4">
                  <Tag className="w-5 h-5 mr-2 text-amber-600" />
                  <span className="font-semibold text-gray-900">Tags:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-amber-100 hover:text-amber-800 transition-colors cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="border-t pt-8 mt-8">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">Share this article:</span>
                  <button className="flex items-center text-amber-600 hover:text-amber-700 transition-colors">
                    <Share2 className="w-5 h-5 mr-2" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-8">
              {/* Related Articles */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {t('blog.relatedArticles') || 'Related Articles'}
                </h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <Link 
                      key={item}
                      href="/blog/sample-post"
                      className="block p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <h4 className="font-medium text-gray-900 group-hover:text-amber-600 transition-colors mb-1">
                        Sample Article Title {item}
                      </h4>
                      <p className="text-sm text-gray-600">2 min read</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Contact CTA */}
              <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {t('blog.needHelp') || 'Need Legal Help?'}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  Our expert legal team is here to assist you with any questions or concerns.
                </p>
                <Link 
                  href="/contact"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors text-center block text-sm"
                >
                  {t('contact.title') || 'Contact Us'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
