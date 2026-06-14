"use client";

import { useState } from "react";
import { CycleDay, CyclePhase } from "@/types/cycle";
import { phaseInformation, getPhaseByDay, getCycleDay } from "@/lib/phaseData";
import { storage } from "@/lib/storage";
import NotesList from "@/components/NotesList";
import Insights from "@/components/Insights";
import Reminders from "@/components/Reminders";
import Calendar from "@/components/Calendar";
import EnhancedCalendar from "@/components/EnhancedCalendar";
import FuturePlanner from "@/components/FuturePlanner";
import WorkingPrototype from "./working-prototype";

export default function Home() {
  return <WorkingPrototype />;
}
