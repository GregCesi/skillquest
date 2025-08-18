"use client";

import { Mission } from "@/lib/types/mission";

type Props = {
    mission: Mission;
    onEdit: () => void;
};

export default function MissionItem({ mission, onEdit }: Props) {
    return (
        <div className="relative flex flex-col justify-between gap-2 p-4 mr-4 rounded-2xl bg-slate-600">
            <button className="absolute right-4 top-4 text-white" onClick={onEdit}>Modifier</button>
            <div>
                <h2 className="font-bold text-2xl">{mission.title}</h2>
                <p>{mission.description}</p>
            </div>
            <div>
                <p>{mission.category} - {mission.difficulty}</p>
            </div>
        </div>
    );
}