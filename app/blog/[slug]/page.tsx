import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/Container'
import { getAllSlugs, getPostBySlug } from '@/lib/blog'
import { markdownToHtml } from '@/lib/markdown'

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} - Let's Crack IT With KD`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-950 overflow-hidden relative">
        {/* Enhanced Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gradient Mesh Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/50"></div>
          <div className="absolute inset-0 bg-gradient-to-tl from-purple-950/30 via-transparent to-cyan-950/20"></div>
          
          {/* Floating Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-xl" 
                 style={{animation: 'float 8s ease-in-out infinite'}}></div>
            <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-lg" 
                 style={{animation: 'float 12s ease-in-out infinite reverse', animationDelay: '2s'}}></div>
            <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-lg" 
                 style={{animation: 'float 10s ease-in-out infinite', animationDelay: '4s'}}></div>
          </div>
        </div>
        
        <div className="relative z-10 pt-32 pb-16">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-slate-100 mb-6">Post Not Found</h1>
            <p className="text-slate-300 mb-8">Sorry, we couldn&apos;t find the blog post you&apos;re looking for.</p>
            <Link
              href="/blog/"
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              ← Back to Blog
            </Link>
          </div>
        </Container>
        </div>
      </div>
    )
  }

  const contentHtml = await markdownToHtml(post.content)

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
        
        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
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
          <div className="absolute bottom-60 left-10 w-2 h-2 bg-teal-400/40 rounded-full animate-pulse" style={{animationDelay: '3s'}}></div>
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
      <div className="relative z-10 pt-32 pb-16">
      <Container>
        <article className="max-w-4xl mx-auto">
          {/* Back Link */}
          <Link
            href="/blog/"
            className="text-indigo-400 hover:text-indigo-300 font-medium mb-8 inline-block transition-all duration-300 hover:translate-x-[-4px]"
          >
            ← Back to Blog
          </Link>

          {/* Post Header */}
          <header className="mb-12 opacity-0 animate-[fadeInUp_1s_ease-out_0.2s_forwards]">
            <div className="flex items-center gap-4 mb-4">
              <span className="inline-block bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium px-4 py-2 rounded-full shadow-lg">
                {post.category}
              </span>
              <span className="text-slate-500 text-sm font-mono">{post.date}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
              {post.title}
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">{post.excerpt}</p>
          </header>

          {/* Post Content */}
          <div className="opacity-0 animate-[fadeInUp_1s_ease-out_0.4s_forwards]">
            <div
              className="prose prose-lg prose-invert max-w-none prose-headings:text-slate-100 prose-p:text-slate-300 prose-a:text-indigo-400 hover:prose-a:text-indigo-300 prose-strong:text-slate-100 prose-code:text-slate-100 prose-pre:bg-slate-900/80 prose-pre:border prose-pre:border-slate-800 prose-pre:backdrop-blur-sm prose-blockquote:border-indigo-500/50 prose-blockquote:bg-indigo-950/20 prose-blockquote:backdrop-blur-sm"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />
          </div>

          {/* Post Footer */}
          <footer className="mt-16 pt-8 border-t border-slate-800/50 opacity-0 animate-[fadeInUp_1s_ease-out_0.6s_forwards]">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <Link
                href="/blog/"
                className="text-indigo-400 hover:text-indigo-300 font-medium transition-all duration-300 hover:translate-x-[-4px]"
              >
                ← Back to Blog
              </Link>
              <Link
                href="/contact/"
                className="text-indigo-400 hover:text-indigo-300 font-medium transition-all duration-300 hover:translate-x-[4px]"
              >
                Questions? Contact Me →
              </Link>
            </div>
          </footer>
        </article>
      </Container>
      </div>
    </div>
  )
}
