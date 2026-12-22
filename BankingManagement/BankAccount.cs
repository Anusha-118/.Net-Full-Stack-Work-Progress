
using System;
using System.Collections.Generic;

namespace BankingManagement
{
    public class BankAccount
    {
        public long accountNumber;
        public string accountHolderName = "";
        public decimal balance;
        public string accountType = "";
        public int age;
        public char gender;
        public bool isActive;

        public static string bankName = "ABC Bank";
        public static int totalAccounts = 0;
        public static int totalTransactions = 0;

        public const decimal MINIMUM_BALANCE = 500;
        public const decimal MAXIMUM_WITHDRAWAL = 25000;

        public readonly DateTime accountCreatedDate;

        public List<string> transactions = new List<string>();

        public BankAccount()
        {
            accountCreatedDate = DateTime.Now;
        }

        public void CreateAccount()
        {
            Console.Write("Enter Account Number: ");
            long number;

            while (!long.TryParse(Console.ReadLine(), out number) ||
                   !ValidateAccountNumber(number))
            {
                Console.Write("Invalid account number. Enter again: ");
            }

            accountNumber = number;

            Console.Write("Enter Account Holder Name: ");
            accountHolderName = Console.ReadLine() ?? "";

            Console.Write("Enter Age: ");
            while (!int.TryParse(Console.ReadLine(), out age) || age <= 0)
            {
                Console.Write("Enter valid age: ");
            }

            Console.Write("Enter Gender (M/F): ");
            gender = Convert.ToChar(Console.ReadLine() ?? "M");

            Console.WriteLine("\n1. Savings Account");
            Console.WriteLine("2. Current Account");
            Console.WriteLine("3. Salary Account");

            Console.Write("Enter Choice: ");
            int choice;

            while (!int.TryParse(Console.ReadLine(), out choice) ||
                   choice < 1 || choice > 3)
            {
                Console.Write("Enter valid choice: ");
            }

            switch (choice)
            {
                case 1:
                    accountType = "Savings";
                    break;
                case 2:
                    accountType = "Current";
                    break;
                case 3:
                    accountType = "Salary";
                    break;
            }

            Console.Write("Enter Initial Deposit: ");
            decimal initialDeposit;

            while (!decimal.TryParse(Console.ReadLine(), out initialDeposit) ||
                   initialDeposit < MINIMUM_BALANCE)
            {
                Console.Write("Minimum deposit is Rs.500. Enter again: ");
            }

            balance = initialDeposit;
            isActive = true;
            totalAccounts++;

            transactions.Add(
                $"Account Created | Rs.{balance} | {DateTime.Now}"
            );

            Console.WriteLine("Account Created Successfully!");
        }

        public void Deposit(decimal amount)
        {
            if (!isActive)
            {
                Console.WriteLine("Account is inactive.");
            }
            else if (amount > 0)
            {
                balance += amount;
                totalTransactions++;

                transactions.Add(
                    $"Deposit | Rs.{amount} | Balance: Rs.{balance} | {DateTime.Now}"
                );

                Console.WriteLine("Amount Deposited Successfully!");
            }
            else
            {
                Console.WriteLine("Invalid deposit amount.");
            }
        }

        public void Withdraw(decimal amount)
        {
            if (!isActive)
            {
                Console.WriteLine("Account is inactive.");
            }
            else if (amount <= 0)
            {
                Console.WriteLine("Enter a valid withdrawal amount.");
            }
            else if (amount > MAXIMUM_WITHDRAWAL)
            {
                Console.WriteLine("Maximum withdrawal limit is Rs.25000.");
            }
            else if (balance - amount >= MINIMUM_BALANCE)
            {
                balance -= amount;
                totalTransactions++;

                transactions.Add(
                    $"Withdrawal | Rs.{amount} | Balance: Rs.{balance} | {DateTime.Now}"
                );

                Console.WriteLine("Amount Withdrawn Successfully!");
            }
            else
            {
                Console.WriteLine("Insufficient balance.");
            }
        }

        public decimal CheckBalance()
        {
            return balance;
        }

        public void DisplayAccountDetails()
        {
            Console.WriteLine("\n========== BANK ACCOUNT DETAILS ==========");
            Console.WriteLine($"Bank Name       : {bankName}");
            Console.WriteLine($"Account Number  : {accountNumber}");
            Console.WriteLine($"Account Holder  : {accountHolderName}");
            Console.WriteLine($"Account Type    : {accountType}");
            Console.WriteLine($"Age             : {age}");
            Console.WriteLine($"Gender          : {gender}");
            Console.WriteLine($"Account Balance : Rs.{balance}");
            Console.WriteLine($"Account Status  : {(isActive ? "Active" : "Inactive")}");
            Console.WriteLine($"Created Date    : {accountCreatedDate}");
            Console.WriteLine($"Customer Type   : {GetCustomerCategory()}");
        }

        public string GetCustomerCategory()
        {
            if (balance >= 100000)
                return "Platinum";
            else if (balance >= 50000)
                return "Gold";
            else if (balance >= 10000)
                return "Silver";
            else
                return "Regular";
        }

        public void DisplayTransactions()
        {
            Console.WriteLine("\n========== TRANSACTION HISTORY ==========");

            if (transactions.Count == 0)
            {
                Console.WriteLine("No transactions available.");
                return;
            }

            foreach (string transaction in transactions)
            {
                Console.WriteLine(transaction);
            }
        }

        public decimal GetInterestRate()
        {
            return accountType switch
            {
                "Savings" => 4.0m,
                "Current" => 0.0m,
                "Salary" => 3.5m,
                _ => 0.0m
            };
        }

        public void CalculateInterest()
        {
            decimal rate = GetInterestRate();
            decimal interest = balance * rate / 100;

            Console.WriteLine("\n========== INTEREST DETAILS ==========");
            Console.WriteLine($"Account Type   : {accountType}");
            Console.WriteLine($"Current Balance: Rs.{balance}");
            Console.WriteLine($"Interest Rate  : {rate}%");
            Console.WriteLine($"Annual Interest: Rs.{interest}");
            Console.WriteLine($"Total Balance  : Rs.{balance + interest}");
        }

        // Transfer Amount
        public void TransferAmount(BankAccount receiver, decimal amount)
        {
            if (!isActive || !receiver.isActive)
            {
                Console.WriteLine("Both accounts must be active.");
            }
            else if (receiver == this)
            {
                Console.WriteLine("Cannot transfer to the same account.");
            }
            else if (amount <= 0)
            {
                Console.WriteLine("Invalid transfer amount.");
            }
            else if (balance - amount >= MINIMUM_BALANCE)
            {
                balance -= amount;
                receiver.balance += amount;

                totalTransactions += 2;

                transactions.Add(
                    $"Transfer Sent to {receiver.accountNumber} | Rs.{amount} | Balance: Rs.{balance} | {DateTime.Now}"
                );

                receiver.transactions.Add(
                    $"Transfer Received from {accountNumber} | Rs.{amount} | Balance: Rs.{receiver.balance} | {DateTime.Now}"
                );

                Console.WriteLine("Amount Transferred Successfully!");
            }
            else
            {
                Console.WriteLine("Insufficient balance for transfer.");
            }
        }

        // Bank Statistics
        public static void DisplayBankStatistics()
        {
            Console.WriteLine("\n========== BANK STATISTICS ==========");
            Console.WriteLine($"Bank Name          : {bankName}");
            Console.WriteLine($"Total Accounts     : {totalAccounts}");
            Console.WriteLine($"Total Transactions : {totalTransactions}");
        }

        public static bool ValidateAccountNumber(long number)
        {
            return number > 0;
        }
    }
}
