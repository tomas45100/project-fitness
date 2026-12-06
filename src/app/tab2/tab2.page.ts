import { Component, type OnDestroy, inject, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Geolocation } from '@capacitor/geolocation';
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

import { WorkoutService } from '../services/workout';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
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
  private readonly workoutService = inject(WorkoutService);
  mode: 'live' | 'manual' = 'live';
  toastMessage = signal('Trénink byl úspěšně uložen!');
  isToastOpen = false;
  readonly isRunning = signal(false);
  readonly seconds = signal(0);
  readonly distanceKm = signal(0);
  private timerInterval: ReturnType<typeof setInterval> | null = null;

  private watchId: string | null = null;
  private lastCoords: { lat: number; lng: number } | null = null;

  readonly formattedTime = computed(() => {
    const total = this.seconds();
    const mins = Math.floor(total / 60)
      .toString()
      .padStart(2, '0');
    const secs = (total % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  });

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

  get estimatedCalories(): number {
    return Math.round(this.seconds() * 0.15);
  }

  async startTimer(): Promise<void> {
    if (this.isRunning()) return;
    this.isRunning.set(true);
    this.clearTimerInterval();
    this.timerInterval = setInterval(() => {
      this.seconds.update((prev: number) => prev + 1);
    }, 1000);
    this.lastCoords = null;
    this.watchId = await Geolocation.watchPosition({ enableHighAccuracy: true, timeout: 10000 }, (position, err) => {
      if (err || !position || !this.isRunning()) return;
      const current = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };

      if (this.lastCoords) {
        const distance = this.calculateDistanceKm(this.lastCoords.lat, this.lastCoords.lng, current.lat, current.lng);
        this.distanceKm.update((prev: number) => prev + distance);
        if (distance >= 0.005) {
          this.distanceKm.update((prev: number) => Number((prev + distance).toFixed(2)));
          this.lastCoords = current;
        } else {
          this.lastCoords = current;
        }
      }
    });
  }

  async pauseTimer(): Promise<void> {
    this.isRunning.set(false);
    this.clearTimerInterval();
    if (this.watchId) {
      await Geolocation.clearWatch({ id: this.watchId });
      this.watchId = null;
    }
  }

  async saveLiveWorkout(): Promise<void> {
    // Logic to save the live workout data
    this.pauseTimer();
    const minutes = Math.max(1, Math.floor(this.seconds() / 60));
    await this.workoutService.addWorkout({
      title: 'Live Workout',
      icon: 'walk-outline',
      minutes,
      calories: this.estimatedCalories,
    });
    this.seconds.set(0);
    this.distanceKm.set(0);
    this.isToastOpen = true;
  }

  async saveManualWorkout(): Promise<void> {
    if (!this.manualTitle || !this.manualMinutes) return;
    const kcal = this.manualCalories ?? this.manualMinutes * 6; // Estimate calories if not provided
    await this.workoutService.addWorkout({
      title: this.manualTitle,
      icon: this.manualType,
      minutes: this.manualMinutes,
      calories: kcal,
    });
    this.manualTitle = '';
    this.manualType = 'barbell-outline';
    this.manualMinutes = null;
    this.manualCalories = null;
    this.isToastOpen = true;
  }

  ngOnDestroy(): void {
    this.clearTimerInterval();
  }

  private clearTimerInterval(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }
  private calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const earthRadiusKm = 6371;

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return earthRadiusKm * c;
  }
}
