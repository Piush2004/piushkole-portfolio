import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { LuChartColumnBig } from "react-icons/lu";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import {
  SiDocker, SiFastapi, SiHuggingface, SiLanggraph, SiMlflow, SiNextdotjs, SiNumpy, SiOllama, SiOpencv,
  SiPandas, SiPostgresql, SiPytest, SiPython, SiPytorch, SiQdrant, SiQiskit, SiReact, SiScikitlearn,
  SiTensorflow, SiTypescript,
} from "react-icons/si";

// Counts of my own projects whose code uses each tool, forks and duplicates excluded.
const skills: [name: string, projects: number, Icon: IconType, color: string][] = [
  ["Python", 21, SiPython, "#3776ab"],
  ["FastAPI", 16, SiFastapi, "#009688"],
  ["pytest", 15, SiPytest, "#0a7fb5"],
  ["NumPy", 13, SiNumpy, "#013243"],
  ["TypeScript", 12, SiTypescript, "#3178c6"],
  ["Ollama", 11, SiOllama, "#111111"],
  ["React", 10, SiReact, "#0b7f9e"],
  ["scikit-learn", 9, SiScikitlearn, "#e07b1a"],
  ["Embeddings", 8, SiHuggingface, "#d99a00"],
  ["Pandas", 8, SiPandas, "#150458"],
  ["Next.js", 8, SiNextdotjs, "#111111"],
  ["Docker", 7, SiDocker, "#2496ed"],
  ["PyTorch", 6, SiPytorch, "#ee4c2c"],
  ["PostgreSQL", 5, SiPostgresql, "#4169e1"],
  ["OpenCV", 4, SiOpencv, "#5c3ee8"],
  ["LangGraph", 2, SiLanggraph, "#1c3c3c"],
  ["Excel", 2, PiMicrosoftExcelLogoFill, "#217346"],
  ["Power BI", 1, LuChartColumnBig, "#b98900"],
  ["TensorFlow", 1, SiTensorflow, "#ff6f00"],
  ["Qdrant", 1, SiQdrant, "#dc244c"],
  ["MLflow", 1, SiMlflow, "#0194e2"],
  ["Qiskit", 1, SiQiskit, "#6929c4"],
];

const levelNames = ["Some experience", "Comfortable", "Strongest"];
const levelOf = (projects: number) => (projects >= 8 ? 3 : projects >= 4 ? 2 : 1);

function Ring({ level, index = 0 }: { level: number; index?: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 -rotate-90">
      {[0, 1, 2].map((segment) => (
        <circle
          key={segment}
          cx="50"
          cy="50"
          r="45"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          pathLength="300"
          strokeDasharray="84 216"
          strokeDashoffset={-(segment * 100 + 8)}
          className="stroke-line"
        />
      ))}
      {[0, 1, 2].slice(0, level).map((segment) => (
        <circle
          key={segment}
          cx="50"
          cy="50"
          r="45"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          pathLength="300"
          strokeDasharray="84 216"
          strokeDashoffset={-(segment * 100 + 8)}
          className="ring-fill stroke-ink"
          style={{ "--i": index, "--s": segment } as CSSProperties}
        />
      ))}
    </svg>
  );
}

export default function SkillBar() {
  return (
    <div className="rounded-lg border border-line bg-white p-6 sm:p-10">
      <ul data-animate="" className="grid grid-cols-3 gap-x-3 gap-y-9 sm:grid-cols-5 lg:grid-cols-8">
        {skills.map(([name, projects, Icon, color], index) => (
          <li key={name} className="flex flex-col items-center text-center">
            <span className="relative grid size-20 place-items-center">
              <Ring level={levelOf(projects)} index={index} />
              <Icon aria-hidden className="skill-logo size-9" style={{ color }} />
            </span>
            <span className="mt-3 text-sm font-semibold leading-tight">{name}</span>
            <span className="text-sm text-muted">
              {projects} {projects === 1 ? "project" : "projects"}
              <span className="sr-only">, {levelNames[levelOf(projects) - 1]}</span>
            </span>
          </li>
        ))}
      </ul>
      <ul aria-label="What the rings mean" className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-sm">
        {[
          [3, "8 or more projects"],
          [2, "4 to 7 projects"],
          [1, "1 to 3 projects"],
        ].map(([level, range]) => (
          <li key={level} className="flex items-center gap-3">
            <span className="relative size-6"><Ring level={Number(level)} /></span>
            <span><b className="font-semibold">{levelNames[Number(level) - 1]}</b>, {range}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
