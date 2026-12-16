import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { BlogCard } from '@/components/BlogCard'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { formatDate } from '@/utils/formatDate'

const categories = ['Highlight', 'Cat', 'Inspiration', 'Game', 'General']

export function ArticleSection() {
  const [activeCategory, setActiveCategory] = useState('Highlight')
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const fetchPosts = async () => {
    setIsLoading(true)
    try {
      const category = activeCategory === 'Highlight' ? '' : activeCategory
      const response = await axios.get(
        'https://blog-post-project-api.vercel.app/posts',
        {
          params: { category: category, page: page, limit: 6 },
        },
      )

      setPosts((prevPosts) =>
        page === 1 ? response.data.posts : [...prevPosts, ...response.data.posts],
      )
      setHasMore(response.data.currentPage < response.data.totalPages)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [activeCategory, page])

  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1)
  }

  const handleCategoryChange = (newCategory) => {
    setActiveCategory(newCategory)
    setPage(1)
    setPosts([])
    setHasMore(true)
  }

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-360 py-10">
        <h2 className="px-6 text-2xl font-semibold text-stone-50 md:px-30">
          Latest articles
        </h2>

        <div className="mt-6 flex flex-col gap-4 border-y border-white/10 bg-white/5 px-6 py-4 backdrop-blur-md lg:border md:px-30 lg:mx-30 lg:mt-8 lg:flex-row lg:items-center lg:justify-between lg:rounded-2xl lg:px-6">
          <div className="hidden gap-2 lg:flex">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={category === activeCategory}
                disabled={category === activeCategory}
                onClick={() => handleCategoryChange(category)}
                className="rounded-lg px-5 py-3 text-sm font-medium text-stone-400 transition-colors hover:enabled:bg-white/10 hover:enabled:text-stone-100 disabled:bg-emerald-400/15 disabled:text-emerald-300"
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
              className="h-12 bg-black/30 pr-12 pl-4"
            />
            <Search className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-stone-400" />
          </div>

          <div className="lg:hidden">
            <label htmlFor="category" className="font-medium text-stone-400">
              Category
            </label>
            <Select value={activeCategory} onValueChange={handleCategoryChange}>
              <SelectTrigger
                id="category"
                className="mt-1 w-full bg-black/30 px-4 text-base text-stone-200 data-[size=default]:h-12"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {categories.map((category) => (
                  <SelectItem
                    key={category}
                    value={category}
                    className="py-2 pl-3 text-base"
                  >
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-12 px-6 md:grid-cols-2 md:px-30">
          {posts.map((post) => (
            <BlogCard
              key={post.id}
              image={post.image}
              category={post.category}
              title={post.title}
              description={post.description}
              author={post.author}
              date={formatDate(post.date)}
            />
          ))}
        </div>

        {isLoading && (
          <p className="mt-12 text-center text-stone-400">Loading...</p>
        )}
        {hasMore && !isLoading && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={handleLoadMore}
              className="font-medium text-stone-50 underline hover:text-emerald-300"
            >
              View more
            </button>
          </div>
        )}
      </section>
    </main>
  )
}
