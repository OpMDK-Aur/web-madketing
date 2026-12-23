import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogHero } from "@/components/recursos/blog/blog-hero"
import { BlogArticles } from "@/components/recursos/blog/blog-articles"

export const metadata = {
  title: "Blog | MDK Tech Sales Company",
  description: "Artículos sobre ventas B2B, tecnología comercial, AI aplicada a ventas y estrategias de growth para PyMEs.",
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <BlogHero />
      <BlogArticles />
      <Footer />
    </main>
  )
}
