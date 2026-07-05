import React from 'react';
import { BookOpen, Database, Shield, Cpu, Activity, Server } from 'lucide-react';

export default function ReportView() {
  return (
    <div id="engineering-report" className="max-w-4xl mx-auto py-10 px-6 sm:px-10 bg-white rounded-3xl border border-brand-beige shadow-xs font-sans text-brand-charcoal">
      {/* Header */}
      <div className="border-b border-brand-beige pb-6 mb-8">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-brand-forest" id="report-icon-header" />
          <span className="text-[10px] font-bold tracking-wider text-brand-forest uppercase">Technical Specifications</span>
        </div>
        <h1 className="text-3xl font-serif font-bold text-brand-dark-grey tracking-tight">Full-Stack E-Commerce Engineering Report</h1>
        <p className="mt-2 text-brand-medium text-xs font-medium">
          A modular, secure, and highly performant architecture designed for local artisan commerce.
        </p>
      </div>

      {/* Grid of Sections */}
      <div className="space-y-12">
        
        {/* Section 1: Overview */}
        <section id="section-overview">
          <h2 className="text-xl font-serif font-bold text-brand-dark-grey mb-4 flex items-center gap-2 border-b border-brand-beige/50 pb-2">
            <Server className="w-5 h-5 text-brand-forest" />
            1. System & Project Architecture
          </h2>
          <div className="prose prose-slate max-w-none text-xs leading-relaxed space-y-3 text-brand-charcoal font-medium">
            <p>
              The prototype is engineered as a <strong className="text-brand-dark-grey">Full-Stack Decoupled Architecture</strong> built on Node.js using <strong className="text-brand-dark-grey">Express</strong> for the application server and <strong className="text-brand-dark-grey">React (Vite)</strong> for the client. This mimics the scalability and performance of a standard MERN stack, with a highly optimized file-based JSON persistence layer mimicking a Document DB (MongoDB) structure.
            </p>
            
            {/* Architecture Diagram */}
            <div className="bg-brand-charcoal text-brand-sand/90 p-5 rounded-xl font-mono text-[10px] leading-relaxed overflow-x-auto my-4 border border-brand-charcoal/30 shadow-inner">
              {`+-------------------------------------------------------------------------+
|                          CLIENT LAYER (React + Vite)                    |
|  - UI State Management (Cart, User, Filters)                            |
|  - Dynamic UI Updates & Responsive Layouts (Tailwind)                    |
+------------------------------------+------------------------------------+
                                     | (REST HTTP / JSON)
                                     v
+-------------------------------------------------------------------------+
|                          API ROUTING & CONTROL LAYER                    |
|  - Express v4 Routing System                                            |
|  - Auth State Management (Role-based access Buyer/Seller)               |
|  - Dynamic Search & Layered Filtering Engine                            |
+------------------------------------+------------------------------------+
                                     | (File I/O Stream)
                                     v
+-------------------------------------------------------------------------+
|                          PERSISTENCE LAYER (JSON DB)                    |
|  - Structured Document Storage (Products, Reviews, Orders, Users)       |
|  - Inventory Isolation & Atomic Stock Adjustments                       |
+-------------------------------------------------------------------------+`}
            </div>

            <p>
              By coupling Vite as an Express middleware, the development environment utilizes lightning-fast bundling, while the production pipeline compiles server-side TypeScript into a singular, highly efficient `dist/server.cjs` file using <strong className="text-brand-dark-grey">esbuild</strong>. This ensures near-zero startup times and reduced container cold-starts on serverless runtimes.
            </p>
          </div>
        </section>

        {/* Section 2: Database Schema */}
        <section id="section-database">
          <h2 className="text-xl font-serif font-bold text-brand-dark-grey mb-4 flex items-center gap-2 border-b border-brand-beige/50 pb-2">
            <Database className="w-5 h-5 text-brand-forest" />
            2. Database & Schema Design
          </h2>
          <div className="prose prose-slate max-w-none text-xs leading-relaxed space-y-3 font-medium">
            <p>
              The application defines strict schemas modeled on NoSQL document structure, guaranteeing clean relationships, data consistency, and transactional integrity (e.g., preventing overselling by checking and decrementing inventory stocks atomically).
            </p>
            
            {/* Schema Entities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
              <div className="bg-brand-cream/20 p-4 rounded-xl border border-brand-beige">
                <span className="font-bold text-brand-forest font-mono text-xs block mb-2">Product Document</span>
                <ul className="space-y-1 font-mono text-[10px] text-brand-charcoal list-disc list-inside">
                  <li>id: string (PK)</li>
                  <li>name: string</li>
                  <li>description: string</li>
                  <li>price: number (float)</li>
                  <li>category: string (Index)</li>
                  <li>location: string (Index)</li>
                  <li>stock: number (int)</li>
                  <li>sellerId: string (FK)</li>
                  <li>rating: number (avg)</li>
                </ul>
              </div>

              <div className="bg-brand-cream/20 p-4 rounded-xl border border-brand-beige">
                <span className="font-bold text-brand-forest font-mono text-xs block mb-2">Order Document</span>
                <ul className="space-y-1 font-mono text-[10px] text-brand-charcoal list-disc list-inside">
                  <li>id: string (PK)</li>
                  <li>userId: string (FK)</li>
                  <li>buyerName: string</li>
                  <li>buyerEmail: string</li>
                  <li>items: Array&lt;OrderItem&gt;</li>
                  <li>totalAmount: number</li>
                  <li>status: enum (pending/delivered)</li>
                  <li>shippingAddress: string</li>
                </ul>
              </div>
            </div>

            <p className="text-[10px] text-brand-muted italic font-bold">
              * Note: The reviews schema operates as a separate document collection. Posting a review invokes an atomic recalculation function that aggregates rating values and counts, updating the target product document.
            </p>
          </div>
        </section>

        {/* Section 3: Search and Layered Filters */}
        <section id="section-search">
          <h2 className="text-xl font-serif font-bold text-brand-dark-grey mb-4 flex items-center gap-2 border-b border-brand-beige/50 pb-2">
            <Cpu className="w-5 h-5 text-brand-forest" />
            3. Algorithmic Search & Layered Filters
          </h2>
          <div className="prose prose-slate max-w-none text-xs leading-relaxed space-y-3 font-medium">
            <p>
              A major technical achievement of this architecture is the <strong className="text-brand-dark-grey">Multi-Pass Layered Filtering algorithm</strong> running on the server. Unlike standard APIs that return static categories, this endpoint dynamically calculates product counts for each category and location based on the <em>pre-filtered</em> subset.
            </p>
            <div className="bg-brand-sand/30 p-4 rounded-xl border border-brand-beige space-y-2">
              <h4 className="text-[10px] font-bold text-brand-forest font-mono uppercase tracking-wider">Dynamically Updating Filter Sequence:</h4>
              <ol className="list-decimal list-inside text-xs text-brand-charcoal space-y-1 font-medium">
                <li>Receive User inputs: Search keyword, Price bounds, selected Categories, and Locations.</li>
                <li>Filter by search term using <strong className="text-brand-dark-grey">Full-Text substring matches</strong> across product metadata.</li>
                <li>Compute category and location count distributions on this match subset before applying specific category/location constraints.</li>
                <li>Inject this distribution directly back into the response to dynamically disable or update counter tags on the client sidebar.</li>
                <li>Finally, apply chosen checkboxes and price range, sorting results according to priority.</li>
              </ol>
            </div>
          </div>
        </section>

        {/* Section 4: Security */}
        <section id="section-security">
          <h2 className="text-xl font-serif font-bold text-brand-dark-grey mb-4 flex items-center gap-2 border-b border-brand-beige/50 pb-2">
            <Shield className="w-5 h-5 text-brand-forest" />
            4. Authentication & Security Design
          </h2>
          <div className="prose prose-slate max-w-none text-xs leading-relaxed space-y-3 font-medium">
            <p>
              To safeguard the platform and support both buyers and sellers, the following zero-trust measures are planned for production:
            </p>
            <ul className="list-disc list-inside text-xs text-brand-charcoal space-y-2 pl-2">
              <li>
                <strong className="text-brand-dark-grey">Role-Based Access Control (RBAC):</strong> Endpoints are divided into Buyer and Seller tiers. Actions such as listing, stock modification, and deletion verify the owner's active session and matched <code>sellerId</code> before processing write streams.
              </li>
              <li>
                <strong className="text-brand-dark-grey">Input Sanitation & Type Hardening:</strong> Every API payload is subjected to strict schema checks (e.g., verifying price is a positive floating-point number, stock is a non-negative integer, and location exists in list variables).
              </li>
              <li>
                <strong className="text-brand-dark-grey">Authentication Flow (JWT Concept):</strong> Authentication relies on stateless, cookie-isolated JSON Web Tokens with cryptographically hashed passwords on server side.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 5: Scalability */}
        <section id="section-scalability">
          <h2 className="text-xl font-serif font-bold text-brand-dark-grey mb-4 flex items-center gap-2 border-b border-brand-beige/50 pb-2">
            <Activity className="w-5 h-5 text-brand-forest" />
            5. Performance, UX, and Scaling
          </h2>
          <div className="prose prose-slate max-w-none text-xs leading-relaxed space-y-3 font-medium">
            <p>
              For scaling from a containerized prototype to a national production system:
            </p>
            <ul className="list-disc list-inside text-xs text-brand-charcoal space-y-1.5 pl-2">
              <li><strong className="text-brand-dark-grey">Caching Layer:</strong> Redis integration for indexing hot product catalog queries.</li>
              <li><strong className="text-brand-dark-grey">Static Site Generation (SSG) / ISR:</strong> Prefetching product pages using Vite static adapters to ensure SEO friendliness and rapid page speed.</li>
              <li><strong className="text-brand-dark-grey">CDN Distribution:</strong> Media files and product images served via localized cloud storage buckets with responsive format compression.</li>
            </ul>
          </div>
        </section>
      </div>

      {/* Footer stamp */}
      <div className="mt-12 pt-6 border-t border-brand-beige flex flex-col sm:flex-row justify-between items-center text-[10px] text-brand-muted font-mono font-bold tracking-wider">
        <span>LOCALLY CORE FRAMEWORK v1.0.0</span>
        <span>SECURITY COMPLIANT PROTOTYPE</span>
      </div>
    </div>
  );
}
