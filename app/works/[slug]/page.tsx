import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';
import { projects, getProjectBySlug, getNextProject } from '@/data/projects';
import { getTestimonialById } from '@/data/testimonials';
import { siteConfig } from '@/data/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — ${project.category} Case Study`,
    description: `${project.title} (${project.category}, ${project.year}) for ${project.client} by ${siteConfig.brand}.`,
    alternates: {
      canonical: `/works/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${siteConfig.logoText}`,
      description: `${project.title} (${project.category}) for ${project.client}.`,
      url: `${siteConfig.baseUrl}/works/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const linkedTestimonial = getTestimonialById(project.testimonialId);
  const nextProject = getNextProject(project.slug);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FBFBDC', color: '#024F47' }}>
      <InnerHeader />

      <main style={{ maxWidth: '1120px', margin: '0 auto', padding: '48px 20px 96px', boxSizing: 'border-box' }}>
        {/* Back Link */}
        <Link
          href="/#works-grid"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 600,
            fontSize: '15px',
            color: '#024F47',
            textDecoration: 'none',
            marginBottom: '28px',
          }}
        >
          <span aria-hidden="true">←</span>
          <span>Back to All Works</span>
        </Link>

        {/* Header + Meta Row */}
        <header style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '36px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                backgroundColor: '#024F47',
                color: '#FBFBDC',
                padding: '6px 14px',
                borderRadius: '999px',
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 600,
                fontSize: '13px',
              }}
            >
              Project {project.number}
            </span>
            <span
              style={{
                backgroundColor: '#FFFFFF',
                color: '#024F47',
                padding: '6px 14px',
                borderRadius: '999px',
                border: '1px solid rgba(2, 79, 71, 0.14)',
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 600,
                fontSize: '13px',
              }}
            >
              {project.category}
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: 'clamp(40px, 6vw, 72px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#024F47',
              margin: 0,
            }}
          >
            {project.title}
          </h1>

          {/* Meta Row: Client / Year / Category / Live URL */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              border: '1px solid rgba(2, 79, 71, 0.1)',
            }}
          >
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#688783', fontWeight: 600 }}>
                Client
              </p>
              <p style={{ margin: 0, fontSize: '17px', fontWeight: 600, color: '#024F47' }}>
                {project.client}
              </p>
            </div>
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#688783', fontWeight: 600 }}>
                Year
              </p>
              <p style={{ margin: 0, fontSize: '17px', fontWeight: 600, color: '#024F47' }}>
                {project.year}
              </p>
            </div>
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#688783', fontWeight: 600 }}>
                Category
              </p>
              <p style={{ margin: 0, fontSize: '17px', fontWeight: 600, color: '#024F47' }}>
                {project.category}
              </p>
            </div>
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#688783', fontWeight: 600 }}>
                Live URL
              </p>
              <p style={{ margin: 0, fontSize: '15px', fontWeight: 500, color: '#024F47' }}>
                {project.liveUrl}
              </p>
            </div>
          </div>
        </header>

        {/* Cover Block */}
        <section
          aria-label="Project Cover"
          style={{
            width: '100%',
            minHeight: '300px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #024F47 0%, #033C36 60%, #1A1B1B 100%)',
            padding: '36px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            marginBottom: '36px',
            color: '#FBFBDC',
          }}
        >
          <span
            style={{
              backgroundColor: 'rgba(255,255,255,0.12)',
              padding: '6px 14px',
              borderRadius: '999px',
              width: 'fit-content',
              fontSize: '13px',
              fontWeight: 500,
            }}
          >
            {project.coverImage}
          </span>

          <div>
            <p style={{ margin: '0 0 6px', fontSize: '14px', color: '#80DEBB', fontWeight: 600 }}>
              {project.client} · {project.year}
            </p>
            <h2
              style={{
                margin: 0,
                fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                fontSize: 'clamp(28px, 4vw, 44px)',
                fontWeight: 700,
                color: '#FEFFFF',
              }}
            >
              {project.title}
            </h2>
          </div>
        </section>

        {/* Overview + Challenge + Solution */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <section
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '28px',
              border: '1px solid rgba(2, 79, 71, 0.1)',
            }}
          >
            <h2 style={{ margin: '0 0 10px', fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif", fontSize: '28px', color: '#024F47' }}>
              Overview
            </h2>
            <p style={{ margin: 0, fontSize: '16px', lineHeight: '26px', color: '#024F47' }}>
              {project.shortDescription}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: '28px',
                border: '1px solid rgba(2, 79, 71, 0.1)',
              }}
            >
              <h2 style={{ margin: '0 0 10px', fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif", fontSize: '28px', color: '#024F47' }}>
                The Challenge
              </h2>
              <p style={{ margin: 0, fontSize: '16px', lineHeight: '26px', color: '#024F47' }}>
                {project.challenge}
              </p>
            </section>

            <section
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: '28px',
                border: '1px solid rgba(2, 79, 71, 0.1)',
              }}
            >
              <h2 style={{ margin: '0 0 10px', fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif", fontSize: '28px', color: '#024F47' }}>
                The Solution
              </h2>
              <p style={{ margin: 0, fontSize: '16px', lineHeight: '26px', color: '#024F47' }}>
                {project.solution}
              </p>
            </section>
          </div>
        </div>

        {/* Services Delivered, Tech Stack & Results */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <section
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              border: '1px solid rgba(2, 79, 71, 0.1)',
            }}
          >
            <h2 style={{ margin: '0 0 12px', fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif", fontSize: '24px', color: '#024F47' }}>
              Services Delivered
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.servicesDelivered.map((item, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    backgroundColor: '#F7F6F6',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#024F47',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              border: '1px solid rgba(2, 79, 71, 0.1)',
            }}
          >
            <h2 style={{ margin: '0 0 12px', fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif", fontSize: '24px', color: '#024F47' }}>
              Tech Stack
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.techStack.map((item, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    backgroundColor: '#F7F6F6',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#024F47',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              border: '1px solid rgba(2, 79, 71, 0.1)',
            }}
          >
            <h2 style={{ margin: '0 0 12px', fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif", fontSize: '24px', color: '#024F47' }}>
              Results
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.results.map((item, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    backgroundColor: '#F7F6F6',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#024F47',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Gallery */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: '28px',
            border: '1px solid rgba(2, 79, 71, 0.1)',
            marginBottom: '36px',
          }}
        >
          <h2 style={{ margin: '0 0 16px', fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif", fontSize: '28px', color: '#024F47' }}>
            Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.gallery.map((item, idx) => (
              <div
                key={idx}
                style={{
                  borderRadius: '16px',
                  backgroundColor: '#F7F6F6',
                  padding: '32px 24px',
                  border: '1px dashed rgba(2, 79, 71, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#024F47',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* Linked Testimonial */}
        {linkedTestimonial && (
          <section
            aria-label="Client Testimonial"
            style={{
              backgroundColor: '#024F47',
              color: '#FBFBDC',
              borderRadius: '24px',
              padding: '36px',
              marginBottom: '36px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <span
                style={{
                  backgroundColor: 'rgba(251, 251, 220, 0.14)',
                  color: '#FBFBDC',
                  padding: '5px 14px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                {linkedTestimonial.category} · Client Testimonial
              </span>
              <span aria-label={`${linkedTestimonial.rating} out of 5 stars`} style={{ color: '#FBBF25', fontSize: '18px', letterSpacing: '2px' }}>
                {'★'.repeat(linkedTestimonial.rating)}
              </span>
            </div>

            <blockquote
              style={{
                margin: 0,
                fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                fontSize: 'clamp(22px, 3vw, 30px)',
                lineHeight: 1.35,
                color: '#FEFFFF',
              }}
            >
              “{linkedTestimonial.quote}”
            </blockquote>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '999px',
                  backgroundColor: '#FBFBDC',
                  color: '#024F47',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                  fontWeight: 700,
                  fontSize: '18px',
                  flexShrink: 0,
                }}
              >
                {linkedTestimonial.initials}
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: '16px', color: '#FEFFFF' }}>
                  {linkedTestimonial.name}
                </p>
                <p style={{ margin: 0, fontSize: '14px', color: '#C6C6C7' }}>
                  {linkedTestimonial.roleCompany}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Next Project Navigation */}
        <Link
          href={`/works/${nextProject.slug}`}
          className="animated-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: '28px 32px',
            border: '1px solid rgba(2, 79, 71, 0.14)',
            textDecoration: 'none',
            color: '#024F47',
          }}
        >
          <div>
            <p style={{ margin: '0 0 4px', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#688783' }}>
              Next Project · {nextProject.number}
            </p>
            <p
              style={{
                margin: 0,
                fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                fontWeight: 700,
                fontSize: '30px',
                color: '#024F47',
              }}
            >
              {nextProject.title}
            </p>
          </div>
          <span
            style={{
              padding: '10px 22px',
              borderRadius: '999px',
              backgroundColor: '#024F47',
              color: '#FFFFFF',
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: '17px',
            }}
          >
            Explore Case Study →
          </span>
        </Link>
      </main>

      <Footer />
    </div>
  );
}
