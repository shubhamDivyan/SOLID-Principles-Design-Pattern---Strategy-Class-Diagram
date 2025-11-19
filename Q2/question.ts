
interface ShippingStrategy {
  calculate(): number;
}


class StandardShipping implements ShippingStrategy {
  calculate(): number {
    return 50;
  }
}

class ExpressShipping implements ShippingStrategy {
  calculate(): number {
    return 100;
  }
}

class Shipping {
  constructor(private strategy: ShippingStrategy) {}

  calculate(): number {
    return this.strategy.calculate();
  }
}

const standardShipping = new Shipping(new StandardShipping());
console.log("Standard Shipping Cost:", standardShipping.calculate());

const expressShipping = new Shipping(new ExpressShipping());
console.log("Express Shipping Cost:", expressShipping.calculate());
