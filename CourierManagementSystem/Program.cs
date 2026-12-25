using CourierManagement.Models;
using CourierManagement.Interfaces;
using CourierManagement.Services;
using CourierManagement.Exceptions;
using CourierManagement.Utilities;

class Program
{
    static ShipmentService shipmentService = new ShipmentService();
    static DeliveryService deliveryService = new DeliveryService();

    static int nextShipmentId = 1001;
    static int nextCustomerId = 1;

    static void Main()
    {
        bool running = true;

        while (running)
        {
            Console.WriteLine("\n===== COURIER AND LOGISTICS MANAGEMENT SYSTEM =====");
            Console.WriteLine("1. Register Customer");
            Console.WriteLine("2. Book Domestic Shipment");
            Console.WriteLine("3. Book International Shipment");
            Console.WriteLine("4. Book Express Shipment");
            Console.WriteLine("5. Display All Shipments");
            Console.WriteLine("6. Track Shipment");
            Console.WriteLine("7. Calculate Delivery Charges");
            Console.WriteLine("8. Calculate Package Dimensions");
            Console.WriteLine("9. Update Delivery Status");
            Console.WriteLine("10. Cancel Shipment");
            Console.WriteLine("11. Display Shipment Statistics");
            Console.WriteLine("12. Exit");

            int choice = InputHelper.ReadInt("Enter your choice: ");

            try
            {
                switch (choice)
                {
                    case 1:
                        RegisterCustomer();
                        break;

                    case 2:
                        BookDomesticShipment();
                        break;

                    case 3:
                        BookInternationalShipment();
                        break;

                    case 4:
                        BookExpressShipment();
                        break;

                    case 5:
                        DisplayAllShipments();
                        break;

                    case 6:
                        TrackShipment();
                        break;

                    case 7:
                        CalculateDeliveryCharges();
                        break;

                    case 8:
                        CalculatePackageDimensions();
                        break;

                    case 9:
                        UpdateDeliveryStatus();
                        break;

                    case 10:
                        CancelShipment();
                        break;

                    case 11:
                        DisplayShipmentStatistics();
                        break;

                    case 12:
                        running = false;
                        Console.WriteLine("Thank you for using Courier Management System.");
                        break;

                    default:
                        Console.WriteLine("Invalid choice. Please try again.");
                        break;
                }
            }
            catch (InvalidWeightException ex)
            {
                Console.WriteLine(ex.Message);
            }
            catch (InvalidDestinationException ex)
            {
                Console.WriteLine(ex.Message);
            }
            catch (ShipmentNotFoundException ex)
            {
                Console.WriteLine(ex.Message);
            }
            catch (DeliveryLimitExceededException ex)
            {
                Console.WriteLine(ex.Message);
            }
            catch (FormatException)
            {
                Console.WriteLine("Please enter the correct format.");
            }
            catch (OverflowException)
            {
                Console.WriteLine("Entered number is too large.");
            }
            catch (Exception ex) when (ex is ArgumentException)
            {
                Console.WriteLine($"Invalid argument: {ex.Message}");
            }
            finally
            {
                Console.WriteLine("\nOperation completed.");
            }
        }
    }

    static void RegisterCustomer()
    {
        string name = InputHelper.ReadString("Enter customer name: ");
        string email = InputHelper.ReadString("Enter email: ");
        string phone = InputHelper.ReadString("Enter phone number: ");
        string address = InputHelper.ReadString("Enter address: ");

        Customer customer = new Customer(
            nextCustomerId++,
            name,
            email,
            phone,
            address
        );

        shipmentService.RegisterCustomer(customer);

        Customer updatedCustomer = customer with
        {
            Address = address + ", India"
        };

        Console.WriteLine("\nCustomer Details:");
        Console.WriteLine(customer);
        Console.WriteLine("\nUpdated Customer Details:");
        Console.WriteLine(updatedCustomer);
    }

    static void BookDomesticShipment()
    {
        string sender = InputHelper.ReadString("Enter sender name: ");
        string receiver = InputHelper.ReadString("Enter receiver name: ");
        string source = InputHelper.ReadString("Enter source: ");
        string destination = InputHelper.ReadString("Enter destination: ");
        decimal weight = InputHelper.ReadDecimal("Enter weight in kg: ");
        decimal distance = InputHelper.ReadDecimal("Enter distance in km: ");
        string state = InputHelper.ReadString("Enter state: ");

        DomesticShipment shipment = new DomesticShipment(
            nextShipmentId++,
            sender,
            receiver,
            source,
            destination,
            weight,
            distance,
            state
        );

        shipmentService.AddShipment(shipment);

        DisplayBill(shipment);
    }

    static void BookInternationalShipment()
    {
        string sender = InputHelper.ReadString("Enter sender name: ");
        string receiver = InputHelper.ReadString("Enter receiver name: ");
        string source = InputHelper.ReadString("Enter source: ");
        string destination = InputHelper.ReadString("Enter destination: ");
        decimal weight = InputHelper.ReadDecimal("Enter weight in kg: ");
        string country = InputHelper.ReadString("Enter destination country: ");
        decimal customs = InputHelper.ReadDecimal("Enter customs charge: ");
        decimal shipping = InputHelper.ReadDecimal("Enter international shipping charge: ");

        InternationalShipment shipment = new InternationalShipment(
            nextShipmentId++,
            sender,
            receiver,
            source,
            destination,
            weight,
            country,
            customs,
            shipping
        );

        shipmentService.AddShipment(shipment);

        DisplayBill(shipment);
        shipment.DisplayInsuranceDetails();
        shipment.TrackShipment();
    }

    static void BookExpressShipment()
    {
        string sender = InputHelper.ReadString("Enter sender name: ");
        string receiver = InputHelper.ReadString("Enter receiver name: ");
        string source = InputHelper.ReadString("Enter source: ");
        string destination = InputHelper.ReadString("Enter destination: ");
        decimal weight = InputHelper.ReadDecimal("Enter weight in kg: ");
        decimal distance = InputHelper.ReadDecimal("Enter distance in km: ");
        string state = InputHelper.ReadString("Enter state: ");
        string priority = InputHelper.ReadString("Enter priority level: ");
        int hours = InputHelper.ReadInt("Enter expected delivery hours: ");

        ExpressShipment shipment = new ExpressShipment(
            nextShipmentId++,
            sender,
            receiver,
            source,
            destination,
            weight,
            distance,
            state,
            priority,
            hours
        );

        shipmentService.AddShipment(shipment);

        DisplayBill(shipment);
        shipment.TrackShipment();
    }

    static void DisplayBill(Shipment shipment)
    {
        decimal deliveryCharge = shipment.CalculateDeliveryCharge();
        decimal insurance = shipment is InternationalShipment
            ? ((InternationalShipment)shipment).CalculateInsurance()
            : 0m;

        var bill = shipmentService.CalculateShipmentBill(
            deliveryCharge,
            insurance
        );

        Console.WriteLine("\n===== SHIPMENT BILL =====");
        shipment.DisplayShipmentDetails();
        Console.WriteLine($"Subtotal: Rs.{bill.Subtotal:F2}");
        Console.WriteLine($"GST (18%): Rs.{bill.GSTAmount:F2}");
        Console.WriteLine($"Final Amount: Rs.{bill.FinalAmount:F2}");
    }

    static void DisplayAllShipments()
    {
        Shipment[] shipments = shipmentService.GetAllShipments();

        if (shipments.Length == 0)
        {
            Console.WriteLine("No shipments available.");
            return;
        }

        foreach (Shipment shipment in shipments)
        {
            Console.WriteLine("\n----------------------------");
            shipment.DisplayShipmentDetails();
        }
    }

    static void TrackShipment()
    {
        int id = InputHelper.ReadInt("Enter shipment ID: ");

        Shipment shipment = shipmentService.FindShipment(id);
        TrackingDetails details = shipmentService.GetTrackingDetails(id);

        Console.WriteLine("\n===== TRACKING INFORMATION =====");
        Console.WriteLine(details);

        if (shipment is ITrackable trackable)
        {
            trackable.TrackShipment();
            Console.WriteLine($"Current Location: {trackable.GetCurrentLocation()}");
        }

        DisplayTrackingInformation(id);
        DisplayTrackingInformation(shipment.DeliveryStatus);
        DisplayTrackingInformation(details);
        DisplayTrackingInformation(true);
    }

    static void DisplayTrackingInformation(dynamic information)
    {
        Console.WriteLine($"Tracking Information: {information}");
        Console.WriteLine($"Runtime Type: {information.GetType().Name}");
    }

    static void CalculateDeliveryCharges()
    {
        int id = InputHelper.ReadInt("Enter shipment ID: ");
        Shipment shipment = shipmentService.FindShipment(id);

        decimal charge = shipment.CalculateDeliveryCharge();

        Console.WriteLine($"Delivery Charge: Rs.{charge:F2}");

        decimal insurance = 0m;

        if (shipment is IInsurable insurable)
        {
            insurance = insurable.CalculateInsurance();
            insurable.DisplayInsuranceDetails();
        }

        var bill = shipmentService.CalculateShipmentBill(charge, insurance);

        Console.WriteLine($"Subtotal: Rs.{bill.Subtotal:F2}");
        Console.WriteLine($"GST: Rs.{bill.GSTAmount:F2}");
        Console.WriteLine($"Final Amount: Rs.{bill.FinalAmount:F2}");

        Console.WriteLine("\nMethod Overloading Examples:");
        Console.WriteLine(shipmentService.CalculateCharge(5));
        Console.WriteLine(shipmentService.CalculateCharge(5, 100));
        Console.WriteLine(shipmentService.CalculateCharge(5, 100, 50));
    }

    static void CalculatePackageDimensions()
    {
        decimal length = InputHelper.ReadDecimal("Enter length in cm: ");
        decimal width = InputHelper.ReadDecimal("Enter width in cm: ");
        decimal height = InputHelper.ReadDecimal("Enter height in cm: ");

        PackageDimensions dimensions = new PackageDimensions(
            length,
            width,
            height
        );

        dimensions.DisplayDimensions();

        PackageDimensions copiedDimensions = dimensions;
        copiedDimensions.Length += 10;

        Console.WriteLine("\nOriginal Dimensions:");
        dimensions.DisplayDimensions();

        Console.WriteLine("\nCopied Dimensions:");
        copiedDimensions.DisplayDimensions();
    }

    static void UpdateDeliveryStatus()
    {
        int id = InputHelper.ReadInt("Enter shipment ID: ");

        Console.WriteLine("1. Booked");
        Console.WriteLine("2. In Transit");
        Console.WriteLine("3. Out for Delivery");
        Console.WriteLine("4. Delivered");

        int choice = InputHelper.ReadInt("Select status: ");

        string status = choice switch
        {
            1 => "Booked",
            2 => "In Transit",
            3 => "Out for Delivery",
            4 => "Delivered",
            _ => throw new ArgumentException("Invalid status selection.")
        };

        shipmentService.UpdateShipmentStatus(id, status);
    }

    static void CancelShipment()
    {
        int id = InputHelper.ReadInt("Enter shipment ID: ");
        shipmentService.CancelShipment(id);
    }

    static void DisplayShipmentStatistics()
    {
        var statistics = shipmentService.GetShipmentStatistics();

        Console.WriteLine("\n===== SHIPMENT STATISTICS =====");
        Console.WriteLine($"Total Shipments: {statistics.TotalShipments}");
        Console.WriteLine($"Delivered: {statistics.DeliveredShipments}");
        Console.WriteLine($"Pending: {statistics.PendingShipments}");
        Console.WriteLine($"Cancelled: {statistics.CancelledShipments}");

        var (total, delivered, pending, cancelled) = statistics;

        Console.WriteLine("\nStatistics using deconstruction:");
        Console.WriteLine($"{total}, {delivered}, {pending}, {cancelled}");
    }
}