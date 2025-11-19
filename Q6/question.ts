
interface PaymentStrategy {
  pay(amount: number): void;
}


class CardPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ₹${amount} using Card`);
  }
}

class UpiPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ₹${amount} using UPI`);
  }
}

class BitcoinPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ₿ using Bitcoin. Value: ₹${amount}`);
  }
}

class Payment {
  constructor(private strategy: PaymentStrategy) {}

  setStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }

  process(amount: number): void {
    this.strategy.pay(amount);
  }
}





const payment = new Payment(new CardPayment());
payment.process(1000);  


payment.setStrategy(new BitcoinPayment());
payment.process(2000);   


payment.setStrategy(new UpiPayment());
payment.process(500);    
