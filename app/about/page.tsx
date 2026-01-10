import type { Metadata } from 'next'
import Container from '@/components/Container'

export const metadata: Metadata = {
  title: 'About - Let\'s Crack IT With KD',
  description: 'Learn about KD and the mission behind Let\'s Crack IT - teaching real-world Cloud, SRE, and DevOps skills.',
}

export default function AboutPage() {
  return (
    <div className="py-16 bg-slate-950">
      <Container>
        {/* Header */}
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">
            About Let&apos;s Crack IT With KD
          </h1>
          <p className="text-xl text-slate-300 mb-12">
            Real production lessons from the trenches of Cloud, SRE, and DevOps
          </p>

          {/* Bio Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">Who is Kalpesh Dalavi (KD)?</h2>
            <div className="prose prose-lg max-w-none">
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  <div className="md:col-span-2">
                    <p className="text-slate-300 mb-6 text-lg leading-relaxed">
                      I&apos;m <strong className="text-white">Kalpesh Dalavi</strong>, a seasoned <strong className="text-cyan-400">DevOps & Site Reliability Engineer</strong> 
                      and <strong className="text-indigo-400">Federated Architect</strong> specializing in cloud-native solutions and AI-driven infrastructure automation.
                    </p>
                    <p className="text-slate-300 mb-6">
                      With extensive experience across <strong className="text-orange-400">AWS</strong> and <strong className="text-blue-400">Google Cloud Platform</strong>, 
                      I&apos;ve architected and maintained mission-critical production systems serving millions of users worldwide. 
                      My expertise spans from traditional infrastructure to cutting-edge federated architectures and AI-integrated DevOps workflows.
                    </p>
                    <p className="text-slate-300">
                      I&apos;ve navigated countless production incidents, scaled systems from startup to enterprise level, 
                      and implemented SRE practices that have dramatically improved system reliability and team efficiency. 
                      Now I&apos;m sharing these battle-tested insights through real-world scenarios and practical guidance.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-600/30">
                      <h4 className="font-semibold text-cyan-400 mb-2">Specializations</h4>
                      <div className="space-y-1 text-sm text-slate-300">
                        <div>• DevOps & SRE Practices</div>
                        <div>• AWS & GCP Architecture</div>
                        <div>• Federated Systems Design</div>
                        <div>• AI-Driven Automation</div>
                        <div>• Production Incident Response</div>
                      </div>
                    </div>
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-600/30">
                      <h4 className="font-semibold text-indigo-400 mb-2">Core Technologies</h4>
                      <div className="space-y-1 text-sm text-slate-300">
                        <div>• Kubernetes & Docker</div>
                        <div>• Terraform & Infrastructure as Code</div>
                        <div>• Monitoring & Observability</div>
                        <div>• CI/CD & GitOps</div>
                        <div>• Microservices Architecture</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-slate-600/30 pt-6">
                  <h4 className="font-semibold text-white mb-4">My Mission</h4>
                  <p className="text-slate-300">
                    Through &quot;Let&apos;s Crack IT With KD,&quot; I bridge the gap between theoretical knowledge and production reality. 
                    Every tutorial, incident analysis, and architectural deep-dive is based on real-world experiences - 
                    the kind of knowledge you can only gain by managing production systems at scale.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">Professional Expertise</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                  <h3 className="text-xl font-semibold text-orange-400">AWS Expertise</h3>
                </div>
                <ul className="text-slate-300 space-y-2">
                  <li>• Multi-account strategy & federated access</li>
                  <li>• EKS, ECS, and container orchestration</li>
                  <li>• Lambda & serverless architectures</li>
                  <li>• RDS, DynamoDB, and data management</li>
                  <li>• CloudFormation & AWS CDK</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  <h3 className="text-xl font-semibold text-blue-400">Google Cloud Mastery</h3>
                </div>
                <ul className="text-slate-300 space-y-2">
                  <li>• GKE and Cloud Run deployments</li>
                  <li>• BigQuery and data analytics</li>
                  <li>• Cloud Functions & event-driven architecture</li>
                  <li>• IAM and security best practices</li>
                  <li>• Terraform and GCP automation</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 bg-cyan-500 rounded-full mr-3"></div>
                  <h3 className="text-xl font-semibold text-cyan-400">SRE & DevOps</h3>
                </div>
                <ul className="text-slate-300 space-y-2">
                  <li>• Incident response & post-mortems</li>
                  <li>• SLO/SLI definition & monitoring</li>
                  <li>• Chaos engineering & resilience testing</li>
                  <li>• GitOps and deployment strategies</li>
                  <li>• Team culture & on-call practices</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                  <h3 className="text-xl font-semibold text-purple-400">Federated Architecture & AI</h3>
                </div>
                <ul className="text-slate-300 space-y-2">
                  <li>• Cross-cloud federation strategies</li>
                  <li>• AI-driven infrastructure automation</li>
                  <li>• Distributed system design</li>
                  <li>• Machine learning ops (MLOps)</li>
                  <li>• Intelligent monitoring & alerting</li>
                </ul>
              </div>
            </div>
          </section>

          {/* What You'll Learn */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">What You&apos;ll Learn</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gradient-to-b from-orange-500/20 to-orange-600/10 rounded-2xl border border-orange-500/30">
                <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-100 mb-2">Cloud Architecture</h3>
                <p className="text-slate-300 text-sm">Master AWS & GCP services, design scalable solutions, and implement best practices for cloud-native applications.</p>
              </div>

              <div className="text-center p-6 bg-gradient-to-b from-blue-500/20 to-blue-600/10 rounded-2xl border border-blue-500/30">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 6v6l4 2M12 2a10 10 0 100 20 10 10 0 000-20z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-100 mb-2">SRE Practices</h3>
                <p className="text-slate-300 text-sm">Learn reliability engineering principles, incident management, and how to build robust systems that scale.</p>
              </div>

              <div className="text-center p-6 bg-gradient-to-b from-cyan-500/20 to-cyan-600/10 rounded-2xl border border-cyan-500/30">
                <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-100 mb-2">DevOps Automation</h3>
                <p className="text-slate-300 text-sm">Implement CI/CD pipelines, infrastructure as code, and automation strategies for efficient deployments.</p>
              </div>
            </div>
          </section>

          {/* Mission Statement */}
          <section className="text-center">
            <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-slate-100 mb-6">Our Mission</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Empowering the next generation of cloud engineers and SRE professionals through practical, 
                hands-on learning experiences that bridge the gap between theory and real-world applications.
              </p>
              <p className="text-slate-400 italic">
                &ldquo;The best way to predict the future of infrastructure is to build it yourself.&rdquo;
              </p>
            </div>
          </section>

          {/* Technical Showcase */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">Technical Achievements</h2>
            <div className="space-y-6">
              {[
                {
                  icon: '🏗️',
                  category: 'Infrastructure',
                  title: 'Multi-Cloud Federation Architecture',
                  description: 'Designed and implemented federated authentication across AWS and GCP using custom OIDC providers, reducing cross-cloud latency by 40% and enabling seamless workload portability.',
                  tech: ['AWS IAM Identity Center', 'GCP Workload Identity', 'Terraform', 'Kubernetes'],
                },
                {
                  icon: '🚀',
                  category: 'Automation',
                  title: 'Zero-Downtime Deployment Pipeline',
                  description: 'Built GitOps-driven CI/CD pipeline with blue-green deployments, automated rollbacks, and chaos engineering integration. Achieved 99.99% uptime across 50+ microservices.',
                  tech: ['ArgoCD', 'GitHub Actions', 'Istio', 'Chaos Monkey', 'Prometheus'],
                },
                {
                  icon: '📊',
                  category: 'Observability',
                  title: 'Intelligent Monitoring System',
                  description: 'Developed ML-powered anomaly detection using custom metrics correlation. Reduced false alerts by 85% and detected issues 10 minutes faster than traditional thresholds.',
                  tech: ['eBPF', 'OpenTelemetry', 'BigQuery ML', 'Grafana', 'PagerDuty'],
                },
                {
                  icon: '⚡',
                  category: 'Performance',
                  title: 'Serverless Edge Computing',
                  description: 'Architected edge computing solution using Lambda@Edge and Cloud Functions, reducing API response times by 60% globally while cutting infrastructure costs by 35%.',
                  tech: ['AWS Lambda@Edge', 'Google Cloud Functions', 'CloudFlare Workers', 'Redis'],
                },
                {
                  icon: '🔐',
                  category: 'Security',
                  title: 'Zero-Trust Network Architecture',
                  description: 'Implemented comprehensive zero-trust security model with service mesh, certificate automation, and policy-as-code. Achieved SOC2 Type II compliance.',
                  tech: ['Istio', 'cert-manager', 'OPA Gatekeeper', 'Falco', 'Vault'],
                },
              ].map((project) => (
                <div
                  key={project.title}
                  className="bg-gradient-to-r from-slate-900/90 to-slate-800/90 border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600/50 transition-all duration-300"
                >
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-2xl rounded-xl w-16 h-16 flex items-center justify-center shadow-lg">
                        {project.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-medium px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                          {project.category}
                        </span>
                        <h3 className="text-xl font-semibold text-slate-100">
                          {project.title}
                        </h3>
                      </div>
                      <p className="text-slate-300 mb-4 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-1 bg-slate-700/50 text-slate-300 rounded-md border border-slate-600/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Mission */}
          <section className="bg-slate-900 border border-indigo-500 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">The Mission</h2>
            <p className="text-slate-300 text-lg">
              Too many engineers learn from sanitized tutorials that skip the messy reality of 
              production. My mission is to bridge that gap—teaching the skills, mindset, and 
              practices you need to build and maintain systems that actually work when it matters.
            </p>
          </section>
        </div>
      </Container>
    </div>
  )
}
