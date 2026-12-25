using CourierManagement.Models;
using CourierManagement.Exceptions;

namespace CourierManagement.Services
{
    public class ShipmentService
    {
        private Shipment[] shipments = new Shipment[100];
        private Customer[] customers = new Customer[100];
        private TrackingDetails[] trackingDetails = new TrackingDetails[100];

        private int shipmentCount = 0;
        private int customerCount = 0;
        private int trackingCount = 0;

        public void RegisterCustomer(Customer customer)
        {
            if (customerCount >= customers.Length)
            {
                throw new InvalidOperationException("Customer limit reached.");
            }

            customers[customerCount++] = customer;
            Console.WriteLine("Customer registered successfully.");
        }

        public void AddShipment(Shipment shipment)
        {
            if (shipment.Weight <= 0 || shipment.Weight > 50)
            {
                throw new InvalidWeightException("Weight must be between 1 and 50 kg.");
            }

            if (string.IsNullOrWhiteSpace(shipment.Destination) ||
                shipment.Source.Equals(shipment.Destination, StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidDestinationException("Please enter a valid destination.");
            }

            if (shipmentCount >= shipments.Length)
            {
                throw new InvalidOperationException("Shipment storage limit reached.");
            }

            int todayBookings = 0;

            for (int i = 0; i < shipmentCount; i++)
            {
                if (shipments[i].BookingDate.Date == DateTime.Today)
                {
                    todayBookings++;
                }
            }

            if (todayBookings >= 20)
            {
                throw new DeliveryLimitExceededException("Daily booking limit of 20 shipments exceeded.");
            }

            shipments[shipmentCount++] = shipment;

            trackingDetails[trackingCount++] = new TrackingDetails(
                shipment.ShipmentId,
                shipment.Source,
                shipment.DeliveryStatus,
                DateTime.Now
            );

            Console.WriteLine("Shipment booked successfully.");
        }

        public Shipment[] GetAllShipments()
        {
            Shipment[] result = new Shipment[shipmentCount];
            Array.Copy(shipments, result, shipmentCount);
            return result;
        }

        public Shipment FindShipment(int shipmentId)
        {
            for (int i = 0; i < shipmentCount; i++)
            {
                if (shipments[i].ShipmentId == shipmentId)
                {
                    return shipments[i];
                }
            }

            throw new ShipmentNotFoundException("Shipment not found.");
        }

        public decimal CalculateCharge(double weight)
        {
            return (decimal)weight * 50m;
        }

        public decimal CalculateCharge(double weight, double distance)
        {
            return (decimal)weight * 50m + (decimal)distance * 2m;
        }

        public decimal CalculateCharge(double weight, double distance, decimal insuranceCharge)
        {
            return (decimal)weight * 50m + (decimal)distance * 2m + insuranceCharge;
        }

        public (decimal Subtotal, decimal GSTAmount, decimal FinalAmount)
            CalculateShipmentBill(decimal deliveryCharge, decimal insuranceCharge)
        {
            decimal subtotal = deliveryCharge + insuranceCharge;
            decimal gstAmount = subtotal * 0.18m;
            decimal finalAmount = subtotal + gstAmount;

            return (subtotal, gstAmount, finalAmount);
        }

        public (int TotalShipments, int DeliveredShipments,
            int PendingShipments, int CancelledShipments) GetShipmentStatistics()
        {
            int delivered = 0;
            int pending = 0;
            int cancelled = 0;

            for (int i = 0; i < shipmentCount; i++)
            {
                switch (shipments[i].DeliveryStatus)
                {
                    case "Delivered":
                        delivered++;
                        break;

                    case "Cancelled":
                        cancelled++;
                        break;

                    default:
                        pending++;
                        break;
                }
            }

            return (shipmentCount, delivered, pending, cancelled);
        }

        public void UpdateShipmentStatus(int shipmentId, string status)
        {
            Shipment shipment = FindShipment(shipmentId);
            shipment.UpdateDeliveryStatus(status);

            for (int i = 0; i < trackingCount; i++)
            {
                if (trackingDetails[i].TrackingId == shipmentId)
                {
                    trackingDetails[i] = trackingDetails[i] with
                    {
                        CurrentLocation = shipment.Destination,
                        DeliveryStatus = status,
                        UpdatedDate = DateTime.Now
                    };
                }
            }

            Console.WriteLine("Shipment status updated successfully.");
        }

        public TrackingDetails GetTrackingDetails(int shipmentId)
        {
            for (int i = 0; i < trackingCount; i++)
            {
                if (trackingDetails[i].TrackingId == shipmentId)
                {
                    return trackingDetails[i];
                }
            }

            throw new ShipmentNotFoundException("Tracking details not found.");
        }

        public void CancelShipment(int shipmentId)
        {
            Shipment shipment = FindShipment(shipmentId);
            shipment.UpdateDeliveryStatus("Cancelled");
            Console.WriteLine("Shipment cancelled successfully.");
        }
    }
}