using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Enums;

namespace TaskManager.ViewModels
{
    public class TManagerVm
    {
        public int? Id { get; set; }
        public string Name { get; set; }
        public string Details { get; set; }
        public EStatus Status { get; set; }
    }
}
