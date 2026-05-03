import { MagnifyingGlassIcon } from '@heroicons/react/16/solid'
import { useSearchModal } from '@/hooks/use-search-modal'

const Search = () => {
  const { setOpen } = useSearchModal()

  return (
    <>
      <MagnifyingGlassIcon onClick={() => setOpen(true)} className="cursor-pointer" />
    </>
  )
}

export { Search }
