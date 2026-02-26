using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Repository.HRMS.Data;
using Repository.HRMS.Repositories;
using Service.HRMS.CustomeServices.Attendance;
using Service.HRMS.CustomeServices.AttendanceLog;
using Service.HRMS.CustomeServices.AuditLogs;
using Service.HRMS.CustomeServices.Auth;
using Service.HRMS.CustomeServices.Candidate;
using Service.HRMS.CustomeServices.DepartmentService;
using Service.HRMS.CustomeServices.Designation;
using Service.HRMS.CustomeServices.DesignationService;
using Service.HRMS.CustomeServices.Document;
using Service.HRMS.CustomeServices.Documents;
using Service.HRMS.CustomeServices.EmployeeService;
using Service.HRMS.CustomeServices.EmployeeShift;
using Service.HRMS.CustomeServices.InterView;
using Service.HRMS.CustomeServices.JobOpening;
using Service.HRMS.CustomeServices.Leave;
using Service.HRMS.CustomeServices.LeaveBalance;
using Service.HRMS.CustomeServices.LeaveType;
using Service.HRMS.CustomeServices.Notifications;
using Service.HRMS.CustomeServices.Onboarding;
using Service.HRMS.CustomeServices.OnboardingService;
using Service.HRMS.CustomeServices.OnboardingTask;
using Service.HRMS.CustomeServices.Overtime;
using Service.HRMS.CustomeServices.Payroll;
using Service.HRMS.CustomeServices.PerformanceReview;
using Service.HRMS.CustomeServices.PMS;
using Service.HRMS.CustomeServices.Policies;
using Service.HRMS.CustomeServices.Recruitment;
using Service.HRMS.CustomeServices.RoleService;
using Service.HRMS.CustomeServices.Shift;
using Service.HRMS.CustomeServices.UserService;
using Service.HRMS.Helpers;
using System.Text;
using WebAPI.HRMS.Middleware;

using Service.HRMS.SignalR;
using Service.HRMS.CustomeServices.ProfileService;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<HrmsDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

    builder.Services.AddScoped(typeof(IRepository<>), typeof(Repository<>));


    builder.Services.AddScoped<IEmployeeService, EmployeeService>();
    builder.Services.AddScoped<IDepartmentService, DepartmentService>();
    builder.Services.AddScoped<IDesignationService, DesignationService>();
    builder.Services.AddScoped<IRoleService, RoleService>();
    builder.Services.AddScoped<IUserService, UserService>();

    builder.Services.AddScoped<IAttendanceService, AttendanceService>();
    builder.Services.AddScoped<IAttendanceLogService, AttendanceLogService>();

    builder.Services.AddScoped<ILeaveTypeService, LeaveTypeService>();
    builder.Services.AddScoped<ILeaveRequestService, LeaveRequestService>();
    builder.Services.AddScoped<ILeaveBalanceService, LeaveBalanceService>();

    builder.Services.AddScoped<IShiftService, ShiftService>();
    builder.Services.AddScoped<IEmployeeShiftService, EmployeeShiftService>();
    builder.Services.AddScoped<IOverTimeService, OvertimeService>();

    builder.Services.AddScoped<ISalaryStructureService, SalaryStructureService>();
    builder.Services.AddScoped<IPayrollService, PayrollService>();

    builder.Services.AddScoped<IJobOpeningService, JobOpeningService>();
    builder.Services.AddScoped<ICandidateService, CandidateService>();
    builder.Services.AddScoped<IInterviewService, InterviewService>();

    builder.Services.AddScoped<IOnboardingService, OnboardingService>();
    builder.Services.AddScoped<IOnboardingTaskService, OnboardingTaskService>();

    builder.Services.AddScoped<IDocumentService, DocumentService>();
    builder.Services.AddScoped<IEmployeeDocumentService, EmployeeDocumentService>();

    builder.Services.AddScoped<IPolicyService, PolicyService>();
    builder.Services.AddScoped<IPolicyAckService, PolicyAckService>();

    builder.Services.AddScoped<INotificationsService, NotificationService>();

    builder.Services.AddScoped<IAuditLogService, AuditLogService>();
    builder.Services.AddScoped<IAuditLogHelper, AuditLogHelper>();

    builder.Services.AddScoped<IKPIService, KPIService>();
    builder.Services.AddScoped<IEmployeeKPIService, EmployeeKPIService>();
    builder.Services.AddScoped<IPerformanceReviewService, PerformanceReviewService>();

    builder.Services.AddScoped<IJwtTokenService, JwtTokenService>();
    builder.Services.AddScoped<IAuthService, AuthService>();


    builder.Services.AddScoped<IProfileService, ProfileService>();


var jwtSection = builder.Configuration.GetSection("Jwt");

var jwtKey = jwtSection["Key"];
var jwtIssuer = jwtSection["Issuer"];
var jwtAudience = jwtSection["Audience"];

if (string.IsNullOrWhiteSpace(jwtKey))
    throw new Exception("JWT Key is missing in appsettings.json");

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.RequireHttpsMetadata = false;
        options.SaveToken = true;

        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwtIssuer,

            ValidateAudience = true,
            ValidAudience = jwtAudience,

            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),

            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero,

            RoleClaimType = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
        };

        options.Events = new JwtBearerEvents
        {
            OnMessageReceived = context =>
            {
                var accessToken = context.Request.Query["access_token"];

                var path = context.HttpContext.Request.Path;
                if (!string.IsNullOrEmpty(accessToken) &&
                    path.StartsWithSegments("/hubs/notifications"))
                {
                    context.Token = accessToken;
                }

                return Task.CompletedTask;
            }
        };
    });

builder.Services.AddAuthorization();

builder.Services.AddCors(options =>
{
    options.AddPolicy("HRMSCorsPolicy", policy =>
    {
        policy.WithOrigins(
                "http://localhost:3000",
                "https://localhost:3000",
                "http://localhost:5173",
                "https://localhost:5173"
            )
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

builder.Services.AddControllers();
builder.Services.AddSignalR();

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "HRMS API",
        Version = "v1"
    });

    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "Bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter JWT token like: Bearer {your_token}"
    });

    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("HRMSCorsPolicy");

app.UseWhen(context =>
    !context.Request.Path.StartsWithSegments("/swagger"),
    appBuilder =>
    appBuilder.UseMiddleware<ExceptionMiddleware>()
);

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.MapHub<NotificationsHub>("/hubs/notifications");

app.Run();