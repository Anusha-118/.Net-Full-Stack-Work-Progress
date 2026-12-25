
using System;
using System.Collections.Generic;

class RentalService
{
    private List<Vehicle> vehicles = new List<Vehicle>();
    private List<Customer> customers = new List<Customer>();
    private List<Rental> rentals = new List<Rental>();

    private int nextBookingId = 1001;

    public RentalService()
    {
        vehicles.Add(new Car(101, "Hyundai Creta", 1500, "AP39AB1234", "White", 5, "Petrol", true));
        vehicles.Add(new Car(102, "Tata Nexon", 1800, "AP39CD5678", "Black", 5, "Diesel", true));

        vehicles.Add(new Bike(201, "Royal Enfield", 500, "AP39EF1234", "Black", 350, true, 35));
        vehicles.Add(new Bike(202, "Honda Activa", 300, "AP39GH5678", "Blue", 110, true, 45));

        vehicles.Add(new Truck(301, "Tata Truck", 3000, "AP39IJ1234", "White", 10, 6, 15000));
        vehicles.Add(new Truck(302, "Ashok Leyland", 3500, "AP39KL5678", "Blue", 15, 10, 20000));

        customers.Add(new Customer("Ravi Kumar", "ravi@gmail.com", "9876543210", 25, "Hyderabad"));
        customers.Add(new Customer("Priya Sharma", "priya@gmail.com", "9876543211", 24, "Vijayawada"));
    }

    public void AddVehicle(Vehicle vehicle)
    {
        vehicles.Add(vehicle);
        Console.WriteLine("Vehicle added successfully.");
    }

    public void DisplayAllVehicles()
    {
        foreach (Vehicle vehicle in vehicles)
        {
            Console.WriteLine();
            vehicle.DisplayVehicleDetails();
        }
    }

    public void DisplayAvailableVehicles()
    {
        foreach (Vehicle vehicle in vehicles)
        {
            if (vehicle.IsAvailable)
            {
                Console.WriteLine();
                vehicle.DisplayVehicleDetails();
            }
        }
    }

    public void RegisterCustomer(
        string customerName,
        string email,
        string phoneNumber,
        int age,
        string city)
    {
        Customer customer = new Customer(
            customerName: customerName,
            email: email,
            phoneNumber: phoneNumber,
            age: age,
            city: city);

        customers.Add(customer);

        Console.WriteLine("Customer registered successfully.");
    }

    public Vehicle SearchVehicle(int vehicleId)
    {
        return vehicles.Find(v => v.VehicleId == vehicleId);
    }

    public Vehicle SearchVehicle(string vehicleName)
    {
        return vehicles.Find(v =>
            v.VehicleName.Equals(vehicleName, StringComparison.OrdinalIgnoreCase));
    }

    public Vehicle SearchVehicle(decimal maximumRentalPrice)
    {
        return vehicles.Find(v => v.RentalPricePerDay <= maximumRentalPrice);
    }

    public static decimal CalculateBill(decimal price)
    {
        return price + Vehicle.CalculateGST(price);
    }

    public static decimal CalculateBill(decimal price, int days)
    {
        decimal amount = price * days;
        return amount + Vehicle.CalculateGST(amount);
    }

    public static decimal CalculateBill(decimal price, int days, decimal discount)
    {
        decimal amount = price * days;
        decimal discountedAmount = amount - (amount * discount / 100);

        return discountedAmount + Vehicle.CalculateGST(discountedAmount);
    }

    public void DisplayBooking(int bookingId, string customerName)
    {
        Console.WriteLine("Booking ID: " + bookingId);
        Console.WriteLine("Customer Name: " + customerName);
    }

    public void DisplayBooking(string customerName, int bookingId)
    {
        Console.WriteLine("Customer Name: " + customerName);
        Console.WriteLine("Booking ID: " + bookingId);
    }

    public void CalculateRentalBill(
        decimal price,
        int days,
        out decimal baseAmount,
        out decimal gstAmount,
        out decimal finalAmount)
    {
        baseAmount = price * days;
        gstAmount = Vehicle.CalculateGST(baseAmount);
        finalAmount = baseAmount + gstAmount;
    }

    public void DisplayRentalPrice(in decimal price)
    {
        Console.WriteLine("Rental Price Per Day: Rs. " + price);
    }

    public decimal CalculateTotalAdditionalCharges(params decimal[] charges)
    {
        decimal total = 0;

        foreach (decimal charge in charges)
        {
            total += charge;
        }

        return total;
    }

    public Rental BookVehicle(
        int vehicleId,
        string customerName,
        int rentalDays = 1,
        bool insuranceRequired = false,
        decimal discountPercentage = 0)
    {
        Vehicle vehicle = SearchVehicle(vehicleId);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return null;
        }

        if (!vehicle.IsAvailable)
        {
            Console.WriteLine("Vehicle is not available.");
            return null;
        }

        if (!Vehicle.ValidateRentalDays(rentalDays))
        {
            Console.WriteLine("Invalid rental duration. Maximum 30 days allowed.");
            return null;
        }

        Customer customer = customers.Find(c =>
            c.CustomerName.Equals(customerName, StringComparison.OrdinalIgnoreCase));

        if (customer == null)
        {
            Console.WriteLine("Customer not found. Please register first.");
            return null;
        }

        vehicle.RentalDays = rentalDays;

        decimal additionalCharges = insuranceRequired ? 500 : 0;

        Rental rental = new Rental(
            nextBookingId++,
            vehicle,
            customer,
            rentalDays);

        rental.CalculateRentalBill(discountPercentage, additionalCharges);

        vehicle.RentVehicle();

        rentals.Add(rental);

        Vehicle.totalBookings++;
        Vehicle.totalRevenue += rental.FinalRentalAmount;

        rental.DisplayInvoice();

        Console.WriteLine("Vehicle Booked Successfully!");

        return rental;
    }

    public void ReturnVehicle(int bookingId)
    {
        Rental rental = rentals.Find(r => r.BookingId == bookingId);

        if (rental == null)
        {
            Console.WriteLine("Booking not found.");
            return;
        }

        if (rental.IsReturned)
        {
            Console.WriteLine("Vehicle has already been returned.");
            return;
        }

        rental.RentedVehicle.ReturnVehicle();
        rental.IsReturned = true;

        Console.WriteLine("Vehicle returned successfully.");
    }

    public void DisplayBookingHistory()
    {
        if (rentals.Count == 0)
        {
            Console.WriteLine("No booking history available.");
            return;
        }

        foreach (Rental rental in rentals)
        {
            Console.WriteLine("--------------------------------");
            Console.WriteLine("Booking ID: " + rental.BookingId);
            Console.WriteLine("Customer: " + rental.RentedCustomer.CustomerName);
            Console.WriteLine("Vehicle: " + rental.RentedVehicle.VehicleName);
            Console.WriteLine("Rental Days: " + rental.RentalDays);
            Console.WriteLine("Amount: Rs. " + rental.FinalRentalAmount);
            Console.WriteLine("Status: " + (rental.IsReturned ? "Returned" : "Rented"));
        }
    }
}
