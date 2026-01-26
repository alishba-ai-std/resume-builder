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
      className="bg-white p-8 shadow-lg max-w-[8.5in] mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-6 pb-4 border-b-2 border-gray-800">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div className="text-sm text-gray-700 space-y-1">
          <div>
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.email && personalInfo.phone && (
              <span className="mx-2">•</span>
            )}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
          </div>
          {personalInfo.location && <div>{personalInfo.location}</div>}
          {(personalInfo.linkedIn ||
            personalInfo.github ||
            personalInfo.portfolio) && (
            <div>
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
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase tracking-wide">
            Summary
          </h2>
          <p className="text-gray-700 leading-relaxed text-justify">
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase tracking-wide">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">
                    {edu.degree} in {edu.fieldOfStudy}
                  </span>
                  <span className="text-sm text-gray-600">
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
                <div className="text-gray-700">{edu.institution}</div>
                {edu.gpa && (
                  <div className="text-gray-600 text-sm">GPA: {edu.gpa}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase tracking-wide">
            Professional Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-gray-900">
                    {exp.position}
                  </span>
                  <span className="text-sm text-gray-600">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <div className="text-gray-700 italic">
                  {exp.company}, {exp.location}
                </div>
                <ul className="list-disc list-outside ml-5 mt-2 space-y-1">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-gray-700">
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
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase tracking-wide">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-gray-900">
                    {project.name}
                  </span>
                  <span className="text-sm text-gray-600">
                    {project.startDate} - {project.endDate}
                  </span>
                </div>
                <p className="text-gray-700 mt-1">{project.description}</p>
                <div className="text-sm text-gray-600 mt-1">
                  <span className="font-semibold">Technologies:</span>{" "}
                  {project.technologies.join(", ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase tracking-wide">
            Skills
          </h2>
          <div className="space-y-1">
            {skills.map((skillCat) => (
              <div key={skillCat.id} className="text-gray-700">
                <span className="font-semibold">{skillCat.category}:</span>{" "}
                {skillCat.skills.join(", ")}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase tracking-wide">
            Certifications
          </h2>
          <div className="space-y-2">
            {certifications.map((cert) => (
              <div key={cert.id}>
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-gray-900">
                    {cert.name}
                  </span>
                  <span className="text-sm text-gray-600">{cert.date}</span>
                </div>
                <div className="text-gray-700">{cert.issuer}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
