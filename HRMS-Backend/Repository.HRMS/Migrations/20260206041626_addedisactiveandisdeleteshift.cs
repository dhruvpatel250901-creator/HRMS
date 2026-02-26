using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Repository.HRMS.Migrations
{
    /// <inheritdoc />
    public partial class addedisactiveandisdeleteshift : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Shifts",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Shifts");
        }
    }
}
