
using System;

class Rental
{
    public int BookingId { get; set; }
    public Vehicle RentedVehicle { get; set; }
    public Customer RentedCustomer { get; set; }
    public int RentalDays { get; set; }
    public decimal BaseRentalAmount { get; set; }
    public decimal AdditionalCharges { get; set; }
    public decimal DiscountAmount { get; set; }
    public decimal GSTAmount { get; set; }
    public decimal FinalRentalAmount { get; set; }
    public bool IsReturned { get; set; }

    public Rental(int bookingId, Vehicle vehicle, Customer customer, int rentalDays)
    {
        BookingId = bookingId;
        RentedVehicle = vehicle;
        RentedCustomer = customer;
        RentalDays = rentalDays;
        IsReturned = false;
    }

    public void CalculateRentalBill()
    {
        BaseRentalAmount = RentedVehicle.CalculateRental();

        decimal subtotal = BaseRentalAmount + AdditionalCharges;

        DiscountAmount = 0;
        decimal taxableAmount = subtotal - DiscountAmount;

        GSTAmount = Vehicle.CalculateGST(taxableAmount);

        FinalRentalAmount = taxableAmount + GSTAmount;
    }

    public void CalculateRentalBill(
        decimal discountPercentage,
        decimal additionalCharges)
    {
        AdditionalCharges = additionalCharges;
        BaseRentalAmount = RentedVehicle.CalculateRental();

        decimal subtotal = BaseRentalAmount + AdditionalCharges;

        DiscountAmount = subtotal * discountPercentage / 100;

        decimal taxableAmount = subtotal - DiscountAmount;

        GSTAmount = Vehicle.CalculateGST(taxableAmount);

        FinalRentalAmount = taxableAmount + GSTAmount;
    }

    public void DisplayInvoice()
    {
        Console.WriteLine("\n========================================");
        Console.WriteLine("             RENTAL INVOICE");
        Console.WriteLine("========================================");
        Console.WriteLine("Booking ID          : " + BookingId);
        Console.WriteLine("Customer Name       : " + RentedCustomer.CustomerName);
        Console.WriteLine("Vehicle Name        : " + RentedVehicle.VehicleName);
        Console.WriteLine("Rental Days         : " + RentalDays);
        Console.WriteLine("Base Rental Amount  : Rs. " + BaseRentalAmount);
        Console.WriteLine("Additional Charges  : Rs. " + AdditionalCharges);
        Console.WriteLine("Discount Amount     : Rs. " + DiscountAmount);
        Console.WriteLine("GST Amount          : Rs. " + GSTAmount);
        Console.WriteLine("----------------------------------------");
        Console.WriteLine("Final Rental Amount : Rs. " + FinalRentalAmount);
        Console.WriteLine("----------------------------------------");
    }
}
