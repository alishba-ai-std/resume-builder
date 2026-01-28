import { ResumeData } from "@/types";

interface MinimalTemplateProps {
  data: ResumeData;
}

export function MinimalTemplate({ data }: MinimalTemplateProps) {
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
        color: "#111827",
        padding: "40px",
        maxWidth: "8.5in",
        margin: "0 auto",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        fontWeight: "300",
      }}
    >
      {/* Header - Minimal Style */}
      <div style={{ marginBottom: "32px" }}>
        <h1
          style={{
            fontSize: "42px",
            fontWeight: "200",
            color: "#111827",
            marginBottom: "4px",
            letterSpacing: "-1px",
          }}
        >
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div style={{ fontSize: "12px", color: "#6b7280" }}>
          {[personalInfo.email, personalInfo.phone, personalInfo.location]
            .filter(Boolean)
            .join(" • ")}
        </div>
        {(personalInfo.linkedIn ||
          personalInfo.github ||
          personalInfo.portfolio) && (
          <div style={{ fontSize: "12px", color: "#9ca3af", marginTop: "4px" }}>
            {[
              personalInfo.linkedIn,
              personalInfo.github,
              personalInfo.portfolio,
            ]
              .filter(Boolean)
              .join(" | ")}
          </div>
        )}
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div style={{ marginBottom: "32px" }}>
          <p
            style={{
              color: "#4b5563",
              lineHeight: "1.6",
              fontStyle: "italic",
              fontSize: "14px",
            }}
          >
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "10px",
              fontWeight: "600",
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginBottom: "16px",
            }}
          >
            Experience
          </h2>
          <div>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "15px",
                      fontWeight: "500",
                      color: "#111827",
                    }}
                  >
                    {exp.position}
                  </h3>
                  <span style={{ fontSize: "11px", color: "#9ca3af" }}>
                    {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#6b7280",
                    marginBottom: "8px",
                  }}
                >
                  {exp.company}
                  {exp.location ? `, ${exp.location}` : ""}
                </p>
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        style={{
                          fontSize: "13px",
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
                            color: "#d1d5db",
                          }}
                        >
                          –
                        </span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "10px",
              fontWeight: "600",
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginBottom: "16px",
            }}
          >
            Education
          </h2>
          <div>
            {education.map((edu) => (
              <div
                key={edu.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "15px",
                      fontWeight: "500",
                      color: "#111827",
                    }}
                  >
                    {edu.degree} in {edu.fieldOfStudy}
                  </h3>
                  <p style={{ fontSize: "13px", color: "#6b7280" }}>
                    {edu.institution}
                  </p>
                </div>
                <span style={{ fontSize: "11px", color: "#9ca3af" }}>
                  {edu.startDate} — {edu.endDate}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "10px",
              fontWeight: "600",
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginBottom: "16px",
            }}
          >
            Skills
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {skills.flatMap((skillGroup) =>
              skillGroup.skills.map((skill, idx) => (
                <span
                  key={`${skillGroup.id}-${idx}`}
                  style={{
                    fontSize: "12px",
                    color: "#4b5563",
                    backgroundColor: "#f9fafb",
                    padding: "4px 12px",
                    borderRadius: "4px",
                  }}
                >
                  {skill}
                </span>
              )),
            )}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "10px",
              fontWeight: "600",
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginBottom: "16px",
            }}
          >
            Projects
          </h2>
          <div>
            {projects.map((project) => (
              <div key={project.id} style={{ marginBottom: "16px" }}>
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#111827",
                  }}
                >
                  {project.name}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#4b5563",
                    marginTop: "4px",
                  }}
                >
                  {project.description}
                </p>
                {project.technologies && project.technologies.length > 0 && (
                  <p
                    style={{
                      fontSize: "11px",
                      color: "#9ca3af",
                      marginTop: "4px",
                    }}
                  >
                    {project.technologies.join(" · ")}
                  </p>
                )}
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
              fontSize: "10px",
              fontWeight: "600",
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginBottom: "16px",
            }}
          >
            Certifications
          </h2>
          <div>
            {certifications.map((cert) => (
              <div
                key={cert.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ fontSize: "13px", color: "#374151" }}>
                  {cert.name}
                </span>
                <span style={{ fontSize: "11px", color: "#9ca3af" }}>
                  {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
