/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';
import { BookOpen, Calendar, User, Clock, ArrowRight, X } from 'lucide-react';

export default function Blogs() {
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);

  const topics = ['All', 'Hardware Strategy', 'Server Maintenance', 'IT Strategy', 'Server Tech', 'Network Maintenance', 'Finance & IT'];

  const filteredBlogs = selectedTopic === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(b => b.category === selectedTopic);

  return (
    <div className="space-y-16 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-purple bg-purple-50 px-3.5 py-1.5 rounded-full">
          GNJ KNOWLEDGE SHIELD
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none">
          Industry Technology Insights & Resource Guides
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          Stay informed on modern hardware lifecycles, preventative cleanliness steps, datacenter safety, and optimal SLAs for maximum system uptime.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </div>

      {/* Filter Topics */}
      <div className="overflow-x-auto pb-3 pt-1 -mx-4 px-4 scrollbar-thin">
        <div className="flex sm:flex-wrap items-center justify-start sm:justify-center gap-1.5 min-w-max sm:min-w-0">
          {topics.map(topic => (
            <button
              id={`tab-blog-topic-${topic.replace(/\s+/g, '-').toLowerCase()}`}
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer select-none ${
                selectedTopic === topic
                  ? 'bg-gradient-gnj text-white shadow shadow-brand-purple/20'
                  : 'bg-white text-slate-600 border border-slate-100 hover:border-slate-200 hover:text-slate-900'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBlogs.map(blog => (
          <div 
            id={`blog-card-${blog.id}`}
            key={blog.id} 
            className="flex flex-col bg-white rounded-3xl border border-slate-100/80 overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
            onClick={() => setActiveBlog(blog)}
          >
            {/* Gradient Top Banner Accent */}
            <div className={`h-4 bg-gradient-to-r ${blog.imageGradient}`} />
            
            <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-3.5 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{blog.date}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{blog.readTime}</span>
                  </div>
                </div>

                <span className="inline-block text-[10px] font-bold tracking-wider uppercase bg-purple-50 text-brand-purple px-2.5 py-1 rounded-md">
                  {blog.category}
                </span>

                <h3 className="text-md sm:text-lg font-display font-extrabold text-slate-900 leading-snug hover:text-brand-purple transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed line-clamp-3">
                  {blog.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-slate-800">
                <div className="flex items-center gap-1 text-slate-400">
                  <User className="h-3.5 w-3.5 text-brand-pink" />
                  <span>By {blog.author}</span>
                </div>
                <span className="flex items-center gap-1 text-brand-purple hover:text-brand-pink transition-colors">
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* FULL ARTICLE VIEW overlay modal */}
      {activeBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
            onClick={() => setActiveBlog(null)}
          />
          
          <div id="full-blog-modal" className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white shadow-2xl z-10 animate-scale-up border border-slate-100">
            {/* Border glow */}
            <div className={`h-3 bg-gradient-to-r ${activeBlog.imageGradient}`} />

            {/* Header elements */}
            <div className="p-6 sm:p-8 border-b border-slate-50 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold tracking-wider uppercase bg-purple-50 text-brand-purple px-3 py-1 rounded-md">
                  {activeBlog.category}
                </span>
                <button
                  id="btn-close-blog-modal"
                  onClick={() => setActiveBlog(null)}
                  className="rounded-full p-2 bg-slate-50 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h2 className="text-xl sm:text-3xl font-display font-black text-slate-900 leading-tight">
                {activeBlog.title}
              </h2>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 select-none">
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5 text-brand-pink" />
                  Written by {activeBlog.author}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-brand-purple" />
                  Published {activeBlog.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-brand-pink" />
                  {activeBlog.readTime}
                </span>
              </div>
            </div>

            {/* Content text paragraphs */}
            <div className="p-6 sm:p-10 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
              {activeBlog.content.map((paragraph, i) => (
                <p key={i}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Footer and exit buttons */}
            <div className="p-6 bg-slate-50 flex items-center justify-end">
              <button
                id="btn-exit-blog-read"
                onClick={() => setActiveBlog(null)}
                className="rounded-xl bg-slate-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-slate-800 transition`colors cursor-pointer select-none"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
