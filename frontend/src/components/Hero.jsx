function Hero() {
  return (
    <section className="w-full min-h-[80vh] flex items-center justify-center bg-gray-100 px-6">
      <div className="max-w-6xl gap-10 items-center justify-center"> 
        <div className="flex flex-col">
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Modern Furniture
          </p>

          <h1 className="text-5xl font-bold leading-tight text-gray-800 mb-6">
            Make Your Home More Comfortable
          </h1>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Discover minimalist and modern furniture for your dream home.
            Clean design, premium quality, and affordable prices.
          </p>

        </div>
      </div>
    </section>
  )
}

export default Hero