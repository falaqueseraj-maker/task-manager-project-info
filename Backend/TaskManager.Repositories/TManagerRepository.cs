using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Enums;
using TaskManager.Models;
using TaskManager.Services;
using TaskManager.ViewModels;

namespace TaskManager.Repositories
{
    public class TManagerRepository :ITManager
    {
        private ApplicationDbContext context;
        public TManagerRepository(ApplicationDbContext _context)
        {
            context = _context;
        }
        public List<TManagerVm> GetAll()
        {
            List<TManagerVm> vmList = new List<TManagerVm>();
            var result = context.TManagers.AsNoTracking().ToList();
            foreach (var item in result)
            {
                TManagerVm taskVm = new TManagerVm
                {
                    Id = item.Id,
                    Name = item.Name,
                    Details = item.Details,
                    Status = item.Status
                };
                vmList.Add(taskVm);
            }
            return vmList;
        }
        public List<TManagerVm> GetCompletedTask()
        {
            List<TManagerVm> vmList = new List<TManagerVm>();
            var result = context.TManagers.AsNoTracking()
                .Where(e => e.Status == EStatus.Completed)
                .ToList();
            foreach (var item in result)
            {
                TManagerVm taskVm = new TManagerVm
                {
                    Id = item.Id,
                    Name = item.Name,
                    Details = item.Details,
                    Status = item.Status
                };
                vmList.Add(taskVm);
            }
            return vmList;
        }
        public List<TManagerVm> GetInCompletedTask()
        {
            List<TManagerVm> vmList = new List<TManagerVm>();
            var result = context.TManagers.AsNoTracking()
                .Where(e => e.Status == EStatus.NotCompleted)
                .ToList();
            foreach (var item in result)
            {
                TManagerVm taskVm = new TManagerVm
                {
                    Id = item.Id,
                    Name = item.Name,
                    Details = item.Details,
                    Status = item.Status
                };
                vmList.Add(taskVm);
            }
            return vmList;
        }
        public bool Add(TManagerVm model)
        {
            TManager manager = new TManager
            {
                Name = model.Name,
                Details = model.Details,
                Status = model.Status,
            };
            context.TManagers.Add(manager);
            var result = context.SaveChanges() > 0;
            return result;
        }
        public bool Update(TManagerVm model)
        {
            var update = context.TManagers.Find(model.Id);
            update.Name = model.Name;
            update.Details = model.Details;
            update.Status = model.Status;

            context.TManagers.Update(update);
            var result = context.SaveChanges() > 0;
            return result;
        }
        public bool Delete(int Id)
        {
            var check = context.TManagers.Find(Id);
            if (check != null)
            {
                context.TManagers.Remove(check);
                var result = context.SaveChanges() > 0;
                return result;
            }
            else
            {
                return false;
            }
        }
    }
}
