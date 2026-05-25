import { MealBuilderProtocol } from "../interfaces/meal-builder-protocol";
import { MealBox } from "./meal-box";
import { Beans, Beverage, Dessert, Meat, Rice } from "./meals";

export class VeganDishBuilder implements MealBuilderProtocol {
    private _meal: MealBox = new MealBox();

    // retornar o this permite o chaining methods

    reset(): this {
        this._meal = new MealBox();
        return this;
    }

    makeMeal(): this {
        const rice = new Rice("Arroz", 50);
        const beans = new Beans("Feijão", 10);

        this._meal.add(rice, beans);
        return this;
    }

    getMeal(): MealBox {
        return this._meal;
    }

    getPrice(): number {
        return this._meal.getPrice();
    }
}