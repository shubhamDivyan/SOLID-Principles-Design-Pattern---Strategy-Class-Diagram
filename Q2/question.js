var StandardShipping = /** @class */ (function () {
    function StandardShipping() {
    }
    StandardShipping.prototype.calculate = function () {
        return 50;
    };
    return StandardShipping;
}());
var ExpressShipping = /** @class */ (function () {
    function ExpressShipping() {
    }
    ExpressShipping.prototype.calculate = function () {
        return 100;
    };
    return ExpressShipping;
}());
var Shipping = /** @class */ (function () {
    function Shipping(strategy) {
        this.strategy = strategy;
    }
    Shipping.prototype.calculate = function () {
        return this.strategy.calculate();
    };
    return Shipping;
}());
var standardShipping = new Shipping(new StandardShipping());
console.log("Standard Shipping Cost:", standardShipping.calculate());
var expressShipping = new Shipping(new ExpressShipping());
console.log("Express Shipping Cost:", expressShipping.calculate());
