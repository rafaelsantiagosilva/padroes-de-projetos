type User = {
    id: number;
    name: string;
}

export class MyDatabaseClassic {
    private static instance: MyDatabaseClassic | null = null;
    private users: User[] = [];

    private constructor() { }

    public static getInstace() {
        if (MyDatabaseClassic.instance === null)
            MyDatabaseClassic.instance = new MyDatabaseClassic();

        return MyDatabaseClassic.instance;
    }

    addUser(user: User) {
        this.users.push(user);
    }

    removeUser(id: number) {
        const idx = this.users.findIndex((user) => id === user.id);
        this.users.splice(idx, 1);
    }

    show() {
        this.users.forEach(user => console.log(user));
    }
}

