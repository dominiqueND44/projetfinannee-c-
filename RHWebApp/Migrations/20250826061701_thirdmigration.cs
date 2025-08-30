using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RHWebApp.Migrations
{
    /// <inheritdoc />
    public partial class thirdmigration : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "DepartementId",
                table: "Tasks",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Tasks_DepartementId",
                table: "Tasks",
                column: "DepartementId");

            migrationBuilder.AddForeignKey(
                name: "FK_Tasks_Departements_DepartementId",
                table: "Tasks",
                column: "DepartementId",
                principalTable: "Departements",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Tasks_Departements_DepartementId",
                table: "Tasks");

            migrationBuilder.DropIndex(
                name: "IX_Tasks_DepartementId",
                table: "Tasks");

            migrationBuilder.DropColumn(
                name: "DepartementId",
                table: "Tasks");
        }
    }
}
