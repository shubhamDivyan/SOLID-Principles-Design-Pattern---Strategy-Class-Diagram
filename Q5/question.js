var MySQLService = /** @class */ (function () {
    function MySQLService() {
    }
    MySQLService.prototype.save = function (data) {
        console.log("Saving to MySQL:", data);
    };
    return MySQLService;
}());
var MongoDBService = /** @class */ (function () {
    function MongoDBService() {
    }
    MongoDBService.prototype.save = function (data) {
        console.log("Saving to MongoDB:", data);
    };
    return MongoDBService;
}());
var UserService = /** @class */ (function () {
    function UserService(db) {
        this.db = db;
    }
    UserService.prototype.register = function (user) {
        this.db.save(user);
    };
    return UserService;
}());
var mysqlUserService = new UserService(new MySQLService());
mysqlUserService.register("Shubham");
var mongoUserService = new UserService(new MongoDBService());
mongoUserService.register("Divyanshu");
