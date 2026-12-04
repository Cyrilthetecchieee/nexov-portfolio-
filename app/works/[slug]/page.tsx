import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';
import ProjectVisualMockup from '@/components/ui/ProjectVisualMockup';
import TechLogoIcon from '@/components/ui/TechLogoIcon';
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
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.title} — ${project.category} Case Study`,
    description: `${project.title} (${project.category}, ${project.year}) for ${project.client} by ${siteConfig.brand}.`,
    alternates: { canonical: `/works/${project.slug}` },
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
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--emerald-void)', color: 'var(--cream)' }}>
      <InnerHeader />

      <main className="mx-auto max-w-[1160px] px-5 py-12 md:px-8 md:py-16">
        <Link
          href="/#works"
          className="nexov-link-underline inline-flex items-center gap-2 font-mono-tech no-underline mb-10"
          style={{ color: 'var(--gold-light)' }}
        >
          <span aria-hidden="true">←</span>
          <span>Back to Selected Works</span>
        </Link>

        {/* Header + Meta */}
        <header className="flex flex-col gap-5 mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="rounded-full px-3.5 py-1 text-[12px] font-wordmark font-semibold tracking-[0.14em]"
              style={{
                background: 'linear-gradient(135deg, var(--gold-bright), var(--gold))',
                color: 'var(--emerald-void)',
              }}
            >
              Project {project.number}
            </span>
            <span
              className="rounded-full px-3.5 py-1 text-[12px] font-semibold"
              style={{
                backgroundColor: 'rgba(207, 162, 76, 0.14)',
                border: '1px solid var(--gold-border)',
                color: 'var(--gold-bright)',
              }}
            >
              {project.category}
            </span>
          </div>

          <h1
            className="font-display m-0 font-semibold tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(40px, 6vw, 72px)',
              lineHeight: 1.03,
              color: 'var(--cream)',
            }}
          >
            {project.title}
          </h1>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-[24px] p-6"
            style={{
              backgroundColor: 'var(--emerald-deep)',
              border: '1px solid var(--gold-border)',
            }}
          >
            <div>
              <p className="m-0 mb-1 text-[11px] uppercase tracking-[0.1em] font-semibold" style={{ color: 'var(--gold)' }}>
                Client
              </p>
              <p className="m-0 text-[16px] font-semibold" style={{ color: 'var(--cream)' }}>
                {project.client}
              </p>
            </div>
            <div>
              <p className="m-0 mb-1 text-[11px] uppercase tracking-[0.1em] font-semibold" style={{ color: 'var(--gold)' }}>
                Year
              </p>
              <p className="m-0 text-[16px] font-semibold" style={{ color: 'var(--cream)' }}>
                {project.year}
              </p>
            </div>
            <div>
              <p className="m-0 mb-1 text-[11px] uppercase tracking-[0.1em] font-semibold" style={{ color: 'var(--gold)' }}>
                Category
              </p>
              <p className="m-0 text-[16px] font-semibold" style={{ color: 'var(--cream)' }}>
                {project.category}
              </p>
            </div>
            <div>
              <p className="m-0 mb-1 text-[11px] uppercase tracking-[0.1em] font-semibold" style={{ color: 'var(--gold)' }}>
                Live Reference
              </p>
              <p className="m-0 text-[14px] font-medium truncate" style={{ color: 'var(--cream-soft)' }}>
                {project.liveUrl}
              </p>
            </div>
          </div>
        </header>

        {/* Bespoke Interactive Showcase Mockup */}
        <section
          aria-label="Project Interface Preview"
          className="w-full aspect-[16/9] max-h-[460px] rounded-[28px] overflow-hidden mb-10"
          style={{
            border: '1px solid var(--gold-border)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
          }}
        >
          <ProjectVisualMockup project={project} />
        </section>

        {/* Overview + Challenge + Solution */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <section
            className="rounded-[24px] p-7"
            style={{ backgroundColor: 'var(--emerald-deep)', border: '1px solid var(--cream-faint)' }}
          >
            <h2 className="font-display m-0 mb-2.5 text-[28px] font-semibold" style={{ color: 'var(--gold-bright)' }}>
              Overview
            </h2>
            <p className="m-0 text-[16px] leading-[1.7]" style={{ color: 'var(--cream)' }}>
              {project.shortDescription}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section
              className="rounded-[24px] p-7"
              style={{ backgroundColor: 'var(--emerald-deep)', border: '1px solid var(--cream-faint)' }}
            >
              <h2 className="font-display m-0 mb-2.5 text-[28px] font-semibold" style={{ color: 'var(--gold-bright)' }}>
                The Challenge
              </h2>
              <p className="m-0 text-[15px] leading-[1.7]" style={{ color: 'var(--cream-soft)' }}>
                {project.challenge}
              </p>
            </section>

            <section
              className="rounded-[24px] p-7"
              style={{ backgroundColor: 'var(--emerald-deep)', border: '1px solid var(--cream-faint)' }}
            >
              <h2 className="font-display m-0 mb-2.5 text-[28px] font-semibold" style={{ color: 'var(--gold-bright)' }}>
                The Solution
              </h2>
              <p className="m-0 text-[15px] leading-[1.7]" style={{ color: 'var(--cream-soft)' }}>
                {project.solution}
              </p>
            </section>
          </div>
        </div>

        {/* Deliverables, Stack & Outcomes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <section
            className="rounded-[24px] p-6"
            style={{ backgroundColor: 'var(--emerald-deep)', border: '1px solid var(--cream-faint)' }}
          >
            <h2 className="font-display m-0 mb-4 text-[24px] font-semibold" style={{ color: 'var(--cream)' }}>
              Services Delivered
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.servicesDelivered.map((item) => (
                <span
                  key={item}
                  className="rounded-full px-3.5 py-1.5 text-[12px] font-semibold"
                  style={{
                    backgroundColor: 'rgba(251, 251, 220, 0.08)',
                    border: '1px solid var(--cream-faint)',
                    color: 'var(--cream)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section
            className="rounded-[24px] p-6"
            style={{ backgroundColor: 'var(--emerald-deep)', border: '1px solid var(--cream-faint)' }}
          >
            <h2 className="font-display m-0 mb-4 text-[24px] font-semibold" style={{ color: 'var(--cream)' }}>
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold"
                  style={{
                    backgroundColor: 'rgba(207, 162, 76, 0.14)',
                    border: '1px solid var(--gold-border)',
                    color: 'var(--cream)',
                  }}
                >
                  <span style={{ color: 'var(--gold-bright)' }}>
                    <TechLogoIcon nameOrId={tech} size={14} />
                  </span>
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </section>

          <section
            className="rounded-[24px] p-6"
            style={{ backgroundColor: 'var(--emerald-deep)', border: '1px solid var(--gold-border)' }}
          >
            <h2 className="font-display m-0 mb-4 text-[24px] font-semibold" style={{ color: 'var(--gold-bright)' }}>
              Key Results
            </h2>
            <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
              {project.results.map((res) => (
                <li key={res} className="flex items-start gap-2.5 text-[13px] font-medium" style={{ color: 'var(--cream)' }}>
                  <span className="h-1.5 w-1.5 rotate-45 mt-1.5 shrink-0" style={{ backgroundColor: 'var(--gold-bright)' }} />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Linked Testimonial */}
        {linkedTestimonial && (
          <section
            className="rounded-[24px] p-7 md:p-8 mb-10"
            style={{
              backgroundColor: 'var(--cream)',
              color: 'var(--emerald-void)',
            }}
          >
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] mb-2" style={{ color: 'var(--gold-deep)' }}>
              Client Feedback · {'★'.repeat(linkedTestimonial.rating)}
            </div>
            <blockquote className="font-display m-0 text-[24px] md:text-[28px] leading-[1.3] font-semibold">
              “{linkedTestimonial.quote}”
            </blockquote>
            <p className="mt-4 mb-0 text-[14px] font-bold">
              {linkedTestimonial.name} · <span className="font-medium opacity-80">{linkedTestimonial.roleCompany}</span>
            </p>
          </section>
        )}

        {/* Next Project Card */}
        <section
          className="rounded-[26px] p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, var(--emerald) 0%, var(--emerald-deep) 100%)',
            border: '1px solid var(--gold)',
          }}
        >
          <div>
            <span className="text-[12px] font-wordmark tracking-[0.16em] uppercase" style={{ color: 'var(--gold-bright)' }}>
              Next Case Study · {nextProject.number}
            </span>
            <h2 className="font-display m-0 mt-1 text-[30px] font-semibold" style={{ color: 'var(--cream)' }}>
              {nextProject.title}
            </h2>
            <p className="m-0 mt-1 text-[14px]" style={{ color: 'var(--cream-soft)' }}>
              {nextProject.category} · {nextProject.client}
            </p>
          </div>
          <Link href={`/works/${nextProject.slug}`} className="btn-gold">
            <span>View Project</span>
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
