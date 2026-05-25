import { MyDatabaseClassic } from "./db/my-database-classic";
import "./mod_a";

const mydb = MyDatabaseClassic.getInstace();

mydb.addUser({
    id: 5,
    name: "Robert"
});

mydb.addUser({
    id: 7,
    name: "Johnson"
});

mydb.show();