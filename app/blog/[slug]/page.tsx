"use client"

import { useParams } from "next/navigation"
import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { blogService, type BlogPost } from "@/lib/blog"
import { ArrowLeft, Calendar, User, Clock, Share2, BookOpen, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function BlogPostPage() {
  const params = useParams()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (params.slug) {
      const foundPost = blogService.getPostBySlug(params.slug as string)
      setPost(foundPost)

      if (foundPost) {
        const related = blogService.getRelatedPosts(foundPost.id)
        setRelatedPosts(related)
      }

      setIsLoading(false)
    }
  }, [params.slug])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-6 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-4">The article you're looking for doesn't exist.</p>
            <Button asChild>
              <Link href="/blog">Browse Articles</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        })
      } catch (err) {
        console.log("Error sharing:", err)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <article className="container mx-auto px-6 py-8 max-w-4xl">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="outline" className="font-serif">
              {post.category}
            </Badge>
            {post.featured && (
              <Badge variant="default" className="font-serif">
                Featured
              </Badge>
            )}
          </div>

          <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground mb-6">{post.title}</h1>

          <p className="font-serif text-xl text-muted-foreground mb-6 leading-relaxed">{post.excerpt}</p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="font-serif">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span className="font-serif">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="font-serif">{post.readTime}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>

          {/* Featured Image */}
          <div className="aspect-video overflow-hidden rounded-lg mb-8">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              width={800}
              height={450}
              className="w-full h-full object-cover"
            />
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none font-serif">
          <div
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/\n/g, "<br>")
                .replace(/#{1,6}\s/g, (match) => {
                  const level = match.trim().length
                  return `<h${level} class="font-sans font-bold mt-8 mb-4">`
                })
                .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
            }}
          />
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t">
            <h3 className="font-sans font-medium mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-serif">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Author Bio */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg">{post.author}</h3>
              <p className="font-serif text-muted-foreground">
                Expert writer and consultant specializing in {post.category.toLowerCase()} strategies.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex items-center gap-2 mb-8">
              <BookOpen className="h-6 w-6" />
              <h2 className="font-sans text-2xl font-bold">Related Articles</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={relatedPost.image || "/placeholder.svg"}
                      alt={relatedPost.title}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <Badge variant="outline" className="font-serif text-xs w-fit">
                      {relatedPost.category}
                    </Badge>
                    <CardTitle className="font-sans line-clamp-2">
                      <Link href={`/blog/${relatedPost.slug}`} className="hover:text-primary transition-colors">
                        {relatedPost.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="font-serif mb-4 line-clamp-2">{relatedPost.excerpt}</CardDescription>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground font-serif">{relatedPost.readTime}</span>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/blog/${relatedPost.slug}`}>
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="font-sans text-3xl font-bold text-secondary-foreground mb-4">Enjoyed this article?</h2>
          <p className="font-serif text-lg text-secondary-foreground/80 mb-8">
            Subscribe to our newsletter for more insights and updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg border bg-secondary-foreground text-secondary font-serif"
            />
            <Button
              variant="outline"
              className="bg-secondary-foreground text-secondary border-secondary-foreground hover:bg-secondary-foreground/90 font-serif"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
