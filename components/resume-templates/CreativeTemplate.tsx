import { ResumeData } from "@/types";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Globe,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  Folder,
} from "lucide-react";

interface CreativeTemplateProps {
  data: ResumeData;
}

export function CreativeTemplate({ data }: CreativeTemplateProps) {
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
      {/* Two-column layout */}
      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div
          style={{
            width: "35%",
            background: "linear-gradient(180deg, #4f46e5 0%, #7c3aed 100%)",
            color: "#ffffff",
            padding: "24px",
            minHeight: "100%",
          }}
        >
          {/* Avatar */}
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <div
              style={{
                width: "80px",
                height: "80px",
                backgroundColor: "rgba(255,255,255,0.2)",
                borderRadius: "50%",
                margin: "0 auto 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: "bold",
                color: "#ffffff",
              }}
            >
              {(personalInfo.fullName || "YN")
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <h1
              style={{ fontSize: "18px", fontWeight: "bold", color: "#ffffff" }}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>
          </div>

          {/* Contact */}
          <div style={{ marginBottom: "24px" }}>
            {personalInfo.email && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "11px",
                  color: "#ffffff",
                }}
              >
                <Mail style={{ width: "14px", height: "14px", opacity: 0.8 }} />
                <span style={{ wordBreak: "break-all" }}>
                  {personalInfo.email}
                </span>
              </div>
            )}
            {personalInfo.phone && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "12px",
                  color: "#ffffff",
                }}
              >
                <Phone
                  style={{ width: "14px", height: "14px", opacity: 0.8 }}
                />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "12px",
                  color: "#ffffff",
                }}
              >
                <MapPin
                  style={{ width: "14px", height: "14px", opacity: 0.8 }}
                />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedIn && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "10px",
                  color: "#ffffff",
                }}
              >
                <Linkedin
                  style={{ width: "14px", height: "14px", opacity: 0.8 }}
                />
                <span style={{ wordBreak: "break-all" }}>
                  {personalInfo.linkedIn}
                </span>
              </div>
            )}
            {personalInfo.github && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "10px",
                  color: "#ffffff",
                }}
              >
                <Github
                  style={{ width: "14px", height: "14px", opacity: 0.8 }}
                />
                <span style={{ wordBreak: "break-all" }}>
                  {personalInfo.github}
                </span>
              </div>
            )}
            {personalInfo.portfolio && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "10px",
                  color: "#ffffff",
                }}
              >
                <Globe
                  style={{ width: "14px", height: "14px", opacity: 0.8 }}
                />
                <span style={{ wordBreak: "break-all" }}>
                  {personalInfo.portfolio}
                </span>
              </div>
            )}
          </div>

          {/* Skills in sidebar */}
          {skills.length > 0 && (
            <div>
              <h2
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  marginBottom: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#ffffff",
                }}
              >
                <Code style={{ width: "14px", height: "14px" }} /> Skills
              </h2>
              <div>
                {skills.map((skillGroup) => (
                  <div key={skillGroup.id} style={{ marginBottom: "12px" }}>
                    <h3
                      style={{
                        fontSize: "10px",
                        fontWeight: "500",
                        color: "rgba(255,255,255,0.8)",
                        marginBottom: "4px",
                      }}
                    >
                      {skillGroup.category}
                    </h3>
                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}
                    >
                      {skillGroup.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: "10px",
                            backgroundColor: "rgba(255,255,255,0.15)",
                            padding: "2px 8px",
                            borderRadius: "4px",
                            color: "#ffffff",
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div style={{ width: "65%", padding: "24px" }}>
          {/* Summary */}
          {personalInfo.summary && (
            <div style={{ marginBottom: "24px" }}>
              <p
                style={{
                  color: "#4b5563",
                  fontSize: "13px",
                  lineHeight: "1.6",
                  borderLeft: "4px solid #c7d2fe",
                  paddingLeft: "16px",
                  fontStyle: "italic",
                }}
              >
                {personalInfo.summary}
              </p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <h2
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: "#1f2937",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Briefcase
                  style={{ width: "18px", height: "18px", color: "#4f46e5" }}
                />{" "}
                Experience
              </h2>
              <div>
                {experience.map((exp) => (
                  <div
                    key={exp.id}
                    style={{
                      position: "relative",
                      paddingLeft: "16px",
                      borderLeft: "2px solid #e0e7ff",
                      marginBottom: "16px",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: "-5px",
                        top: "4px",
                        width: "8px",
                        height: "8px",
                        backgroundColor: "#4f46e5",
                        borderRadius: "50%",
                      }}
                    />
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
                            fontWeight: "600",
                            color: "#111827",
                            fontSize: "14px",
                          }}
                        >
                          {exp.position}
                        </h3>
                        <p style={{ fontSize: "13px", color: "#4f46e5" }}>
                          {exp.company}
                        </p>
                      </div>
                      <span
                        style={{
                          fontSize: "10px",
                          color: "#6b7280",
                          backgroundColor: "#f3f4f6",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        {exp.startDate} -{" "}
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
                              marginBottom: "4px",
                              display: "flex",
                              gap: "8px",
                            }}
                          >
                            <span style={{ color: "#a5b4fc" }}>▹</span>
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

          {/* Education */}
          {education.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <h2
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: "#1f2937",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <GraduationCap
                  style={{ width: "18px", height: "18px", color: "#4f46e5" }}
                />{" "}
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
                          fontWeight: "600",
                          color: "#111827",
                          fontSize: "14px",
                        }}
                      >
                        {edu.degree} in {edu.fieldOfStudy}
                      </h3>
                      <p style={{ fontSize: "13px", color: "#6b7280" }}>
                        {edu.institution}
                      </p>
                    </div>
                    <span style={{ fontSize: "11px", color: "#9ca3af" }}>
                      {edu.startDate} - {edu.endDate}
                    </span>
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
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: "#1f2937",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Folder
                  style={{ width: "18px", height: "18px", color: "#4f46e5" }}
                />{" "}
                Projects
              </h2>
              <div>
                {projects.map((project) => (
                  <div
                    key={project.id}
                    style={{
                      backgroundColor: "#f9fafb",
                      padding: "12px",
                      borderRadius: "8px",
                      marginBottom: "12px",
                    }}
                  >
                    <h3
                      style={{
                        fontWeight: "600",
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
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "4px",
                            marginTop: "8px",
                          }}
                        >
                          {project.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              style={{
                                fontSize: "10px",
                                backgroundColor: "#e0e7ff",
                                color: "#4338ca",
                                padding: "2px 8px",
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

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h2
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: "#1f2937",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Award
                  style={{ width: "18px", height: "18px", color: "#4f46e5" }}
                />{" "}
                Certifications
              </h2>
              <div>
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "8px",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontWeight: "500",
                          color: "#111827",
                          fontSize: "13px",
                        }}
                      >
                        {cert.name}
                      </span>
                      <span style={{ color: "#9ca3af", margin: "0 8px" }}>
                        •
                      </span>
                      <span style={{ fontSize: "12px", color: "#6b7280" }}>
                        {cert.issuer}
                      </span>
                    </div>
                    {cert.date && (
                      <span style={{ fontSize: "11px", color: "#9ca3af" }}>
                        {cert.date}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
