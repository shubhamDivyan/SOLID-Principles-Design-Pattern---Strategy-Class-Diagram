var OldPrinter = /** @class */ (function () {
    function OldPrinter() {
    }
    OldPrinter.prototype.print = function () {
        console.log("OldPrinter: Printing...");
    };
    return OldPrinter;
}());
var SmartPrinter = /** @class */ (function () {
    function SmartPrinter() {
    }
    SmartPrinter.prototype.print = function () {
        console.log("SmartPrinter: Printing...");
    };
    SmartPrinter.prototype.scan = function () {
        console.log("SmartPrinter: Scanning...");
    };
    SmartPrinter.prototype.fax = function () {
        console.log("SmartPrinter: Faxing...");
    };
    return SmartPrinter;
}());
var oldPrinter = new OldPrinter();
console.log("Testing OldPrinter:");
oldPrinter.print();
var smartPrinter = new SmartPrinter();
console.log("\nTesting SmartPrinter:");
smartPrinter.print();
smartPrinter.scan();
smartPrinter.fax();
