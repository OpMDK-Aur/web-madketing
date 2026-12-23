import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { blogPosts, getBlogPost } from "@/lib/blog-posts"

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    return { title: "Artículo no encontrado | MDK" }
  }

  return {
    title: `${post.title} | Blog MDK`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <article className="pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            href="/recursos/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al blog
          </Link>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
              {post.category}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {post.date}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {post.readTime} de lectura
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase mb-6 text-balance">
            {post.title}
          </h1>

          {/* Header image */}
          {post.image && (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl mb-10 border border-border">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          )}

          {/* Lead */}
          <p className="text-xl text-muted-foreground leading-relaxed border-l-2 border-primary pl-5 mb-12 text-pretty">
            {post.lead}
          </p>

          {/* Subtitle */}
          {post.subtitle && (
            <h2 className="font-display text-2xl text-foreground mb-8 text-balance">
              {post.subtitle}
            </h2>
          )}

          {/* Body */}
          <div className="space-y-6">
            {post.body.map((paragraph, index) => (
              <p key={index} className="text-lg text-foreground/90 leading-relaxed text-pretty">
                {paragraph}
              </p>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-card border border-border rounded-2xl p-8 sm:p-10">
            <h3 className="font-display text-2xl text-foreground uppercase mb-4 text-balance">
              {post.cta.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              {post.cta.text}
            </p>
            <Button asChild size="lg" className="rounded-full">
              <a
                href="https://calendar.app.google/DRMzwKP9XjryxiRT6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                {post.cta.buttonLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
