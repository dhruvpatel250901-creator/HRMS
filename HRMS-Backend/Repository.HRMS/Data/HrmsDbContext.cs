using Domain.HRMS.Entities;
using Domain.HRMS.Models;
using Domain.HRMS.ViewModels;
using Microsoft.EntityFrameworkCore;

namespace Repository.HRMS.Data
{
    public class HrmsDbContext : DbContext
    {
        public HrmsDbContext(DbContextOptions<HrmsDbContext> options): base(options){ }

        public DbSet<User> Users { get; set; }
        public DbSet<Role> Roles { get; set; }
        public DbSet<UserRole> UserRoles { get; set; }

        public DbSet<Employee> Employees { get; set; }
        public DbSet<Department> Departments { get; set; }
        public DbSet<Designation> Designations { get; set; }

        public DbSet<Shift> Shifts { get; set; }
        public DbSet<EmployeeShift> EmployeeShifts { get; set; }
        public DbSet<Overtime> Overtimes { get; set; }

        public DbSet<Attendance> Attendances { get; set; }
        public DbSet<AttendanceLog> AttendanceLogs { get; set; }

        public DbSet<LeaveType> LeaveTypes { get; set; }
        public DbSet<LeaveRequest> LeaveRequests { get; set; }
        public DbSet<EmployeeLeaveBalance> EmployeeLeaveBalances { get; set; }

        public DbSet<SalaryStructure> SalaryStructures { get; set; }
        public DbSet<Payroll> Payrolls { get; set; }

        public DbSet<JobOpening> JobOpenings { get; set; }
        public DbSet<Candidate> Candidates { get; set; }
        public DbSet<Interview> Interviews { get; set; }

        public DbSet<Onboarding> Onboardings { get; set; }
        public DbSet<OnboardingTask> OnboardingTasks { get; set; }

        public DbSet<Document> Documents { get; set; }
        public DbSet<EmployeeDocument> EmployeeDocuments { get; set; }

        public DbSet<Policy> Policies { get; set; }
        public DbSet<PolicyAcknowledgement> PolicyAcknowledgements { get; set; }

        public DbSet<Notification> Notifications { get; set; }

        public DbSet<AuditLog> AuditLogs { get; set; }

        public DbSet<KPI> KPIs { get; set; }
        public DbSet<EmployeeKPI> EmployeeKPIs { get; set; }
        public DbSet<Performance> PerformanceReviews { get; set; }


        public DbSet<UserProfile> userProfiles { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();


            modelBuilder.Entity<UserRole>()
                .HasKey(ur => new { ur.UserId, ur.RoleId });

            modelBuilder.Entity<UserRole>()
                .HasOne<User>()
                .WithMany()
                .HasForeignKey(ur => ur.UserId);
                //.OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<UserRole>()
                .HasOne<Role>()
                .WithMany()
                .HasForeignKey(ur => ur.RoleId);
                //.OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Role>()
                .HasIndex(r => r.Name)
                .IsUnique();


            modelBuilder.Entity<Employee>()
                .HasIndex(e => e.WorkEmail)
                .IsUnique();

            modelBuilder.Entity<Employee>()
                .HasIndex(e => e.PhoneNumber)
                .IsUnique();

            modelBuilder.Entity<Employee>()
                .HasOne<Employee>()
                .WithMany()
                .HasForeignKey(e => e.ManagerId)
                .OnDelete(DeleteBehavior.Restrict);


            modelBuilder.Entity<Department>()
                .HasIndex(d => d.Name)
                .IsUnique();

            modelBuilder.Entity<Designation>()
                .HasIndex(d => d.Name)
                .IsUnique();


            modelBuilder.Entity<Shift>(entity =>
            {
                entity.Property(s => s.Name)
                      .IsRequired()
                      .HasMaxLength(30);

                entity.HasIndex(s => s.Name)
                      .IsUnique();
            });


            modelBuilder.Entity<EmployeeShift>(entity =>
            {
                entity.HasOne(es => es.Employee)
                      .WithMany()
                      .HasForeignKey(es => es.EmployeeId)
                      .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(es => es.Shift)
                      .WithMany()
                      .HasForeignKey(es => es.ShiftId)
                      .OnDelete(DeleteBehavior.Restrict);

                entity.HasIndex(es => new { es.EmployeeId, es.EffectiveFrom })
                      .IsUnique();
            });


            modelBuilder.Entity<Attendance>()
                .HasIndex(a => new { a.EmployeeId, a.AttendanceDate })
                .IsUnique();

            modelBuilder.Entity<Attendance>()
                .HasOne(a => a.Employee)
                .WithMany()
                .HasForeignKey(a => a.EmployeeId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<AttendanceLog>()
                .HasOne(al => al.Attendance)
                .WithMany(a => a.AttendanceLogs)
                .HasForeignKey(al => al.AttendanceId)
                .OnDelete(DeleteBehavior.Cascade);


            modelBuilder.Entity<LeaveRequest>()
                .HasOne(lr => lr.Employee)
                .WithMany()
                .HasForeignKey(lr => lr.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<LeaveRequest>()
                .HasOne(lr => lr.LeaveType)
                .WithMany()
                .HasForeignKey(lr => lr.LeaveTypeId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<LeaveRequest>()
                .HasIndex(lr => new { lr.EmployeeId, lr.FromDate, lr.ToDate });


            modelBuilder.Entity<Payroll>()
                .HasIndex(p => new { p.EmployeeId, p.Year, p.Month })
                .IsUnique();

            modelBuilder.Entity<Payroll>()
                .HasOne(p => p.Employee)
                .WithMany()
                .HasForeignKey(p => p.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Payroll>()
                .HasOne(p => p.SalaryStructure)
                .WithMany()
                .HasForeignKey(p => p.SalaryStructureId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Payroll>()
                .Property(p => p.IsFrozen)
                .HasDefaultValue(false);


            modelBuilder.Entity<Overtime>(entity =>
            {
                entity.HasOne(o => o.Employee)
                      .WithMany()
                      .HasForeignKey(o => o.EmployeeId)
                      .OnDelete(DeleteBehavior.Restrict);

                entity.HasIndex(o => new { o.EmployeeId, o.Date })
                      .IsUnique();
            });

            modelBuilder.Entity<EmployeeLeaveBalance>(entity =>
            {
                entity.HasIndex(e => new { e.EmployeeId, e.LeaveTypeId, e.Year })
                      .IsUnique();

                entity.HasOne(e => e.Employee)
                      .WithMany()
                      .HasForeignKey(e => e.EmployeeId)
                      .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(e => e.LeaveType)
                      .WithMany()
                      .HasForeignKey(e => e.LeaveTypeId)
                      .OnDelete(DeleteBehavior.Restrict);
            });


            modelBuilder.Entity<Candidate>()
                .HasOne(c => c.JobOpening)
                .WithMany()
                .HasForeignKey(c => c.JobOpeningId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Candidate>()
                .HasIndex(c => c.Email)
                .IsUnique();

            modelBuilder.Entity<Interview>()
                .HasOne(i => i.Candidate)
                .WithMany()
                .HasForeignKey(i => i.CandidateId)
                .OnDelete(DeleteBehavior.Cascade);


            modelBuilder.Entity<Onboarding>()
                .HasOne(o => o.Candidate)
                .WithMany()
                .HasForeignKey(o => o.CandidateId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<OnboardingTask>()
                .HasOne(t => t.Onboarding)
                .WithMany()
                .HasForeignKey(t => t.OnboardingId)
                .OnDelete(DeleteBehavior.Cascade);


            modelBuilder.Entity<EmployeeDocument>()
                .HasOne(ed => ed.Employee)
                .WithMany()
                .HasForeignKey(ed => ed.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<EmployeeDocument>()
                .HasOne(ed => ed.Document)
                .WithMany()
                .HasForeignKey(ed => ed.DocumentId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<EmployeeDocument>()
                .HasIndex(ed => new { ed.EmployeeId, ed.DocumentId })
                .IsUnique();


            modelBuilder.Entity<PolicyAcknowledgement>()
                .HasOne(pa => pa.Policy)
                .WithMany()
                .HasForeignKey(pa => pa.PolicyId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<PolicyAcknowledgement>()
                .HasOne(pa => pa.Employee)
                .WithMany()
                .HasForeignKey(pa => pa.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<PolicyAcknowledgement>()
                .HasIndex(pa => new { pa.PolicyId, pa.EmployeeId })
                .IsUnique();


            modelBuilder.Entity<Notification>()
                .HasOne(n => n.Employee)
                .WithMany()
                .HasForeignKey(n => n.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);


            modelBuilder.Entity<AuditLog>()
                .HasIndex(a => new { a.EntityName, a.EntityId });


            modelBuilder.Entity<KPI>()
                .HasIndex(k => k.Name)
                .IsUnique();

            modelBuilder.Entity<EmployeeKPI>()
                .HasIndex(x => new { x.EmployeeId, x.KPIId, x.Year, x.Month })
                .IsUnique();

            modelBuilder.Entity<EmployeeKPI>()
                .HasOne(x => x.Employee)
                .WithMany()
                .HasForeignKey(x => x.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<EmployeeKPI>()
                .HasOne(x => x.KPI)
                .WithMany()
                .HasForeignKey(x => x.KPIId)
                .OnDelete(DeleteBehavior.Restrict);


            modelBuilder.Entity<Performance>()
                .HasIndex(r => new { r.EmployeeId, r.Year, r.Month })
                .IsUnique();

            modelBuilder.Entity<Performance>()
                .HasOne(r => r.Employee)
                .WithMany()
                .HasForeignKey(r => r.EmployeeId)
                .OnDelete(DeleteBehavior.Restrict);

        }
    }
}