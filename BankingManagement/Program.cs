
using System;
using System.Collections.Generic;

namespace BankingManagement
{
    class Program
    {
        static List<BankAccount> accounts = new List<BankAccount>();

        static void Main(string[] args)
        {
            int choice;

            do
            {
                Console.Clear();
                DisplayMenu();

                Console.Write("Enter your choice: ");

                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("Please enter a valid number.");
                    Console.ReadKey();
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        CreateNewAccount();
                        break;

                    case 2:
                        DepositAmount();
                        break;

                    case 3:
                        WithdrawAmount();
                        break;

                    case 4:
                        CheckAccountBalance();
                        break;

                    case 5:
                        DisplayAccountDetails();
                        break;

                    case 6:
                        DisplayTransactionHistory();
                        break;

                    case 7:
                        CalculateAccountInterest();
                        break;

                    case 8:
                        TransferMoney();
                        break;

                    case 9:
                        BankAccount.DisplayBankStatistics();
                        break;

                    case 10:
                        Console.WriteLine("Thank you for using ABC Bank!");
                        break;

                    case 11:
                        RunConceptDemonstrations();
                        break;

                    default:
                        Console.WriteLine("Invalid menu option!");
                        break;
                }

                if (choice != 10)
                {
                    Console.WriteLine("\nPress any key to continue...");
                    Console.ReadKey();
                }

            } while (choice != 10);
        }

        // Display Banking Menu
        static void DisplayMenu()
        {
            Console.WriteLine("====================================");
            Console.WriteLine("       BANKING MANAGEMENT SYSTEM");
            Console.WriteLine("====================================");
            Console.WriteLine("1. Create Bank Account");
            Console.WriteLine("2. Deposit Amount");
            Console.WriteLine("3. Withdraw Amount");
            Console.WriteLine("4. Check Balance");
            Console.WriteLine("5. Display Account Details");
            Console.WriteLine("6. Display Transaction History");
            Console.WriteLine("7. Calculate Interest");
            Console.WriteLine("8. Transfer Amount");
            Console.WriteLine("9. Display Bank Statistics");
            Console.WriteLine("10. Exit");
            Console.WriteLine("11. C# Concept Demonstrations");
            Console.WriteLine("====================================");
        }

        // Create Account
        static void CreateNewAccount()
        {
            BankAccount account = new BankAccount();

            account.CreateAccount();

            if (account.accountNumber > 0)
            {
                bool duplicate = false;

                foreach (BankAccount existing in accounts)
                {
                    if (existing.accountNumber == account.accountNumber)
                    {
                        duplicate = true;
                        break;
                    }
                }

                if (duplicate)
                {
                    Console.WriteLine("Account number already exists.");
                }
                else
                {
                    accounts.Add(account);
                }
            }
        }

        // Find Account
        static BankAccount? FindAccount()
        {
            Console.Write("Enter Account Number: ");

            if (!long.TryParse(Console.ReadLine(), out long number))
            {
                Console.WriteLine("Invalid account number.");
                return null;
            }

            foreach (BankAccount account in accounts)
            {
                if (account.accountNumber == number)
                {
                    return account;
                }
            }

            Console.WriteLine("Account not found.");
            return null;
        }

        // Read Transaction Amount
        static decimal ReadAmount()
        {
            decimal amount;

            while (!decimal.TryParse(Console.ReadLine(), out amount))
            {
                Console.Write("Enter a valid amount: ");
            }

            return amount;
        }

        // Deposit
        static void DepositAmount()
        {
            BankAccount? account = FindAccount();

            if (account != null)
            {
                Console.Write("Enter Deposit Amount: Rs.");
                decimal amount = ReadAmount();

                account.Deposit(amount);
            }
        }

        // Withdraw
        static void WithdrawAmount()
        {
            BankAccount? account = FindAccount();

            if (account != null)
            {
                Console.Write("Enter Withdrawal Amount: Rs.");
                decimal amount = ReadAmount();

                account.Withdraw(amount);
            }
        }

        // Check Balance
        static void CheckAccountBalance()
        {
            BankAccount? account = FindAccount();

            if (account != null)
            {
                Console.WriteLine(
                    $"Current Balance: Rs.{account.CheckBalance()}"
                );
            }
        }

        // Display Account Details
        static void DisplayAccountDetails()
        {
            BankAccount? account = FindAccount();

            if (account != null)
            {
                account.DisplayAccountDetails();
            }
        }

        // Display Transactions
        static void DisplayTransactionHistory()
        {
            BankAccount? account = FindAccount();

            if (account != null)
            {
                account.DisplayTransactions();
            }
        }

        // Calculate Interest
        static void CalculateAccountInterest()
        {
            BankAccount? account = FindAccount();

            if (account != null)
            {
                account.CalculateInterest();
            }
        }

        // Transfer Amount
        static void TransferMoney()
        {
            Console.WriteLine("Enter Sender Account Details:");

            BankAccount? sender = FindAccount();

            if (sender == null)
            {
                return;
            }

            Console.WriteLine("\nEnter Receiver Account Details:");

            BankAccount? receiver = FindAccount();

            if (receiver == null)
            {
                return;
            }

            Console.Write("Enter Transfer Amount: Rs.");
            decimal amount = ReadAmount();

            sender.TransferAmount(receiver, amount);
        }

        // C# Concept Demonstrations
        static void RunConceptDemonstrations()
        {
            Console.WriteLine("\n===== C# CONCEPT DEMONSTRATIONS =====");

            // Pass by Value
            decimal balance = 10000;

            decimal interest =
                MethodDemonstrations.CalculateAnnualInterest(balance, 4);

            Console.WriteLine("\nPASS BY VALUE");
            Console.WriteLine($"Interest Amount: Rs.{interest}");
            Console.WriteLine($"Original Balance: Rs.{balance}");

            // ref Parameter
            Console.WriteLine("\nREF PARAMETER");

            MethodDemonstrations.UpdateBalance(ref balance, 2000);

            Console.WriteLine($"Updated Balance: Rs.{balance}");

            // out Parameter
            Console.WriteLine("\nOUT PARAMETER");

            MethodDemonstrations.CalculateLoanDetails(
                100000, 10, 2,
                out decimal totalInterest,
                out decimal totalRepayment,
                out decimal monthlyInstallment
            );

            Console.WriteLine($"Total Interest: Rs.{totalInterest}");
            Console.WriteLine($"Total Repayment: Rs.{totalRepayment}");
            Console.WriteLine($"Monthly Installment: Rs.{monthlyInstallment}");

            // Compound Interest Projection
            Console.WriteLine("\nCOMPOUND INTEREST");

            MethodDemonstrations.ProjectBalance(10000, 4);

            // Continue Statement
            Console.WriteLine("\nCONTINUE STATEMENT");

            MethodDemonstrations.ProcessDeposits();

            // PIN Verification
            Console.WriteLine("\nPIN VERIFICATION");

            MethodDemonstrations.VerifyPin();
        }
    }
}
