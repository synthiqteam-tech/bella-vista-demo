import { useEffect, useRef, useState } from "react"

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85",
  heroSecondary: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=85",
  pizza: "https://images.unsplash.com/photo-1574071318508-1cdbab80b002?auto=format&fit=crop&w=900&q=85",
  salmon: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85",
  risotto: "https://images.unsplash.com/photo-1476124369491-e7adf313469c?auto=format&fit=crop&w=900&q=85",
  diningRoom: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85",
  atmosphereBar: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85",
  atmosphereKitchen: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=85",
  atmospherePatio: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=85",
  mapExterior: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1100&q=85",
}

const SYNTHIQ_CONTACT = "mailto:hello@synthiqlabs.com?subject=Website%20Inquiry"

function useScrollReveal() {
  useEffect(() => {
    const selector =
      ".reveal, .reveal-left, .reveal-right, .reveal-scale"

    const reveal = (el) => el.classList.add("revealed")

    const isInViewport = (el) => {
      const rect = el.getBoundingClientRect()
      return rect.top < window.innerHeight && rect.bottom > 0
    }

    const observe = () => {
      const elements = document.querySelectorAll(selector)
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal(entry.target)
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
      )

      elements.forEach((el) => {
        if (isInViewport(el)) reveal(el)
        observer.observe(el)
      })

      return observer
    }

    const observer = observe()

    // Failsafe: ensure all content becomes visible
    const failsafe = window.setTimeout(() => {
      document.querySelectorAll(selector).forEach(reveal)
    }, 1500)

    return () => {
      observer.disconnect()
      window.clearTimeout(failsafe)
    }
  }, [])
}

function Reveal({ children, className = "", variant = "reveal", delay = 0 }) {
  return (
    <div
      className={`${variant} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function SectionFlow({ id, tone, children, className = "", glow }) {
  return (
    <section id={id} className={`section-flow tone-${tone} ${className}`}>
      <div className="blend-top" aria-hidden="true" />
      {glow === "orange-left" && (
        <div
          className="flow-glow animate-pulse-glow -left-40 top-1/4 h-96 w-96 bg-orange-300/30"
          aria-hidden="true"
        />
      )}
      {glow === "amber-right" && (
        <div
          className="flow-glow animate-shimmer -right-32 top-10 h-80 w-80 bg-amber-300/25"
          aria-hidden="true"
        />
      )}
      {glow === "warm-center" && (
        <div
          className="flow-glow animate-pulse-glow left-1/2 top-0 h-72 w-72 -translate-x-1/2 bg-orange-200/30"
          aria-hidden="true"
        />
      )}
      {glow === "reservation" && (
        <>
          <div
            className="flow-glow animate-pulse-glow -left-20 top-1/3 h-[28rem] w-[28rem] bg-orange-500/15"
            aria-hidden="true"
          />
          <div
            className="flow-glow animate-shimmer -right-16 bottom-1/4 h-80 w-80 bg-amber-600/10"
            style={{ animationDelay: "1.2s" }}
            aria-hidden="true"
          />
        </>
      )}
      {glow === "peach-right" && (
        <div
          className="flow-glow animate-pulse-glow -right-20 bottom-0 h-80 w-80 bg-orange-300/20"
          aria-hidden="true"
        />
      )}
      <div className="flow-content">{children}</div>
      <div className="blend-bottom" aria-hidden="true" />
    </section>
  )
}

function GlowOrbs() {
  return (
    <>
      <div className="glow-orb animate-pulse-glow -left-32 top-20 h-96 w-96 bg-orange-400/40" />
      <div
        className="glow-orb animate-pulse-glow -right-24 top-1/3 h-80 w-80 bg-amber-400/35"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="glow-orb animate-pulse-glow bottom-0 left-1/3 h-72 w-72 bg-red-400/20"
        style={{ animationDelay: "0.8s" }}
      />
    </>
  )
}

function App() {
  useScrollReveal()

  return (
    <div className="page-canvas overflow-x-hidden text-stone-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <FeaturedDishes />
        <About />
        <AtmosphereGallery />
        <Reservation />
        <Reviews />
        <Contact />
        <SynthiqCta />
      </main>
      <Footer />
      <DemoWatermark />
    </div>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const links = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Reservations", href: "#reservations" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-orange-200/40 bg-linen/90 shadow-lg shadow-orange-500/5 backdrop-blur-xl"
          : "bg-cream/70 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#home"
            className="font-display shrink-0 text-xl font-extrabold tracking-tight text-stone-900 transition-colors duration-300 hover:text-brand sm:text-2xl"
          >
            Bella<span className="text-brand">Vista</span>
          </a>
          <span className="hidden rounded-full border border-orange-200/80 bg-gradient-to-r from-orange-50 to-amber-50 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-terracotta sm:inline-block sm:text-xs">
            Demo by Synthiq Labs
          </span>
        </div>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-semibold text-stone-700 transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-brand after:transition-all after:duration-300 hover:text-brand hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#reservations"
          className="btn-primary shrink-0 rounded-full px-5 py-2.5 text-sm font-bold text-white sm:px-6"
        >
          Reserve Table
        </a>
      </nav>
      <div className="border-t border-orange-100/50 px-4 py-1.5 text-center sm:hidden">
        <span className="text-[10px] font-semibold tracking-wide text-terracotta">
          Demo by Synthiq Labs
        </span>
      </div>
    </header>
  )
}

function Hero() {
  const sectionRef = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      if (rect.bottom > 0) {
        setOffset(window.scrollY * 0.25)
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <SectionFlow id="home" tone="hero" glow="orange-left" className="overflow-hidden">
      <GlowOrbs />

      {/* Decorative shapes */}
      <div
        className="pointer-events-none absolute -right-20 top-32 h-64 w-64 rounded-full border border-orange-200/40"
        style={{ transform: `translateY(${offset * 0.3}px)` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-10 top-1/2 h-40 w-40 rotate-45 rounded-3xl border border-amber-300/30 bg-amber-100/20"
        style={{ transform: `translateY(${-offset * 0.2}px) rotate(45deg)` }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[92vh] items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
          {/* Copy */}
          <div className="relative z-10 lg:col-span-5">
            <Reveal>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200/60 surface-glass px-4 py-1.5 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
                  Open for Dinner Tonight
                </span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="font-display text-[2.75rem] font-extrabold leading-[1.05] tracking-tight text-stone-900 sm:text-6xl lg:text-7xl">
                Fresh Flavors.{" "}
                <span className="text-gradient-warm">Memorable</span>{" "}
                Moments.
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-stone-600">
                Seasonal Mediterranean cuisine crafted with passion in the
                heart of Portland. Where every plate tells a story.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reservations"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white"
                >
                  Reserve Table
                  <ArrowIcon />
                </a>
                <a
                  href="#menu"
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-orange-200/80 surface-card-solid px-8 py-4 text-sm font-bold text-stone-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:text-brand hover:shadow-lg"
                >
                  View Menu
                </a>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-10 flex items-center gap-6 border-t border-orange-100/80 pt-8">
                <div>
                  <p className="font-display text-3xl font-extrabold text-brand">
                    4.9
                  </p>
                  <p className="text-xs font-medium text-stone-500">
                    380+ reviews
                  </p>
                </div>
                <div className="h-10 w-px bg-orange-200" />
                <div>
                  <p className="font-display text-3xl font-extrabold text-brand">
                    8yr
                  </p>
                  <p className="text-xs font-medium text-stone-500">
                    Serving Portland
                  </p>
                </div>
                <div className="h-10 w-px bg-orange-200" />
                <div>
                  <p className="font-display text-3xl font-extrabold text-brand">
                    100%
                  </p>
                  <p className="text-xs font-medium text-stone-500">
                    Locally sourced
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Layered image composition */}
          <div className="relative lg:col-span-7 lg:min-h-[600px]">
            <Reveal variant="reveal-scale" delay={150}>
              <div
                className="relative mx-auto w-full max-w-xl lg:max-w-none"
                style={{ transform: `translateY(${offset * 0.15}px)` }}
              >
                {/* Main hero image */}
                <div className="group relative z-10 overflow-hidden rounded-[2rem] shadow-2xl shadow-orange-500/20 ring-1 ring-orange-200/50">
                  <img
                    src={IMAGES.hero}
                    alt="Artfully plated seasonal Mediterranean dishes"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:aspect-[3/4]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-warm/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="font-display text-lg font-bold text-white">
                      Tonight&apos;s Chef Selection
                    </p>
                    <p className="text-sm text-orange-100">
                      Grilled octopus · Heirloom tomatoes · Saffron aioli
                    </p>
                  </div>
                </div>

                {/* Floating secondary image */}
                <div
                  className="animate-float absolute -bottom-6 -left-4 z-20 w-36 overflow-hidden rounded-2xl shadow-xl shadow-orange-500/25 ring-4 ring-linen sm:-left-8 sm:w-44 lg:-left-12 lg:w-52"
                  style={{ animationDelay: "0.5s" }}
                >
                  <img
                    src={IMAGES.heroSecondary}
                    alt="Wood-fired pizza fresh from the oven"
                    className="aspect-square w-full object-cover"
                    loading="eager"
                  />
                </div>

                {/* Rating badge */}
                <div className="absolute -right-2 top-8 z-20 rounded-2xl surface-card-solid p-4 shadow-xl shadow-orange-500/15 ring-1 ring-orange-100 sm:-right-6 sm:top-12">
                  <div className="flex items-center gap-1 text-amber">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-stone-900">
                    Top Rated
                  </p>
                  <p className="text-[10px] font-medium text-stone-400">
                    Portland Eats 2025
                  </p>
                </div>

                {/* Decorative accent ring */}
                <div
                  className="pointer-events-none absolute -right-8 bottom-1/4 z-0 h-48 w-48 rounded-full border-2 border-dashed border-orange-300/40"
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionFlow>
  )
}

function FeaturedDishes() {
  const dishes = [
    {
      name: "Wood-Fired Margherita",
      description:
        "San Marzano tomatoes, fresh mozzarella, basil, and extra virgin olive oil on our house-made dough.",
      tag: "Signature",
      category: "Pizza",
      price: "$18",
      image: IMAGES.pizza,
      alt: "Fresh wood-fired Margherita pizza with basil",
      tagStyle: "from-red-500 to-orange-500",
      catStyle: "bg-red-50 text-red-600 ring-red-100",
    },
    {
      name: "Pan-Seared Salmon",
      description:
        "Atlantic salmon with lemon herb butter, roasted seasonal vegetables, and a light caper beurre blanc.",
      tag: "Chef's Pick",
      category: "Seafood",
      price: "$32",
      image: IMAGES.salmon,
      alt: "Pan-seared salmon with herbs and vegetables",
      tagStyle: "from-amber-500 to-orange-600",
      catStyle: "bg-amber-50 text-amber-700 ring-amber-100",
    },
    {
      name: "Wild Mushroom Risotto",
      description:
        "Creamy arborio rice with porcini, shiitake, and cremini mushrooms finished with aged Parmesan.",
      tag: "Vegetarian",
      category: "Pasta & Rice",
      price: "$24",
      image: IMAGES.risotto,
      alt: "Creamy wild mushroom risotto in a bowl",
      tagStyle: "from-orange-600 to-terracotta",
      catStyle: "bg-orange-50 text-orange-700 ring-orange-100",
    },
  ]

  return (
    <SectionFlow id="menu" tone="menu" glow="amber-right" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-gradient-to-r from-orange-100 to-amber-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
            Our Menu
          </span>
          <h2 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
            Featured{" "}
            <span className="text-gradient-warm">Dishes</span>
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Handcrafted plates that celebrate the season. Ask about tonight&apos;s
            specials.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {dishes.map((dish, i) => (
            <Reveal key={dish.name} delay={i * 120}>
              <article className="card-premium group relative overflow-hidden rounded-3xl surface-card-solid shadow-lg shadow-orange-200/30 ring-1 ring-orange-100/80">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-warm/70 via-stone-warm/10 to-transparent" />

                  <span
                    className={`absolute left-4 top-4 rounded-full bg-gradient-to-r ${dish.tagStyle} px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-lg`}
                  >
                    {dish.tag}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full surface-glass px-3 py-1.5 font-display text-sm font-extrabold text-brand shadow-md">
                    {dish.price}
                  </span>

                  <span
                    className={`absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs font-bold ring-1 ${dish.catStyle}`}
                  >
                    {dish.category}
                  </span>
                </div>

                <div className="relative p-7">
                  <div className="absolute -top-px left-7 right-7 h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <h3 className="font-display text-xl font-bold text-stone-900 transition-colors duration-300 group-hover:text-brand">
                    {dish.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {dish.description}
                  </p>
                  <button
                    type="button"
                    className="mt-5 flex items-center gap-1.5 text-sm font-bold text-brand opacity-0 transition-all duration-300 group-hover:opacity-100"
                  >
                    View details
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionFlow>
  )
}

function About() {
  return (
    <SectionFlow id="about" tone="about" glow="warm-center" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="reveal-left">
            <div className="relative">
              <div className="group overflow-hidden rounded-3xl shadow-2xl shadow-orange-500/15 ring-1 ring-orange-200/50">
                <img
                  src={IMAGES.diningRoom}
                  alt="Warm and inviting Bella Vista dining room"
                  className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              {/* Overlapping accent card */}
              <div className="absolute -bottom-6 -right-4 max-w-[200px] rounded-2xl surface-card-solid p-5 shadow-xl shadow-orange-500/10 ring-1 ring-orange-100 sm:-right-8">
                <p className="font-display text-2xl font-extrabold text-brand">
                  Since 2018
                </p>
                <p className="mt-1 text-xs font-medium text-stone-500">
                  Family-owned & operated
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="reveal-right" delay={150}>
            <span className="inline-block rounded-full surface-glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-terracotta shadow-sm">
              Our Story
            </span>
            <h2 className="font-display mt-5 text-4xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-5xl">
              A Place Built{" "}
              <span className="text-gradient-warm">Around the Table</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">
              Bella Vista opened when chefs Marco and Elena Rossi transformed a
              vacant corner storefront into the restaurant they always wanted in
              their neighborhood — warm, unpretentious, and focused on honest
              cooking.
            </p>
            <p className="mt-4 leading-relaxed text-stone-600">
              We partner with regional farmers and fishers to build a menu that
              evolves with the seasons. Every visit should feel personal.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-4">
              {[
                { value: "48", label: "Seats" },
                { value: "12", label: "Local farms" },
                { value: "40+", label: "Wines" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl surface-card p-4 text-center shadow-sm ring-1 ring-orange-100/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:ring-orange-200"
                >
                  <dt className="font-display text-2xl font-extrabold text-brand">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs font-semibold text-stone-500">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </SectionFlow>
  )
}

function AtmosphereGallery() {
  const photos = [
    {
      src: IMAGES.atmosphereBar,
      alt: "Guests enjoying wine at the bar",
      caption: "Evening at the Bar",
      span: "lg:col-span-2 lg:row-span-2",
    },
    {
      src: IMAGES.atmosphereKitchen,
      alt: "Chef preparing fresh dishes",
      caption: "Open Kitchen",
      span: "",
    },
    {
      src: IMAGES.atmospherePatio,
      alt: "Outdoor patio dining",
      caption: "Patio Dining",
      span: "",
    },
  ]

  return (
    <SectionFlow tone="atmosphere" glow="peach-right" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full surface-glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand shadow-sm">
            The Experience
          </span>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-stone-900 sm:text-5xl">
            Feel the Atmosphere
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:gap-5">
          {photos.map((photo, i) => (
            <Reveal
              key={photo.caption}
              variant="reveal-scale"
              delay={i * 100}
              className={photo.span}
            >
              <figure
                className={`group relative h-full min-h-[220px] overflow-hidden rounded-3xl shadow-lg shadow-orange-500/10 ring-1 ring-orange-100 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/20 ${photo.span}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-warm/80 via-stone-warm/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />
                <figcaption className="absolute bottom-0 left-0 p-6">
                  <p className="font-display text-lg font-bold text-white">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionFlow>
  )
}

function Reservation() {
  return (
    <SectionFlow id="reservations" tone="reservation" glow="reservation" className="py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,12,0.12),transparent_55%)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-walnut/90 p-8 shadow-2xl ring-1 ring-orange-900/20 backdrop-blur-sm sm:p-10 lg:bg-walnut/85">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal variant="reveal-left">
            <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-300">
              Book a Table
            </span>
            <h2 className="font-display mt-5 text-4xl font-extrabold text-white sm:text-5xl">
              Reserve Your{" "}
              <span className="text-gradient-warm">Experience</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone-400">
              Secure your table in seconds. For parties of 8 or more, call us at{" "}
              <a
                href="tel:+15032348890"
                className="font-semibold text-orange-400 transition-colors hover:text-orange-300"
              >
                (503) 234-8890
              </a>
              .
            </p>
            <ul className="mt-8 space-y-3">
              {["Instant confirmation", "Flexible cancellation", "Special occasion notes"].map(
                (item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm font-medium text-stone-300"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/20 text-orange-400">
                      ✓
                    </span>
                    {item}
                  </li>
                ),
              )}
            </ul>
          </Reveal>

          <Reveal variant="reveal-right" delay={150}>
            <form
              className="space-y-5 rounded-3xl bg-white/10 p-7 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl sm:p-9"
              onSubmit={(e) => e.preventDefault()}
            >
              <FormField id="name" label="Name">
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3.5 text-white placeholder:text-stone-400 outline-none transition-all duration-300 focus:border-orange-400 focus:bg-white/15 focus:ring-2 focus:ring-orange-400/30"
                />
              </FormField>

              <FormField id="date" label="Date">
                <input
                  id="date"
                  type="date"
                  name="date"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3.5 text-white outline-none transition-all duration-300 focus:border-orange-400 focus:bg-white/15 focus:ring-2 focus:ring-orange-400/30"
                />
              </FormField>

              <FormField id="guests" label="Guests">
                <select
                  id="guests"
                  name="guests"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3.5 text-white outline-none transition-all duration-300 focus:border-orange-400 focus:bg-white/15 focus:ring-2 focus:ring-orange-400/30"
                >
                  <option value="" disabled className="text-stone-800">
                    Select number of guests
                  </option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n} className="text-stone-800">
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </FormField>

              <button
                type="submit"
                className="btn-primary w-full rounded-full py-4 text-sm font-bold text-white"
              >
                Submit Reservation
              </button>
            </form>
          </Reveal>
        </div>
        </div>
      </div>
    </SectionFlow>
  )
}

function FormField({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-stone-300">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
    </div>
  )
}

function Reviews() {
  const reviews = [
    {
      name: "Sarah Mitchell",
      role: "Regular since 2020",
      text: "The salmon was perfectly cooked and the service felt genuinely warm. We've already booked again for our anniversary.",
      rating: 5,
      accent: "from-peach to-linen",
    },
    {
      name: "James Okonkwo",
      role: "Food blogger",
      text: "Best pizza in the neighborhood. That perfect char from the wood oven, and the staff remembers our usual order every time.",
      rating: 5,
      accent: "from-brand-light to-peach",
    },
    {
      name: "Emily Chen",
      role: "Portland local",
      text: "Our go-to for date night. Great wine list, thoughtful vegetarian options, and a relaxed atmosphere that never feels stuffy.",
      rating: 5,
      accent: "from-amber-light/70 to-sand",
    },
  ]

  return (
    <SectionFlow tone="reviews" glow="warm-center" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-gradient-to-r from-orange-100 to-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
            Guest Reviews
          </span>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-stone-900 sm:text-5xl">
            Loved by{" "}
            <span className="text-gradient-warm">Our Community</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 120}>
              <blockquote
                className={`group flex h-full flex-col rounded-3xl bg-gradient-to-br ${review.accent} p-7 shadow-md ring-1 ring-orange-100/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/10`}
              >
                <div className="flex gap-1 text-amber" aria-label={`${review.rating} stars`}>
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <StarIcon key={j} className="h-4 w-4" />
                  ))}
                </div>
                <p className="mt-5 flex-1 text-base leading-relaxed text-stone-600">
                  &ldquo;{review.text}&rdquo;
                </p>
                <footer className="mt-6 flex items-center gap-3 border-t border-orange-200/60 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand to-terracotta font-display text-sm font-bold text-white shadow-md">
                    {review.name[0]}
                  </div>
                  <div>
                    <cite className="font-display text-sm font-bold not-italic text-stone-900">
                      {review.name}
                    </cite>
                    <p className="text-xs font-medium text-stone-400">
                      {review.role}
                    </p>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionFlow>
  )
}

function Contact() {
  return (
    <SectionFlow id="contact" tone="contact" glow="peach-right" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full surface-glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand shadow-sm">
            Get in Touch
          </span>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-stone-900 sm:text-5xl">
            Visit Us in{" "}
            <span className="text-gradient-warm">Portland</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-5 lg:gap-10">
          <div className="space-y-4 lg:col-span-2">
            {[
              { label: "Phone", value: "(503) 234-8890", href: "tel:+15032348890", color: "from-orange-500 to-amber-500" },
              { label: "Email", value: "hello@bellavista-pdx.com", href: "mailto:hello@bellavista-pdx.com", color: "from-red-500 to-orange-500" },
              { label: "Address", value: "124 Harbor Street, Portland, OR 97201", href: "https://maps.google.com", color: "from-amber-500 to-orange-600" },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <a
                  href={item.href}
                  className="group flex items-center gap-4 rounded-2xl surface-card-solid p-5 shadow-md ring-1 ring-orange-100/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-orange-200"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-sm font-bold text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                  >
                    {item.label[0]}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-semibold text-stone-900">
                      {item.value}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}

            <Reveal delay={250}>
              <div className="rounded-2xl surface-card-solid p-6 shadow-md ring-1 ring-orange-100/60">
                <h3 className="font-display font-bold text-stone-900">
                  Hours
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    ["Mon – Thu", "11:30 AM – 9:00 PM"],
                    ["Fri – Sat", "11:30 AM – 10:00 PM"],
                    ["Sunday", "10:00 AM – 8:00 PM"],
                  ].map(([day, hours]) => (
                    <li
                      key={day}
                      className="flex justify-between font-medium text-stone-600"
                    >
                      <span>{day}</span>
                      <span className="text-brand">{hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal variant="reveal-scale" delay={150} className="lg:col-span-3">
            <div className="group relative h-full min-h-[360px] overflow-hidden rounded-3xl shadow-2xl shadow-orange-500/15 ring-1 ring-orange-200/50">
              <img
                src={IMAGES.mapExterior}
                alt="Bella Vista restaurant exterior"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-warm/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 rounded-2xl surface-glass px-6 py-4 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
                <p className="font-display font-bold text-stone-900">
                  124 Harbor Street
                </p>
                <p className="text-sm text-stone-500">Portland, OR 97201</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionFlow>
  )
}

function SynthiqCta() {
  return (
    <SectionFlow tone="cta" className="py-16 sm:py-20">
      <Reveal className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="font-display text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Interested in a website like this for your business?
        </p>
        <p className="mt-3 text-stone-600">
          Custom restaurant websites designed to attract guests and drive
          reservations.
        </p>
        <a
          href={SYNTHIQ_CONTACT}
          className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-orange-200/80 surface-card-solid px-8 py-3.5 text-sm font-bold text-stone-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:text-brand hover:shadow-lg"
        >
          Contact Synthiq Labs
          <ArrowIcon className="h-4 w-4" />
        </a>
      </Reveal>
    </SectionFlow>
  )
}

function Footer() {
  return (
    <footer className="tone-footer py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-10 text-center text-xs font-medium text-stone-700">
          This website is a demonstration concept created by Synthiq Labs.
        </p>
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <a
            href="#home"
            className="font-display text-2xl font-extrabold text-white transition-colors hover:text-orange-400"
          >
            Bella<span className="text-brand">Vista</span>
          </a>
          <nav className="flex flex-wrap justify-center gap-8">
            {["Home", "Menu", "Reservations", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item === "Home" ? "home" : item.toLowerCase()}`}
                className="text-sm font-semibold text-stone-400 transition-colors duration-300 hover:text-orange-400"
              >
                {item}
              </a>
            ))}
          </nav>
          <p className="text-sm text-stone-300">
            &copy; 2026 Bella Vista. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

function DemoWatermark() {
  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-40 select-none rounded-lg border border-orange-100/80 surface-glass px-3 py-1.5 text-[10px] font-semibold tracking-wide text-stone-400 shadow-sm sm:text-xs"
      aria-hidden="true"
    >
      Demo Website &bull; Synthiq Labs
    </div>
  )
}

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  )
}

function StarIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={`fill-current ${className}`} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

export default App
