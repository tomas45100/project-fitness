import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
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
  IonModal,
  IonToast,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  playOutline,
  barbellOutline,
  walkOutline,
  fitnessOutline,
  trashOutline,
  closeOutline,
} from 'ionicons/icons';

import { WorkoutService, type WorkoutRecord } from '../services/workout';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    DatePipe,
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
    IonModal,
    IonToast,
  ],
})
export class Tab1Page {
  private readonly router = inject(Router);
  readonly workoutService = inject(WorkoutService);

  steps = 6840;
  readonly selectedWorkout = signal<WorkoutRecord | null>(null);
  isDeletedToastOpen = false;

  constructor() {
    addIcons({
      playOutline,
      barbellOutline,
      walkOutline,
      fitnessOutline,
      trashOutline,
      closeOutline,
    });
  }

  startWorkout(): void {
    // Např. přesměrování na záložku / obrazovku tréninku nebo otevření modalu
    this.router.navigateByUrl('/tabs/tab2');
  }

  openWorkoutDetail(workout: WorkoutRecord): void {
    this.selectedWorkout.set(workout);
  }

  closeWorkoutDetail(): void {
    this.selectedWorkout.set(null);
  }

  async deleteWorkout(): Promise<void> {
    const current = this.selectedWorkout();
    if (!current) return;

    await this.workoutService.removeWorkout(current.id);
    this.selectedWorkout.set(null);
    this.isDeletedToastOpen = true;
  }

  viewAllWorkouts(): void {
    this.router.navigateByUrl('/tabs/tab2');
  }
}