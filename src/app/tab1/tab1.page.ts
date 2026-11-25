import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  playOutline,
  barbellOutline,
  walkOutline,
  fitnessOutline,
} from 'ionicons/icons';

interface WorkoutItem {
  id: number;
  title: string;
  meta: string;
  icon: string;
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
  ],
})
export class Tab1Page {
  private readonly router = inject(Router);

  caloriesBurned = 420;
  caloriesGoal = 600;
  activeMinutes = 45;
  steps = 6840;

  recentWorkouts: WorkoutItem[] = [
    {
      id: 1,
      title: 'Silový trénink – Vrch těla',
      meta: 'Dnes · 50 min · 310 kcal',
      icon: 'barbell-outline',
    },
    {
      id: 2,
      title: 'Ranní běh v parku',
      meta: 'Včera · 32 min · 295 kcal',
      icon: 'walk-outline',
    },
    {
      id: 3,
      title: 'Core & mobilita',
      meta: 'Předevčírem · 20 min · 140 kcal',
      icon: 'fitness-outline',
    },
  ];

  constructor() {
    addIcons({
      playOutline,
      barbellOutline,
      walkOutline,
      fitnessOutline,
    });
  }

  startWorkout(): void {
    // Např. přesměrování na záložku / obrazovku tréninku nebo otevření modalu
    this.router.navigateByUrl('/tabs/tab2');
  }

  openWorkoutDetail(workout: WorkoutItem): void {
    console.log('Vybraný trénink:', workout);
  }

  viewAllWorkouts(): void {
    this.router.navigateByUrl('/tabs/tab2');
  }
}