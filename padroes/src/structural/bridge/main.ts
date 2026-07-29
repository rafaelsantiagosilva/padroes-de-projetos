import { Radio } from "./device/radio";
import { Tv } from "./device/tv";
import { RemoteControl } from "./remote-control/remote-control";
import { RemoteControlWithVolume } from "./remote-control/remote-control-with-volume";

function clientCode(abstraction: RemoteControl | RemoteControlWithVolume) {
    abstraction.togglePower();

    // Type Guard
    if (!('volumeUp' in abstraction)) return;

    abstraction.volumeUp(5);
    abstraction.volumeUp(5);
    abstraction.volumeUp(5);
}

const tv = new Tv();
const radio = new Radio();
const radioRemoteControl = new RemoteControl(radio);
clientCode(radioRemoteControl);