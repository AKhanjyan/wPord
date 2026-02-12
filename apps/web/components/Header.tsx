'use client';

export function Header() {
  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-xl font-bold text-gray-900">
              White-Shop
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {/* Navigation links */}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Action buttons */}
          </div>
        </div>
      </div>
    </header>
  );
}
