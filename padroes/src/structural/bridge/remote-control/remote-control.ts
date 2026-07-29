import { DeviceImplementation } from "../device/device-implementation";

export class RemoteControl {
    constructor(protected device: DeviceImplementation) { }

    togglePower(): void {
        this.device.setPower(!this.device.getPower());
        this.device.sendMessage(`This device is ${this.device.getPower() ? 'on' : 'off'}!`);
    }
}