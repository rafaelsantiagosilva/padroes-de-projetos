import { DeviceImplementation } from "./device-implementation";

export class Tv extends DeviceImplementation {
    private volume = 10;
    private power = false;
    private name = "TV";

    getName(): string {
        return this.name;
    }

    setPower(powerStatus: boolean): void {
        this.power = powerStatus;
    }

    getPower(): boolean {
        return this.power;
    }

    setVolume(volume: number): void {
        this.volume = volume;
    }

    getVolume(): number {
        return this.volume;
    }

}