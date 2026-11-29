export type Theme = "Light" | "Dark";

export interface Tech {
    label: string
    icon: React.ReactNode
}

export interface ProjectHighlight {
    label: string;
    text: string;
    icon?: React.ReactNode;
    tone?: "cyan" | "ok" | "coral" | "amber";
}

export interface Project {
    name: string;
    tagline: string;
    image: string;
    link: string;
    details: string;
    technology: Tech[];
    category?: "saas" | "client";
    categoryLabel?: string;
    status?: string;
    statusTone?: "ok" | "neutral";
    tone?: "cyan" | "teal" | "coral" | "amber" | "violet";
    icon?: React.ReactNode;
    highlights?: ProjectHighlight[];
}
