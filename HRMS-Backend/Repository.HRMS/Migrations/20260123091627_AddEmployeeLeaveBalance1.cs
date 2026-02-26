using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Repository.HRMS.Migrations
{
    /// <inheritdoc />
    public partial class AddEmployeeLeaveBalance1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Remaining",
                table: "EmployeeLeaveBalances");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Remaining",
                table: "EmployeeLeaveBalances",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }
    }
}
