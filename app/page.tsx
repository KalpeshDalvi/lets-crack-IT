import Link from 'next/link'
import Container from '@/components/Container'
import { getAllPosts } from '@/lib/blog'

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url(/images/realbanner.png)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-950/85 to-indigo-950/90"></div>
        </div>
        
        <Container className="relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-cyan-100 to-indigo-300 bg-clip-text text-transparent mb-6 leading-tight tracking-tight">
              Let&apos;s Crack IT With KD
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 mb-4 max-w-2xl mx-auto leading-relaxed font-medium">
              Real Cloud, SRE & DevOps production lessons
            </p>
            <p className="text-base md:text-lg text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
              Master real-world production challenges with hands-on expertise from industry veterans
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="https://www.youtube.com/@LetsCrackITbyKD"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/25"
              >
                <span className="relative z-10">Watch on YouTube</span>
              </a>
              <Link
                href="/blog/"
                className="group relative px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <span className="relative z-10">Read Blog</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Topics */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent mb-6">
              Master Production Challenges
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Real-world scenarios from Cloud, SRE, and DevOps production environments
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "☁️",
                title: "Cloud Architecture",
                description: "Design scalable, resilient cloud systems that handle real production loads"
              },
              {
                icon: "🔧",
                title: "SRE Practices", 
                description: "Learn reliability engineering from actual production incidents and solutions"
              },
              {
                icon: "🚀",
                title: "DevOps Excellence",
                description: "Master CI/CD, automation, and deployment strategies that work in production"
              },
              {
                icon: "📊",
                title: "Monitoring & Observability",
                description: "Build comprehensive monitoring systems that catch issues before users do"
              },
              {
                icon: "🛡️",
                title: "Security & Compliance",
                description: "Implement security best practices without compromising development velocity"
              },
              {
                icon: "⚡",
                title: "Performance Optimization",
                description: "Optimize applications and infrastructure for scale and efficiency"
              }
            ].map((topic, index) => (
              <div 
                key={index} 
                className="group relative p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl backdrop-blur-sm transition-all duration-500 hover:transform hover:scale-105 overflow-hidden"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: 'fadeInUp 0.8s ease-out forwards'
                }}
              >
                {/* Animated Border */}
                <div className="absolute inset-0 rounded-2xl p-0.5 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 group-hover:from-cyan-500/60 group-hover:via-indigo-500/60 group-hover:to-purple-500/60 transition-all duration-500">
                  <div className="w-full h-full bg-gradient-to-br from-slate-800/90 to-slate-900/90 rounded-2xl"></div>
                </div>
                
                {/* Glowing Corner Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-400/10 via-indigo-400/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -translate-y-16 translate-x-16"></div>
                
                {/* Moving Border Animation */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 delay-300"></div>
                </div>
                
                {/* Card Content */}
                <div className="relative z-10">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{topic.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                    {topic.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                    {topic.description}
                  </p>
                </div>
                
                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute w-1 h-1 bg-cyan-400/40 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{top: '20%', left: '15%', animationDelay: '0.5s'}}></div>
                  <div className="absolute w-1 h-1 bg-indigo-400/40 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{top: '70%', left: '80%', animationDelay: '1s'}}></div>
                  <div className="absolute w-0.5 h-0.5 bg-purple-400/40 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{top: '40%', left: '70%', animationDelay: '1.5s'}}></div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent mb-6">
              Latest Production Lessons
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Learn from real production incidents and expert insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {posts.map((post) => (
              <Link 
                key={post.slug} 
                href={`/blog/${post.slug}/`}
                className="group block p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-slate-700/30 hover:border-indigo-500/30 transition-all duration-500 hover:transform hover:scale-105 backdrop-blur-sm"
              >
                <div className="mb-4">
                  <span className="text-sm text-indigo-400 font-medium">
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-indigo-300 transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-400 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center text-indigo-400 group-hover:text-indigo-300 transition-colors duration-300">
                  <span className="text-sm font-medium">Read more</span>
                  <svg className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/blog/"
              className="inline-block group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/25"
            >
              <span className="relative z-10">View All Posts</span>
            </Link>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-950 via-slate-950 to-purple-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <Container className="relative z-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent mb-8">
              Ready to Level Up Your Production Skills?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Join thousands of engineers learning from real production experiences
            </p>
            <Link
              href="/contact/"
              className="inline-block group relative px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/25"
            >
              <span className="relative z-10">Get in Touch</span>
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}