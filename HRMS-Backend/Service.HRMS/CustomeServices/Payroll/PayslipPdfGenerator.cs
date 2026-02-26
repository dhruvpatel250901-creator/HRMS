using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using Domain.HRMS.ViewModels;
using System;
using System.IO;

namespace Service.HRMS.CustomeServices.Payroll
{
    public static class PayslipPdfGenerator
    {
        public static byte[] Generate(PayslipViewModel model)
        {
            QuestPDF.Settings.License = LicenseType.Community;

            var logo = LoadLogo();

            var document = QuestPDF.Fluent.Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Size(PageSizes.A4);
                    page.Margin(0);
                    page.DefaultTextStyle(x => x.FontSize(10));

                    page.Header().Element(c => ComposeHeader(c, logo));
                    page.Content().Element(c => ComposeContent(c, model));
                    page.Footer().Element(c => ComposeFooter(c));
                });
            });

            return document.GeneratePdf();
        }

        private static void ComposeHeader(IContainer container, byte[] logo)
        {
            container.Background(Colors.Blue.Darken2).Padding(30).Column(column =>
            {
                column.Item().Row(row =>
                {
                    if (logo != null)
                    {
                        row.ConstantItem(60).Height(35).Image(logo).FitHeight();
                    }
                    else
                    {
                        row.ConstantItem(60);
                    }

                    row.RelativeItem().PaddingLeft(15).Column(c =>
                    {
                        c.Item().Text("Triveni Global Software Services LLP")
                            .FontSize(16)
                            .Bold()
                            .FontColor(Colors.White);

                        c.Item().Text("HRMS - Payroll Management")
                            .FontSize(9)
                            .FontColor(Colors.Blue.Lighten3);
                    });

                    row.ConstantItem(100).Background(Colors.White).Padding(8).AlignCenter().Text("PAY SLIP")
                        .FontSize(12)
                        .Bold()
                        .FontColor(Colors.Blue.Darken2);
                });
            });
        }

        private static void ComposeContent(IContainer container, PayslipViewModel model)
        {
            container.Padding(30).Column(column =>
            {
                column.Spacing(20);

                column.Item().Background(Colors.White).Border(1, Colors.Grey.Lighten2).Padding(15).Column(col =>
                {
                    col.Item().Text("Employee Information")
                        .FontSize(11)
                        .Bold()
                        .FontColor(Colors.Blue.Darken2);

                    col.Item().PaddingTop(10).LineHorizontal(1).LineColor(Colors.Grey.Lighten3);

                    col.Item().PaddingTop(10).Row(row =>
                    {
                        row.RelativeItem().Column(c =>
                        {
                            c.Item().Text("Employee Name").FontSize(8).FontColor(Colors.Grey.Medium);
                            c.Item().Text(model.EmployeeName).FontSize(12).Bold();
                        });

                        row.RelativeItem().Column(c =>
                        {
                            c.Item().Text("Employee ID").FontSize(8).FontColor(Colors.Grey.Medium);
                            c.Item().Text(model.EmployeeId).FontSize(12).Bold();
                        });

                        row.RelativeItem().Column(c =>
                        {
                            c.Item().Text("Pay Period").FontSize(8).FontColor(Colors.Grey.Medium);
                            c.Item().Text($"{GetMonthName(model.Month)} {model.Year}").FontSize(12).Bold();
                        });

                        col.Item().PaddingTop(10).Row(row =>
                        {
                            row.RelativeItem().Column(c =>
                            {
                                c.Item().Text("Generated On").FontSize(8).FontColor(Colors.Grey.Medium);
                                c.Item().Text(model.GeneratedOn.ToString("dd MMM yyyy")).FontSize(10);
                            });
                        });
                    });
                });

                column.Item().Background(Colors.White).Border(1, Colors.Grey.Lighten2).Padding(15).Row(row =>
                {
                    row.RelativeItem().Column(c =>
                    {
                        c.Item().Text("Attendance Summary")
                            .FontSize(11)
                            .Bold()
                            .FontColor(Colors.Blue.Darken2);

                        c.Item().PaddingTop(10).Row(r =>
                        {
                            r.RelativeItem().Background(Colors.Green.Lighten5).Padding(12).Column(cc =>
                            {
                                cc.Item().Text("Paid Days").FontSize(8).FontColor(Colors.Grey.Medium);
                                cc.Item().Text(model.PaidDays.ToString()).FontSize(18).Bold().FontColor(Colors.Green.Darken2);
                            });

                            r.ConstantItem(10);

                            r.RelativeItem().Background(Colors.Red.Lighten5).Padding(12).Column(cc =>
                            {
                                cc.Item().Text("LOP Days").FontSize(8).FontColor(Colors.Grey.Medium);
                                cc.Item().Text(model.LeaveWithoutPay.ToString()).FontSize(18).Bold().FontColor(Colors.Red.Darken2);
                            });
                        });
                    });
                });

                column.Item().Row(row =>
                {
                    row.RelativeItem().Background(Colors.White).Border(1, Colors.Grey.Lighten2).Padding(15).Column(col =>
                    {
                        col.Item().Row(r =>
                        {
                            r.RelativeItem().Text("Earnings")
                                .FontSize(11)
                                .Bold()
                                .FontColor(Colors.Green.Darken2);

                            r.RelativeItem().AlignRight().Text("Amount (₹)")
                                .FontSize(9)
                                .FontColor(Colors.Grey.Medium);
                        });

                        col.Item().PaddingTop(8).LineHorizontal(1).LineColor(Colors.Grey.Lighten3);

                        col.Item().PaddingTop(8).Column(c =>
                        {
                            EarningsRow(c, "Basic Salary", model.BasicSalary);
                            EarningsRow(c, "House Rent Allowance (HRA)", model.HRA);
                            EarningsRow(c, "Allowances", model.Allowances);
                            EarningsRow(c, "Overtime Pay", model.OvertimePay);
                        });

                        col.Item().PaddingTop(10).LineHorizontal(1).LineColor(Colors.Grey.Lighten3);

                        col.Item().PaddingTop(8).Row(r =>
                        {
                            r.RelativeItem().Text("Gross Salary").Bold().FontSize(11);
                            r.ConstantItem(120).AlignRight().Text($"₹ {model.GrossSalary:N2}")
                                .Bold()
                                .FontSize(11)
                                .FontColor(Colors.Green.Darken3);
                        });
                    });

                    row.ConstantItem(15);

                    row.RelativeItem().Background(Colors.White).Border(1, Colors.Grey.Lighten2).Padding(15).Column(col =>
                    {
                        col.Item().Row(r =>
                        {
                            r.RelativeItem().Text("Deductions")
                                .FontSize(11)
                                .Bold()
                                .FontColor(Colors.Red.Darken2);

                            r.RelativeItem().AlignRight().Text("Amount (₹)")
                                .FontSize(9)
                                .FontColor(Colors.Grey.Medium);
                        });

                        col.Item().PaddingTop(8).LineHorizontal(1).LineColor(Colors.Grey.Lighten3);

                        col.Item().PaddingTop(8).Column(c =>
                        {
                            DeductionRow(c, "Deductions", model.Deductions);
                        });

                        col.Item().PaddingTop(10).LineHorizontal(1).LineColor(Colors.Grey.Lighten3);

                        col.Item().PaddingTop(8).Row(r =>
                        {
                            r.RelativeItem().Text("Total Deductions").Bold().FontSize(11);
                            r.ConstantItem(120).AlignRight().Text($"₹ {model.Deductions:N2}")
                                .Bold()
                                .FontSize(11)
                                .FontColor(Colors.Red.Darken3);
                        });
                    });
                });

                column.Item().Background(Colors.Blue.Darken2).Padding(20).Row(row =>
                {
                    row.RelativeItem().Column(c =>
                    {
                        c.Item().Text("Net Salary")
                            .FontSize(14)
                            .Bold()
                            .FontColor(Colors.White);

                        c.Item().Text("(Take Home)")
                            .FontSize(8)
                            .FontColor(Colors.Blue.Lighten3);
                    });

                    row.ConstantItem(200).AlignRight().Text($"₹ {model.NetSalary:N2}")
                        .FontSize(22)
                        .Bold()
                        .FontColor(Colors.White);
                });

                column.Item().Background(Colors.Orange.Lighten5).Padding(12).Column(col =>
                {
                    col.Item().Text("Important Note")
                        .FontSize(9)
                        .Bold()
                        .FontColor(Colors.Orange.Darken2);

                    col.Item().PaddingTop(4).Text("This is a computer generated payslip and does not require any signature. Please contact HR department for any discrepancies.")
                        .FontSize(8)
                        .FontColor(Colors.Orange.Darken1);
                });
            });
        }

        private static void ComposeFooter(IContainer container)
        {
            container.Background(Colors.Grey.Darken3).Padding(15).Column(column =>
            {
                column.Item().AlignCenter().Text(text =>
                {
                    text.Span("Triveni Global Software Services LLP | ").FontColor(Colors.Grey.Lighten2);
                    text.Span("www.triveniglobal.com | ").FontColor(Colors.Grey.Lighten2);
                    text.Span("support@triveniglobal.com").FontColor(Colors.Grey.Lighten2);
                });

                column.Item().AlignCenter().PaddingTop(3).Text("This document is confidential and intended for the concerned employee only.")
                    .FontSize(7)
                    .FontColor(Colors.Grey.Medium);
            });
        }

        private static void EarningsRow(ColumnDescriptor c, string label, decimal amount)
        {
            if (amount > 0)
            {
                c.Item().PaddingVertical(4).Row(r =>
                {
                    r.RelativeItem().Text(label).FontSize(9);
                    r.ConstantItem(120).AlignRight().Text($"₹ {amount:N2}")
                        .FontSize(9)
                        .FontColor(Colors.Green.Darken2);
                });
            }
        }

        private static void DeductionRow(ColumnDescriptor c, string label, decimal amount)
        {
            if (amount > 0)
            {
                c.Item().PaddingVertical(4).Row(r =>
                {
                    r.RelativeItem().Text(label).FontSize(9);
                    r.ConstantItem(120).AlignRight().Text($"₹ {amount:N2}")
                        .FontSize(9)
                        .FontColor(Colors.Red.Darken2);
                });
            }
        }

        private static string GetMonthName(int month)
        {
            string[] months = { "", "January", "February", "March", "April", "May", "June",
                                "July", "August", "September", "October", "November", "December" };
            return months[month];
        }

        private static byte[] LoadLogo()
        {
            try
            {
                var path = Path.Combine(
                    AppContext.BaseDirectory,
                    "Assets",
                    "logo.png"
                );

                if (!File.Exists(path))
                    return null;

                return File.ReadAllBytes(path);
            }
            catch
            {
                return null;
            }
        }
    }
}