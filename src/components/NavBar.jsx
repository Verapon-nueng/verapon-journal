import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function NavBar() {
  return (
    <nav className="flex items-center justify-between sticky top-0 z-20 border-b border-white/10 bg-black/30 px-6 backdrop-blur-md py-4 md:px-30">
      <a href="/" className="text-2xl font-bold text-stone-50">
        Journal<span className="text-emerald-400">.</span>
      </a>

      <div className="hidden gap-2 sm:flex">
        <Button variant="outline" className="h-12 rounded-full px-10">
          Log in
        </Button>
        <Button className="h-12 rounded-full px-10">Sign up</Button>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu" className="sm:hidden">
            <Menu className="size-6" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="flex w-[calc(100vw-3rem)] flex-col gap-3 p-4">
          <DropdownMenuItem asChild>
            <Button variant="outline" className="h-12 w-full justify-center rounded-full">
              Log in
            </Button>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Button className="h-12 w-full justify-center rounded-full">Sign up</Button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  )
}
