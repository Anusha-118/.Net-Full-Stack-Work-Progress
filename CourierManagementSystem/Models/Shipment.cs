namespace CourierManagement.Models
{
    public class Shipment
    {
        public int ShipmentId { get; set; }
        public string SenderName { get; set; }
        public string ReceiverName { get; set; }
        public string Source { get; set; }
        public string Destination { get; set; }
        public decimal Weight { get; set; }
        public DateTime BookingDate { get; set; }
        public string DeliveryStatus { get; set; }

        public Shipment(int shipmentId, string senderName, string receiverName,
            string source, string destination, decimal weight)
        {
            ShipmentId = shipmentId;
            SenderName = senderName;
            ReceiverName = receiverName;
            Source = source;
            Destination = destination;
            Weight = weight;
            BookingDate = DateTime.Now;
            DeliveryStatus = "Booked";
        }

        public virtual decimal CalculateDeliveryCharge()
        {
            return Weight * 50m;
        }

        public virtual void DisplayShipmentDetails()
        {
            Console.WriteLine($"Shipment ID: {ShipmentId}");
            Console.WriteLine($"Sender: {SenderName}");
            Console.WriteLine($"Receiver: {ReceiverName}");
            Console.WriteLine($"Source: {Source}");
            Console.WriteLine($"Destination: {Destination}");
            Console.WriteLine($"Weight: {Weight} kg");
            Console.WriteLine($"Booking Date: {BookingDate}");
            Console.WriteLine($"Status: {DeliveryStatus}");
            Console.WriteLine($"Delivery Charge: Rs.{CalculateDeliveryCharge():F2}");
        }

        public void UpdateDeliveryStatus(string status)
        {
            DeliveryStatus = status;
        }
    }
}