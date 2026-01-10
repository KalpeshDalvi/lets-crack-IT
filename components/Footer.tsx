import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-lg font-bold text-indigo-500 mb-4">Let&apos;s Crack IT With KD</h3>
            <p className="text-slate-400 text-sm">
              Real Cloud, SRE & DevOps production lessons from the trenches.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about/" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/resources/" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://youtube.com/@letscrackitwithkd" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-indigo-400 transition-colors text-sm"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a 
                  href="https://www.linkedin.com/in/kalpesh-dalavi-devops-sre-aws-gcp-federated-architect-ai-30a1b419a" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-indigo-400 transition-colors text-sm"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a 
                  href="https://github.com/dalvikal" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-indigo-400 transition-colors text-sm"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800">
          <p className="text-center text-slate-400 text-sm">
            © {currentYear} Let&apos;s Crack IT With KD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
