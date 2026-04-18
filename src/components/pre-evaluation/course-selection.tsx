"use client"

import { usePreEvalStore } from "@/lib/store/pre-evaluation-store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, GraduationCap, Check } from "lucide-react"

import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const MOCK_COURSES = [
  { 
    id: "cs201", 
    name: "Software Engineering", 
    code: "CS201", 
    dept: "Computer Science", 
    semester: "SEM 6",
    credits: 4,
    students: 45, 
    match: 94
  },
  { 
    id: "cs305", 
    name: "Database Management", 
    code: "CS305", 
    dept: "Information Tech", 
    semester: "SEM 4",
    credits: 3,
    students: 38, 
    match: 88
  },
  { 
    id: "cs402", 
    name: "Artificial Intelligence", 
    code: "CS402", 
    dept: "Computer Science", 
    semester: "SEM 8",
    credits: 4,
    students: 42, 
    match: 91
  },
]

export function CourseSelection() {
  const { setCourse, nextStep } = usePreEvalStore()

  const handleSelect = (courseId: string) => {
    setCourse(courseId)
    nextStep()
  }

  return (
    <TooltipProvider delay={100}>
      <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-300 pb-20 pt-6 px-4">
        <div className="space-y-6">
          <div className="flex items-center gap-4 pb-6 border-b border-border/20">
            <div className="h-14 w-14 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/20 shrink-0 relative overflow-hidden group">
               <GraduationCap className="h-7 w-7 text-primary relative z-10" />
            </div>
            <div className="space-y-0.5">
               <div className="flex items-center gap-2">
                  <h3 className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/40">Emerald State University</h3>
                  <div className="flex gap-1.5">
                     <Tooltip>
                        <TooltipTrigger className="inline-flex items-center">
                           <Badge variant="outline" className="text-[8px] font-black tracking-widest border-emerald-500/20 text-emerald-600/60 bg-emerald-500/[0.01] py-0 px-2 rounded-full cursor-help h-4">NAAC A++</Badge>
                        </TooltipTrigger>
                        <TooltipContent className="bg-slate-900 border-none rounded-lg p-2"><p className="text-[8px] font-bold text-white">Institutional Rating: 3.8/4.0</p></TooltipContent>
                     </Tooltip>
                  </div>
               </div>
               <p className="text-xl font-black tracking-tight secondary-text">Faculty of Computer Science & Engineering</p>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tighter secondary-text">Set up your assignment</h1>
            <p className="text-base text-muted-foreground font-medium opacity-70">Which course is this assignment for?</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_COURSES.map((course) => (
            <Card 
              key={course.id} 
              className="group relative overflow-hidden cursor-pointer hover:border-primary/20 transition-all border-border/20 bg-card/20 backdrop-blur-sm rounded-2xl p-2 flex flex-col shadow-none"
              onClick={() => handleSelect(course.name)}
            >
              <div className="absolute top-6 right-6 z-10">
                <Badge variant="outline" className="font-black text-[9px] uppercase tracking-widest border-border/20 py-0.5 px-2 rounded-md bg-background/30 h-5 opacity-60">{course.code}</Badge>
              </div>
              
              <CardHeader className="pb-6 pt-8 px-6">
                <div className="p-3 w-fit rounded-lg bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 border border-primary/10">
                  <BookOpen className="h-6 w-6" />
                </div>
                <CardTitle className="mt-6 text-xl font-black tracking-tight">{course.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest opacity-80 mt-1">
                  {course.dept} <span className="opacity-40">•</span> {course.semester}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="px-6 pb-8 flex-1 flex flex-col justify-end">
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border/10">
                  <div className="space-y-1">
                    <span className="text-[8px] uppercase font-black tracking-widest text-muted-foreground opacity-30">Cohort</span>
                    <div className="flex items-center gap-1.5 text-xs font-black">
                      <Users className="h-3.5 w-3.5 text-primary opacity-40" />
                      <span>{course.students} Students</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] uppercase font-black tracking-widest text-muted-foreground opacity-30">Alignment</span>
                    <Tooltip>
                      <TooltipTrigger className="flex items-center gap-1.5 text-xs font-black cursor-help">
                        <div className="h-4 w-4 flex items-center justify-center rounded-full bg-emerald-500/5 border border-emerald-500/10">
                          <Check className="h-2.5 w-2.5 text-emerald-600/60" />
                        </div>
                        <span className="text-emerald-600/60">{course.match}% Match</span>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-900 border-none rounded-lg p-3 max-w-[200px]">
                        <p className="text-[10px] font-bold text-white leading-relaxed">How closely this course's past assignments align with your university's accreditation framework</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>
              </CardContent>
              
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Card>
          ))}
        </div>
      </div>
    </TooltipProvider>
  )
}
