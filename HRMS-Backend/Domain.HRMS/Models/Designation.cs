using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.HRMS.Models
{
    public class Designation : BaseEntity
    {
        public string Name { get; set; }
        public bool IsActive { get; set; }
    }
}
