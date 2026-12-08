import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { INSIGHTS_POSTS } from '../data/siteData';

export function InsightDetailPage() {
  const { slug } = useParams();
  const post = INSIGHTS_POSTS.find((p) => p.slug === slug) || INSIGHTS_POSTS[0];
  const others = INSIGHTS_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  usePageSEO({
    title: post.title,
    description: post.excerpt,
  });

  return (
    <div>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[
          { label: 'Insights', to: '/insights' },
          { label: post.category },
        ]}
      >
        <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#B8E2FF]">
          <span className="inline-flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#168BFF]" />
            {post.author.name} ({post.author.role})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#168BFF]" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#168BFF]" />
            {post.readTime}
          </span>
        </div>
      </PageHero>

      <section className="py-16 bg-[#F5F9FF]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087CF0] mb-8 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </Link>

          <article className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-12 shadow-sm space-y-6">
            {post.content.map((para, idx) => (
              <p key={idx} className="text-base sm:text-lg text-[#061B3A]/85 leading-relaxed">
                {para}
              </p>
            ))}
          </article>

          <div className="mt-12">
            <h2 className="text-xl font-display font-bold text-[#061B3A] mb-5">Continue Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  to={`/insights/${item.slug}`}
                  className="p-6 rounded-2xl bg-white border border-[#087CF0]/12 hover:border-[#087CF0]/40 transition-all"
                >
                  <div className="text-xs font-mono text-[#087CF0] mb-2">{item.category}</div>
                  <div className="text-base font-display font-bold text-[#061B3A]">{item.title}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
