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
  ["Python", 21, SiPython, "#5ba3de"],
  ["FastAPI", 16, SiFastapi, "#1fc7b3"],
  ["pytest", 15, SiPytest, "#35b1e8"],
  ["NumPy", 13, SiNumpy, "#6fb7e0"],
  ["TypeScript", 12, SiTypescript, "#5b9fe6"],
  ["Ollama", 11, SiOllama, "#edf2fb"],
  ["React", 10, SiReact, "#61dafb"],
  ["scikit-learn", 9, SiScikitlearn, "#f7a24b"],
  ["Embeddings", 8, SiHuggingface, "#ffd21e"],
  ["Pandas", 8, SiPandas, "#b39bff"],
  ["Next.js", 8, SiNextdotjs, "#edf2fb"],
  ["Docker", 7, SiDocker, "#4cadf5"],
  ["PyTorch", 6, SiPytorch, "#ee4c2c"],
  ["PostgreSQL", 5, SiPostgresql, "#7f9cf5"],
  ["OpenCV", 4, SiOpencv, "#a08bff"],
  ["LangGraph", 2, SiLanggraph, "#7fd6c2"],
  ["Excel", 2, PiMicrosoftExcelLogoFill, "#4cc38a"],
  ["Power BI", 1, LuChartColumnBig, "#f2c811"],
  ["TensorFlow", 1, SiTensorflow, "#ff6f00"],
  ["Qdrant", 1, SiQdrant, "#ff5c80"],
  ["MLflow", 1, SiMlflow, "#43b4f0"],
  ["Qiskit", 1, SiQiskit, "#b58cff"],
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
          className="ring-fill stroke-accent"
          style={{ "--i": index, "--s": segment } as CSSProperties}
        />
      ))}
    </svg>
  );
}

export default function SkillBar() {
  return (
    <div className="rounded-lg border border-line bg-panel p-6 sm:p-10">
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
