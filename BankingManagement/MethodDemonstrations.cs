
using System;

namespace BankingManagement
{
    public class MethodDemonstrations
    {
        // Pass by Value
        public static decimal CalculateAnnualInterest(
            decimal balance, decimal rate)
        {
            decimal interest = balance * rate / 100;
            return interest;
        }

        // ref Parameter
        public static void UpdateBalance(
            ref decimal balance, decimal amount)
        {
            balance += amount;
        }

        // out Parameters
        public static void CalculateLoanDetails(
            decimal loanAmount,
            decimal rate,
            int years,
            out decimal totalInterest,
            out decimal totalRepayment,
            out decimal monthlyInstallment)
        {
            totalInterest = loanAmount * rate * years / 100;
            totalRepayment = loanAmount + totalInterest;
            monthlyInstallment = totalRepayment / (years * 12);
        }

        // PIN Verification using while and break
        public static bool VerifyPin()
        {
            int correctPin = 1234;
            int attempts = 0;

            while (attempts < 3)
            {
                Console.Write("Enter PIN: ");

                if (int.TryParse(Console.ReadLine(), out int pin)
                    && pin == correctPin)
                {
                    Console.WriteLine("PIN Verified Successfully!");
                    break;
                }

                attempts++;
                Console.WriteLine("Incorrect PIN!");
            }

            if (attempts == 3)
            {
                Console.WriteLine("Account Temporarily Locked.");
                return false;
            }

            return true;
        }

        // Five Year Compound Interest Projection
        public static void ProjectBalance(
            decimal balance, decimal rate)
        {
            Console.WriteLine("\nFive Year Balance Projection:");

            for (int year = 1; year <= 5; year++)
            {
                balance = balance + (balance * rate / 100);

                Console.WriteLine(
                    $"Year {year}: Rs.{balance:F2}");
            }
        }

        // Demonstrate continue
        public static void ProcessDeposits()
        {
            decimal[] amounts = { 1000, -500, 2000, 0, 3000 };

            decimal total = 0;

            foreach (decimal amount in amounts)
            {
                if (amount <= 0)
                {
                    Console.WriteLine("Invalid amount skipped.");
                    continue;
                }

                total += amount;
            }

            Console.WriteLine($"Total Valid Deposits: Rs.{total}");
        }

        // Console.Read demonstration
        public static void ReadCharacter()
        {
            Console.Write("Enter a character: ");

            int value = Console.Read();

            Console.WriteLine($"\nInteger value: {value}");
        }
    }
}
