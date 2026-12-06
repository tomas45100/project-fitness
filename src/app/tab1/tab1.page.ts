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

import { WorkoutService, type WorkoutRecord } from '../services/workout';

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
  readonly workoutService = inject(WorkoutService);

  caloriesGoal = 600;
  steps = 6840;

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

  openWorkoutDetail(workout: WorkoutRecord): void {
    console.log('Vybraný trénink:', workout);
  }

  viewAllWorkouts(): void {
    this.router.navigateByUrl('/tabs/tab2');
  }
}