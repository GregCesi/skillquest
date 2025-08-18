"use client";

import MissionCreateForm from "@/components/missions/MissionCreateForm";
import MissionList from "@/components/missions/MissionList";
import MissionUpdateForm from "@/components/missions/MissionUpdateForm";

export default function HomePage() {
  return (
    <main className="container mx-auto">
      <h1 className="text-2xl font-bold">Mes Missions</h1>
      <div className="flex justify-between">
        <div className="w-1/2">
            <MissionList/>
        </div>
      </div>    
    </main>
  );
}