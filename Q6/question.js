var CardPayment = /** @class */ (function () {
    function CardPayment() {
    }
    CardPayment.prototype.pay = function (amount) {
        console.log("Paid \u20B9".concat(amount, " using Card"));
    };
    return CardPayment;
}());
var UpiPayment = /** @class */ (function () {
    function UpiPayment() {
    }
    UpiPayment.prototype.pay = function (amount) {
        console.log("Paid \u20B9".concat(amount, " using UPI"));
    };
    return UpiPayment;
}());
var BitcoinPayment = /** @class */ (function () {
    function BitcoinPayment() {
    }
    BitcoinPayment.prototype.pay = function (amount) {
        console.log("Paid \u20BF using Bitcoin. Value: \u20B9".concat(amount));
    };
    return BitcoinPayment;
}());
var Payment = /** @class */ (function () {
    function Payment(strategy) {
        this.strategy = strategy;
    }
    Payment.prototype.setStrategy = function (strategy) {
        this.strategy = strategy;
    };
    Payment.prototype.process = function (amount) {
        this.strategy.pay(amount);
    };
    return Payment;
}());
var payment = new Payment(new CardPayment());
payment.process(1000);
payment.setStrategy(new BitcoinPayment());
payment.process(2000);
payment.setStrategy(new UpiPayment());
payment.process(500);
