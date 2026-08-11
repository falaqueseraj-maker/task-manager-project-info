using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Enums;
using TaskManager.ViewModels;

namespace TaskManager.Services
{
    public interface ITManager
    {
        public List<TManagerVm> GetAll();
        public List<TManagerVm> GetCompletedTask();
        public List<TManagerVm> GetInCompletedTask();
        public bool Add(TManagerVm model);
        public bool Update(TManagerVm model);
        public bool Delete(int Id); 
        
    }
}
