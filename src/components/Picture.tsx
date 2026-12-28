import supplied from 'virtual:public-images'

const art = import.meta.glob<string>('../assets/art/**/*.{avif,webp}', { eager: true, query: '?url', import: 'default' })
const builtIn = (name: string, ext: string) => art[`../assets/art/${name}.${ext}`]

/** Path of an image you added to /public, whatever its format, or undefined */
export const findImage = (name: string) => supplied[name]

type Props = {
  name: string
  alt: string
  width: number
  height: number
  /** Set for images visible as soon as the page opens; the rest load when near the screen */
  priority?: boolean
}

/** Shows /public/<name>.* if you added one, otherwise the built-in artwork */
export default function Picture({ name, alt, width, height, priority }: Props) {
  const own = findImage(name)
  const attrs = {
    alt,
    width,
    height,
    decoding: 'async',
    loading: priority ? 'eager' : 'lazy',
    fetchPriority: priority ? 'high' : 'auto',
  } as const

  if (own) return <img src={own} {...attrs} />
  return (
    <picture>
      <source type="image/avif" srcSet={builtIn(name, 'avif')} />
      <img src={builtIn(name, 'webp')} {...attrs} />
    </picture>
  )
}
