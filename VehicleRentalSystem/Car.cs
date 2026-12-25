
using System;

class Car : Vehicle
{
    public int NumberOfSeats { get; set; }
    public string FuelType { get; set; }
    public bool IsACAvailable { get; set; }

    public Car(int vehicleId, string vehicleName, decimal rentalPricePerDay,
        string registrationNumber, string vehicleColor,
        int numberOfSeats, string fuelType, bool isACAvailable)
        : base(vehicleId, vehicleName, rentalPricePerDay)
    {
        RegistrationNumber = registrationNumber;
        VehicleColor = vehicleColor;
        NumberOfSeats = numberOfSeats;
        FuelType = fuelType;
        IsACAvailable = isACAvailable;
    }

    public override decimal CalculateRental()
    {
        return base.CalculateRental() + 500;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();

        Console.WriteLine("Vehicle Type: Car");
        Console.WriteLine("Number of Seats: " + NumberOfSeats);
        Console.WriteLine("Fuel Type: " + FuelType);
        Console.WriteLine("AC Available: " + (IsACAvailable ? "Yes" : "No"));
        Console.WriteLine("Vehicle Color: " + VehicleColor);
    }
}
