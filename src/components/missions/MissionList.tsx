"use client";

import { useAppStore } from "@/lib/store";
import MissionItem from "./MissionItem";

export default function MissionList() {
    const missions = useAppStore((s) => s.missions);
    return (
        <ul>
            {missions.map((mission) => (
                <li key={mission.id}>
                    <MissionItem mission={mission} />
                </li>
            ))}
        </ul>
    );
}