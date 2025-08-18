"use client";

import { Mission, Category, Difficulty, Recurrence } from "@/lib/types/mission";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState, FormEvent } from "react";
import { validateMissionCreate } from "@/lib/validation/mission";

type FormErrors = {
    title?: string;
    description?: string;
    category?: string;
    difficulty?: string;
    recurrence?: string;
};

type Props = {
    open: boolean;
    mission: Mission | null;
    onClose: () => void;
    onSubmit: (updated: Mission) => void;
};

export default function MissionUpdateForm({ open, mission, onClose, onSubmit }: Props) {
    const [errors, setErrors] = useState<FormErrors>({});

    if (!mission) return null;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const form = e.currentTarget;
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
            // Focus sur le premier champ en erreur
            const order: (keyof FormErrors)[] = ["title", "description", "category", "difficulty", "recurrence"];
            for (const field of order) {
                if (result.errors[field]) {
                    const input = form.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${field}"]`);
                    input?.focus();
                    break;
                }
            }
            return;
        }

        // Si la validation réussit, on soumet
        onSubmit({
            ...mission,
            ...result.data
        });

        onClose();
    };

    return (
        <Transition appear show={open} as={Fragment}>
            <Dialog as="div" className="relative z-10" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black bg-opacity-25" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-slate-800 p-6 text-left align-middle shadow-xl transition-all">
                                <Dialog.Title
                                    as="h3"
                                    className="text-lg font-medium leading-6 text-white mb-4"
                                >
                                    Modifier la mission
                                </Dialog.Title>
                                
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="flex flex-col gap-1">
                                        <label className="pl-2 font-bold text-white" htmlFor="title">Titre</label>
                                        <input 
                                            id="title" 
                                            name="title" 
                                            type="text" 
                                            defaultValue={mission.title}
                                            className={`p-2 rounded-lg text-black ${errors.title ? 'border-2 border-red-500' : ''}`}
                                            aria-invalid={!!errors.title}
                                            aria-describedby={errors.title ? "title-error" : undefined}
                                            onChange={() => {
                                                if (errors.title) setErrors(prev => ({ ...prev, title: undefined }));
                                            }}
                                        />
                                        {errors.title && (
                                            <p id="title-error" role="alert" className="text-sm text-red-400">
                                                {errors.title}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="pl-2 font-bold text-white" htmlFor="description">Description</label>
                                        <input 
                                            id="description" 
                                            name="description" 
                                            type="text" 
                                            defaultValue={mission.description}
                                            className={`p-2 rounded-lg text-black ${errors.description ? 'border-2 border-red-500' : ''}`}
                                            aria-invalid={!!errors.description}
                                            aria-describedby={errors.description ? "description-error" : undefined}
                                            onChange={() => {
                                                if (errors.description) setErrors(prev => ({ ...prev, description: undefined }));
                                            }}
                                        />
                                        {errors.description && (
                                            <p id="description-error" role="alert" className="text-sm text-red-400">
                                                {errors.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="pl-2 font-bold text-white" htmlFor="category">Catégorie</label>
                                        <select 
                                            id="category" 
                                            name="category" 
                                            defaultValue={mission.category}
                                            className={`p-2 rounded-lg text-black ${errors.category ? 'border-2 border-red-500' : ''}`}
                                            aria-invalid={Boolean(errors.category)}
                                            aria-describedby={errors.category ? "category-error" : undefined}
                                            onChange={() => {
                                                if (errors.category) setErrors(prev => ({ ...prev, category: undefined }));
                                            }}
                                        >
                                            {Object.values(Category).map((cat) => (
                                                <option key={cat} value={cat}>
                                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.category && (
                                            <p id="category-error" role="alert" className="text-sm text-red-400">
                                                {errors.category}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="pl-2 font-bold text-white" htmlFor="difficulty">Difficulté</label>
                                        <select 
                                            id="difficulty" 
                                            name="difficulty" 
                                            defaultValue={mission.difficulty}
                                            className={`p-2 rounded-lg text-black ${errors.difficulty ? 'border-2 border-red-500' : ''}`}
                                            aria-invalid={Boolean(errors.difficulty)}
                                            aria-describedby={errors.difficulty ? "difficulty-error" : undefined}
                                            onChange={() => {
                                                if (errors.difficulty) setErrors(prev => ({ ...prev, difficulty: undefined }));
                                            }}
                                        >
                                            {Object.values(Difficulty).map((diff) => (
                                                <option key={diff} value={diff}>
                                                    {diff.charAt(0).toUpperCase() + diff.slice(1)}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.difficulty && (
                                            <p id="difficulty-error" role="alert" className="text-sm text-red-400">
                                                {errors.difficulty}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="pl-2 font-bold text-white" htmlFor="recurrence">Récurrence</label>
                                        <select 
                                            id="recurrence" 
                                            name="recurrence" 
                                            defaultValue={mission.recurrence}
                                            className={`p-2 rounded-lg text-black ${errors.recurrence ? 'border-2 border-red-500' : ''}`}
                                            aria-invalid={Boolean(errors.recurrence)}
                                            aria-describedby={errors.recurrence ? "recurrence-error" : undefined}
                                            onChange={() => {
                                                if (errors.recurrence) setErrors(prev => ({ ...prev, recurrence: undefined }));
                                            }}
                                        >
                                            {Object.values(Recurrence).map((rec) => (
                                                <option key={rec} value={rec}>
                                                    {rec.charAt(0).toUpperCase() + rec.slice(1)}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.recurrence && (
                                            <p id="recurrence-error" role="alert" className="text-sm text-red-400">
                                                {errors.recurrence}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex justify-end gap-3 mt-6">
                                        <button
                                            type="button"
                                            className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white"
                                            onClick={onClose}
                                        >
                                            Annuler
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                        >
                                            Enregistrer
                                        </button>
                                    </div>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
