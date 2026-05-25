import { randomVehicleAlgorithm } from "./random-vehicle-algorithm";
import { randomNumbers } from "./utils/random-numbers";

const customers = ["Ana", "Bruno", "Carla", "Daniel"]
for (let i = 0; i < 10; i++) {
    const vehicle = randomVehicleAlgorithm();
    const customer = customers[randomNumbers(customers.length)];

    vehicle.pickUp(customer);
    vehicle.stop();

    console.log("---");
}