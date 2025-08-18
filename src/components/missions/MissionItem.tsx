"use client";

import { Mission } from "@/lib/types/mission";

export default function MissionItem({ mission }: { mission: Mission }) {
    return (
        <div className="flex flex-col gap-2 p-4 mr-4 rounded-2xl bg-slate-600">
            <div>
                <h2 className="font-bold text-2xl">{mission.title}</h2>
                <p>{mission.description}</p>
            </div>
            <p>Category: {mission.category}</p>
            <p>Difficulty: {mission.difficulty}</p>
        </div>
    );
}