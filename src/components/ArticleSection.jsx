import { Search } from 'lucide-react'
import { useState } from 'react'
import { BlogCard } from '@/components/BlogCard'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { blogPosts } from '@/data/blogPosts'

const categories = ['Highlight', 'Cat', 'Inspiration', 'Game', 'General']

export function ArticleSection() {
  const [activeCategory, setActiveCategory] = useState('Highlight')

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-360 py-10">
        <h2 className="px-6 text-2xl font-semibold text-stone-800 md:px-30">
          Latest articles
        </h2>

        <div className="mt-6 flex flex-col gap-4 bg-[#efeeeb] px-6 py-4 md:px-30 lg:mx-30 lg:mt-8 lg:flex-row lg:items-center lg:justify-between lg:rounded-2xl lg:px-6">
          <div className="hidden gap-2 lg:flex">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={category === activeCategory}
                disabled={category === activeCategory}
                onClick={() => setActiveCategory(category)}
                className="rounded-lg px-5 py-3 text-sm font-medium text-stone-500 transition-colors hover:enabled:bg-stone-50 disabled:bg-[#dad6d1] disabled:text-stone-700"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-90">
            <Input
              type="search"
              placeholder="Search"
              aria-label="Search articles"
              className="h-12 bg-white pr-12 pl-4"
            />
            <Search className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-stone-500" />
          </div>

          <div className="lg:hidden">
            <label htmlFor="category" className="font-medium text-stone-500">
              Category
            </label>
            <Select value={activeCategory} onValueChange={setActiveCategory}>
              <SelectTrigger
                id="category"
                className="mt-1 w-full bg-white px-4 text-base text-stone-500 data-[size=default]:h-12"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {categories.map((category) => (
                  <SelectItem key={category} value={category} className="py-2 pl-3 text-base">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-12 px-6 md:grid-cols-2 md:px-30">
          {blogPosts.map((post) => (
            <BlogCard
              key={post.id}
              image={post.image}
              category={post.category}
              title={post.title}
              description={post.description}
              author={post.author}
              date={post.date}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button type="button" className="font-medium text-stone-800 underline hover:text-stone-500">
            View more
          </button>
        </div>
      </section>
    </main>
  )
}
