"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { projects, projectCategories, ProjectCategory } from '@/data/projects';

export default function ProjectsGridSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="works-grid"
      aria-labelledby="projects-grid-heading"
      style={{
        width: '100%',
        backgroundColor: '#FAFBDD',
        padding: '40px 20px 88px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        {/* Header + Filter Tabs */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                backgroundColor: '#034F46',
                borderRadius: '2px',
                display: 'inline-block',
              }}
              aria-hidden="true"
            />
            <span
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: '18px',
                color: '#010101',
              }}
            >
              Project Archive
            </span>
          </div>

          <h2
            id="projects-grid-heading"
            style={{
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: 'clamp(34px, 4.5vw, 56px)',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: '#034F46',
              margin: 0,
            }}
          >
            Selected Works
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="rounded-3xl md:rounded-full"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px',
              backgroundColor: '#FFFFFF',
              padding: '10px 14px',
              border: '1px solid rgba(2, 79, 71, 0.1)',
            }}
          >
            {projectCategories.map((category) => {
              const isActive = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    padding: '7px 18px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: '15px',
                    backgroundColor: isActive ? '#034F46' : '#F7F6F6',
                    color: isActive ? '#FFFFFF' : '#034F46',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: '18px',
                border: '1px solid rgba(2, 79, 71, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
                boxShadow: '0 8px 24px rgba(2, 79, 71, 0.04)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* Visual Cover Frame (no broken image tags while coverImage is [CONFIRM]) */}
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #024F47 0%, #033C36 60%, #1A1B1B 100%)',
                    padding: '16px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        fontSize: '11px',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: '#024F47',
                        backgroundColor: '#FBFBDC',
                        padding: '4px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {project.category}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                        fontWeight: 700,
                        fontSize: '20px',
                        color: '#80DEBB',
                      }}
                    >
                      {project.number}
                    </span>
                  </div>

                  <span
                    style={{
                      fontFamily: "'Inter Tight', sans-serif",
                      fontSize: '11px',
                      color: 'rgba(251, 251, 220, 0.78)',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      width: 'fit-content',
                    }}
                  >
                    {project.coverImage}
                  </span>
                </div>

                {/* Text Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '0 4px' }}>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                      fontWeight: 700,
                      fontSize: '24px',
                      lineHeight: 1.15,
                      color: '#024F47',
                    }}
                  >
                    {project.title}
                  </h3>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px 10px',
                      fontFamily: "'Inter Tight', sans-serif",
                      fontSize: '13px',
                      fontWeight: 500,
                      color: '#688783',
                    }}
                  >
                    <span>{project.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontFamily: "'Inter Tight', sans-serif",
                      fontSize: '13px',
                      lineHeight: '20px',
                      color: '#024F47',
                      opacity: 0.8,
                    }}
                  >
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <Link
                href={`/works/${project.slug}`}
                className="animated-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 16px',
                  borderRadius: '999px',
                  backgroundColor: '#F7F6F6',
                  color: '#024F47',
                  textDecoration: 'none',
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                <span>View Case Study</span>
                <span aria-hidden="true">→</span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
