
using System;

class Truck : Vehicle
{
    public decimal LoadingCapacity { get; set; }
    public int NumberOfWheels { get; set; }
    public decimal MaximumLoad { get; set; }

    public Truck(int vehicleId, string vehicleName, decimal rentalPricePerDay,
        string registrationNumber, string vehicleColor,
        decimal loadingCapacity, int numberOfWheels, decimal maximumLoad)
        : base(vehicleId, vehicleName, rentalPricePerDay)
    {
        RegistrationNumber = registrationNumber;
        VehicleColor = vehicleColor;
        LoadingCapacity = loadingCapacity;
        NumberOfWheels = numberOfWheels;
        MaximumLoad = maximumLoad;
    }

    public override decimal CalculateRental()
    {
        return base.CalculateRental() + 1000;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();

        Console.WriteLine("Vehicle Type: Truck");
        Console.WriteLine("Loading Capacity: " + LoadingCapacity);
        Console.WriteLine("Number of Wheels: " + NumberOfWheels);
        Console.WriteLine("Maximum Load: " + MaximumLoad);
        Console.WriteLine("Vehicle Color: " + VehicleColor);
    }
}
