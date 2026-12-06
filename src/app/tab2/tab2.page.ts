import { Component, type OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonIcon,
  IonCardContent,
  IonList,
  IonButton,
  IonToast,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonItem,
  IonInput,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { playOutline, pauseOutline, checkmarkOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonIcon,
    IonCardContent,
    IonList,
    IonButton,
    IonToast,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
  ],
})
export class Tab2Page implements OnDestroy {
  mode: 'live' | 'manual' = 'live';
  isToastOpen = false;
  isRunning = false;
  seconds = 0;
  distanceKm = 0;
  private timerInterval: any = null;

  manualTitle = '';
  manualType = 'barbell-outline';
  manualMinutes: number | null = null;
  manualCalories: number | null = null;

  constructor() {
    addIcons({
      'play-outline': playOutline,
      'pause-outline': pauseOutline,
      'checkmark-outline': checkmarkOutline,
    });
  }

  get formattedTime(): string {
    const minutes = Math.floor(this.seconds / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (this.seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  get estimatedCalories(): number {
    return Math.round(this.seconds * 0.15);
  }

  startTimer(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.timerInterval = setInterval(() => {
      this.seconds++;
      this.distanceKm += 0.01; // Simulate distance increment
    }, 1000);
  }

  pauseTimer(): void {
    this.isRunning = false;
    clearInterval(this.timerInterval);
  }

  saveLiveWorkout(): void {
    // Logic to save the live workout data
    this.pauseTimer();
    const minutes = Math.max(1, Math.floor(this.seconds / 60));
    console.log('Ukládání živého tréninku:', {
      title: 'Venkovní běh / chůze',
      meta: `Dnes ${minutes} minut ${this.estimatedCalories} kcal`,
      icon: 'walk-outline',
    });
    this.seconds = 0;
    this.distanceKm = 0;
    this.isToastOpen = true;
  }

  saveManualWorkout(): void {
    if (!this.manualTitle || !this.manualMinutes) return;
    const kcal = this.manualCalories ?? this.manualMinutes * 6; // Estimate calories if not provided
    console.log('Ukládání manuálního tréninku:', {
      title: this.manualTitle,
      meta: `Dnes ${this.manualMinutes} minut ${kcal} kcal`,
      icon: this.manualType,
    });
    this.manualTitle = '';
    this.manualType = 'barbell-outline';
    this.manualMinutes = null;
    this.manualCalories = null;
    this.isToastOpen = true;
  }

  ngOnDestroy(): void {
    clearInterval(this.timerInterval);
  }
}
