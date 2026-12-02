import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Search, User, ShoppingBag, Menu, Plus, X } from 'lucide-react'
import { products, categories } from './products'
import clsx from 'clsx'

function App() {
  const [bagCount, setBagCount] = useState(0)
  const [toast, setToast] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const prefersReduced = useReducedMotion()

  const addToBag = () => {
    setBagCount((c) => c + 1)
    setToast(true)
  }

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(false), 2000)
      return () => clearTimeout(t)
    }
  }, [toast])

  return (
    <div className="min-h-screen bg-paper text-ink font-sans">
      {/* Announcement */}
      <div className="bg-ink text-on-accent text-center text-[14px] py-2.5 px-4">
        <span className="hidden sm:inline">Free delivery over £60 and free returns within 30 days.</span>
        <span className="sm:hidden">Free delivery over £60 · Free returns</span>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-paper border-b border-line h-[72px]">
        <div className="max-w-[1440px] mx-auto h-full px-4 md:px-8 flex items-center justify-between">
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMobileMenu(true)}
            aria-label="Open menu"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>

          {/* Logo */}
          <a href="/" className="font-bold text-[18px] tracking-tight absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
            STRIDE & CO
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {['New In', 'Trainers', 'Running', 'Boots', 'Sale'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[15px] font-medium hover:underline underline-offset-4"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-1 md:gap-2">
            <button className="hidden md:flex p-2" aria-label="Search">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className="hidden md:flex p-2" aria-label="Account">
              <User size={20} strokeWidth={1.5} />
            </button>
            <button className="relative p-2" aria-label="Bag">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <AnimatePresence>
                {bagCount > 0 && (
                  <motion.span
                    key={bagCount}
                    initial={prefersReduced ? false : { scale: 1 }}
                    animate={prefersReduced ? {} : { scale: [1, 1.3, 1] }}
                    transition={{ duration: 0.3 }}
                    className="absolute -top-0.5 -right-0.5 bg-ink text-on-accent text-[11px] font-semibold w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    {bagCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-paper md:hidden"
          >
            <div className="flex items-center justify-between h-[72px] px-4 border-b border-line">
              <span className="font-bold text-[18px]">STRIDE & CO</span>
              <button onClick={() => setMobileMenu(false)} aria-label="Close menu">
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex flex-col p-6 gap-6">
              {['New In', 'Trainers', 'Running', 'Boots', 'Sale'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[20px] font-medium"
                  onClick={() => setMobileMenu(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-4 z-[70] bg-ink text-on-accent text-[14px] font-medium px-4 py-3"
          >
            Added to bag
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero */}
        <section className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative aspect-square bg-surface">
              <img
                src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&h=1200&fit=crop&q=80"
                alt="Off white leather trainers"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-paper p-6 md:p-8 max-w-[90%] md:max-w-[420px]">
                <h1
                  className="font-bold leading-[0.98] tracking-[-0.035em]"
                  style={{ fontSize: 'clamp(40px, 6vw, 88px)' }}
                >
                  Good shoes, made to last.
                </h1>
                <p className="mt-4 text-[16px] leading-[1.6] text-muted max-w-[320px]">
                  Everyday trainers, running shoes and boots from small makers we know by name.
                </p>
                <a
                  href="#new-in"
                  className="inline-block mt-6 bg-accent text-on-accent font-semibold text-[15px] px-[26px] py-[15px] hover:bg-[#2B2B2B] transition-colors"
                >
                  Shop new in
                </a>
              </div>
            </div>
            <div className="aspect-square bg-surface hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1638247025967-b4cc78a36593?w=1200&h=1200&fit=crop&q=80"
                alt="Tan suede chelsea boots"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Shop by category */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-16 md:py-24">
          <h2 className="font-semibold text-[28px] mb-8">Shop by category</h2>
          <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map((cat) => (
              <a
                key={cat.name}
                href="#"
                className="flex-shrink-0 w-[70vw] sm:w-[45vw] md:w-auto group"
              >
                <div className="aspect-[3/4] bg-surface overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-medium text-[16px]">{cat.name}</span>
                  <span className="text-[14px] text-muted">{cat.count} styles</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* New in */}
        <section id="new-in" className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-16">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-semibold text-[28px]">New in</h2>
            <a href="#" className="text-[15px] font-medium underline underline-offset-4">
              Shop all
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToBag} prefersReduced={!!prefersReduced} />
            ))}
          </div>
        </section>

        {/* Find your fit */}
        <section className="bg-surface py-16 md:py-24">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8">
            <h2 className="font-semibold text-[28px] mb-10">Find your fit</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              <div>
                <h3 className="font-semibold text-[16px] mb-3">Size guide</h3>
                <p className="text-[16px] leading-[1.6] text-muted mb-4">
                  Our shoes run true to size. If you are between sizes, go up half.
                </p>
                <a href="#" className="text-[15px] font-medium underline underline-offset-4">
                  See the size guide
                </a>
              </div>
              <div>
                <h3 className="font-semibold text-[16px] mb-3">Wide fits</h3>
                <p className="text-[16px] leading-[1.6] text-muted mb-4">
                  Twelve styles come in a wide fit, marked W in the size list.
                </p>
                <a href="#" className="text-[15px] font-medium underline underline-offset-4">
                  Shop wide fits
                </a>
              </div>
              <div>
                <h3 className="font-semibold text-[16px] mb-3">Free returns</h3>
                <p className="text-[16px] leading-[1.6] text-muted mb-4">
                  Try them at home for 30 days. If they are not right, send them back for free.
                </p>
                <a href="#" className="text-[15px] font-medium underline underline-offset-4">
                  How returns work
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Made by small makers */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="aspect-[4/3] bg-surface overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000&h=750&fit=crop&q=80"
                alt="Cobbler's workbench with leather and tools"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-semibold text-[28px] mb-5">Three workshops, no factories.</h2>
              <p className="text-[16px] leading-[1.6] text-muted mb-8 max-w-[420px]">
                Every pair we sell is made by one of three small workshops. We visit them every year and pay what they ask.
              </p>
              <ul className="space-y-3 text-[16px]">
                <li>Calder Footwear, Hebden Bridge, boots and derbies</li>
                <li>Oficina Lume, Porto, leather trainers</li>
                <li>Kettle Run Co, Leicester, running shoes</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Our shop */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-semibold text-[28px] mb-5">Our shop</h2>
              <p className="text-[16px] leading-[1.6] mb-2">
                Stride & Co, 42 Tib Street, Manchester M4 1LA
              </p>
              <p className="text-[16px] leading-[1.6] text-muted mb-1">
                Mon to Sat 10:00 to 18:00
              </p>
              <p className="text-[16px] leading-[1.6] text-muted mb-6">
                Sun 11:00 to 17:00
              </p>
              <a href="#" className="text-[15px] font-medium underline underline-offset-4">
                Get directions
              </a>
            </div>
            <div className="order-1 lg:order-2 aspect-[4/3] bg-surface overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000&h=750&fit=crop&q=80"
                alt="Minimal shoe shop interior with wooden shelves"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="max-w-[480px] mx-auto text-center">
            <p className="text-[16px] leading-[1.6] mb-8">
              New styles first, no spam. About two emails a month.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3 sm:gap-0"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 border-0 border-b border-ink bg-transparent py-3 text-[16px] outline-none placeholder:text-muted"
                required
              />
              <button
                type="submit"
                className="bg-accent text-on-accent font-semibold text-[15px] px-[26px] py-[15px] hover:bg-[#2B2B2B] transition-colors sm:ml-4"
              >
                Sign up
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div>
              <h4 className="font-semibold text-[14px] mb-4">Shop</h4>
              <ul className="space-y-2.5 text-[14px]">
                {['New In', 'Trainers', 'Running', 'Boots', 'Sale'].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:underline">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[14px] mb-4">Help</h4>
              <ul className="space-y-2.5 text-[14px]">
                {['Delivery', 'Returns', 'Size guide', 'Contact'].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:underline">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[14px] mb-4">About</h4>
              <ul className="space-y-2.5 text-[14px]">
                {['Our makers', 'Our shop', 'Careers'].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:underline">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[14px] mb-4">Follow</h4>
              <ul className="space-y-2.5 text-[14px]">
                {['Instagram', 'TikTok'].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:underline">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 border-t border-line text-[13px] text-muted">
            <p>Visa, Mastercard, Amex, Apple Pay, PayPal</p>
            <p>© 2026 Stride and Co Ltd</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ProductCard({
  product,
  onAdd,
  prefersReduced,
}: {
  product: (typeof products)[0]
  onAdd: () => void
  prefersReduced: boolean
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      className="group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-square bg-surface overflow-hidden">
        <img
          src={product.image}
          alt={`${product.name} ${product.colour}`}
          className={clsx(
            'absolute inset-0 w-full h-full object-cover transition-opacity duration-300',
            hovered && !prefersReduced ? 'opacity-0' : 'opacity-100'
          )}
        />
        <img
          src={product.hoverImage}
          alt={`${product.name} side view`}
          className={clsx(
            'absolute inset-0 w-full h-full object-cover transition-opacity duration-300',
            hovered && !prefersReduced ? 'opacity-100' : 'opacity-0'
          )}
        />

        {/* Desktop add to bag bar */}
        <motion.button
          type="button"
          onClick={onAdd}
          initial={false}
          animate={{ y: hovered && !prefersReduced ? 0 : '100%' }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="hidden md:flex absolute bottom-0 left-0 right-0 bg-accent text-on-accent font-semibold text-[14px] py-3.5 items-center justify-center"
        >
          Add to bag
        </motion.button>

        {/* Mobile + button */}
        <button
          type="button"
          onClick={onAdd}
          className="md:hidden absolute bottom-3 right-3 w-9 h-9 bg-accent text-on-accent rounded-full flex items-center justify-center"
          aria-label="Add to bag"
        >
          <Plus size={18} strokeWidth={2} />
        </button>
      </div>

      <div className="mt-3">
        <h3 className="font-medium text-[16px]">{product.name}</h3>
        <p className="text-[14px] text-muted mt-0.5">{product.colour}</p>
        <div className="mt-1.5 flex items-baseline gap-2">
          {product.salePrice ? (
            <>
              <span className="font-semibold text-[16px] text-sale tabular">
                £{product.salePrice}
              </span>
              <span className="text-[14px] text-muted line-through tabular">
                £{product.price}
              </span>
            </>
          ) : (
            <span className="font-semibold text-[16px] tabular">£{product.price}</span>
          )}
        </div>
      </div>
    </article>
  )
}

export default App
