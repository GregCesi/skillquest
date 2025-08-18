"use client";

import { Mission, Category, Difficulty, Recurrence } from "@/lib/types/mission";
import { useAppStore } from "@/lib/store";
import { v4 as uuidv4 } from "uuid";
import { validateMissionCreate } from "@/lib/validation/mission";
import { useState } from "react";

type Props = {
    open: boolean;
    onClose: () => void;
};

export default function MissionCreateForm({ open, onClose }: Props) {

    type FormErrors = {
        title?: string;
        description?: string;
        category?: string;
        difficulty?: string;
        recurrence?: string;
    };

    const [errors, setErrors] = useState<FormErrors>({}); 

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        
        const form = event.currentTarget;
        const formData = new FormData(form); 

        const result = validateMissionCreate({
            title: formData.get("title") as string,
            description: formData.get("description") as string,
            category: formData.get("category") as string,
            difficulty: formData.get("difficulty") as string,
            recurrence: formData.get("recurrence") as string,
            active: formData.get("active") === "on",
        });

        if (!result.ok) {
            setErrors(result.errors);

            // Focus sur le 1er champ en erreur (ordre logique)
            const order: (keyof FormErrors)[] = ["title","description","category","difficulty","recurrence"];
            for (const name of order) {
            if (result.errors[name]) {
                const el = form.elements.namedItem(name) as HTMLElement | null;
                el?.focus();
                break;
            }
            }
            return;
        }

        const mission: Mission = {
            id: uuidv4(),
            title: result.data.title,
            description: result.data.description,
            category: result.data.category,
            difficulty: result.data.difficulty,
            recurrence: result.data.recurrence,
            active: result.data.active,
        };

        useAppStore.getState().addMission(mission);
        event.currentTarget.reset();
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-slate-600 p-4 rounded-2xl w-full">
            <div className="flex flex-col gap-2">
                <label className="pl-2 font-bold" htmlFor="title">Title</label>
                <input 
                    id="title" 
                    name="title" 
                    type="text" 
                    className="p-2 rounded-full text-black" 
                    aria-invalid={Boolean(errors.title)}
                    aria-describedby={errors.title ? "title-error" : undefined}
                    onChange={() => {
                        if (errors.title) setErrors(prev => ({ ...prev, title: undefined }));
                    }}
                />
                {errors.title && (
                    <p id="title-error" role="alert" className="text-sm text-red-600">
                    {errors.title}
                    </p>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label className="pl-2 font-bold" htmlFor="description">Description</label>
                <input 
                    id="description" 
                    name="description" 
                    type="text" 
                    className="p-2 rounded-full text-black" 
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? "description-error" : undefined}
                    onChange={() => {
                        if (errors.description) setErrors(prev => ({ ...prev, description: undefined }));
                    }}
                />
                {errors.description && (
                    <p id="description-error" role="alert" className="text-sm text-red-600">
                    {errors.description}
                    </p>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label className="pl-2 font-bold" htmlFor="category">Category</label>
                <select 
                    id="category" 
                    name="category" 
                    className="p-2 rounded-full text-black"
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? "category-error" : undefined}
                    onChange={() => {
                        if (errors.category) setErrors(prev => ({ ...prev, category: undefined }));
                    }}
                >
                    {Object.values(Category).map((category) => (
                        <option key={category} value={category}>{category}</option>
                    ))}
                </select>
                {errors.category && (
                    <p id="category-error" role="alert" className="text-sm text-red-600">
                    {errors.category}
                    </p>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label className="pl-2 font-bold" htmlFor="difficulty">Difficulty</label>
                <select 
                    id="difficulty" 
                    name="difficulty" 
                    className="p-2 rounded-full text-black"
                    aria-invalid={Boolean(errors.difficulty)}
                    aria-describedby={errors.difficulty ? "difficulty-error" : undefined}
                    onChange={() => {
                        if (errors.difficulty) setErrors(prev => ({ ...prev, difficulty: undefined }));
                    }}
                >
                    {Object.values(Difficulty).map((difficulty) => (
                        <option key={difficulty} value={difficulty}>{difficulty}</option>
                    ))}
                </select>
                {errors.difficulty && (
                    <p id="difficulty-error" role="alert" className="text-sm text-red-600">
                    {errors.difficulty}
                    </p>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label className="pl-2 font-bold" htmlFor="recurrence">Recurrence</label>
                <select 
                    id="recurrence" 
                    name="recurrence" 
                    className="p-2 rounded-full text-black"
                    aria-invalid={Boolean(errors.recurrence)}
                    aria-describedby={errors.recurrence ? "recurrence-error" : undefined}
                    onChange={() => {
                        if (errors.recurrence) setErrors(prev => ({ ...prev, recurrence: undefined }));
                    }}
                >
                    {Object.values(Recurrence).map((recurrence) => (
                        <option key={recurrence} value={recurrence}>{recurrence}</option>
                    ))}
                </select>
                {errors.recurrence && (
                    <p id="recurrence-error" role="alert" className="text-sm text-red-600">
                    {errors.recurrence}
                    </p>
                )}
            </div>
            <button type="submit" className="bg-white p-2 rounded-full text-black w-1/4 mx-auto">Create</button>
        </form>
    );
}