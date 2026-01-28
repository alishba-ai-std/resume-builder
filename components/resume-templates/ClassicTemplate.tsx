import { ResumeData } from "@/types";

interface ClassicTemplateProps {
  data: ResumeData;
}

export function ClassicTemplate({ data }: ClassicTemplateProps) {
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
        marginLeft: "auto",
        marginRight: "auto",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
        fontFamily: "Georgia, Times New Roman, serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: "2px solid #1f2937",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "8px",
          }}
        >
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div style={{ fontSize: "14px", color: "#374151" }}>
          <div>
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.email && personalInfo.phone && (
              <span style={{ margin: "0 8px" }}>•</span>
            )}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
          </div>
          {personalInfo.location && (
            <div style={{ marginTop: "4px" }}>{personalInfo.location}</div>
          )}
          {(personalInfo.linkedIn ||
            personalInfo.github ||
            personalInfo.portfolio) && (
            <div style={{ marginTop: "4px" }}>
              {[
                personalInfo.linkedIn,
                personalInfo.github,
                personalInfo.portfolio,
              ]
                .filter(Boolean)
                .join(" • ")}
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div style={{ marginBottom: "20px" }}>
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Summary
          </h2>
          <p
            style={{
              color: "#374151",
              lineHeight: "1.6",
              textAlign: "justify",
            }}
          >
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Education
          </h2>
          <div>
            {education.map((edu, index) => (
              <div
                key={edu.id}
                style={{
                  marginBottom: index < education.length - 1 ? "12px" : "0",
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span style={{ fontWeight: "600", color: "#111827" }}>
                    {edu.degree} in {edu.fieldOfStudy}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4b5563" }}>
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
                <div style={{ color: "#374151" }}>{edu.institution}</div>
                {edu.gpa && (
                  <div style={{ color: "#4b5563", fontSize: "14px" }}>
                    GPA: {edu.gpa}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Professional Experience
          </h2>
          <div>
            {experience.map((exp, index) => (
              <div
                key={exp.id}
                style={{
                  marginBottom: index < experience.length - 1 ? "16px" : "0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ fontWeight: "600", color: "#111827" }}>
                    {exp.position}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4b5563" }}>
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <div style={{ color: "#374151", fontStyle: "italic" }}>
                  {exp.company}, {exp.location}
                </div>
                <ul
                  style={{
                    listStyleType: "disc",
                    listStylePosition: "outside",
                    marginLeft: "20px",
                    marginTop: "8px",
                  }}
                >
                  {exp.achievements.map((achievement, idx) => (
                    <li
                      key={idx}
                      style={{ color: "#374151", marginBottom: "4px" }}
                    >
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Projects
          </h2>
          <div>
            {projects.map((project, index) => (
              <div
                key={project.id}
                style={{
                  marginBottom: index < projects.length - 1 ? "12px" : "0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ fontWeight: "600", color: "#111827" }}>
                    {project.name}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4b5563" }}>
                    {project.startDate} - {project.endDate}
                  </span>
                </div>
                <p style={{ color: "#374151", marginTop: "4px" }}>
                  {project.description}
                </p>
                <div
                  style={{
                    fontSize: "14px",
                    color: "#4b5563",
                    marginTop: "4px",
                  }}
                >
                  <span style={{ fontWeight: "600" }}>Technologies:</span>{" "}
                  {project.technologies.join(", ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Skills
          </h2>
          <div>
            {skills.map((skillCat) => (
              <div
                key={skillCat.id}
                style={{ color: "#374151", marginBottom: "4px" }}
              >
                <span style={{ fontWeight: "600" }}>{skillCat.category}:</span>{" "}
                {skillCat.skills.join(", ")}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Certifications
          </h2>
          <div>
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                style={{
                  marginBottom: index < certifications.length - 1 ? "8px" : "0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ fontWeight: "600", color: "#111827" }}>
                    {cert.name}
                  </span>
                  <span style={{ fontSize: "14px", color: "#4b5563" }}>
                    {cert.date}
                  </span>
                </div>
                <div style={{ color: "#374151" }}>{cert.issuer}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
