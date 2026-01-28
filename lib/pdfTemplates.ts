import { ResumeData } from "@/types";

export function generatePDFHTML(templateId: string, data: ResumeData): string {
  const baseStyles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, Helvetica, sans-serif;
    }
    body {
      background-color: #ffffff;
      color: #000000;
    }
  `;

  switch (templateId) {
    case "modern":
      return generateModernHTML(data, baseStyles);
    case "classic":
      return generateClassicHTML(data, baseStyles);
    case "minimal":
      return generateMinimalHTML(data, baseStyles);
    case "creative":
      return generateCreativeHTML(data, baseStyles);
    case "professional":
      return generateProfessionalHTML(data, baseStyles);
    default:
      return generateModernHTML(data, baseStyles);
  }
}

function generateModernHTML(data: ResumeData, baseStyles: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        ${baseStyles}
        .resume-container {
          background-color: #ffffff;
          padding: 32px;
          max-width: 816px;
          margin: 0 auto;
        }
        .header {
          border-bottom: 4px solid #2563eb;
          padding-bottom: 16px;
          margin-bottom: 24px;
        }
        .name {
          font-size: 32px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 8px;
        }
        .contact-row {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 12px;
          color: #4b5563;
        }
        .links-row {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 12px;
          color: #2563eb;
          margin-top: 8px;
        }
        .section {
          margin-bottom: 24px;
        }
        .section-title {
          font-size: 16px;
          font-weight: bold;
          color: #111827;
          border-bottom: 2px solid #d1d5db;
          padding-bottom: 4px;
          margin-bottom: 12px;
        }
        .item {
          margin-bottom: 16px;
        }
        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }
        .item-title {
          font-weight: 600;
          color: #111827;
          font-size: 14px;
        }
        .item-date {
          font-size: 12px;
          color: #6b7280;
        }
        .item-subtitle {
          color: #2563eb;
          font-size: 13px;
        }
        .item-description {
          color: #4b5563;
          font-size: 12px;
          margin-top: 4px;
          line-height: 1.5;
        }
        .bullet-list {
          list-style: none;
          padding-left: 0;
          margin-top: 8px;
        }
        .bullet-list li {
          font-size: 12px;
          color: #4b5563;
          margin: 4px 0;
          padding-left: 16px;
          position: relative;
        }
        .bullet-list li::before {
          content: "▸";
          position: absolute;
          left: 0;
          color: #2563eb;
        }
        .skills-row {
          margin-bottom: 8px;
        }
        .skill-category {
          font-weight: 600;
          font-size: 12px;
          color: #111827;
        }
        .skill-items {
          font-size: 12px;
          color: #4b5563;
        }
        .tech-tags {
          font-size: 11px;
          color: #2563eb;
          margin-top: 4px;
        }
      </style>
    </head>
    <body>
      <div class="resume-container">
        <div class="header">
          <div class="name">${data.personalInfo.fullName || "Your Name"}</div>
          <div class="contact-row">
            ${data.personalInfo.email ? `<span>📧 ${data.personalInfo.email}</span>` : ""}
            ${data.personalInfo.phone ? `<span>📱 ${data.personalInfo.phone}</span>` : ""}
            ${data.personalInfo.location ? `<span>📍 ${data.personalInfo.location}</span>` : ""}
          </div>
          ${
            data.personalInfo.linkedIn ||
            data.personalInfo.github ||
            data.personalInfo.portfolio
              ? `<div class="links-row">
                  ${data.personalInfo.linkedIn ? `<span>${data.personalInfo.linkedIn}</span>` : ""}
                  ${data.personalInfo.github ? `<span>${data.personalInfo.github}</span>` : ""}
                  ${data.personalInfo.portfolio ? `<span>${data.personalInfo.portfolio}</span>` : ""}
                </div>`
              : ""
          }
        </div>

        ${
          data.personalInfo.summary
            ? `<div class="section">
                <div class="section-title">PROFESSIONAL SUMMARY</div>
                <div class="item-description">${data.personalInfo.summary}</div>
              </div>`
            : ""
        }

        ${
          data.experience.length > 0
            ? `<div class="section">
                <div class="section-title">EXPERIENCE</div>
                ${data.experience
                  .map(
                    (exp) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${exp.position}</span>
                      <span class="item-date">${exp.startDate} - ${exp.current ? "Present" : exp.endDate}</span>
                    </div>
                    <div class="item-subtitle">${exp.company}${exp.location ? ` | ${exp.location}` : ""}</div>
                    ${
                      exp.achievements && exp.achievements.length > 0
                        ? `<ul class="bullet-list">
                            ${exp.achievements.map((ach) => `<li>${ach}</li>`).join("")}
                          </ul>`
                        : ""
                    }
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.education.length > 0
            ? `<div class="section">
                <div class="section-title">EDUCATION</div>
                ${data.education
                  .map(
                    (edu) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${edu.degree} in ${edu.fieldOfStudy}</span>
                      <span class="item-date">${edu.startDate} - ${edu.endDate}</span>
                    </div>
                    <div class="item-subtitle">${edu.institution}</div>
                    ${edu.gpa ? `<div class="item-description">GPA: ${edu.gpa}</div>` : ""}
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.skills.length > 0
            ? `<div class="section">
                <div class="section-title">SKILLS</div>
                ${data.skills
                  .map(
                    (skill) => `
                  <div class="skills-row">
                    <span class="skill-category">${skill.category}:</span>
                    <span class="skill-items">${skill.skills.join(", ")}</span>
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.projects.length > 0
            ? `<div class="section">
                <div class="section-title">PROJECTS</div>
                ${data.projects
                  .map(
                    (proj) => `
                  <div class="item">
                    <div class="item-title">${proj.name}</div>
                    <div class="item-description">${proj.description}</div>
                    ${proj.technologies && proj.technologies.length > 0 ? `<div class="tech-tags">Technologies: ${proj.technologies.join(", ")}</div>` : ""}
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.certifications.length > 0
            ? `<div class="section">
                <div class="section-title">CERTIFICATIONS</div>
                ${data.certifications
                  .map(
                    (cert) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${cert.name}</span>
                      ${cert.date ? `<span class="item-date">${cert.date}</span>` : ""}
                    </div>
                    <div class="item-subtitle">${cert.issuer}</div>
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
    </body>
    </html>
  `;
}

function generateClassicHTML(data: ResumeData, baseStyles: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        ${baseStyles}
        .resume-container {
          background-color: #ffffff;
          padding: 32px;
          max-width: 816px;
          margin: 0 auto;
        }
        .header {
          text-align: center;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 2px solid #1f2937;
        }
        .name {
          font-size: 28px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 8px;
        }
        .contact-info {
          font-size: 12px;
          color: #374151;
        }
        .contact-info div {
          margin: 4px 0;
        }
        .section {
          margin-bottom: 20px;
        }
        .section-title {
          font-size: 14px;
          font-weight: bold;
          color: #111827;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
          border-bottom: 1px solid #d1d5db;
          padding-bottom: 4px;
        }
        .item {
          margin-bottom: 12px;
        }
        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }
        .item-title {
          font-weight: 600;
          color: #111827;
          font-size: 13px;
        }
        .item-date {
          font-size: 11px;
          color: #6b7280;
        }
        .item-subtitle {
          color: #374151;
          font-size: 12px;
        }
        .item-description {
          color: #4b5563;
          font-size: 11px;
          margin-top: 4px;
          line-height: 1.4;
          text-align: justify;
        }
        .bullet-list {
          list-style: none;
          padding-left: 0;
        }
        .bullet-list li {
          font-size: 11px;
          color: #4b5563;
          margin: 2px 0;
          padding-left: 12px;
          position: relative;
        }
        .bullet-list li::before {
          content: "•";
          position: absolute;
          left: 0;
        }
        .skills-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 8px;
        }
        .skill-category {
          font-weight: 600;
          font-size: 12px;
          color: #111827;
        }
        .skill-items {
          font-size: 12px;
          color: #4b5563;
        }
        .tech-tags {
          font-size: 10px;
          color: #6b7280;
          font-style: italic;
          margin-top: 4px;
        }
      </style>
    </head>
    <body>
      <div class="resume-container">
        <div class="header">
          <div class="name">${data.personalInfo.fullName || "Your Name"}</div>
          <div class="contact-info">
            ${
              data.personalInfo.email ||
              data.personalInfo.phone ||
              data.personalInfo.location
                ? `<div>${[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location].filter(Boolean).join(" • ")}</div>`
                : ""
            }
            ${
              data.personalInfo.linkedIn ||
              data.personalInfo.github ||
              data.personalInfo.portfolio
                ? `<div>${[data.personalInfo.linkedIn, data.personalInfo.github, data.personalInfo.portfolio].filter(Boolean).join(" • ")}</div>`
                : ""
            }
          </div>
        </div>

        ${
          data.personalInfo.summary
            ? `<div class="section">
                <div class="section-title">Summary</div>
                <div class="item-description">${data.personalInfo.summary}</div>
              </div>`
            : ""
        }

        ${
          data.education.length > 0
            ? `<div class="section">
                <div class="section-title">Education</div>
                ${data.education
                  .map(
                    (edu) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${edu.degree} in ${edu.fieldOfStudy}</span>
                      <span class="item-date">${edu.startDate} - ${edu.endDate}</span>
                    </div>
                    <div class="item-subtitle">${edu.institution}</div>
                    ${edu.gpa ? `<div class="item-description">GPA: ${edu.gpa}</div>` : ""}
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.experience.length > 0
            ? `<div class="section">
                <div class="section-title">Professional Experience</div>
                ${data.experience
                  .map(
                    (exp) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${exp.position}</span>
                      <span class="item-date">${exp.startDate} - ${exp.current ? "Present" : exp.endDate}</span>
                    </div>
                    <div class="item-subtitle">${exp.company}${exp.location ? `, ${exp.location}` : ""}</div>
                    ${
                      exp.achievements && exp.achievements.length > 0
                        ? `<ul class="bullet-list">
                            ${exp.achievements.map((ach) => `<li>${ach}</li>`).join("")}
                          </ul>`
                        : ""
                    }
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.skills.length > 0
            ? `<div class="section">
                <div class="section-title">Skills</div>
                ${data.skills
                  .map(
                    (skill) => `
                  <div class="skills-row">
                    <span class="skill-category">${skill.category}:</span>
                    <span class="skill-items">${skill.skills.join(", ")}</span>
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.projects.length > 0
            ? `<div class="section">
                <div class="section-title">Projects</div>
                ${data.projects
                  .map(
                    (proj) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${proj.name}</span>
                      ${proj.startDate ? `<span class="item-date">${proj.startDate} - ${proj.endDate}</span>` : ""}
                    </div>
                    <div class="item-description">${proj.description}</div>
                    ${proj.technologies && proj.technologies.length > 0 ? `<div class="tech-tags">Technologies: ${proj.technologies.join(", ")}</div>` : ""}
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.certifications.length > 0
            ? `<div class="section">
                <div class="section-title">Certifications</div>
                ${data.certifications
                  .map(
                    (cert) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${cert.name}</span>
                      ${cert.date ? `<span class="item-date">${cert.date}</span>` : ""}
                    </div>
                    <div class="item-subtitle">${cert.issuer}</div>
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
    </body>
    </html>
  `;
}

function generateMinimalHTML(data: ResumeData, baseStyles: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        ${baseStyles}
        body {
          font-weight: 300;
        }
        .resume-container {
          background-color: #ffffff;
          padding: 40px;
          max-width: 816px;
          margin: 0 auto;
        }
        .header {
          margin-bottom: 32px;
        }
        .name {
          font-size: 42px;
          font-weight: 200;
          color: #111827;
          margin-bottom: 4px;
          letter-spacing: -1px;
        }
        .contact-info {
          font-size: 11px;
          color: #9ca3af;
        }
        .links {
          font-size: 11px;
          color: #d1d5db;
          margin-top: 4px;
        }
        .summary {
          font-style: italic;
          color: #6b7280;
          font-size: 13px;
          line-height: 1.6;
          margin-bottom: 32px;
        }
        .section {
          margin-bottom: 28px;
        }
        .section-title {
          font-size: 10px;
          font-weight: 600;
          color: #9ca3af;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 16px;
        }
        .item {
          margin-bottom: 16px;
        }
        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }
        .item-title {
          font-weight: 500;
          color: #111827;
          font-size: 14px;
        }
        .item-date {
          font-size: 10px;
          color: #9ca3af;
        }
        .item-subtitle {
          color: #6b7280;
          font-size: 12px;
        }
        .item-description {
          color: #6b7280;
          font-size: 12px;
          margin-top: 4px;
          line-height: 1.5;
        }
        .bullet-list {
          list-style: none;
          padding-left: 0;
          margin-top: 8px;
        }
        .bullet-list li {
          font-size: 12px;
          color: #6b7280;
          margin: 4px 0;
          padding-left: 16px;
          position: relative;
        }
        .bullet-list li::before {
          content: "–";
          position: absolute;
          left: 0;
          color: #d1d5db;
        }
        .skills-container {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .skill-tag {
          font-size: 11px;
          color: #6b7280;
          background: #f9fafb;
          padding: 4px 12px;
          border-radius: 4px;
        }
        .tech-tags {
          font-size: 10px;
          color: #9ca3af;
          margin-top: 4px;
        }
      </style>
    </head>
    <body>
      <div class="resume-container">
        <div class="header">
          <div class="name">${data.personalInfo.fullName || "Your Name"}</div>
          <div class="contact-info">
            ${[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location].filter(Boolean).join(" • ")}
          </div>
          ${
            data.personalInfo.linkedIn ||
            data.personalInfo.github ||
            data.personalInfo.portfolio
              ? `<div class="links">${[data.personalInfo.linkedIn, data.personalInfo.github, data.personalInfo.portfolio].filter(Boolean).join(" | ")}</div>`
              : ""
          }
        </div>

        ${data.personalInfo.summary ? `<div class="summary">${data.personalInfo.summary}</div>` : ""}

        ${
          data.experience.length > 0
            ? `<div class="section">
                <div class="section-title">Experience</div>
                ${data.experience
                  .map(
                    (exp) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${exp.position}</span>
                      <span class="item-date">${exp.startDate} — ${exp.current ? "Present" : exp.endDate}</span>
                    </div>
                    <div class="item-subtitle">${exp.company}${exp.location ? `, ${exp.location}` : ""}</div>
                    ${
                      exp.achievements && exp.achievements.length > 0
                        ? `<ul class="bullet-list">
                            ${exp.achievements.map((ach) => `<li>${ach}</li>`).join("")}
                          </ul>`
                        : ""
                    }
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.education.length > 0
            ? `<div class="section">
                <div class="section-title">Education</div>
                ${data.education
                  .map(
                    (edu) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${edu.degree} in ${edu.fieldOfStudy}</span>
                      <span class="item-date">${edu.startDate} — ${edu.endDate}</span>
                    </div>
                    <div class="item-subtitle">${edu.institution}</div>
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.skills.length > 0
            ? `<div class="section">
                <div class="section-title">Skills</div>
                <div class="skills-container">
                  ${data.skills
                    .flatMap((s) => s.skills)
                    .map((skill) => `<span class="skill-tag">${skill}</span>`)
                    .join("")}
                </div>
              </div>`
            : ""
        }

        ${
          data.projects.length > 0
            ? `<div class="section">
                <div class="section-title">Projects</div>
                ${data.projects
                  .map(
                    (proj) => `
                  <div class="item">
                    <div class="item-title">${proj.name}</div>
                    <div class="item-description">${proj.description}</div>
                    ${proj.technologies && proj.technologies.length > 0 ? `<div class="tech-tags">${proj.technologies.join(" · ")}</div>` : ""}
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          data.certifications.length > 0
            ? `<div class="section">
                <div class="section-title">Certifications</div>
                ${data.certifications
                  .map(
                    (cert) => `
                  <div class="item">
                    <div class="item-header">
                      <span class="item-title">${cert.name}</span>
                      <span class="item-date">${cert.issuer}</span>
                    </div>
                  </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
    </body>
    </html>
  `;
}

function generateCreativeHTML(data: ResumeData, baseStyles: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        ${baseStyles}
        .resume-container {
          display: flex;
          max-width: 816px;
          margin: 0 auto;
          background-color: #ffffff;
        }
        .sidebar {
          width: 240px;
          background: linear-gradient(180deg, #4f46e5 0%, #7c3aed 100%);
          color: #ffffff;
          padding: 24px;
        }
        .avatar {
          width: 80px;
          height: 80px;
          background: rgba(255,255,255,0.2);
          border-radius: 50%;
          margin: 0 auto 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: bold;
        }
        .sidebar-name {
          font-size: 18px;
          font-weight: bold;
          text-align: center;
          margin-bottom: 24px;
        }
        .contact-item {
          font-size: 10px;
          margin-bottom: 8px;
          display: flex;
          align-items: flex-start;
          gap: 8px;
          word-break: break-all;
        }
        .sidebar-section {
          margin-top: 24px;
        }
        .sidebar-section-title {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 12px;
          opacity: 0.9;
        }
        .skill-group {
          margin-bottom: 12px;
        }
        .skill-group-title {
          font-size: 10px;
          opacity: 0.8;
          margin-bottom: 4px;
        }
        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
        }
        .skill-tag {
          font-size: 9px;
          background: rgba(255,255,255,0.15);
          padding: 2px 8px;
          border-radius: 3px;
        }
        .main-content {
          flex: 1;
          padding: 24px;
        }
        .summary {
          font-size: 12px;
          color: #6b7280;
          border-left: 4px solid #c7d2fe;
          padding-left: 16px;
          font-style: italic;
          margin-bottom: 24px;
          line-height: 1.5;
        }
        .section {
          margin-bottom: 24px;
        }
        .section-title {
          font-size: 16px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .section-icon {
          color: #4f46e5;
        }
        .timeline-item {
          position: relative;
          padding-left: 16px;
          border-left: 2px solid #e0e7ff;
          margin-bottom: 16px;
        }
        .timeline-dot {
          position: absolute;
          left: -5px;
          top: 4px;
          width: 8px;
          height: 8px;
          background: #4f46e5;
          border-radius: 50%;
        }
        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        .item-title {
          font-weight: 600;
          color: #111827;
          font-size: 13px;
        }
        .item-company {
          color: #4f46e5;
          font-size: 12px;
        }
        .item-date {
          font-size: 10px;
          color: #9ca3af;
          background: #f3f4f6;
          padding: 2px 8px;
          border-radius: 4px;
        }
        .bullet-list {
          list-style: none;
          padding-left: 0;
          margin-top: 8px;
        }
        .bullet-list li {
          font-size: 11px;
          color: #6b7280;
          margin: 4px 0;
          display: flex;
          gap: 8px;
        }
        .bullet-marker {
          color: #a5b4fc;
        }
        .project-card {
          background: #f9fafb;
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 12px;
        }
        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          margin-top: 8px;
        }
        .tech-tag {
          font-size: 9px;
          background: #e0e7ff;
          color: #4338ca;
          padding: 2px 8px;
          border-radius: 4px;
        }
        .cert-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .cert-name {
          font-weight: 500;
          color: #111827;
          font-size: 12px;
        }
        .cert-issuer {
          font-size: 11px;
          color: #6b7280;
        }
      </style>
    </head>
    <body>
      <div class="resume-container">
        <div class="sidebar">
          <div class="avatar">${(data.personalInfo.fullName || "YN")
            .split(" ")
            .map((n) => n[0])
            .join("")}</div>
          <div class="sidebar-name">${data.personalInfo.fullName || "Your Name"}</div>
          
          ${data.personalInfo.email ? `<div class="contact-item">📧 ${data.personalInfo.email}</div>` : ""}
          ${data.personalInfo.phone ? `<div class="contact-item">📱 ${data.personalInfo.phone}</div>` : ""}
          ${data.personalInfo.location ? `<div class="contact-item">📍 ${data.personalInfo.location}</div>` : ""}
          ${data.personalInfo.linkedIn ? `<div class="contact-item">💼 ${data.personalInfo.linkedIn}</div>` : ""}
          ${data.personalInfo.github ? `<div class="contact-item">💻 ${data.personalInfo.github}</div>` : ""}
          ${data.personalInfo.portfolio ? `<div class="contact-item">🌐 ${data.personalInfo.portfolio}</div>` : ""}

          ${
            data.skills.length > 0
              ? `<div class="sidebar-section">
                  <div class="sidebar-section-title">Skills</div>
                  ${data.skills
                    .map(
                      (skill) => `
                    <div class="skill-group">
                      <div class="skill-group-title">${skill.category}</div>
                      <div class="skill-tags">
                        ${skill.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
                      </div>
                    </div>`,
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>

        <div class="main-content">
          ${data.personalInfo.summary ? `<div class="summary">${data.personalInfo.summary}</div>` : ""}

          ${
            data.experience.length > 0
              ? `<div class="section">
                  <div class="section-title"><span class="section-icon">💼</span> Experience</div>
                  ${data.experience
                    .map(
                      (exp) => `
                    <div class="timeline-item">
                      <div class="timeline-dot"></div>
                      <div class="item-header">
                        <div>
                          <div class="item-title">${exp.position}</div>
                          <div class="item-company">${exp.company}</div>
                        </div>
                        <span class="item-date">${exp.startDate} - ${exp.current ? "Present" : exp.endDate}</span>
                      </div>
                      ${
                        exp.achievements && exp.achievements.length > 0
                          ? `<ul class="bullet-list">
                              ${exp.achievements.map((ach) => `<li><span class="bullet-marker">▹</span>${ach}</li>`).join("")}
                            </ul>`
                          : ""
                      }
                    </div>`,
                    )
                    .join("")}
                </div>`
              : ""
          }

          ${
            data.education.length > 0
              ? `<div class="section">
                  <div class="section-title"><span class="section-icon">🎓</span> Education</div>
                  ${data.education
                    .map(
                      (edu) => `
                    <div class="item-header" style="margin-bottom: 12px;">
                      <div>
                        <div class="item-title">${edu.degree} in ${edu.fieldOfStudy}</div>
                        <div class="cert-issuer">${edu.institution}</div>
                      </div>
                      <span class="item-date">${edu.startDate} - ${edu.endDate}</span>
                    </div>`,
                    )
                    .join("")}
                </div>`
              : ""
          }

          ${
            data.projects.length > 0
              ? `<div class="section">
                  <div class="section-title"><span class="section-icon">📁</span> Projects</div>
                  ${data.projects
                    .map(
                      (proj) => `
                    <div class="project-card">
                      <div class="item-title">${proj.name}</div>
                      <div style="font-size: 11px; color: #6b7280; margin-top: 4px;">${proj.description}</div>
                      ${
                        proj.technologies && proj.technologies.length > 0
                          ? `<div class="tech-tags">
                              ${proj.technologies.map((tech) => `<span class="tech-tag">${tech}</span>`).join("")}
                            </div>`
                          : ""
                      }
                    </div>`,
                    )
                    .join("")}
                </div>`
              : ""
          }

          ${
            data.certifications.length > 0
              ? `<div class="section">
                  <div class="section-title"><span class="section-icon">🏆</span> Certifications</div>
                  ${data.certifications
                    .map(
                      (cert) => `
                    <div class="cert-item">
                      <div>
                        <span class="cert-name">${cert.name}</span>
                        <span style="color: #9ca3af; margin: 0 8px;">•</span>
                        <span class="cert-issuer">${cert.issuer}</span>
                      </div>
                      ${cert.date ? `<span class="item-date">${cert.date}</span>` : ""}
                    </div>`,
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
      </div>
    </body>
    </html>
  `;
}

function generateProfessionalHTML(
  data: ResumeData,
  baseStyles: string,
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        ${baseStyles}
        .resume-container {
          max-width: 816px;
          margin: 0 auto;
          background-color: #ffffff;
        }
        .header {
          background: #1e293b;
          color: #ffffff;
          padding: 24px 32px;
        }
        .name {
          font-size: 28px;
          font-weight: bold;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }
        .contact-row {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          font-size: 12px;
          color: #cbd5e1;
        }
        .links-row {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          font-size: 11px;
          color: #94a3b8;
          margin-top: 4px;
        }
        .content {
          padding: 24px 32px;
          display: flex;
          gap: 32px;
        }
        .main-column {
          flex: 1;
        }
        .side-column {
          width: 200px;
        }
        .section {
          margin-bottom: 24px;
        }
        .section-title {
          font-size: 12px;
          font-weight: bold;
          color: #1e293b;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 2px solid #1e293b;
          padding-bottom: 4px;
          margin-bottom: 12px;
        }
        .item {
          margin-bottom: 16px;
        }
        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        .item-title {
          font-weight: bold;
          color: #111827;
          font-size: 13px;
        }
        .item-company {
          font-weight: 500;
          color: #475569;
          font-size: 12px;
        }
        .item-date {
          font-size: 11px;
          color: #6b7280;
          font-weight: 500;
        }
        .item-subtitle {
          color: #6b7280;
          font-size: 12px;
        }
        .item-description {
          color: #6b7280;
          font-size: 11px;
          margin-top: 4px;
          line-height: 1.5;
        }
        .bullet-list {
          list-style: none;
          padding-left: 0;
          margin-top: 8px;
        }
        .bullet-list li {
          font-size: 11px;
          color: #6b7280;
          margin: 4px 0;
          padding-left: 12px;
          position: relative;
        }
        .bullet-list li::before {
          content: "■";
          position: absolute;
          left: 0;
          color: #94a3b8;
          font-size: 6px;
          top: 3px;
        }
        .skill-group {
          margin-bottom: 12px;
        }
        .skill-group-title {
          font-size: 10px;
          font-weight: bold;
          color: #475569;
          text-transform: uppercase;
          margin-bottom: 2px;
        }
        .skill-items {
          font-size: 11px;
          color: #6b7280;
        }
        .cert-item {
          margin-bottom: 8px;
        }
        .cert-name {
          font-weight: 500;
          color: #111827;
          font-size: 11px;
        }
        .cert-issuer {
          font-size: 10px;
          color: #6b7280;
        }
        .tech-tags {
          font-size: 10px;
          color: #475569;
          font-weight: 500;
          margin-top: 4px;
        }
      </style>
    </head>
    <body>
      <div class="resume-container">
        <div class="header">
          <div class="name">${data.personalInfo.fullName || "Your Name"}</div>
          <div class="contact-row">
            ${data.personalInfo.email ? `<span>${data.personalInfo.email}</span>` : ""}
            ${data.personalInfo.phone ? `<span>${data.personalInfo.phone}</span>` : ""}
            ${data.personalInfo.location ? `<span>${data.personalInfo.location}</span>` : ""}
          </div>
          ${
            data.personalInfo.linkedIn ||
            data.personalInfo.github ||
            data.personalInfo.portfolio
              ? `<div class="links-row">
                  ${data.personalInfo.linkedIn ? `<span>${data.personalInfo.linkedIn}</span>` : ""}
                  ${data.personalInfo.github ? `<span>${data.personalInfo.github}</span>` : ""}
                  ${data.personalInfo.portfolio ? `<span>${data.personalInfo.portfolio}</span>` : ""}
                </div>`
              : ""
          }
        </div>

        ${
          data.personalInfo.summary
            ? `<div style="padding: 24px 32px 0;">
                <div class="section">
                  <div class="section-title">Professional Summary</div>
                  <div class="item-description">${data.personalInfo.summary}</div>
                </div>
              </div>`
            : ""
        }

        <div class="content">
          <div class="main-column">
            ${
              data.experience.length > 0
                ? `<div class="section">
                    <div class="section-title">Professional Experience</div>
                    ${data.experience
                      .map(
                        (exp) => `
                      <div class="item">
                        <div class="item-header">
                          <div>
                            <div class="item-title">${exp.position}</div>
                            <div class="item-company">${exp.company}${exp.location ? ` | ${exp.location}` : ""}</div>
                          </div>
                          <span class="item-date">${exp.startDate} – ${exp.current ? "Present" : exp.endDate}</span>
                        </div>
                        ${
                          exp.achievements && exp.achievements.length > 0
                            ? `<ul class="bullet-list">
                                ${exp.achievements.map((ach) => `<li>${ach}</li>`).join("")}
                              </ul>`
                            : ""
                        }
                      </div>`,
                      )
                      .join("")}
                  </div>`
                : ""
            }

            ${
              data.projects.length > 0
                ? `<div class="section">
                    <div class="section-title">Key Projects</div>
                    ${data.projects
                      .map(
                        (proj) => `
                      <div class="item">
                        <div class="item-title">${proj.name}</div>
                        <div class="item-description">${proj.description}</div>
                        ${proj.technologies && proj.technologies.length > 0 ? `<div class="tech-tags">Technologies: ${proj.technologies.join(", ")}</div>` : ""}
                      </div>`,
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>

          <div class="side-column">
            ${
              data.education.length > 0
                ? `<div class="section">
                    <div class="section-title">Education</div>
                    ${data.education
                      .map(
                        (edu) => `
                      <div class="item">
                        <div class="item-title" style="font-size: 12px;">${edu.degree}</div>
                        <div class="item-subtitle">${edu.fieldOfStudy}</div>
                        <div class="item-subtitle">${edu.institution}</div>
                        <div style="font-size: 10px; color: #9ca3af;">${edu.startDate} – ${edu.endDate}</div>
                        ${edu.gpa ? `<div style="font-size: 10px; color: #6b7280;">GPA: ${edu.gpa}</div>` : ""}
                      </div>`,
                      )
                      .join("")}
                  </div>`
                : ""
            }

            ${
              data.skills.length > 0
                ? `<div class="section">
                    <div class="section-title">Skills</div>
                    ${data.skills
                      .map(
                        (skill) => `
                      <div class="skill-group">
                        <div class="skill-group-title">${skill.category}</div>
                        <div class="skill-items">${skill.skills.join(", ")}</div>
                      </div>`,
                      )
                      .join("")}
                  </div>`
                : ""
            }

            ${
              data.certifications.length > 0
                ? `<div class="section">
                    <div class="section-title">Certifications</div>
                    ${data.certifications
                      .map(
                        (cert) => `
                      <div class="cert-item">
                        <div class="cert-name">${cert.name}</div>
                        <div class="cert-issuer">${cert.issuer}</div>
                        ${cert.date ? `<div style="font-size: 9px; color: #9ca3af;">${cert.date}</div>` : ""}
                      </div>`,
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}
