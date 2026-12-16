import authorImage from '@/assets/author.jpg'

export function BlogCard({ image, category, title, description, author, date }) {
  return (
    <article className="flex flex-col gap-4">
      <a href="#" className="relative h-53 sm:h-90">
        <img className="size-full rounded-md object-cover ring-1 ring-white/10" src={image} alt={title} />
      </a>
      <div className="flex grow flex-col">
        <div className="flex">
          <span className="mb-2 rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-300">
            {category}
          </span>
        </div>
        <a href="#">
          <h3 className="mb-2 line-clamp-2 text-start text-xl font-bold text-stone-50 hover:underline">
            {title}
          </h3>
        </a>
        <p className="mb-4 line-clamp-3 grow text-sm text-muted-foreground">{description}</p>
        <div className="flex items-center text-sm text-stone-300">
          <img className="mr-2 size-8 rounded-full object-cover" src={authorImage} alt={author} />
          <span>{author}</span>
          <span className="mx-2 text-stone-600">|</span>
          <span>{date}</span>
        </div>
      </div>
    </article>
  )
}
