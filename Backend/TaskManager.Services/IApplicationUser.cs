using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Models;
using TaskManager.ViewModels.Common;

namespace TaskManager.Services
{
    public interface IApplicationUser
    {
        public Task<RAuthenticate> Authenticate(AuthUserVm auth);
        public Task<RAuthenticate> GoogleAuthenticate(string idToken);
    }
}
