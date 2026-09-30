import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WorkflowExperience } from "@/components/WorkflowExperience";
import { FloatingNavigation } from "@/components/FloatingNavigation";
import { SystemsShowcase } from "@/components/SystemsShowcase";
export default function Home() { return <><Header /><WorkflowExperience cases={<SystemsShowcase />} /><Footer /><FloatingNavigation /></>; }
