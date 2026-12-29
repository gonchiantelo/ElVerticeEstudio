import {
  createContext,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0]
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1)
  }
  return clean || '/'
}

const RouterContext = createContext<{
  pathname: string
  navigate: (href: string) => void
}>({
  pathname: '/',
  navigate: () => {},
})

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  )

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (href: string) => {
    const [pathPart, hashPart] = href.split('#')
    const targetPath = normalizePath(pathPart || window.location.pathname)
    const nextUrl = `${targetPath}${hashPart ? `#${hashPart}` : ''}`

    if (targetPath !== pathname || window.location.hash !== (hashPart ? `#${hashPart}` : '')) {
      window.history.pushState({}, '', nextUrl)
      setPathname(targetPath)
    }

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 40)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>{children}</RouterContext.Provider>
  )
}

export function useAppPath() {
  return useContext(RouterContext).pathname
}

export function AppLink({
  href,
  onClick,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useContext(RouterContext)

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target === '_blank' ||
      !href.startsWith('/')
    ) {
      return
    }
    e.preventDefault()
    navigate(href)
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
