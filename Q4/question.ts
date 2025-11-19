
interface Printable {
  print(): void;
}

interface Scannable {
  scan(): void;
}

interface Faxable {
  fax(): void;
}


class OldPrinter implements Printable {
  print(): void {
    console.log("OldPrinter: Printing...");
  }
}


class SmartPrinter implements Printable, Scannable, Faxable {
  print(): void {
    console.log("SmartPrinter: Printing...");
  }

  scan(): void {
    console.log("SmartPrinter: Scanning...");
  }

  fax(): void {
    console.log("SmartPrinter: Faxing...");
  }
}




const oldPrinter = new OldPrinter();
console.log("Testing OldPrinter:");
oldPrinter.print();


const smartPrinter = new SmartPrinter();
console.log("\nTesting SmartPrinter:");
smartPrinter.print();
smartPrinter.scan();
smartPrinter.fax();
