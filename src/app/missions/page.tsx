"use client";

import MissionCreateForm from "@/components/missions/MissionCreateForm";
import MissionList from "@/components/missions/MissionList";

export default function HomePage() {
  return (
    <main className="container mx-auto">
      <h1 className="text-2xl font-bold">Mes Missions</h1>
      <div className="flex justify-between">
        <div className="w-1/2">
            <MissionList/>
        </div>
        <div className="w-1/2">
            <MissionCreateForm/>
        </div>
      </div>    
    </main>
  );
}