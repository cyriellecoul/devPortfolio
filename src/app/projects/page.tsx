
"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppContext } from "@/context/app-context";
import projectsData from "./lib/projectsList.json";
import AndroidSVG from "./lib/android";
import IOSSVG from "./lib/ios";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ProjectsPage() {
  const { t } = useAppContext();
  const basePath = process.env.NODE_ENV === 'development' ? '' : '/devPortfolio';
  const projectsList = projectsData.projectsList
    .map((project, index) => ({
      ...project,
      projectNumber: index + 1,
      image: PlaceHolderImages.find(img => img.id === `project${index + 1}`)?.imageUrl || "",
      description: PlaceHolderImages.find(img => img.id === `project${index + 1}`)?.description || ""
    }))
    .sort((first, second) =>
      Number("featured" in second && second.featured) - Number("featured" in first && first.featured)
    );

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="mx-auto mb-16 flex max-w-2xl flex-col items-center text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">{t.projects.title}</h1>
        <p className="text-2xl text-center md:whitespace-nowrap">
          {t.projects.description}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsList.map(project => (
          <Card key={project.projectNumber} className="group overflow-hidden border bg-card hover:shadow-xl transition-all duration-300">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={`${basePath}${project.image}`}
                alt={project.description}
                fill
                className={`${project.image.endsWith(".svg") ? "object-contain bg-white p-6" : "object-cover"} group-hover:scale-105 transition-transform duration-500`}
                priority
              />
              {(project.live || project.github || project.android || project.ios) && (
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  {project.live && (
                    <Link href={project.live} target="_blank" className="p-3 bg-white rounded-full text-primary hover:text-secondary transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </Link>
                  )}
                  {project.github && (
                    <Link href={project.github} target="_blank" className="p-3 bg-white rounded-full text-primary hover:text-secondary transition-colors">
                      <Github className="w-5 h-5" />
                    </Link>
                  )}
                  {project.android && (
                    <Link href={project.android} target="_blank" className="p-3 bg-white rounded-full text-primary hover:text-secondary transition-colors">
                      <AndroidSVG className="w-5 h-5" />
                    </Link>
                  )}
                  {project.ios && (
                    <Link href={project.ios} target="_blank" className="p-3 bg-white rounded-full text-primary hover:text-secondary transition-colors">
                      <IOSSVG className="w-5 h-5" />
                    </Link>
                  )}
                </div>
              )}
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="font-headline text-2xl font-bold text-primary group-hover:text-secondary transition-colors">
                {t.projects[`project${project.projectNumber}title` as keyof typeof t.projects]}
              </CardTitle>
              {project.projectNumber === 6 && (
                <p className="text-sm text-muted-foreground">
                  {t.projects.project6subtitle}
                </p>
              )}
            </CardHeader>
            <CardContent>
              <CardDescription className="text-muted-foreground text-base mb-4">
                {t.projects[`project${project.projectNumber}desc1` as keyof typeof t.projects]} <br />
                {t.projects[`project${project.projectNumber}desc2` as keyof typeof t.projects]} <br />
                {/* desc3 as bullet list */}
                {t.projects[`project${project.projectNumber}desc3` as keyof typeof t.projects] && (
                  <ul className="list-disc list-inside mt-2">
                    {t.projects[`project${project.projectNumber}desc3` as keyof typeof t.projects]
                      .split(',')
                      .map((part, idx) => (
                        <li key={idx}>{part.trim()}</li>
                      ))}
                  </ul>
                )}
              </CardDescription>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);
