using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Repository.HRMS.Migrations
{
    /// <inheritdoc />
    public partial class AddRemarksToEmployeeKpi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Remarks",
                table: "EmployeeKPIs",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Remarks",
                table: "EmployeeKPIs");
        }
    }
}
