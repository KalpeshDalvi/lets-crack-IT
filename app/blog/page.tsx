import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/Container'
import { getAllPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog - Let\'s Crack IT With KD',
  description: 'Learn Cloud, SRE, and DevOps from real production experiences and lessons.',
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen bg-slate-950 overflow-hidden relative">
      {/* Enhanced Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Mesh Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/50"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-purple-950/30 via-transparent to-cyan-950/20"></div>
        
        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" 
               style={{
                 backgroundImage: `radial-gradient(circle at 25% 25%, #06b6d4 0%, transparent 50%), 
                                  radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)`,
                 backgroundSize: '100px 100px'
               }}>
          </div>
        </div>
        
        {/* Animated Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Large floating circles */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-xl" 
               style={{animation: 'float 8s ease-in-out infinite'}}></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-lg" 
               style={{animation: 'float 12s ease-in-out infinite reverse', animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-lg" 
               style={{animation: 'float 10s ease-in-out infinite', animationDelay: '4s'}}></div>
          <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-gradient-to-r from-teal-500/8 to-cyan-500/8 rounded-full blur-xl" 
               style={{animation: 'float 15s ease-in-out infinite reverse', animationDelay: '1s'}}></div>
          
          {/* Small glowing dots */}
          <div className="absolute top-20 left-1/3 w-2 h-2 bg-cyan-400/40 rounded-full animate-pulse" style={{animationDelay: '0s'}}></div>
          <div className="absolute top-60 right-1/4 w-1.5 h-1.5 bg-indigo-400/50 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-80 left-2/3 w-1 h-1 bg-purple-400/60 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-60 left-10 w-2 h-2 bg-teal-400/40 rounded-full animate-pulse" style={{animationDelay: '3s'}}></div>
          <div className="absolute bottom-80 right-20 w-1.5 h-1.5 bg-pink-400/50 rounded-full animate-pulse" style={{animationDelay: '4s'}}></div>
          
          {/* Geometric shapes */}
          <div className="absolute top-32 right-10 w-16 h-16 border border-cyan-500/20 rotate-45" 
               style={{animation: 'float 6s ease-in-out infinite', animationDelay: '1s'}}></div>
          <div className="absolute bottom-32 left-16 w-12 h-12 border-2 border-purple-500/15 rounded-full" 
               style={{animation: 'float 9s ease-in-out infinite reverse', animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-8 w-8 h-8 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 transform rotate-45" 
               style={{animation: 'float 7s ease-in-out infinite', animationDelay: '3s'}}></div>
        </div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5"
             style={{
               backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
               backgroundSize: '50px 50px'
             }}>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 py-16">
      <Container>
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 opacity-0 animate-[fadeInUp_1s_ease-out_0.2s_forwards]">
              <span className="gradient-text">Blog</span>
            </h1>
            <div className="relative">
              <p className="text-xl md:text-2xl text-slate-300 mb-4 opacity-0 animate-[slideInFromLeft_1s_ease-out_0.6s_forwards]">
                Real-world lessons from production systems,
              </p>
              <p className="text-lg md:text-xl text-slate-400 opacity-0 animate-[slideInFromRight_1s_ease-out_0.8s_forwards]">
                cloud architecture, and SRE practices.
              </p>
              {/* Decorative line */}
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-6 opacity-0 animate-[fadeInUp_1s_ease-out_1s_forwards]"></div>
            </div>
          </div>

          {/* Blog Posts List */}
          <div className="space-y-8">
            {posts.map((post, index) => (
              <article
                key={post.slug}
                className="blog-card bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm opacity-0 relative overflow-hidden group"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${0.2 * (index + 1)}s forwards`
                }}
              >
                {/* Animated background effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="inline-block bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium px-4 py-2 rounded-full shadow-lg transform group-hover:scale-105 transition-all duration-300">
                      {post.category}
                    </span>
                    <span className="text-slate-500 text-sm font-mono opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 delay-100">
                      {post.date}
                    </span>
                  </div>
                  
                  <Link href={`/blog/${post.slug}/`} className="block">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-100 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-indigo-400 group-hover:bg-clip-text transition-all duration-300">
                      {post.title}
                    </h2>
                  </Link>
                  
                  <p className="text-slate-300 mb-6 leading-relaxed group-hover:text-slate-200 transition-colors duration-300">
                    {post.excerpt}
                  </p>
                  
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold group/link relative"
                  >
                    <span className="relative overflow-hidden">
                      <span className="block transform transition-transform duration-300 group-hover/link:-translate-y-full">
                        Read More
                      </span>
                      <span className="block absolute top-full left-0 transform transition-transform duration-300 group-hover/link:-translate-y-full">
                        Dive In
                      </span>
                    </span>
                    <svg className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {posts.length === 0 && (
            <div className="text-center py-20 relative">
              <div className="opacity-0 animate-[bounceIn_1s_ease-out_0.5s_forwards]">
                <div className="w-24 h-24 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full mx-auto mb-6 flex items-center justify-center" style={{animation: 'float 3s ease-in-out infinite'}}>
                  <svg className="w-12 h-12 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                  </svg>
                </div>
                <p className="text-slate-400 text-xl mb-2">No blog posts found</p>
                <p className="text-slate-500">Check back soon for amazing content!</p>
              </div>
            </div>
          )}
        </div>
      </Container>
      </div>
    </div>
  )
}
