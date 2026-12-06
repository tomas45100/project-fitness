import { DecimalPipe } from '@angular/common';
import { Component, inject, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCardHeader,
  IonCardContent,
  IonProgressBar,
  IonToast,
  IonCard,
  IonCardSubtitle,
  IonCardTitle,
  IonIcon,
  IonItem,
  IonInput,
  IonButton,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { flameOutline, timeOutline, barbellOutline, trendingUpOutline } from 'ionicons/icons';

import { WorkoutService } from '../services/workout';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCardHeader,
    IonCardContent,
    IonProgressBar,
    IonToast,
    IonCard,
    IonCardSubtitle,
    IonCardTitle,
    IonIcon,
    IonItem,
    IonInput,
    IonButton,
    FormsModule,
    DecimalPipe,
  ],
})
export class Tab3Page {
  readonly workoutService = inject(WorkoutService);

  goalInput: number = this.workoutService.caloriesGoal();
  isToastOpen = false;

  constructor() {
    addIcons({
      'flame-outline': flameOutline,
      'time-outline': timeOutline,
      'barbell-outline': barbellOutline,
      'trending-up-outline': trendingUpOutline,
    });

    effect(() => {
      this.goalInput = this.workoutService.caloriesGoal();
    });
  }
  async saveGoal(): Promise<void> {
    if (!this.goalInput || this.goalInput <= 50) return;
    await this.workoutService.setCaloriesGoal(this.goalInput);
    this.isToastOpen = true;
  }
}
