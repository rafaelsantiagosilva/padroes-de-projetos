import { MyDatabaseClassic } from "./db/my-database-classic";

const mydb = MyDatabaseClassic.getInstace();

mydb.addUser({
    id: 1,
    name: "John"
});

mydb.addUser({
    id: 4,
    name: "Mary"
});

mydb.addUser({
    id: 3,
    name: "Alex"
});

mydb.addUser({
    id: 2,
    name: "Steve"
});

mydb.removeUser(3);

mydb.show();