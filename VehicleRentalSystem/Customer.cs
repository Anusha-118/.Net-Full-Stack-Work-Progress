
using System;

class Customer
{
    public string CustomerName { get; set; }
    public string CustomerEmail { get; set; }
    public string PhoneNumber { get; set; }
    public int Age { get; set; }
    public string City { get; set; }

    public Customer(string customerName, string email, string phoneNumber, int age, string city)
    {
        CustomerName = customerName;
        CustomerEmail = email;
        PhoneNumber = phoneNumber;
        Age = age;
        City = city;
    }

    public void DisplayCustomerDetails()
    {
        Console.WriteLine("Customer Name: " + CustomerName);
        Console.WriteLine("Email: " + CustomerEmail);
        Console.WriteLine("Phone Number: " + PhoneNumber);
        Console.WriteLine("Age: " + Age);
        Console.WriteLine("City: " + City);
    }

    public static Customer RegisterCustomer(
        string customerName,
        string email,
        string phoneNumber,
        int age,
        string city)
    {
        return new Customer(customerName, email, phoneNumber, age, city);
    }
}
