using System.ComponentModel.DataAnnotations;

namespace MovieManagement.Service.DTOs;

public class MovieDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Genre { get; set; }
    public decimal? Rating { get; set; }
    public string? PosterUrl { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}

public class CreateMovieDto
{
    [Required(ErrorMessage = "Title is required")]
    [MaxLength(200, ErrorMessage = "Title cannot exceed 200 characters")]
    public string Title { get; set; } = string.Empty;

    [MaxLength(100, ErrorMessage = "Genre cannot exceed 100 characters")]
    public string? Genre { get; set; }

    [Range(0, 10, ErrorMessage = "Rating must be between 0 and 10")]
    public decimal? Rating { get; set; }

    [MaxLength(500, ErrorMessage = "Poster URL cannot exceed 500 characters")]
    public string? PosterUrl { get; set; }
}

public class UpdateMovieDto
{
    [Required(ErrorMessage = "Title is required")]
    [MaxLength(200, ErrorMessage = "Title cannot exceed 200 characters")]
    public string Title { get; set; } = string.Empty;

    [MaxLength(100, ErrorMessage = "Genre cannot exceed 100 characters")]
    public string? Genre { get; set; }

    [Range(0, 10, ErrorMessage = "Rating must be between 0 and 10")]
    public decimal? Rating { get; set; }

    [MaxLength(500, ErrorMessage = "Poster URL cannot exceed 500 characters")]
    public string? PosterUrl { get; set; }
}
