import SectionHeader from "../SectionHeader";
import { useProfileData } from "../../context/profile-context";

export default function Experience() {
  const { experience } = useProfileData();
  return (
    <section id="experience" className="band band-raised">
      <div className="band-inner">
        <SectionHeader label="experience" />
        <div className="exp-list">
          {experience.map((job, i) => (
            <div key={i} className="exp-item">
              <div className="exp-rail">
                <span className={job.current ? "exp-dot current" : "exp-dot"} />
                {i < experience.length - 1 && <span className="exp-line" />}
              </div>
              <div>
                <div className="exp-commit">
                 {job.dates}
                </div>
                <div className="exp-title">
                  {job.title} ·{" "}
                  <span className="exp-company">{job.company}</span>
                </div>
                <ul className="exp-bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
