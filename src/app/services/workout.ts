import { Injectable, computed, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface WorkoutRecord {
  id: string;
  title: string;
  meta: string;
  icon: string;
  minutes: number; // in seconds
  calories: number;
  createdAt: string; // timestamp
}

const STORAGE_KEY = 'workouts_v1';
const GOAL_KEY = 'calories_goal_v1';
const DEFAULT_GOAL = 600;

const DEFAULT_WORKOUTS: WorkoutRecord[] = [
  {
    id: '1',
    title: 'Silový trénink – Vrch těla',
    meta: 'Dnes · 50 min · 310 kcal',
    icon: 'barbell-outline',
    minutes: 50,
    calories: 310,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Ranní běh v parku',
    meta: 'Včera · 32 min · 295 kcal',
    icon: 'walk-outline',
    minutes: 32,
    calories: 295,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '3',
    title: 'Core & mobilita',
    meta: 'Předevčírem · 20 min · 140 kcal',
    icon: 'fitness-outline',
    minutes: 20,
    calories: 140,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  }
];

@Injectable({
    providedIn: 'root',
})
export class WorkoutService {
    private readonly workoutsSignal = signal<WorkoutRecord[]>([]);
    private readonly caloriesGoalSignal = signal<number>(DEFAULT_GOAL);

    readonly workouts = this.workoutsSignal.asReadonly();
    readonly caloriesGoal = this.caloriesGoalSignal.asReadonly();
    readonly totalWorkouts = computed(() => this.workoutsSignal().length);

    readonly totalCaloriesBurned = computed(() => this.workoutsSignal().reduce((sum, workout) => sum + workout.calories, 0));
    readonly totalMinutes = computed(() => this.workoutsSignal().reduce((sum, workout) => sum + workout.minutes, 0));

    readonly averageCaloriesPerWorkout = computed(() => {
        const workouts = this.workoutsSignal().length;
        if (workouts === 0) return 0;
        return Math.round(this.totalCaloriesBurned() / workouts);
    });

    readonly goalProgress = computed(() => {
        const goal = this.caloriesGoalSignal();
        if (goal <= 0) return 0;
        return Math.min(1, this.totalCaloriesBurned() / goal);
    });

    constructor() {
        void this.loadInitialData();
    }

    async loadInitialData(): Promise<void> {
        await Promise.all([this.loadWorkouts(), this.loadCaloriesGoal()]);
    }

    private async loadWorkouts(): Promise<void> {
        const { value } = await Preferences.get({ key: STORAGE_KEY });
        if (value) {
            try {
                const workouts: WorkoutRecord[] = JSON.parse(value) as WorkoutRecord[];
                this.workoutsSignal.set(Array.isArray(workouts) ? workouts : DEFAULT_WORKOUTS);
            } catch (error) {
                console.error('Error parsing workouts from storage:', error);
                this.workoutsSignal.set(DEFAULT_WORKOUTS);
            }
        } else {
            this.workoutsSignal.set(DEFAULT_WORKOUTS);
        }
    }

    async addWorkout(input: { title: string; icon: string; minutes: number; calories: number }): Promise<void> {
        const newWorkout: WorkoutRecord = {
            id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
            title: input.title.trim(),
            meta: `Dnes · ${input.minutes} min · ${input.calories} kcal`,
            icon: input.icon,
            minutes: input.minutes,
            calories: input.calories,
            createdAt: new Date().toISOString(),
        };
        const updatedWorkouts = [newWorkout, ...this.workoutsSignal()];
        this.workoutsSignal.set(updatedWorkouts);
        await this.persistWorkouts(updatedWorkouts);
    }

    async removeWorkout(workoutId: string): Promise<void> {
        const updatedWorkouts = this.workoutsSignal().filter(w => w.id !== workoutId);
        this.workoutsSignal.set(updatedWorkouts);
        await this.persistWorkouts(updatedWorkouts);
    }

    private async persistWorkouts(workouts: WorkoutRecord[]): Promise<void> {
        try {
            await Preferences.set({ key: STORAGE_KEY, value: JSON.stringify(workouts) });
        } catch (error) {
            console.error('Error saving workouts to storage:', error);
        }
    }

    async loadCaloriesGoal(): Promise<void> {
        const { value } = await Preferences.get({ key: GOAL_KEY });
        const parsedGoal = Number(value);
        if (value && Number.isFinite(parsedGoal) && parsedGoal > 0) {
            this.caloriesGoalSignal.set(Math.round(parsedGoal));
        } else {
            this.caloriesGoalSignal.set(DEFAULT_GOAL);
        }
    }

    async setCaloriesGoal(goal: number): Promise<void> {
        const cleanGoal = Math.max(50, Math.round(goal));
        this.caloriesGoalSignal.set(cleanGoal);
        await Preferences.set({ key: GOAL_KEY, value: String(cleanGoal) });
    }
}