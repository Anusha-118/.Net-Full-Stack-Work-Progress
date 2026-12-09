class Amazon {
    order(): void {
        console.log("User Order something");
    }
}

class Cloths extends Amazon {
    order(): void {
        console.log("User Ordering Cloths");
    }
}

class GroceryItems extends Amazon {
    order(): void {
        console.log("User buy GroceryItems");
    }
}

class FootWear extends Amazon {
    order(): void {
        console.log("User buy footWare");
    }
}

class User {
    static buy(a1: Amazon) {
        a1.order()
      
    }
}

User.buy(new Cloths());
User.buy(new FootWear());
User.buy(new GroceryItems());

