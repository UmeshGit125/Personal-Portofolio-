/// <reference types="vite/client" />

// Provided by the publicImages plugin in vite.config.ts
declare module 'virtual:public-images' {
  /** Images you added to /public, by name: { 'umesh': '/umesh.png', 'projects/souli': '/projects/souli.webp' } */
  const images: Record<string, string | undefined>
  export default images
}
