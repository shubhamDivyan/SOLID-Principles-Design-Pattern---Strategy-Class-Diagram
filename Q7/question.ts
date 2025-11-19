class Animal {
  makeSound(): void {
    console.log("Some sound");
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log("Bark!");
  }
}


function makeAnimalSound(animal: Animal): void {
  animal.makeSound();
}



const genericAnimal = new Animal();
makeAnimalSound(genericAnimal); 

const dog = new Dog();
makeAnimalSound(dog);          