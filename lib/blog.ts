export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  authorId: string
  publishedAt: string
  updatedAt: string
  category: string
  tags: string[]
  image: string
  readTime: string
  published: boolean
  featured: boolean
  seo: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
  }
}

export interface BlogCategory {
  id: string
  name: string
  slug: string
  description: string
  postCount: number
}

// Mock blog posts data
export const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "10 Essential E-commerce Features Every Business Needs",
    slug: "essential-ecommerce-features-business-needs",
    excerpt:
      "Discover the must-have features that can transform your online store and boost sales. From payment processing to inventory management, learn what makes a successful e-commerce platform.",
    content: `
# 10 Essential E-commerce Features Every Business Needs

In today's competitive digital marketplace, having the right e-commerce features can make or break your online business. Whether you're just starting out or looking to upgrade your existing platform, these essential features will help you create a seamless shopping experience that converts visitors into loyal customers.

## 1. Secure Payment Processing

Security is paramount in e-commerce. Your customers need to trust that their payment information is safe. Implement multiple payment options including credit cards, PayPal, Apple Pay, and other digital wallets.

**Key considerations:**
- SSL certificates for secure transactions
- PCI DSS compliance
- Multiple payment gateway options
- Fraud detection and prevention

## 2. Mobile-Responsive Design

With over 50% of e-commerce traffic coming from mobile devices, a responsive design isn't optional—it's essential. Your site must look and function perfectly on all screen sizes.

## 3. Inventory Management

Real-time inventory tracking prevents overselling and helps you manage stock levels efficiently. Automated low-stock alerts ensure you never run out of popular items.

## 4. Search and Filter Functionality

Customers should be able to find products quickly and easily. Implement robust search functionality with filters for price, category, brand, ratings, and other relevant attributes.

## 5. Customer Reviews and Ratings

Social proof is crucial for building trust. Allow customers to leave reviews and ratings, and display them prominently on product pages.

## 6. Shopping Cart and Wishlist

A persistent shopping cart that saves items across sessions and a wishlist feature for future purchases enhance the user experience significantly.

## 7. Order Tracking

Keep customers informed about their order status with automated email notifications and a tracking system they can access anytime.

## 8. Customer Support Integration

Integrate live chat, help desk systems, or chatbots to provide immediate assistance to customers who have questions or issues.

## 9. Analytics and Reporting

Understanding your customers' behavior is crucial for growth. Implement comprehensive analytics to track sales, customer behavior, and marketing effectiveness.

## 10. SEO Optimization

Your e-commerce site needs to be discoverable. Implement proper SEO practices including optimized product descriptions, meta tags, and structured data.

## Conclusion

These features form the foundation of a successful e-commerce business. While implementing all of them might seem overwhelming, start with the most critical ones for your business and gradually add more features as you grow.

Remember, the key is not just having these features, but implementing them well. Focus on user experience, performance, and reliability to create an e-commerce platform that truly serves your customers and drives business growth.
    `,
    author: "Sarah Johnson",
    authorId: "author-1",
    publishedAt: "2024-03-15T10:00:00Z",
    updatedAt: "2024-03-15T10:00:00Z",
    category: "E-commerce",
    tags: ["ecommerce", "business", "features", "online store"],
    image: "/ecommerce-features.png",
    readTime: "5 min read",
    published: true,
    featured: true,
    seo: {
      metaTitle: "10 Essential E-commerce Features Every Business Needs | BusinessPro",
      metaDescription:
        "Discover the must-have e-commerce features that can transform your online store and boost sales. Complete guide for business owners.",
      keywords: ["ecommerce features", "online store", "business growth", "e-commerce platform"],
    },
  },
  {
    id: "2",
    title: "The Complete Guide to Content Marketing for SaaS",
    slug: "complete-guide-content-marketing-saas",
    excerpt:
      "Learn how to create compelling content that drives engagement and converts visitors into paying customers. A comprehensive strategy for SaaS businesses.",
    content: `
# The Complete Guide to Content Marketing for SaaS

Content marketing is the backbone of successful SaaS businesses. Unlike traditional products, SaaS solutions require education, trust-building, and ongoing engagement. This comprehensive guide will help you develop a content marketing strategy that drives growth.

## Understanding Your SaaS Audience

Before creating content, you need to understand your audience deeply. SaaS buyers typically go through a longer decision-making process and require more touchpoints before converting.

### Key Audience Segments:
- **Decision Makers**: C-level executives who approve purchases
- **Influencers**: Team leads and managers who recommend solutions
- **End Users**: People who will actually use your software
- **Technical Evaluators**: IT professionals who assess technical requirements

## Content Types That Work for SaaS

### 1. Educational Blog Posts
Create in-depth guides, tutorials, and how-to articles that solve real problems your audience faces.

### 2. Case Studies
Showcase real customer success stories with specific metrics and outcomes.

### 3. Product Demos and Tutorials
Video content showing your software in action is incredibly valuable for SaaS companies.

### 4. Whitepapers and eBooks
Long-form content that establishes thought leadership and generates leads.

### 5. Webinars and Live Demos
Interactive content that allows direct engagement with prospects.

## Content Distribution Strategy

Creating great content is only half the battle. You need a solid distribution strategy:

- **Owned Channels**: Your blog, email newsletter, social media
- **Earned Channels**: Guest posting, PR, influencer partnerships
- **Paid Channels**: Social media ads, Google Ads, sponsored content

## Measuring Content Marketing Success

Track these key metrics to measure your content marketing ROI:

- **Traffic Metrics**: Organic traffic, referral traffic, time on page
- **Engagement Metrics**: Social shares, comments, email opens
- **Lead Generation**: Form submissions, trial signups, demo requests
- **Conversion Metrics**: Trial-to-paid conversion, customer lifetime value

## Common SaaS Content Marketing Mistakes

1. **Focusing too much on features**: Instead, focus on benefits and outcomes
2. **Ignoring the customer journey**: Create content for each stage of the funnel
3. **Not repurposing content**: Turn one piece of content into multiple formats
4. **Lack of consistency**: Maintain a regular publishing schedule

## Building Your Content Team

As you scale, consider these roles:
- Content strategist
- Technical writers
- Video producers
- SEO specialists
- Graphic designers

## Conclusion

Content marketing for SaaS requires patience, consistency, and a deep understanding of your audience. Focus on creating valuable, educational content that helps your prospects solve problems, and the sales will follow.

Remember, content marketing is a long-term strategy. Start with a solid foundation, measure your results, and continuously optimize based on what works best for your audience.
    `,
    author: "Michael Chen",
    authorId: "author-2",
    publishedAt: "2024-03-12T14:30:00Z",
    updatedAt: "2024-03-12T14:30:00Z",
    category: "Marketing",
    tags: ["content marketing", "saas", "marketing strategy", "lead generation"],
    image: "/content-marketing-strategy.png",
    readTime: "8 min read",
    published: true,
    featured: false,
    seo: {
      metaTitle: "Complete Guide to Content Marketing for SaaS Companies | BusinessPro",
      metaDescription:
        "Learn how to create compelling content that drives engagement and converts visitors for SaaS businesses. Complete strategy guide.",
      keywords: ["saas content marketing", "content strategy", "saas marketing", "lead generation"],
    },
  },
  {
    id: "3",
    title: "Building Scalable User Authentication Systems",
    slug: "building-scalable-user-authentication-systems",
    excerpt:
      "Best practices for implementing secure and scalable authentication in your applications. Learn about modern auth patterns, security considerations, and implementation strategies.",
    content: `
# Building Scalable User Authentication Systems

User authentication is one of the most critical components of any application. As your user base grows, your authentication system needs to scale while maintaining security and performance. This guide covers best practices for building authentication systems that can handle millions of users.

## Authentication vs Authorization

Before diving into implementation details, it's important to understand the difference:

- **Authentication**: Verifying who the user is (login)
- **Authorization**: Determining what the user can do (permissions)

## Modern Authentication Patterns

### 1. JWT (JSON Web Tokens)
JWTs are stateless tokens that contain user information and can be verified without database lookups.

**Pros:**
- Stateless and scalable
- Can contain user claims
- Work well with microservices

**Cons:**
- Cannot be revoked easily
- Larger than session IDs
- Security concerns if not implemented properly

### 2. Session-Based Authentication
Traditional approach using server-side sessions stored in memory or database.

**Pros:**
- Easy to revoke sessions
- Smaller token size
- Server has full control

**Cons:**
- Requires server-side storage
- Harder to scale horizontally
- Not ideal for microservices

### 3. OAuth 2.0 and OpenID Connect
Industry standards for authorization and authentication, especially useful for third-party integrations.

## Security Best Practices

### Password Security
- Use strong hashing algorithms (bcrypt, Argon2)
- Implement password strength requirements
- Consider passwordless authentication options

### Multi-Factor Authentication (MFA)
- SMS-based (less secure)
- App-based TOTP (Google Authenticator, Authy)
- Hardware tokens (most secure)

### Rate Limiting
Implement rate limiting to prevent brute force attacks:
- Login attempts per IP
- Password reset requests
- Account creation limits

### Secure Token Storage
- Use httpOnly cookies for web applications
- Implement proper CORS policies
- Use secure, sameSite cookie attributes

## Scalability Considerations

### Database Design
- Index frequently queried fields (email, username)
- Consider read replicas for authentication queries
- Implement proper connection pooling

### Caching Strategies
- Cache user sessions in Redis
- Cache permission data
- Implement cache invalidation strategies

### Load Balancing
- Use sticky sessions or stateless tokens
- Implement health checks
- Consider geographic distribution

## Implementation Architecture

### Microservices Approach
Separate authentication into its own service:
- Dedicated auth service
- API gateway integration
- Service-to-service authentication

### Monolithic Approach
Keep authentication within your main application:
- Simpler to implement initially
- Easier to maintain consistency
- Less network overhead

## Monitoring and Logging

Track these key metrics:
- Failed login attempts
- Successful authentications
- Token refresh rates
- MFA usage statistics

## Common Pitfalls

1. **Storing passwords in plain text**: Always hash passwords
2. **Weak session management**: Implement proper session timeouts
3. **Insufficient logging**: Log security events for monitoring
4. **Poor error handling**: Don't leak information in error messages
5. **Ignoring mobile considerations**: Plan for mobile app authentication

## Testing Your Authentication System

### Security Testing
- Penetration testing
- Vulnerability scanning
- Code security reviews

### Performance Testing
- Load testing login endpoints
- Stress testing with concurrent users
- Database performance under load

### User Experience Testing
- Login flow usability
- Password reset process
- MFA setup experience

## Future Considerations

### Passwordless Authentication
- Magic links
- Biometric authentication
- WebAuthn/FIDO2

### Zero Trust Architecture
- Continuous authentication
- Context-aware access
- Device trust verification

## Conclusion

Building a scalable authentication system requires careful planning and consideration of security, performance, and user experience. Start with a solid foundation, implement security best practices, and plan for scale from the beginning.

Remember that authentication is not a one-time implementation—it requires ongoing maintenance, monitoring, and updates to stay secure and performant as your application grows.
    `,
    author: "Emily Rodriguez",
    authorId: "author-3",
    publishedAt: "2024-03-10T09:15:00Z",
    updatedAt: "2024-03-10T09:15:00Z",
    category: "Development",
    tags: ["authentication", "security", "scalability", "development"],
    image: "/user-authentication.png",
    readTime: "12 min read",
    published: true,
    featured: true,
    seo: {
      metaTitle: "Building Scalable User Authentication Systems | BusinessPro",
      metaDescription:
        "Best practices for implementing secure and scalable authentication systems. Learn modern auth patterns and security considerations.",
      keywords: ["user authentication", "scalable systems", "security", "jwt", "oauth"],
    },
  },
]

export const blogCategories: BlogCategory[] = [
  {
    id: "1",
    name: "E-commerce",
    slug: "ecommerce",
    description: "Online business and e-commerce strategies",
    postCount: 1,
  },
  {
    id: "2",
    name: "Marketing",
    slug: "marketing",
    description: "Digital marketing and growth strategies",
    postCount: 1,
  },
  {
    id: "3",
    name: "Development",
    slug: "development",
    description: "Software development and technical guides",
    postCount: 1,
  },
  { id: "4", name: "Analytics", slug: "analytics", description: "Business analytics and data insights", postCount: 0 },
  {
    id: "5",
    name: "Technology",
    slug: "technology",
    description: "Latest technology trends and innovations",
    postCount: 0,
  },
]

export const blogService = {
  // Get all published blog posts
  getPosts(options?: {
    category?: string
    tag?: string
    search?: string
    featured?: boolean
    limit?: number
    offset?: number
  }): BlogPost[] {
    let posts = mockBlogPosts.filter((post) => post.published)

    if (options?.category && options.category !== "All") {
      posts = posts.filter((post) => post.category === options.category)
    }

    if (options?.tag) {
      posts = posts.filter((post) => post.tags.includes(options.tag))
    }

    if (options?.search) {
      const searchTerm = options.search.toLowerCase()
      posts = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm) ||
          post.excerpt.toLowerCase().includes(searchTerm) ||
          post.content.toLowerCase().includes(searchTerm) ||
          post.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
      )
    }

    if (options?.featured) {
      posts = posts.filter((post) => post.featured)
    }

    // Sort by published date (newest first)
    posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

    if (options?.limit) {
      const start = options.offset || 0
      posts = posts.slice(start, start + options.limit)
    }

    return posts
  },

  // Get single blog post by slug
  getPostBySlug(slug: string): BlogPost | null {
    return mockBlogPosts.find((post) => post.slug === slug && post.published) || null
  },

  // Get blog post by ID (for admin)
  getPostById(id: string): BlogPost | null {
    return mockBlogPosts.find((post) => post.id === id) || null
  },

  // Get all categories
  getCategories(): BlogCategory[] {
    return blogCategories
  },

  // Get related posts
  getRelatedPosts(postId: string, limit = 3): BlogPost[] {
    const currentPost = mockBlogPosts.find((post) => post.id === postId)
    if (!currentPost) return []

    return mockBlogPosts
      .filter(
        (post) =>
          post.id !== postId &&
          post.published &&
          (post.category === currentPost.category || post.tags.some((tag) => currentPost.tags.includes(tag))),
      )
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, limit)
  },

  // Admin functions
  createPost(post: Omit<BlogPost, "id" | "publishedAt" | "updatedAt">): BlogPost {
    const newPost: BlogPost = {
      ...post,
      id: `post-${Date.now()}`,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockBlogPosts.push(newPost)
    return newPost
  },

  updatePost(id: string, updates: Partial<BlogPost>): BlogPost | null {
    const postIndex = mockBlogPosts.findIndex((post) => post.id === id)
    if (postIndex === -1) return null

    mockBlogPosts[postIndex] = {
      ...mockBlogPosts[postIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    return mockBlogPosts[postIndex]
  },

  deletePost(id: string): boolean {
    const postIndex = mockBlogPosts.findIndex((post) => post.id === id)
    if (postIndex === -1) return false

    mockBlogPosts.splice(postIndex, 1)
    return true
  },

  // Get all posts for admin (including unpublished)
  getAllPosts(): BlogPost[] {
    return mockBlogPosts.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  },
}
