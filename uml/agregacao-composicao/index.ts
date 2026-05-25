class Motor { }

class Carro {
    constructor(
        private motor: Motor
    ) { }
}

const motor = new Motor();
const carro = new Carro(motor);