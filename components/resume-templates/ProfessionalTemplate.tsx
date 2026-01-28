import { ResumeData } from "@/types";

interface ProfessionalTemplateProps {
  data: ResumeData;
}

export function ProfessionalTemplate({ data }: ProfessionalTemplateProps) {
  const {
    personalInfo,
    education,
    experience,
    skills,
    projects,
    certifications,
  } = data;

  return (
    <div
      id="resume-preview"
      style={{
        backgroundColor: "#ffffff",
        color: "#1f2937",
        maxWidth: "8.5in",
        margin: "0 auto",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Header - Navy accent */}
      <div
        style={{
          backgroundColor: "#1e293b",
          color: "#ffffff",
          padding: "24px 32px",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            letterSpacing: "1px",
            color: "#ffffff",
          }}
        >
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            marginTop: "8px",
            fontSize: "13px",
            color: "#cbd5e1",
          }}
        >
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
        {(personalInfo.linkedIn ||
          personalInfo.github ||
          personalInfo.portfolio) && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              marginTop: "4px",
              fontSize: "12px",
              color: "#94a3b8",
            }}
          >
            {personalInfo.linkedIn && <span>{personalInfo.linkedIn}</span>}
            {personalInfo.github && <span>{personalInfo.github}</span>}
            {personalInfo.portfolio && <span>{personalInfo.portfolio}</span>}
          </div>
        )}
      </div>

      {/* Content with padding */}
      <div style={{ padding: "24px 32px" }}>
        {/* Summary */}
        {personalInfo.summary && (
          <div style={{ marginBottom: "24px" }}>
            <h2
              style={{
                fontSize: "12px",
                fontWeight: "bold",
                color: "#1e293b",
                textTransform: "uppercase",
                letterSpacing: "1px",
                borderBottom: "2px solid #1e293b",
                paddingBottom: "4px",
                marginBottom: "12px",
              }}
            >
              Professional Summary
            </h2>
            <p
              style={{ color: "#374151", lineHeight: "1.6", fontSize: "13px" }}
            >
              {personalInfo.summary}
            </p>
          </div>
        )}

        {/* Two Column Layout */}
        <div style={{ display: "flex", gap: "32px" }}>
          {/* Main Column */}
          <div style={{ flex: 1 }}>
            {/* Experience */}
            {experience.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <h2
                  style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#1e293b",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    borderBottom: "2px solid #1e293b",
                    paddingBottom: "4px",
                    marginBottom: "12px",
                  }}
                >
                  Professional Experience
                </h2>
                <div>
                  {experience.map((exp) => (
                    <div key={exp.id} style={{ marginBottom: "20px" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                        }}
                      >
                        <div>
                          <h3
                            style={{
                              fontWeight: "bold",
                              color: "#111827",
                              fontSize: "14px",
                            }}
                          >
                            {exp.position}
                          </h3>
                          <p
                            style={{
                              fontSize: "13px",
                              fontWeight: "500",
                              color: "#475569",
                            }}
                          >
                            {exp.company}
                            {exp.location ? ` | ${exp.location}` : ""}
                          </p>
                        </div>
                        <span
                          style={{
                            fontSize: "12px",
                            color: "#6b7280",
                            fontWeight: "500",
                          }}
                        >
                          {exp.startDate} –{" "}
                          {exp.current ? "Present" : exp.endDate}
                        </span>
                      </div>
                      {exp.achievements && exp.achievements.length > 0 && (
                        <ul
                          style={{
                            marginTop: "8px",
                            listStyle: "none",
                            padding: 0,
                          }}
                        >
                          {exp.achievements.map((ach, idx) => (
                            <li
                              key={idx}
                              style={{
                                fontSize: "12px",
                                color: "#4b5563",
                                paddingLeft: "16px",
                                position: "relative",
                                marginBottom: "4px",
                              }}
                            >
                              <span
                                style={{
                                  position: "absolute",
                                  left: 0,
                                  top: "4px",
                                  width: "6px",
                                  height: "6px",
                                  backgroundColor: "#94a3b8",
                                  display: "inline-block",
                                }}
                              />
                              {ach}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <h2
                  style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#1e293b",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    borderBottom: "2px solid #1e293b",
                    paddingBottom: "4px",
                    marginBottom: "12px",
                  }}
                >
                  Key Projects
                </h2>
                <div>
                  {projects.map((project) => (
                    <div key={project.id} style={{ marginBottom: "16px" }}>
                      <h3
                        style={{
                          fontWeight: "bold",
                          color: "#111827",
                          fontSize: "14px",
                        }}
                      >
                        {project.name}
                      </h3>
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#4b5563",
                          marginTop: "4px",
                        }}
                      >
                        {project.description}
                      </p>
                      {project.technologies &&
                        project.technologies.length > 0 && (
                          <p
                            style={{
                              fontSize: "11px",
                              color: "#64748b",
                              marginTop: "4px",
                              fontWeight: "500",
                            }}
                          >
                            Technologies: {project.technologies.join(", ")}
                          </p>
                        )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Side Column */}
          <div style={{ width: "220px" }}>
            {/* Education */}
            {education.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <h2
                  style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#1e293b",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    borderBottom: "2px solid #1e293b",
                    paddingBottom: "4px",
                    marginBottom: "12px",
                  }}
                >
                  Education
                </h2>
                <div>
                  {education.map((edu) => (
                    <div key={edu.id} style={{ marginBottom: "12px" }}>
                      <h3
                        style={{
                          fontWeight: "bold",
                          color: "#111827",
                          fontSize: "13px",
                        }}
                      >
                        {edu.degree}
                      </h3>
                      <p style={{ fontSize: "12px", color: "#4b5563" }}>
                        {edu.fieldOfStudy}
                      </p>
                      <p style={{ fontSize: "12px", color: "#6b7280" }}>
                        {edu.institution}
                      </p>
                      <p style={{ fontSize: "11px", color: "#9ca3af" }}>
                        {edu.startDate} – {edu.endDate}
                      </p>
                      {edu.gpa && (
                        <p style={{ fontSize: "11px", color: "#6b7280" }}>
                          GPA: {edu.gpa}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <h2
                  style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#1e293b",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    borderBottom: "2px solid #1e293b",
                    paddingBottom: "4px",
                    marginBottom: "12px",
                  }}
                >
                  Skills
                </h2>
                <div>
                  {skills.map((skillGroup) => (
                    <div key={skillGroup.id} style={{ marginBottom: "12px" }}>
                      <h3
                        style={{
                          fontSize: "11px",
                          fontWeight: "bold",
                          color: "#475569",
                          textTransform: "uppercase",
                        }}
                      >
                        {skillGroup.category}
                      </h3>
                      <p style={{ fontSize: "12px", color: "#4b5563" }}>
                        {skillGroup.skills.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
              <div>
                <h2
                  style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#1e293b",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    borderBottom: "2px solid #1e293b",
                    paddingBottom: "4px",
                    marginBottom: "12px",
                  }}
                >
                  Certifications
                </h2>
                <div>
                  {certifications.map((cert) => (
                    <div key={cert.id} style={{ marginBottom: "8px" }}>
                      <h3
                        style={{
                          fontWeight: "500",
                          color: "#111827",
                          fontSize: "12px",
                        }}
                      >
                        {cert.name}
                      </h3>
                      <p style={{ fontSize: "11px", color: "#6b7280" }}>
                        {cert.issuer}
                      </p>
                      {cert.date && (
                        <p style={{ fontSize: "10px", color: "#9ca3af" }}>
                          {cert.date}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
