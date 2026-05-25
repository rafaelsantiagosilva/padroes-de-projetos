import { BicycleFactory } from "./factories/bicycle-factory";
import { CarFactory } from "./factories/car-factory";
import { randomNumbers } from "./utils/random-numbers";
import { Vehicle } from "./vehicle/vehicle";

export function randomVehicleAlgorithm(): Vehicle {
    const carFactory = new CarFactory();
    const car1 = carFactory.makeVehicle("FUSCA");
    const car2 = carFactory.makeVehicle("CELTA PRETO");

    const bicycleFactory = new BicycleFactory();
    const bicycle = bicycleFactory.makeVehicle("Bike");

    const vehicles = [car1, car2, bicycle];
    return vehicles[randomNumbers(vehicles.length)];
}