using Microsoft.EntityFrameworkCore;
using MovieManagement.Data.Entities;

namespace MovieManagement.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Movie> Movies { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Seed some initial movie data
        modelBuilder.Entity<Movie>().HasData(
            new Movie
            {
                Id = 1,
                Title = "The Shawshank Redemption",
                Genre = "Drama",
                Rating = 9.3m,
                PosterUrl = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Movie
            {
                Id = 2,
                Title = "The Godfather",
                Genre = "Crime",
                Rating = 9.2m,
                PosterUrl = "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Movie
            {
                Id = 3,
                Title = "The Dark Knight",
                Genre = "Action",
                Rating = 9.0m,
                PosterUrl = "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Movie
            {
                Id = 4,
                Title = "Inception",
                Genre = "Sci-Fi",
                Rating = 8.8m,
                PosterUrl = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Movie
            {
                Id = 5,
                Title = "Forrest Gump",
                Genre = "Drama",
                Rating = 8.8m,
                PosterUrl = "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500",
                CreatedAt = DateTime.UtcNow
            }
        );
    }
}
