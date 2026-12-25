
class RentalConfiguration
{
    public decimal InsuranceCharge { get; private set; }
    public decimal HelmetCharge { get; private set; }
    public decimal LoadingCharge { get; private set; }
    public decimal DiscountPercentage { get; private set; }

    private RentalConfiguration()
    {
        InsuranceCharge = 500;
        HelmetCharge = 100;
        LoadingCharge = 1000;
        DiscountPercentage = 10;
    }

    public static RentalConfiguration CreateConfiguration()
    {
        return new RentalConfiguration();
    }

    public void DisplayConfiguration()
    {
        System.Console.WriteLine("Insurance Charge: Rs. " + InsuranceCharge);
        System.Console.WriteLine("Helmet Charge: Rs. " + HelmetCharge);
        System.Console.WriteLine("Loading Charge: Rs. " + LoadingCharge);
        System.Console.WriteLine("Discount Percentage: " + DiscountPercentage + "%");
    }
}
