using CourierManagement.Models;

namespace CourierManagement.Services
{
    public class DeliveryService
    {
        public void DeliverShipment(Shipment shipment)
        {
            if (shipment.DeliveryStatus == "Cancelled")
            {
                Console.WriteLine("Cancelled shipment cannot be delivered.");
                return;
            }

            shipment.UpdateDeliveryStatus("Delivered");
            Console.WriteLine($"Shipment {shipment.ShipmentId} delivered successfully.");
        }

        public void DisplayDeliveryInformation(Shipment shipment)
        {
            Console.WriteLine($"Shipment ID: {shipment.ShipmentId}");
            Console.WriteLine($"Receiver: {shipment.ReceiverName}");
            Console.WriteLine($"Destination: {shipment.Destination}");
            Console.WriteLine($"Delivery Status: {shipment.DeliveryStatus}");
        }
    }
}