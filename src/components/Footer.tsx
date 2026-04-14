import Link from 'next/link'
import { CATEGORIES } from '@/types'

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-xl font-bold">NewsHub</span>
            </div>
            <p className="text-white/70 text-sm">
              Your trusted source for the latest news from India and around the world. 
              Powered by AI for smart summaries.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link 
                    href={`/category/${cat.slug}`}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/70 hover:text-white text-sm transition-colors">About Us</a></li>
              <li><a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Contact</a></li>
              <li><a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Stay Updated</h3>
            <p className="text-white/70 text-sm mb-3">Subscribe to our newsletter for daily updates.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="px-3 py-2 bg-white/10 rounded-l-lg text-sm flex-1 outline-none border border-white/20 focus:border-white/40"
              />
              <button className="px-4 py-2 bg-secondary hover:bg-secondary-dark rounded-r-lg text-sm font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} NewsHub. All rights reserved. Made with AI.
          </p>
        </div>
      </div>
    </footer>
  )
}