import type { Metadata } from 'next'
import Container from '@/components/Container'

export const metadata: Metadata = {
  title: 'Resources - Let\'s Crack IT With KD',
  description: 'Recommended tools, books, and resources for Cloud, SRE, and DevOps engineers.',
}

export default function ResourcesPage() {
  const resources = {
    books: [
      {
        title: 'Site Reliability Engineering',
        author: 'Google',
        description: 'The foundational book on SRE practices from Google.',
        url: '#',
      },
      {
        title: 'The Phoenix Project',
        author: 'Gene Kim, Kevin Behr, George Spafford',
        description: 'A novel about IT, DevOps, and helping your business win.',
        url: '#',
      },
      {
        title: 'Designing Data-Intensive Applications',
        author: 'Martin Kleppmann',
        description: 'The big ideas behind reliable, scalable, and maintainable systems.',
        url: '#',
      },
      {
        title: 'Accelerate',
        author: 'Nicole Forsgren, Jez Humble, Gene Kim',
        description: 'The science of lean software and DevOps.',
        url: '#',
      },
    ],
    tools: [
      {
        name: 'Kubernetes',
        category: 'Container Orchestration',
        description: 'Production-grade container orchestration.',
        url: 'https://kubernetes.io',
      },
      {
        name: 'Terraform',
        category: 'Infrastructure as Code',
        description: 'Build, change, and version infrastructure safely.',
        url: 'https://terraform.io',
      },
      {
        name: 'Prometheus',
        category: 'Monitoring',
        description: 'Open-source monitoring and alerting toolkit.',
        url: 'https://prometheus.io',
      },
      {
        name: 'Grafana',
        category: 'Visualization',
        description: 'Query, visualize, and alert on metrics.',
        url: 'https://grafana.com',
      },
      {
        name: 'ArgoCD',
        category: 'GitOps',
        description: 'Declarative GitOps continuous delivery.',
        url: 'https://argo-cd.readthedocs.io',
      },
      {
        name: 'Jenkins',
        category: 'CI/CD',
        description: 'Leading open source automation server.',
        url: 'https://jenkins.io',
      },
    ],
    cloudPlatforms: [
      {
        name: 'AWS',
        description: 'Amazon Web Services - comprehensive cloud platform.',
        url: 'https://aws.amazon.com',
      },
      {
        name: 'Google Cloud Platform',
        description: 'GCP - Google\'s cloud computing services.',
        url: 'https://cloud.google.com',
      },
      {
        name: 'Microsoft Azure',
        description: 'Cloud computing platform and services.',
        url: 'https://azure.microsoft.com',
      },
    ],
    development: [
      {
        name: 'Visual Studio Code',
        category: 'Code Editor',
        description: 'Free, open-source code editor with great extensions.',
        url: 'https://code.visualstudio.com',
      },
      {
        name: 'iTerm2',
        category: 'Terminal',
        description: 'macOS terminal replacement with advanced features.',
        url: 'https://iterm2.com',
      },
      {
        name: 'Docker Desktop',
        category: 'Containers',
        description: 'Containerization platform for developers.',
        url: 'https://www.docker.com/products/docker-desktop',
      },
    ],
  }

  return (
    <div className="py-16 bg-slate-950">
      <Container>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">
            Resources
          </h1>
          <p className="text-xl text-slate-300 mb-12">
            Tools, books, and resources I recommend for Cloud, SRE, and DevOps engineers.
          </p>

          {/* Books Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">📚 Essential Books</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.books.map((book) => (
                <div
                  key={book.title}
                  className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-indigo-500 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">
                    {book.title}
                  </h3>
                  <p className="text-indigo-400 text-sm mb-3">{book.author}</p>
                  <p className="text-slate-300">{book.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Cloud Platforms */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">☁️ Cloud Platforms</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {resources.cloudPlatforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-indigo-500 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">
                    {platform.name}
                  </h3>
                  <p className="text-slate-300">{platform.description}</p>
                </a>
              ))}
            </div>
          </section>

          {/* Tools Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">🔧 Essential Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.tools.map((tool) => (
                <a
                  key={tool.name}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-indigo-500 transition-colors"
                >
                  <div className="text-sm text-indigo-400 font-medium mb-2">
                    {tool.category}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">
                    {tool.name}
                  </h3>
                  <p className="text-slate-300 text-sm">{tool.description}</p>
                </a>
              ))}
            </div>
          </section>

          {/* Development Tools */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">💻 Development Setup</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {resources.development.map((tool) => (
                <a
                  key={tool.name}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-indigo-500 transition-colors"
                >
                  <div className="text-sm text-indigo-400 font-medium mb-2">
                    {tool.category}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">
                    {tool.name}
                  </h3>
                  <p className="text-slate-300 text-sm">{tool.description}</p>
                </a>
              ))}
            </div>
          </section>

          {/* Note */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <p className="text-slate-300">
              <strong className="text-slate-100">Note:</strong> These are tools and resources 
              I personally use or recommend. Some links may be affiliate links. I only recommend 
              products and services that I genuinely believe in.
            </p>
          </div>
        </div>
      </Container>
    </div>
  )
}
