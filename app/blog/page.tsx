"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/navigation"
import { blogService, blogCategories } from "@/lib/blog"
import { Search, Calendar, User, ArrowRight, Clock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const blogPosts = useMemo(() => {
    return blogService.getPosts({
      category: selectedCategory,
      search: searchQuery,
    })
  }, [searchQuery, selectedCategory])

  const featuredPosts = useMemo(() => {
    return blogService.getPosts({ featured: true, limit: 3 })
  }, [])

  const categories = ["All", ...blogCategories.map((cat) => cat.name)]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6 font-serif">
            Blog
          </Badge>
          <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Insights & Resources
          </h1>
          <p className="mt-6 font-serif text-lg leading-8 text-muted-foreground">
            Stay updated with the latest trends, best practices, and insights from our team of experts.
          </p>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="px-6 py-16 lg:px-8 bg-muted/30">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-sans text-2xl font-bold mb-8">Featured Articles</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden border-2 border-primary/20">
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      width={400}
                      height={300}
                      className="h-full w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="default" className="font-serif text-xs">
                        Featured
                      </Badge>
                      <Badge variant="outline" className="font-serif text-xs">
                        {post.category}
                      </Badge>
                    </div>
                    <CardTitle className="font-sans line-clamp-2">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                        {post.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="font-serif mb-4 line-clamp-3">{post.excerpt}</CardDescription>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span className="font-serif">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span className="font-serif">{post.readTime}</span>
                      </div>
                    </div>

                    <Button variant="ghost" className="w-full font-serif" asChild>
                      <Link href={`/blog/${post.slug}`}>
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search and Filter */}
      <section className="px-6 py-8 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                className="pl-10 font-serif"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === selectedCategory ? "default" : "outline"}
                  size="sm"
                  className="font-serif"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-sans text-2xl font-bold">
              {selectedCategory === "All" ? "All Articles" : `${selectedCategory} Articles`}
            </h2>
            <p className="text-muted-foreground font-serif">
              {blogPosts.length} article{blogPosts.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {blogPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      width={400}
                      height={300}
                      className="h-full w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="font-serif text-xs">
                        {post.category}
                      </Badge>
                      <span className="font-serif text-xs text-muted-foreground">{post.readTime}</span>
                    </div>
                    <CardTitle className="font-sans line-clamp-2">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                        {post.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="font-serif mb-4 line-clamp-3">{post.excerpt}</CardDescription>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span className="font-serif">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span className="font-serif">{new Date(post.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <Button variant="ghost" className="w-full font-serif" asChild>
                      <Link href={`/blog/${post.slug}`}>
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="font-sans text-lg font-medium mb-2">No articles found</h3>
              <p className="text-muted-foreground font-serif mb-4">
                {searchQuery
                  ? `No articles match "${searchQuery}". Try adjusting your search terms.`
                  : `No articles found in the ${selectedCategory} category.`}
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="px-6 py-24 lg:px-8 bg-secondary">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-sans text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl">
            Stay Updated
          </h2>
          <p className="mt-6 font-serif text-lg leading-8 text-secondary-foreground/80">
            Subscribe to our newsletter and never miss our latest articles and insights.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Input
              placeholder="Enter your email"
              className="max-w-md bg-secondary-foreground text-secondary font-serif"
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
