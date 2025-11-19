
class Bird {
  walk(): void {
    console.log("Walking...");
  }
}


class FlyingBird extends Bird {
  fly(): void {
    console.log("Flying...");
  }
}


class Sparrow extends FlyingBird {}


class Ostrich extends Bird {}


const sparrow = new Sparrow();
console.log("Sparrow:");
sparrow.walk();   
sparrow.fly();    


const ostrich = new Ostrich();
console.log("\nOstrich:");
ostrich.walk();   
