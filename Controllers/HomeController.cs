using Microsoft.AspNetCore.Mvc;
using pwa_demo.Models;

namespace pwa_demo.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = HttpContext.TraceIdentifier });
        }

        [HttpPost]
        public IActionResult AddTask([FromBody] TaskModel task)
        {
            if (ModelState.IsValid)
            {
                // In real application, you would save to database
                task.Id = Guid.NewGuid().ToString();
                task.CreatedAt = DateTime.Now;
                
                return Json(new { success = true, task = task });
            }
            
            return Json(new { success = false, errors = ModelState.Values.SelectMany(v => v.Errors) });
        }

        [HttpGet]
        public IActionResult GetTasks()
        {
            // In real application, you would get from database
            var tasks = new List<TaskModel>
            {
                new TaskModel { Id = "1", Title = "Learn PWA", Description = "Understand Progressive Web App concepts", IsCompleted = false, CreatedAt = DateTime.Now.AddDays(-1) },
                new TaskModel { Id = "2", Title = "Work with .NET", Description = "Develop .NET MVC application", IsCompleted = true, CreatedAt = DateTime.Now.AddDays(-2) },
                new TaskModel { Id = "3", Title = "Demo PWA + .NET", Description = "Create demo combining PWA and .NET MVC", IsCompleted = false, CreatedAt = DateTime.Now.AddDays(-3) }
            };

            return Json(tasks);
        }
    }
}
