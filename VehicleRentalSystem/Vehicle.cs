
using System;

class Vehicle
{
    private int vehicleId;
    private string vehicleName;
    private string registrationNumber;
    private decimal rentalPricePerDay;
    protected bool isAvailable;

    public static string companyName;
    public static int totalVehicles;
    public static int totalBookings;
    public static decimal totalRevenue;

    public const decimal GST_RATE = 18;
    public const int MAX_RENTAL_DAYS = 30;

    public readonly DateTime registrationDate;

    public int VehicleId
    {
        get { return vehicleId; }
    }

    public string VehicleName
    {
        get { return vehicleName; }
        set { vehicleName = value; }
    }

    public string VehicleColor { get; set; }

    public string RegistrationNumber
    {
        get { return registrationNumber; }
        init { registrationNumber = value; }
    }

    public decimal RentalPricePerDay
    {
        get { return rentalPricePerDay; }
        set
        {
            if (value > 0)
                rentalPricePerDay = value;
            else
                Console.WriteLine("Rental price must be greater than zero.");
        }
    }

    public bool IsAvailable
    {
        get { return isAvailable; }
    }

    public string CustomerPin
    {
        set
        {
            if (value != null && value.Length == 4 && int.TryParse(value, out _))
                Console.WriteLine("Customer PIN accepted.");
            else
                Console.WriteLine("Invalid PIN. Enter exactly four digits.");
        }
    }

    public decimal RentalDays { get; set; }

    public decimal TotalRentalAmount => rentalPricePerDay * RentalDays;

    public decimal GSTAmount => TotalRentalAmount * GST_RATE / 100;

    static Vehicle()
    {
        companyName = "ABC Vehicle Rentals";
        totalVehicles = 0;
        totalBookings = 0;
        totalRevenue = 0;

        Console.WriteLine("Vehicle class initialized.");
    }

    public Vehicle() : this(0, "Unknown", 100)
    {
        Console.WriteLine("Default constructor executed.");
    }

    public Vehicle(int vehicleId, string vehicleName)
        : this(vehicleId, vehicleName, 1000)
    {
        Console.WriteLine("Two parameter constructor executed.");
    }

    public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
    {
        this.vehicleId = vehicleId;
        this.vehicleName = vehicleName;
        this.rentalPricePerDay = rentalPricePerDay;
        this.isAvailable = true;
        this.registrationDate = DateTime.Now;
        totalVehicles++;

        Console.WriteLine("Parameterized constructor executed.");
    }

    public Vehicle(Vehicle vehicle)
        : this(totalVehicles + 100, vehicle.vehicleName, vehicle.rentalPricePerDay)
    {
        VehicleColor = vehicle.VehicleColor;
    }

    public static decimal CalculateGST(decimal amount)
    {
        return amount * GST_RATE / 100;
    }

    public static bool ValidateRentalDays(int days)
    {
        return days > 0 && days <= MAX_RENTAL_DAYS;
    }

    public static void DisplayCompanyDetails()
    {
        Console.WriteLine("Company: " + companyName);
    }

    public static void DisplayStatistics()
    {
        Console.WriteLine("Total Vehicles: " + totalVehicles);
        Console.WriteLine("Total Bookings: " + totalBookings);
        Console.WriteLine("Total Revenue: Rs. " + totalRevenue);
    }

    public virtual void DisplayVehicleDetails()
    {
        Console.WriteLine("Vehicle ID: " + vehicleId);
        Console.WriteLine("Vehicle Name: " + vehicleName);
        Console.WriteLine("Registration Number: " + registrationNumber);
        Console.WriteLine("Rental Price: Rs. " + rentalPricePerDay);
        Console.WriteLine("Availability: " + (isAvailable ? "Available" : "Rented"));
    }

    public void RentVehicle()
    {
        isAvailable = false;
    }

    public void ReturnVehicle()
    {
        isAvailable = true;
    }

    public decimal CalculateRental(int days)
    {
        return rentalPricePerDay * days;
    }

    public void UpdateRentalPrice(decimal price)
    {
        RentalPricePerDay = price;
    }

    public virtual decimal CalculateRental()
    {
        return rentalPricePerDay * RentalDays;
    }

    public virtual void DisplayVehicleDetails(bool showDetails)
    {
        if (showDetails)
            DisplayVehicleDetails();
    }
}
