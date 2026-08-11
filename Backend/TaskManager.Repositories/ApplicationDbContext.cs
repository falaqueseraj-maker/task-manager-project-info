using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Enums;
using TaskManager.Models;

namespace TaskManager.Repositories
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }
        public DbSet<ApplicationUser> ApplicationUsers { get; set; }
        public DbSet<TManager> TManagers { get; set; }
        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
           
            var hasher = new PasswordHasher<ApplicationUser>();

            builder.Entity<ApplicationUser>().HasData(new ApplicationUser
            {
                Id = "falaque",
                UserName = "falaque",
                NormalizedUserName = "falaque",
                Email = "info@coders.com",
                FullName = "Falaque Seraj",
                Address = "Mau",
                PhoneNumber = "7896541230",
                City = "Mau",

                PasswordHash = hasher.HashPassword(null, "Falaque@2020")
            });

        }
    }
}
