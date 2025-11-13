using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace MovieManagement.Migrations
{
    /// <inheritdoc />
    public partial class InitialMovieCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Movies",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Title = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Genre = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    Rating = table.Column<decimal>(type: "numeric", nullable: true),
                    PosterUrl = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Movies", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Movies",
                columns: new[] { "Id", "CreatedAt", "Genre", "PosterUrl", "Rating", "Title", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, new DateTime(2025, 11, 13, 9, 35, 3, 162, DateTimeKind.Utc).AddTicks(9709), "Drama", "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500", 9.3m, "The Shawshank Redemption", null },
                    { 2, new DateTime(2025, 11, 13, 9, 35, 3, 162, DateTimeKind.Utc).AddTicks(9712), "Crime", "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500", 9.2m, "The Godfather", null },
                    { 3, new DateTime(2025, 11, 13, 9, 35, 3, 162, DateTimeKind.Utc).AddTicks(9714), "Action", "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500", 9.0m, "The Dark Knight", null },
                    { 4, new DateTime(2025, 11, 13, 9, 35, 3, 162, DateTimeKind.Utc).AddTicks(9715), "Sci-Fi", "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500", 8.8m, "Inception", null },
                    { 5, new DateTime(2025, 11, 13, 9, 35, 3, 162, DateTimeKind.Utc).AddTicks(9717), "Drama", "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500", 8.8m, "Forrest Gump", null }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Movies");
        }
    }
}
