import Logo from '../ui/Logo'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo */}
          <div className="mb-8 md:mb-0">
            <Logo className="text-gray-900" />
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm font-light">
            © 2024 Villa del Sol. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}