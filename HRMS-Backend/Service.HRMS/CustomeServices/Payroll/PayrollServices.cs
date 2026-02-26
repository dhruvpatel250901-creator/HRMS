using Domain.HRMS.Enums;
using Domain.HRMS.Exceptions;
using Domain.HRMS.ViewModels;
using Microsoft.EntityFrameworkCore;
using Repository.HRMS.Repositories;
using Service.HRMS.Helpers;
using AttendanceEntity = Domain.HRMS.Models.Attendance;
using EmployeeEntity = Domain.HRMS.Models.Employee;
using LeaveEntity = Domain.HRMS.Models.LeaveRequest;
using OvertimeEntity = Domain.HRMS.Models.Overtime;
using PayrollEntity = Domain.HRMS.Models.Payroll;
using SalaryEntity = Domain.HRMS.Models.SalaryStructure;

namespace Service.HRMS.CustomeServices.Payroll
{
    public class PayrollService : IPayrollService
    {
        private readonly IRepository<PayrollEntity> _payrollRepo;
        private readonly IRepository<AttendanceEntity> _attendanceRepo;
        private readonly IRepository<SalaryEntity> _salaryRepo;
        private readonly IRepository<EmployeeEntity> _employeeRepo;
        private readonly IRepository<OvertimeEntity> _overtimeRepo;
        private readonly IRepository<LeaveEntity> _leaveRepo;
        private readonly IAuditLogHelper _auditLogHelper;

        public PayrollService(
            IRepository<PayrollEntity> payrollRepo,
            IRepository<AttendanceEntity> attendanceRepo,
            IRepository<SalaryEntity> salaryRepo,
            IRepository<EmployeeEntity> employeeRepo,
            IRepository<OvertimeEntity> overtimeRepo,
            IRepository<LeaveEntity> leaveRepo,
            IAuditLogHelper auditLogHelper)
        {
            _payrollRepo = payrollRepo;
            _attendanceRepo = attendanceRepo;
            _salaryRepo = salaryRepo;
            _employeeRepo = employeeRepo;
            _overtimeRepo = overtimeRepo;
            _leaveRepo = leaveRepo;
            _auditLogHelper = auditLogHelper;
        }
        public async Task GenerateAsync(GeneratePayrollViewModel model)
        {
            if (model.Year < 2000 || model.Year > 2100)
                throw new BusinessException("Invalid year");

            if (model.Month < 1 || model.Month > 12)
                throw new BusinessException("Invalid month");

            if (model.EmployeeId.HasValue && model.EmployeeId != Guid.Empty)
            {
                await GenerateForEmployeeAsync(
                    model.EmployeeId.Value,
                    model.Year,
                    model.Month
                );
                return;
            }

            //var employees = await _employeeRepo.FindAsync(e => e.IsActive);
            var employees = await _employeeRepo.FindAsync(e => !e.IsDeleted);

            if (!employees.Any())
                throw new BusinessException("No active employees found");

            foreach (var emp in employees)
            {
                await GenerateForEmployeeAsync(emp.Id, model.Year, model.Month);
            }
        }
        private async Task GenerateForEmployeeAsync(Guid employeeId, int year, int month)
        {
            var employee = await _employeeRepo.GetByIdAsync(employeeId)
                ?? throw new BusinessException("Employee not found");

            var exists = await _payrollRepo.FindAsync(p =>
                p.EmployeeId == employeeId &&
                p.Year == year &&
                p.Month == month);

            if (exists.Any())
                throw new BusinessException(
                    $"Payroll already generated for {month}/{year}"
                );

            var salary = (await _salaryRepo.FindAsync(s =>
                s.EmployeeId == employeeId &&
                s.EffectiveTo == null))
                .FirstOrDefault()
                ?? throw new BusinessException("Active salary structure not found");

            int totalDays = DateTime.DaysInMonth(year, month);
            DateTime monthStart = new DateTime(year, month, 1);
            DateTime monthEnd = monthStart.AddMonths(1).AddDays(-1);

            var attendances = await _attendanceRepo.FindAsync(a =>
                a.EmployeeId == employeeId &&
                a.AttendanceDate.Year == year &&
                a.AttendanceDate.Month == month);

            int attendanceDays =
                attendances.Count(a => a.Status == AttendanceStatus.Present);

            var approvedLeaves = await _leaveRepo.FindAsync(l =>
                l.EmployeeId == employeeId &&
                l.Status == LeaveStatus.Approved &&
                l.FromDate <= monthEnd &&
                l.ToDate >= monthStart);

            int leaveDays = 0;
            foreach (var leave in approvedLeaves)
            {
                var start = leave.FromDate < monthStart ? monthStart : leave.FromDate;
                var end = leave.ToDate > monthEnd ? monthEnd : leave.ToDate;
                leaveDays += (end.Date - start.Date).Days + 1;
            }

            int paidDays = Math.Min(attendanceDays + leaveDays, totalDays);
            int lopDays = Math.Max(totalDays - paidDays, 0);

            var approvedOvertime = await _overtimeRepo.FindAsync(o =>
                o.EmployeeId == employeeId &&
                o.IsApproved &&
                o.Date.Year == year &&
                o.Date.Month == month);

            decimal overtimeHours = approvedOvertime.Sum(o => o.Hours);

            decimal monthlyGross = salary.BasicSalary + salary.HRA + salary.Allowances;
            decimal earnedSalary = (monthlyGross / totalDays) * paidDays;
            decimal earnedDeduction = (salary.Deductions / totalDays) * paidDays;

            decimal hourlyRate = monthlyGross / (totalDays * 8m);
            decimal overtimePay = overtimeHours * hourlyRate * 1.5m;

            decimal netSalary = Math.Max(earnedSalary + overtimePay - earnedDeduction, 0);

            var payroll = new PayrollEntity
            {
                Id = Guid.NewGuid(),
                EmployeeId = employeeId,
                SalaryStructureId = salary.Id,
                Year = year,
                Month = month,
                TotalWorkingDays = totalDays,
                PaidDays = paidDays,
                LeaveWithoutPay = lopDays,
                OvertimeHours = overtimeHours,
                OvertimePay = overtimePay,
                GrossSalary = earnedSalary,
                TotalDeductions = earnedDeduction,
                NetSalary = netSalary,
                Status = PayrollStatus.Draft,
                IsFrozen = false
            };

            await _payrollRepo.AddAsync(payroll);
            await _payrollRepo.SaveChangesAsync();

            await _auditLogHelper.LogAsync(
                userId: employeeId,
                action: "GENERATE",
                module: "Payroll",
                description: $"Payroll generated for {month}/{year}. Net={netSalary}"
            );
        }
        public async Task<object> GetPayrollAsync(Guid employeeId, int year, int month)
        {
            var payroll = (await _payrollRepo.FindAsync(p =>
                p.EmployeeId == employeeId &&
                p.Year == year &&
                p.Month == month))
                .FirstOrDefault()
                ?? throw new BusinessException("Payroll not found");

            return new
            {
                payroll.EmployeeId,
                payroll.Year,
                payroll.Month,
                payroll.TotalWorkingDays,
                payroll.PaidDays,
                payroll.LeaveWithoutPay,
                payroll.OvertimeHours,
                payroll.OvertimePay,
                payroll.GrossSalary,
                payroll.TotalDeductions,
                payroll.NetSalary,
                payroll.Status,
                payroll.IsFrozen,
                payroll.FrozenDate
            };
        }
        public async Task<PayslipViewModel> GetPayslipAsync(Guid employeeId, int year, int month)
        {
            var payroll = (await _payrollRepo.FindAsync(p =>
                p.EmployeeId == employeeId &&
                p.Year == year &&
                p.Month == month))
                .FirstOrDefault()
                ?? throw new BusinessException("Payroll not generated");

            var salary = await _salaryRepo.GetByIdAsync(payroll.SalaryStructureId)
                ?? throw new BusinessException("Salary structure not found");

            var employee = await _employeeRepo.GetByIdAsync(employeeId)
                ?? throw new BusinessException("Employee not found");

            return new PayslipViewModel
            {
                EmployeeId = employee.Id.ToString(),
                EmployeeName = $"{employee.FirstName} {employee.LastName}",
                Year = year,
                Month = month,

                PaidDays = payroll.PaidDays,
                LeaveWithoutPay = payroll.LeaveWithoutPay,

                BasicSalary = salary.BasicSalary,
                HRA = salary.HRA,
                Allowances = salary.Allowances,
                OvertimePay = payroll.OvertimePay,

                Deductions = payroll.TotalDeductions,
                NetSalary = payroll.NetSalary,

                GeneratedOn = DateTime.UtcNow
            };
        }
        public async Task FreezeAsync(Guid employeeId, int year, int month, Guid? frozenBy = null)
        {
            var payroll = (await _payrollRepo.FindAsync(p =>
                p.EmployeeId == employeeId &&
                p.Year == year &&
                p.Month == month))
                .FirstOrDefault()
                ?? throw new BusinessException("Payroll not found");

            if (payroll.IsFrozen)
                throw new BusinessException("Payroll already frozen");

            payroll.IsFrozen = true;
            payroll.FrozenDate = DateTime.UtcNow;

            _payrollRepo.Update(payroll);
            await _payrollRepo.SaveChangesAsync();
        }

        public async Task UnfreezeAsync(Guid employeeId, int year, int month)
        {
            var payroll = (await _payrollRepo.FindAsync(p =>
                p.EmployeeId == employeeId &&
                p.Year == year &&
                p.Month == month))
                .FirstOrDefault()
                ?? throw new BusinessException("Payroll not found");

            if (!payroll.IsFrozen)
                throw new BusinessException("Payroll is not frozen");

            payroll.IsFrozen = false;
            payroll.FrozenDate = null;

            _payrollRepo.Update(payroll);
            await _payrollRepo.SaveChangesAsync();
        }
        public async Task<IEnumerable<PayrollListViewModel>> GetGeneratedPayrollsAsync()
        {
            var payrolls = await _payrollRepo.FindAsync(
                p => true,
                include: q => q.Include(p => p.Employee)
            );

            return payrolls
                .OrderByDescending(p => p.Year)
                .ThenByDescending(p => p.Month)
                .Select(p => new PayrollListViewModel
                {
                    EmployeeId = p.EmployeeId,
                    EmployeeName = $"{p.Employee.FirstName} {p.Employee.LastName}",
                    Year = p.Year,
                    Month = p.Month,
                    PaidDays = p.PaidDays,
                    LeaveWithoutPay = p.LeaveWithoutPay,
                    NetSalary = p.NetSalary,
                    Status = p.Status.ToString(),
                    IsFrozen = p.IsFrozen
                });
        }
        public async Task<byte[]> GetPayslipPdfAsync(Guid employeeId, int year, int month)
        {
            var payslip = await GetPayslipAsync(employeeId, year, month)
                ?? throw new BusinessException("Payslip not found");

            return PayslipPdfGenerator.Generate(payslip);
        }
    }
}
