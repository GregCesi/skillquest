"use client";

import { useAppStore } from "@/lib/store";
import { useState } from "react";

import MissionItem from "./MissionItem";
import MissionUpdateForm from "./MissionUpdateForm";


export default function MissionList() {
    const missions = useAppStore((s) => s.missions);
    const updateMission = useAppStore((s) => s.updateMission);
    const [editingId, setEditingId] = useState<string | null>(null);

    const handleUpdateMission = (updatedMission: any) => {
        updateMission(updatedMission);
    };

    return (
        <ul className="flex flex-col gap-4 my-8">
            {missions.map((mission) => (
                <li key={mission.id}>
                    <MissionItem 
                        mission={mission} 
                        onEdit={() => setEditingId(mission.id)} 
                    />
                    <MissionUpdateForm
                        open={editingId === mission.id}
                        mission={mission}
                        onClose={() => setEditingId(null)}
                        onSubmit={handleUpdateMission}
                    />
                </li>
            ))}
        </ul>
    );
}