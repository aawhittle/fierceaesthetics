import GalleryGrid, { type GalleryItem } from "@/components/GalleryGrid"

const items: GalleryItem[] = [
  {
    src: "/images/client-facial.png",
    alt: "Emma performing a facial treatment in the Fierce Aesthetics treatment room",
    width: 1086,
    height: 1448,
  },
  {
    src: "/images/client-result1.jpeg",
    alt: "Client with glowing, hydrated skin after a facial treatment",
    width: 1238,
    height: 1483,
  },
  {
    src: "/images/client-result.jpeg",
    alt: "Client showing lifted lashes and laminated brows",
    width: 1179,
    height: 1281,
  },
  {
    src: "/images/bio-cell.jpeg",
    alt: "Bio-Cell XO+ skin benefits: dermal renewal, firmness, elasticity, texture, hydration and antioxidant support",
    width: 1238,
    height: 1549,
  },
]

export default function GalleryPage() {
  return <GalleryGrid items={items} />
}
