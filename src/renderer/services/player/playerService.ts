import { useAuthStore } from "@/store/authStore";
import { usePlayerStore } from "@/store/playerStore";
import { useQueueStore } from "@/store/queueStore";
import { subsonicClient } from "../subsonic/subsonicClient";

class PlayerService {
  private audio = new Audio();
  private initialized = false;

  initialize() {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
    this.audio.preload = "auto";
    this.audio.volume = usePlayerStore.getState().volume;

    this.audio.addEventListener("timeupdate", () => {
      usePlayerStore.getState().setProgress(this.audio.currentTime, this.audio.duration || 0);
    });

    this.audio.addEventListener("loadedmetadata", () => {
      usePlayerStore.getState().setProgress(this.audio.currentTime, this.audio.duration || 0);
    });

    this.audio.addEventListener("play", () => {
      usePlayerStore.getState().setPlaying(true);
    });

    this.audio.addEventListener("pause", () => {
      usePlayerStore.getState().setPlaying(false);
    });

    this.audio.addEventListener("ended", () => {
      void this.skipNext();
    });

    usePlayerStore.subscribe((state, previousState) => {
      if (state.volume !== previousState.volume) {
        this.audio.volume = state.volume;
      }
    });

    useAuthStore.subscribe((state) => {
      subsonicClient.setProfile(state.profile);
    });

    subsonicClient.setProfile(useAuthStore.getState().profile);
  }

  async playTrack(index?: number) {
    const queueStore = useQueueStore.getState();

    if (typeof index === "number") {
      queueStore.setCurrentIndex(index);
    }

    const track = useQueueStore.getState().currentTrack();
    if (!track) {
      return;
    }

    this.audio.src = track.streamUrl || subsonicClient.streamUrl(track.id);
    await this.audio.play();
    usePlayerStore.getState().setCurrentTrack(track);
  }

  async togglePlayback() {
    if (!this.audio.src) {
      const activeIndex = useQueueStore.getState().currentIndex;
      if (activeIndex >= 0) {
        await this.playTrack(activeIndex);
      }
      return;
    }

    if (this.audio.paused) {
      await this.audio.play();
      return;
    }

    this.audio.pause();
  }

  async skipNext() {
    const nextIndex = useQueueStore.getState().nextIndex();
    if (nextIndex === null) {
      this.audio.pause();
      return;
    }

    await this.playTrack(nextIndex);
  }

  async skipPrevious() {
    if (this.audio.currentTime > 4) {
      this.seek(0);
      return;
    }

    const previousIndex = useQueueStore.getState().previousIndex();
    if (previousIndex === null) {
      this.seek(0);
      return;
    }

    await this.playTrack(previousIndex);
  }

  seek(time: number) {
    this.audio.currentTime = time;
    usePlayerStore.getState().setProgress(this.audio.currentTime, this.audio.duration || 0);
  }
}

export const playerService = new PlayerService();
