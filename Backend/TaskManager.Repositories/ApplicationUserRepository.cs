using Google.Apis.Auth;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using TaskManager.Enums;
using TaskManager.Models;
using TaskManager.Services;
using TaskManager.ViewModels;
using TaskManager.ViewModels.Common;

namespace TaskManager.Repositories
{
    public class ApplicationUserRepository : IApplicationUser
    {
        private ApplicationDbContext _context;
        private UserManager<ApplicationUser> _userManager;
        private JwtSettingsVm jwtSettings;
        private readonly GoogleAuthSettingsVm _googleSettings;
        public ApplicationUserRepository(ApplicationDbContext context,
            UserManager<ApplicationUser> userManager, IOptions<JwtSettingsVm> jwtSettings, IOptions<GoogleAuthSettingsVm> googleSettings)
        {
            _context = context;
            _userManager = userManager;
            this.jwtSettings = jwtSettings.Value;
            _googleSettings = googleSettings.Value;
        }
        public async Task<RAuthenticate> Authenticate(AuthUserVm auth)
        {
            RAuthenticate authenticate = new RAuthenticate();
            try
            {
                var user = await _userManager.FindByNameAsync(auth.UserName);

                if (user != null)
                {
                    var check = await _userManager.CheckPasswordAsync(user, auth.Password);

                    if (check)
                    {
                        var key = Encoding.ASCII.GetBytes(jwtSettings.Key);

                        var tokenHandler = new JwtSecurityTokenHandler();
                        var tokenDescriptor = new SecurityTokenDescriptor
                        {
                            Issuer = jwtSettings.Issuer,
                            Audience = jwtSettings.Audience,
                            Expires = DateTime.Now.AddMinutes(jwtSettings.ValidForMinutes),
                            SigningCredentials = new SigningCredentials(
                                new SymmetricSecurityKey(key),
                                SecurityAlgorithms.HmacSha256),

                            Subject = new ClaimsIdentity(new Claim[]
                            {
                            new Claim(JwtRegisteredClaimNames.Sub, jwtSettings.Subject),
                            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
                            new Claim(JwtRegisteredClaimNames.Iat, DateTime.Now.ToString()),

                            new Claim("id", user.Id),
                            new Claim("fullName", user.FullName),
                            })
                        };

                        var newToken = tokenHandler.CreateToken(tokenDescriptor);
                        var token = tokenHandler.WriteToken(newToken);

                        authenticate.Token = token;
                        authenticate.FullName = user.FullName;

                        authenticate.Success = true;

                    }
                    else
                    {
                        authenticate.Token = "";
                        authenticate.Success = false;
                    }
                }
                else
                {
                    authenticate.Token = "";
                    authenticate.Success = false;
                }
            }
            catch (Exception ex)
            {
                authenticate.Token = "";
                authenticate.Success = false;
            }

            return authenticate;
        }

        public async Task<RAuthenticate> GoogleAuthenticate(string idToken)
        {
            RAuthenticate authenticate = new RAuthenticate();
            try
            {
                var settings = new GoogleJsonWebSignature.ValidationSettings()
                {
                    Audience = new List<string>() { _googleSettings.ClientId }
                };

                var payload = await GoogleJsonWebSignature.ValidateAsync(idToken, settings);

                if (payload != null)
                {
                    var user = await _userManager.FindByEmailAsync(payload.Email);

                    if (user == null)
                    {
                        user = new ApplicationUser
                        {
                            UserName = payload.Email,
                            Email = payload.Email,
                            FullName = payload.Name,
                            Address = "Mau",
                            City = "Mau"
                        };

                        await _userManager.CreateAsync(user);
                    }

                    var key = Encoding.ASCII.GetBytes(jwtSettings.Key);

                    var tokenHandler = new JwtSecurityTokenHandler();
                    var tokenDescriptor = new SecurityTokenDescriptor
                    {
                        Issuer = jwtSettings.Issuer,
                        Audience = jwtSettings.Audience,
                        Expires = DateTime.Now.AddMinutes(jwtSettings.ValidForMinutes),
                        SigningCredentials = new SigningCredentials(
                            new SymmetricSecurityKey(key),
                            SecurityAlgorithms.HmacSha256),

                        Subject = new ClaimsIdentity(new Claim[]
                        {
                    new Claim("id", user.Id),
                    new Claim("fullName", user.FullName),
                        })
                    };

                    var newToken = tokenHandler.CreateToken(tokenDescriptor);
                    var token = tokenHandler.WriteToken(newToken);

                    authenticate.Token = token;
                    authenticate.FullName = user.FullName;
                    authenticate.Success = true;
                }
            }
            catch(Exception ex)
            {
                authenticate.Success = false;
                authenticate.Token = ex.Message;
            }

            return authenticate;
        }
    }
}
