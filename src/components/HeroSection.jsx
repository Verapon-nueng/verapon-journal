import authorImage from '@/assets/author.jpg'

export function HeroSection() {
  return (
    <section className="mx-auto flex max-w-360 flex-col items-center gap-10 px-6 py-10 md:px-30 md:py-15 lg:flex-row lg:gap-10 lg:px-10 xl:gap-14 xl:px-30">
      <div className="text-center lg:flex-1 lg:text-right">
        <h1 className="text-4xl font-bold leading-tight text-stone-50 xl:text-5xl">
          Stay Informed,
          <br />
          Stay Inspired
        </h1>
        <p className="mt-6 text-stone-300">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of
          Inspiration and Information.
        </p>
      </div>

      <img
        src={authorImage}
        alt="Thompson P. with his cat in an autumn forest"
        className="aspect-[3/4] w-full max-w-sm rounded-2xl object-cover object-[60%_center] shadow-2xl shadow-black/50 ring-1 ring-white/10 lg:w-72 xl:w-96"
      />

      <div className="lg:flex-1">
        <p className="text-xs text-stone-400">-Author</p>
        <h2 className="mt-1 text-2xl font-semibold text-stone-50">Thompson P.</h2>
        <p className="mt-3 text-stone-300">
          I am a pet enthusiast and freelance writer who specializes in animal
          behavior and care. With a deep love for cats, I enjoy sharing insights
          on feline companionship and wellness.
        </p>
        <p className="mt-6 text-stone-300">
          When I'm not writing, I spends time volunteering at my local animal
          shelter, helping cats find loving homes.
        </p>
      </div>
    </section>
  )
}
