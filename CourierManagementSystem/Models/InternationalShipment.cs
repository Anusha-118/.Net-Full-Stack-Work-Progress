using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class InternationalShipment : Shipment, ITrackable, IInsurable, IDeliverable
    {
        public string DestinationCountry { get; set; }
        public decimal CustomsCharge { get; set; }
        public decimal InternationalShippingCharge { get; set; }

        public InternationalShipment(int shipmentId, string senderName, string receiverName,
            string source, string destination, decimal weight, string destinationCountry,
            decimal customsCharge, decimal internationalShippingCharge)
            : base(shipmentId, senderName, receiverName, source, destination, weight)
        {
            DestinationCountry = destinationCountry;
            CustomsCharge = customsCharge;
            InternationalShippingCharge = internationalShippingCharge;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return (Weight * 500m) + CustomsCharge + InternationalShippingCharge;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();
            Console.WriteLine($"Destination Country: {DestinationCountry}");
            Console.WriteLine($"Customs Charge: Rs.{CustomsCharge}");
            Console.WriteLine($"International Shipping Charge: Rs.{InternationalShippingCharge}");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking international shipment: {ShipmentId}");
        }

        public string GetCurrentLocation()
        {
            return Destination;
        }

        public decimal CalculateInsurance()
        {
            return Weight * 100m;
        }

        public void DisplayInsuranceDetails()
        {
            Console.WriteLine($"Insurance Amount: Rs.{CalculateInsurance():F2}");
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
        }

        public void UpdateDeliveryStatus()
        {
            Console.WriteLine($"Current Status: {DeliveryStatus}");
        }
    }
}