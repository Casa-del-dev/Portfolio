import "./ProjectItem.css";
import { ExternalLink, FileText, Github } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ProjectType } from "../Types/Projects";

export default function ProjectCard({
  title,
  year,
  yearEnd,
  detailLink,
  abstract,
  image,
  tags,
  github,
  website,
  paper,
}: ProjectType) {
  const [showAllTags, setShowAllTags] = useState(false);
  const thresholdProjects = useResponsiveThreshold(0, 0.2);
  const titleLink = detailLink ?? website;

  function useResponsiveThreshold(smallVpValue: number, normalValue: number) {
    const [t, setT] = useState(normalValue);

    useEffect(() => {
      const set = () =>
        setT(window.innerHeight < 400 ? smallVpValue : normalValue);
      set(); // initial
      window.addEventListener("resize", set);
      window.addEventListener("orientationchange", set);
      return () => {
        window.removeEventListener("resize", set);
        window.removeEventListener("orientationchange", set);
      };
    }, [smallVpValue, normalValue]);
    return t;
  }
  return (
    <motion.div
      className="project-item"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: thresholdProjects }}
      transition={{
        layout: { duration: 0.4, ease: "easeInOut" },
        duration: 0.6,
      }}
    >
      {/* Title */}
      <div className="header-project">
        <h2 className="project-title">
          {titleLink ? (
            <a href={titleLink} rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            title
          )}
        </h2>

        {/* Year */}
        <p className="project-year">
          {yearEnd
            ? year === yearEnd
              ? year
              : `${year} - ${yearEnd}`
            : `${year} - Present`}
        </p>
      </div>

      <div className="contentAndFooter">
        <p className="project-abstract">{abstract}</p>
        {image && <img src={image} alt={title} className="project-image" />}

        {/* Tags */}
        <div className="tags">
          {/* first 3, always visible */}
          {tags.slice(0, 3).map((tag, i) => (
            <span key={`${tag}-${i}`} className="tag">
              {tag}
            </span>
          ))}

          {/* toggle right after the 3rd tag */}
          {tags.length > 3 && !showAllTags && (
            <button
              className="tag tag-more"
              onClick={() => setShowAllTags(true)}
              aria-expanded={showAllTags}
            >
              +{tags.length - 3} more
            </button>
          )}

          {/* extra tags, each animated with its own delay */}
          {showAllTags &&
            tags.slice(3).map((tag, i) => (
              <motion.span
                key={`${tag}-extra-${i}`}
                className="tag"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.12 }} // domino effect
              >
                {tag}
              </motion.span>
            ))}

          {/* show less at the very end (also delayed so it comes after the extras) */}
          {showAllTags && tags.length > 3 && (
            <motion.button
              className="tag tag-more"
              onClick={() => setShowAllTags(false)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: (tags.length - 3) * 0.12 }}
            >
              Show less
            </motion.button>
          )}
        </div>

        {/* Links */}
        <div className="links">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              <Github size={18} /> GitHub
            </a>
          )}
          {paper && (
            <a href={paper} target="_blank" rel="noopener noreferrer">
              <FileText size={18} /> Paper
            </a>
          )}
          {detailLink && (
            <a href={detailLink} rel="noopener noreferrer">
              <ExternalLink size={18} /> Details
            </a>
          )}
          {website && (
            <a href={website} target="_blank" rel="noopener noreferrer">
              🌐 Website
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
