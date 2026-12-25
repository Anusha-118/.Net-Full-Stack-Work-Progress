
using System;

class Program
{
    static RentalService rentalService = new RentalService();
    static RentalConfiguration configuration = RentalConfiguration.CreateConfiguration();

    static void Main(string[] args)
    {
        Console.WriteLine("========================================");
        Console.WriteLine("     VEHICLE RENTAL MANAGEMENT SYSTEM");
        Console.WriteLine("========================================");

        Vehicle.DisplayCompanyDetails();

        DemonstrateMethodParameters();
        DemonstrateTypeCasting();
        DemonstratePolymorphism();

        int choice;

        do
        {
            DisplayMenu();

            choice = ReadInt("Enter your choice: ");

            switch (choice)
            {
                case 1:
                    AddVehicle();
                    break;

                case 2:
                    rentalService.DisplayAllVehicles();
                    break;

                case 3:
                    rentalService.DisplayAvailableVehicles();
                    break;

                case 4:
                    RegisterCustomer();
                    break;

                case 5:
                    SearchVehicle();
                    break;

                case 6:
                    BookVehicle();
                    break;

                case 7:
                    ReturnVehicle();
                    break;

                case 8:
                    CalculateRentalBill();
                    break;

                case 9:
                    rentalService.DisplayBookingHistory();
                    break;

                case 10:
                    Vehicle.DisplayStatistics();
                    configuration.DisplayConfiguration();
                    break;

                case 11:
                    Console.WriteLine("Thank you for using Vehicle Rental System.");
                    break;

                default:
                    Console.WriteLine("Invalid choice. Please try again.");
                    break;
            }

            if (choice != 11)
            {
                Console.WriteLine("\nPress any key to continue...");
                Console.ReadKey();
            }

        } while (choice != 11);
    }

    static void DisplayMenu()
    {
        Console.Clear();

        Console.WriteLine("========================================");
        Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
        Console.WriteLine("========================================");
        Console.WriteLine("1. Add Vehicle");
        Console.WriteLine("2. Display All Vehicles");
        Console.WriteLine("3. Display Available Vehicles");
        Console.WriteLine("4. Register Customer");
        Console.WriteLine("5. Search Vehicle");
        Console.WriteLine("6. Book Vehicle");
        Console.WriteLine("7. Return Vehicle");
        Console.WriteLine("8. Calculate Rental Bill");
        Console.WriteLine("9. Display Booking History");
        Console.WriteLine("10. Display Company Statistics");
        Console.WriteLine("11. Exit");
        Console.WriteLine("========================================");
    }

    static int ReadInt(string message)
    {
        int value;

        while (true)
        {
            Console.Write(message);

            if (int.TryParse(Console.ReadLine(), out value))
                return value;

            Console.WriteLine("Please enter a valid number.");
        }
    }

    static decimal ReadDecimal(string message)
    {
        decimal value;

        while (true)
        {
            Console.Write(message);

            if (decimal.TryParse(Console.ReadLine(), out value))
                return value;

            Console.WriteLine("Please enter a valid amount.");
        }
    }

    static string ReadString(string message)
    {
        string value;

        do
        {
            Console.Write(message);
            value = Console.ReadLine() ?? "";
        }
        while (string.IsNullOrWhiteSpace(value));

        return value;
    }

    static bool ReadBool(string message)
    {
        while (true)
        {
            Console.Write(message);

            string value = Console.ReadLine()?.ToLower() ?? "";

            if (value == "yes" || value == "y")
                return true;

            if (value == "no" || value == "n")
                return false;

            Console.WriteLine("Enter yes or no.");
        }
    }

    static void AddVehicle()
    {
        Console.WriteLine("\n1. Car");
        Console.WriteLine("2. Bike");
        Console.WriteLine("3. Truck");

        int type = ReadInt("Select vehicle type: ");

        int id = ReadInt("Enter Vehicle ID: ");
        string name = ReadString("Enter Vehicle Name: ");
        decimal price = ReadDecimal("Enter Rental Price Per Day: ");

        if (price <= 0)
        {
            Console.WriteLine("Rental price must be greater than zero.");
            return;
        }

        string registration = ReadString("Enter Registration Number: ");
        string color = ReadString("Enter Vehicle Color: ");

        Vehicle vehicle = null;

        switch (type)
        {
            case 1:
                int seats = ReadInt("Enter Number of Seats: ");
                string fuel = ReadString("Enter Fuel Type: ");
                bool ac = ReadBool("Is AC Available? (yes/no): ");

                vehicle = new Car(
                    id, name, price, registration, color,
                    seats, fuel, ac);
                break;

            case 2:
                int engine = ReadInt("Enter Engine Capacity: ");
                bool helmet = ReadBool("Is Helmet Available? (yes/no): ");
                decimal mileage = ReadDecimal("Enter Mileage: ");

                vehicle = new Bike(
                    id, name, price, registration, color,
                    engine, helmet, mileage);
                break;

            case 3:
                decimal capacity = ReadDecimal("Enter Loading Capacity: ");
                int wheels = ReadInt("Enter Number of Wheels: ");
                decimal maximumLoad = ReadDecimal("Enter Maximum Load: ");

                vehicle = new Truck(
                    id, name, price, registration, color,
                    capacity, wheels, maximumLoad);
                break;

            default:
                Console.WriteLine("Invalid vehicle type.");
                return;
        }

        if (rentalService.SearchVehicle(id) != null)
        {
            Console.WriteLine("Vehicle ID already exists.");
            return;
        }

        rentalService.AddVehicle(vehicle);
    }

    static void RegisterCustomer()
    {
        string name = ReadString("Enter Customer Name: ");
        string email = ReadString("Enter Email: ");
        string phone = ReadString("Enter Phone Number: ");
        int age = ReadInt("Enter Age: ");
        string city = ReadString("Enter City: ");

        rentalService.RegisterCustomer(
            city: city,
            age: age,
            customerName: name,
            phoneNumber: phone,
            email: email);
    }

    static void SearchVehicle()
    {
        Console.WriteLine("\n1. Search By Vehicle ID");
        Console.WriteLine("2. Search By Vehicle Name");
        Console.WriteLine("3. Search By Maximum Rental Price");

        int choice = ReadInt("Enter your choice: ");

        Vehicle vehicle = null;

        switch (choice)
        {
            case 1:
                int id = ReadInt("Enter Vehicle ID: ");
                vehicle = rentalService.SearchVehicle(id);
                break;

            case 2:
                string name = ReadString("Enter Vehicle Name: ");
                vehicle = rentalService.SearchVehicle(name);
                break;

            case 3:
                decimal price = ReadDecimal("Enter Maximum Rental Price: ");
                vehicle = rentalService.SearchVehicle(price);
                break;

            default:
                Console.WriteLine("Invalid choice.");
                return;
        }

        if (vehicle != null)
            vehicle.DisplayVehicleDetails();
        else
            Console.WriteLine("Vehicle not found.");
    }

    static void BookVehicle()
    {
        int id = ReadInt("Enter Vehicle ID: ");
        string customer = ReadString("Enter Customer Name: ");

        int days = ReadInt("Enter Rental Days: ");

        bool insurance = ReadBool("Insurance Required? (yes/no): ");

        decimal discount = ReadDecimal("Enter Discount Percentage: ");

        if (discount < 0 || discount > 100)
        {
            Console.WriteLine("Invalid discount percentage.");
            return;
        }

        rentalService.BookVehicle(
            vehicleId: id,
            customerName: customer,
            rentalDays: days,
            insuranceRequired: insurance,
            discountPercentage: discount);
    }

    static void ReturnVehicle()
    {
        int bookingId = ReadInt("Enter Booking ID: ");

        rentalService.ReturnVehicle(bookingId);
    }

    static void CalculateRentalBill()
    {
        decimal price = ReadDecimal("Enter Rental Price Per Day: ");
        int days = ReadInt("Enter Rental Days: ");

        if (price <= 0 || !Vehicle.ValidateRentalDays(days))
        {
            Console.WriteLine("Invalid rental details.");
            return;
        }

        rentalService.CalculateRentalBill(
            price,
            days,
            out decimal baseAmount,
            out decimal gstAmount,
            out decimal finalAmount);

        Console.WriteLine("\nBase Rental Amount: Rs. " + baseAmount);
        Console.WriteLine("GST Amount: Rs. " + gstAmount);
        Console.WriteLine("Final Rental Amount: Rs. " + finalAmount);
    }

    static void DemonstrateMethodParameters()
    {
        decimal price = 1000;

        rentalService.DisplayRentalPrice(in price);

        rentalService.CalculateRentalBill(
            1000,
            5,
            out decimal baseAmount,
            out decimal gstAmount,
            out decimal finalAmount);

        Console.WriteLine("\nMethod Parameter Demonstration");
        Console.WriteLine("Base Amount: Rs. " + baseAmount);
        Console.WriteLine("GST Amount: Rs. " + gstAmount);
        Console.WriteLine("Final Amount: Rs. " + finalAmount);

        Console.WriteLine("Additional Charges: " +
            rentalService.CalculateTotalAdditionalCharges());

        Console.WriteLine("Additional Charges: " +
            rentalService.CalculateTotalAdditionalCharges(100, 500));

        Console.WriteLine("Additional Charges: " +
            rentalService.CalculateTotalAdditionalCharges(100, 500, 200));

        Console.WriteLine("Additional Charges: " +
            rentalService.CalculateTotalAdditionalCharges(100, 200, 300, 400, 500));

        RentalService.CalculateBill(1000);
        RentalService.CalculateBill(1000, 5);
        RentalService.CalculateBill(1000, 5, 10);

        rentalService.DisplayBooking(1001, "Ravi Kumar");
        rentalService.DisplayBooking("Priya Sharma", 1002);
    }

    static void DemonstrateTypeCasting()
    {
        Console.WriteLine("\nTYPE CASTING DEMONSTRATION");

        byte byteValue = 10;
        int intValue = byteValue;

        int number = 100;
        long longValue = number;
        double doubleValue = number;

        char character = 'A';
        int characterValue = character;

        Console.WriteLine("Byte to Int: " + intValue);
        Console.WriteLine("Int to Long: " + longValue);
        Console.WriteLine("Int to Double: " + doubleValue);
        Console.WriteLine("Char to Int: " + characterValue);

        double originalDouble = 25.75;
        int convertedInt = (int)originalDouble;

        decimal originalDecimal = 150.90m;
        int convertedDecimal = (int)originalDecimal;

        long originalLong = 50000;
        int convertedLong = (int)originalLong;

        int asciiValue = 65;
        char convertedChar = (char)asciiValue;

        Console.WriteLine("Double to Int: " + convertedInt);
        Console.WriteLine("Decimal to Int: " + convertedDecimal);
        Console.WriteLine("Long to Int: " + convertedLong);
        Console.WriteLine("Int to Char: " + convertedChar);
    }

    static void DemonstratePolymorphism()
    {
        Console.WriteLine("\nUPCASTING AND DOWNCASTING");

        Vehicle car = new Car(
            901, "Demo Car", 1500,
            "DEMO001", "White", 5, "Petrol", true);

        Vehicle bike = new Bike(
            902, "Demo Bike", 500,
            "DEMO002", "Black", 350, true, 35);

        Vehicle truck = new Truck(
            903, "Demo Truck", 3000,
            "DEMO003", "Blue", 10, 6, 15000);

        Vehicle[] vehicles = { car, bike, truck };

        foreach (Vehicle vehicle in vehicles)
        {
            vehicle.RentalDays = 2;

            Console.WriteLine("\nRental Amount: Rs. " +
                vehicle.CalculateRental());

            vehicle.DisplayVehicleDetails();

            if (vehicle is Car selectedCar)
            {
                Console.WriteLine("Car Seats: " + selectedCar.NumberOfSeats);
            }
            else if (vehicle is Bike selectedBike)
            {
                Console.WriteLine("Bike Mileage: " + selectedBike.Mileage);
            }
            else if (vehicle is Truck selectedTruck)
            {
                Console.WriteLine("Truck Load: " + selectedTruck.MaximumLoad);
            }
        }
    }
}
