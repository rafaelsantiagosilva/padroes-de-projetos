export abstract class DeviceImplementation {
    abstract getName(): string;
    abstract setPower(powerStatus: boolean): void;
    abstract getPower(): boolean;
    abstract setVolume(volume: number): void;
    abstract getVolume(): number;

    sendMessage(message: string) {
        console.log("| Message from " + this.getName() + " |");
        console.log(`${message}\n`);
    }
}