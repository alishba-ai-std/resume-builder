import { ResumeData } from "@/types";
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from "lucide-react";

interface ModernTemplateProps {
  data: ResumeData;
}

export function ModernTemplate({ data }: ModernTemplateProps) {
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
        padding: "32px",
        maxWidth: "8.5in",
        margin: "0 auto",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Header */}
      <div
        style={{
          borderBottom: "4px solid #2563eb",
          paddingBottom: "16px",
          marginBottom: "24px",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "8px",
          }}
        >
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            fontSize: "13px",
            color: "#4b5563",
          }}
        >
          {personalInfo.email && (
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Mail style={{ width: "16px", height: "16px" }} />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Phone style={{ width: "16px", height: "16px" }} />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <MapPin style={{ width: "16px", height: "16px" }} />
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
        {(personalInfo.linkedIn ||
          personalInfo.github ||
          personalInfo.portfolio) && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              fontSize: "13px",
              color: "#2563eb",
              marginTop: "8px",
            }}
          >
            {personalInfo.linkedIn && (
              <div
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <Linkedin style={{ width: "16px", height: "16px" }} />
                <span
                  style={{
                    maxWidth: "200px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {personalInfo.linkedIn}
                </span>
              </div>
            )}
            {personalInfo.github && (
              <div
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <Github style={{ width: "16px", height: "16px" }} />
                <span
                  style={{
                    maxWidth: "200px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {personalInfo.github}
                </span>
              </div>
            )}
            {personalInfo.portfolio && (
              <div
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <Globe style={{ width: "16px", height: "16px" }} />
                <span
                  style={{
                    maxWidth: "200px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {personalInfo.portfolio}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "8px",
              borderBottom: "2px solid #d1d5db",
              paddingBottom: "4px",
            }}
          >
            PROFESSIONAL SUMMARY
          </h2>
          <p style={{ color: "#374151", lineHeight: "1.6", fontSize: "14px" }}>
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "12px",
              borderBottom: "2px solid #d1d5db",
              paddingBottom: "4px",
            }}
          >
            EXPERIENCE
          </h2>
          <div>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px" }}>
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
                        fontSize: "16px",
                        color: "#111827",
                      }}
                    >
                      {exp.position}
                    </h3>
                    <p style={{ color: "#374151", fontSize: "14px" }}>
                      {exp.company} • {exp.location}
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: "13px",
                      color: "#4b5563",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul
                    style={{
                      marginTop: "8px",
                      marginLeft: "20px",
                      listStyleType: "disc",
                    }}
                  >
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        style={{
                          color: "#374151",
                          lineHeight: "1.6",
                          fontSize: "13px",
                          marginBottom: "4px",
                        }}
                      >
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
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "12px",
              borderBottom: "2px solid #d1d5db",
              paddingBottom: "4px",
            }}
          >
            EDUCATION
          </h2>
          <div>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "12px" }}>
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
                        fontSize: "15px",
                      }}
                    >
                      {edu.degree} in {edu.fieldOfStudy}
                    </h3>
                    <p style={{ color: "#374151", fontSize: "14px" }}>
                      {edu.institution}
                    </p>
                    {edu.gpa && (
                      <p style={{ color: "#4b5563", fontSize: "13px" }}>
                        GPA: {edu.gpa}
                      </p>
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: "13px",
                      color: "#4b5563",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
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
              fontSize: "18px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "12px",
              borderBottom: "2px solid #d1d5db",
              paddingBottom: "4px",
            }}
          >
            PROJECTS
          </h2>
          <div>
            {projects.map((project) => (
              <div key={project.id} style={{ marginBottom: "12px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <h3
                    style={{
                      fontWeight: "bold",
                      color: "#111827",
                      fontSize: "15px",
                    }}
                  >
                    {project.name}
                  </h3>
                  {project.startDate && (
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#4b5563",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {project.startDate} - {project.endDate}
                    </span>
                  )}
                </div>
                <p
                  style={{
                    color: "#374151",
                    marginTop: "4px",
                    lineHeight: "1.6",
                    fontSize: "13px",
                  }}
                >
                  {project.description}
                </p>
                {project.technologies && project.technologies.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginTop: "8px",
                    }}
                  >
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: "11px",
                          padding: "2px 8px",
                          backgroundColor: "#f3f4f6",
                          color: "#374151",
                          borderRadius: "4px",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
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
              fontSize: "18px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "12px",
              borderBottom: "2px solid #d1d5db",
              paddingBottom: "4px",
            }}
          >
            SKILLS
          </h2>
          <div>
            {skills.map((skillCat) => (
              <div key={skillCat.id} style={{ marginBottom: "8px" }}>
                <span
                  style={{
                    fontWeight: "600",
                    color: "#111827",
                    fontSize: "14px",
                  }}
                >
                  {skillCat.category}:{" "}
                </span>
                <span style={{ color: "#374151", fontSize: "14px" }}>
                  {skillCat.skills.join(", ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "12px",
              borderBottom: "2px solid #d1d5db",
              paddingBottom: "4px",
            }}
          >
            CERTIFICATIONS
          </h2>
          <div>
            {certifications.map((cert) => (
              <div
                key={cert.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "8px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontWeight: "600",
                      color: "#111827",
                      fontSize: "14px",
                    }}
                  >
                    {cert.name}
                  </h3>
                  <p style={{ color: "#374151", fontSize: "13px" }}>
                    {cert.issuer}
                  </p>
                </div>
                {cert.date && (
                  <span
                    style={{
                      fontSize: "13px",
                      color: "#4b5563",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cert.date}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
