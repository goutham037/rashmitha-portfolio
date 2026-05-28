import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bot,
  Brain,
  ChartLine,
  Code2,
  Database,
  FileCode,
  GitBranch,
  Globe,
  LineChart,
  Link2,
  MessageSquare,
  Plug,
  Search,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";

export const projectIconMap: Record<string, LucideIcon> = {
  bot: Bot,
  workflow: Workflow,
  chart: BarChart3,
  message: MessageSquare,
  trending: TrendingUp,
  sparkles: Sparkles,
};

export const skillIconMap: Record<string, LucideIcon> = {
  python: Code2,
  web: Globe,
  javascript: FileCode,
  pandas: Database,
  numpy: Brain,
  matplotlib: LineChart,
  seaborn: ChartLine,
  sklearn: Brain,
  langchain: Link2,
  faiss: Search,
  sql: Database,
  plotly: BarChart3,
  prophet: TrendingUp,
  nltk: MessageSquare,
  git: GitBranch,
  api: Plug,
};
