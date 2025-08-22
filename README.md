# Relicry - Collectible Social Network MVP

A modern web application for cataloging collectibles, powered by AI-assisted specification extraction and social features for collectors.

## 🚀 Features

- **AI-Powered Cataloging**: Upload photos and let AI help extract specifications
- **Rarity Scoring**: Transparent algorithm for rarity assessment
- **Value Estimation**: Market-based value estimates with confidence scores
- **Social Features**: Follow collectors, like items, comment, and join communities
- **Category Communities**: Dedicated spaces for cars, watches, coins, stamps, and jewelry
- **Modern UI**: Clean, responsive design with Tailwind CSS and shadcn/ui

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with email magic links
- **Styling**: Tailwind CSS + shadcn/ui components
- **Image Upload**: Uploadthing (configurable)
- **AI**: Stub implementations (ready for OpenAI/Claude integration)

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm, yarn, or pnpm

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd relicry
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   DATABASE_URL=postgresql://user:pass@localhost:5432/relicry
   NEXTAUTH_SECRET=your-secret-key-here
   NEXTAUTH_URL=http://localhost:3000
   UPLOADTHING_SECRET=your-uploadthing-secret
   UPLOADTHING_APP_ID=your-uploadthing-app-id
   AI_PROVIDER=stub
   AI_API_KEY=
   ```

4. **Set up the database**
   ```bash
   # Push the schema to your database
   npm run db:push
   
   # Seed with demo data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (marketing)/       # Public landing pages
│   ├── (auth)/           # Authentication pages
│   ├── (app)/            # Protected app pages
│   └── api/              # API routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── *.tsx            # Custom components
├── lib/                  # Utility functions and configurations
└── types/                # TypeScript type definitions
```

## 🎯 Core Features

### Item Creation Wizard
- Multi-step form with image upload
- AI-assisted specification extraction
- Category-specific question sets
- Real-time validation and preview

### Rarity Algorithm
Transparent scoring based on:
- Global production numbers
- Observed active units
- Condition grade
- Limited edition status
- Provenance documentation

### Value Estimation
- Market-based comps analysis
- Confidence scoring
- Low/Mid/High value ranges
- Historical price tracking

### Social Features
- User profiles and collections
- Follow/unfollow functionality
- Like and comment on items
- Category communities
- Activity feeds

## 🔧 Configuration

### Database
The app uses PostgreSQL with Prisma. Key models include:
- `User`: User accounts and profiles
- `Item`: Collectible items with specifications
- `Collection`: User collections
- `Score`: Rarity and value scores
- `Comment`, `Like`, `Follow`: Social interactions

### Authentication
NextAuth.js configured with email magic links. Additional providers can be added:
- GitHub OAuth
- Google OAuth
- Custom providers

### AI Integration
Current stub implementations in `src/lib/ai.ts`:
- `extractSpecs()`: Extract specifications from images and Q&A
- `generateStyledImage()`: Generate styled product images

Ready for integration with:
- OpenAI GPT-4 Vision
- Anthropic Claude
- Custom AI services

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms
- **Railway**: PostgreSQL + Node.js deployment
- **Supabase**: PostgreSQL + Edge Functions
- **AWS**: RDS + ECS/Fargate
- **Docker**: Containerized deployment

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run type checking
npm run type-check

# Run linting
npm run lint
```

## 📈 Roadmap

### Phase 2 Features
- [ ] Advanced AI image analysis
- [ ] Market price tracking
- [ ] Collection analytics
- [ ] Mobile app
- [ ] Advanced search and filters
- [ ] Export/import functionality

### Phase 3 Features
- [ ] Auction integration
- [ ] Insurance valuation
- [ ] Expert verification
- [ ] Marketplace features
- [ ] Advanced community features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Join our community discussions

## 🙏 Acknowledgments

- Built with Next.js and the amazing open-source community
- UI components from shadcn/ui
- Icons from Lucide React
- Database powered by Prisma

---

**Relicry** - Where passion meets technology in the world of collectibles. 