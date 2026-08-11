using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Enums;

namespace TaskManager.Models
{
    public class ApplicationUser : IdentityUser
    {
        [Column(TypeName = "VARCHAR(50)")]
        public string FullName { get; set; }
        public string Address { get; set; }
        public string City { get; set; }
        public DateTime? CreatedOn { get; set; }
    }
}
