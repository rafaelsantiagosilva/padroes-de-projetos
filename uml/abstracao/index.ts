abstract class Animal {
    protected abstract makeNoise(): string;

    makeSound(): void {
        console.log(this.makeNoise());
    }
}

class Dog extends Animal {
    protected makeNoise(): string {
        return 'au au';
    }
}

const dog = new Dog();
dog.makeSound();