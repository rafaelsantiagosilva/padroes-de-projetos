import { RemoteControl } from "./remote-control";

export class RemoteControlWithVolume extends RemoteControl {
    volumeUp(newVolume: number = 1): void {
        const oldVolume = this.device.getVolume();

        this.device.setVolume(oldVolume + newVolume);

        let formattedMessage = "VOLUME: ";
        for (let i = 0; i < this.device.getVolume(); i++)
            formattedMessage += '|';

        this.device.sendMessage(formattedMessage);
    }

    volumeDown(volume: number = 1) {
        const oldVolume = this.device.getVolume();
        const newVolume = oldVolume - volume;

        this.device.setVolume(newVolume);

        let formattedMessage = "VOLUME: ";
        for (let i = 0; i < this.device.getVolume(); i++)
            formattedMessage += '|';

        this.device.sendMessage(formattedMessage);
    }
}