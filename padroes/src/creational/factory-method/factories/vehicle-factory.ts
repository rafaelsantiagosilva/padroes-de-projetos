import { Vehicle } from "../vehicle/vehicle";

export abstract class VehicleFactory {
    // Factory Method
    abstract makeVehicle(vehicleName: string): Vehicle;

    pickUp(customerName: string, vehicleName: string): Vehicle {
        const car = this.makeVehicle(vehicleName);
        car.pickUp(customerName);
        return car;
    }
}