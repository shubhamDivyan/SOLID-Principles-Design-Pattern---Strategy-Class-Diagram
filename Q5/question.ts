
interface Database {
  save(data: string): void;
}


class MySQLService implements Database {
  save(data: string): void {
    console.log("Saving to MySQL:", data);
  }
}


class MongoDBService implements Database {
  save(data: string): void {
    console.log("Saving to MongoDB:", data);
  }
}


class UserService {
  constructor(private db: Database) {}

  register(user: string): void {
    this.db.save(user);
  }
}

const mysqlUserService = new UserService(new MySQLService());
mysqlUserService.register("Shubham");

const mongoUserService = new UserService(new MongoDBService());
mongoUserService.register("Divyanshu");
