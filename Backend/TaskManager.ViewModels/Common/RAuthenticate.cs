using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Enums;

namespace TaskManager.ViewModels.Common
{
    public class RAuthenticate
    {
        public bool Success { get; set; }
        public string Token { get; set; }
        public string FullName { get; set; }
    }
}
