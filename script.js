
const blogs = [
    {
        title: "Learn HTML Fast",
        category: "Tech",
        author: "Ravi",
        date: "2023-03-11",
        content: "Start with basic tags.",
        image: "img/1.jpg"
    },
    {
        title: "Improve Your Resume",
        category: "Business",
        author: "Sonia",
        date: "2023-05-14",
        content: "Use clear structure.",
        image: "img/2.jpg"
    },
    {
        title: "Color Theory Basics",
        category: "Design",
        author: "Kiran",
        date: "2023-06-01",
        content: "Choose matching colors.",
        image: "img/3.jpg"
    },
    {
        title: "Healthy Study Habits",
        category: "Lifestyle",
        author: "Aman",
        date: "2023-02-21",
        content: "Take small breaks.",
        image: "img/4.jpg"
    },
    {
        title: "Basic CSS Tips",
        category: "Tech",
        author: "Priya",
        date: "2023-05-01",
        content: "Understand selectors.",
        image: "img/5.jpg"
    },
    {
        title: "Why Read Books",
        category: "Lifestyle",
        author: "Rahul",
        date: "2023-01-19",
        content: "Books improve thinking.",
        image: "img/6.jpg"
    },
    {
        title: "Simple UI Layouts",
        category: "Design",
        author: "Manu",
        date: "2023-04-10",
        content: "Use grids and spacing.",
        image: "img/7.jpg"
    },
    {
        title: "Startup Ideas",
        category: "Business",
        author: "Deepa",
        date: "2023-03-15",
        content: "Solve simple problems.",
        image: "img/8.jpg"
    },
    {
        title: "Basics of Animation",
        category: "Design",
        author: "Sam",
        date: "2023-08-12",
        content: "Start with simple motion.",
        image: "img/9.jpg"
    },
    {
        title: "Learn Git Easily",
        category: "Tech",
        author: "Nikhil",
        date: "2023-06-22",
        content: "Practice basic commands.",
        image: "img/10.jpg"
    },
    {
        title: "Time Management",
        category: "Lifestyle",
        author: "Maya",
        date: "2023-03-05",
        content: "Plan your day.",
        image: "img/1.jpg"
    },
    {
        title: "Marketing 101",
        category: "Business",
        author: "Arjun",
        date: "2023-03-13",
        content: "Know your audience.",
        image: "img/2.jpg"
    },
    {
        title: "Writing Clean Code",
        category: "Tech",
        author: "Sana",
        date: "2023-07-02",
        content: "Use simple names.",
        image: "img/3.jpg"
    },
    {
        title: "Tips for Logo Design",
        category: "Design",
        author: "Hari",
        date: "2023-01-12",
        content: "Keep it simple.",
        image: "img/4.jpg"
    },
    {
        title: "Healthy Eating",
        category: "Lifestyle",
        author: "Ayesha",
        date: "2023-03-08",
        content: "Eat more fruits.",
        image: "img/5.jpg"
    },
    {
        title: "Team Work Skills",
        category: "Business",
        author: "Karthik",
        date: "2023-04-19",
        content: "Communicate well.",
        image: "img/6.jpg"
    },
    {
        title: "Learn Flexbox",
        category: "Tech",
        author: "Dev",
        date: "2023-03-30",
        content: "Understand main axis.",
        image: "img/7.jpg"
    },
    {
        title: "Typography Basics",
        category: "Design",
        author: "Neha",
        date: "2023-02-07",
        content: "Choose readable fonts.",
        image: "img/8.jpg"
    },
    {
        title: "Stay Motivated",
        category: "Lifestyle",
        author: "Vishal",
        date: "2023-05-22",
        content: "Set small goals.",
        image: "img/9.jpg"
    },
    {
        title: "Sales Tips",
        category: "Business",
        author: "Anu",
        date: "2023-06-14",
        content: "Understand customer needs.",
        image: "img/10.jpg"
    },
    {
        title: "JavaScript Basics",
        category: "Tech",
        author: "Rohan",
        date: "2023-04-03",
        content: "Learn variables first.",
        image: "img/1.jpg"
    },
    {
        title: "UI Spacing Rules",
        category: "Design",
        author: "Sita",
        date: "2023-05-11",
        content: "Use equal padding.",
        image: "img/2.jpg"
    },
    {
        title: "Simple Life Tips",
        category: "Lifestyle",
        author: "Tom",
        date: "2023-07-21",
        content: "Declutter your room.",
        image: "img/3.jpg"
    },
    {
        title: "Business Growth",
        category: "Business",
        author: "Vivek",
        date: "2023-02-17",
        content: "Focus on quality.",
        image: "img/4.jpg"
    },
    {
        title: "Intro to APIs",
        category: "Tech",
        author: "Imran",
        date: "2023-06-29",
        content: "APIs connect apps.",
        image: "img/5.jpg"
    },
    {
        title: "Design Inspiration",
        category: "Design",
        author: "Rina",
        date: "2023-01-30",
        content: "Look at real apps.",
        image: "img/6.jpg"
    },
    {
        title: "Mental Fitness",
        category: "Lifestyle",
        author: "Jiya",
        date: "2023-03-12",
        content: "Relax your mind.",
        image: "img/7.jpg"
    },
    {
        title: "Finance Planning",
        category: "Business",
        author: "Aadi",
        date: "2023-02-25",
        content: "Track your expenses.",
        image: "img/8.jpg"
    },
    {
        title: "Learn React",
        category: "Tech",
        author: "Suman",
        date: "2023-05-19",
        content: "Start with components.",
        image: "img/9.jpg"
    },
    {
        title: "Poster Design Tips",
        category: "Design",
        author: "Lara",
        date: "2023-06-08",
        content: "Use large headings.",
        image: "img/10.jpg"
    },
    {
        title: "Daily Habits",
        category: "Lifestyle",
        author: "Kavya",
        date: "2023-04-09",
        content: "Wake up early.",
        image: "img/1.jpg"
    },
    {
        title: "Customer Support",
        category: "Business",
        author: "Sunny",
        date: "2023-07-04",
        content: "Listen carefully.",
        image: "img/2.jpg"
    },
    {
        title: "Debugging Tips",
        category: "Tech",
        author: "Nina",
        date: "2023-03-16",
        content: "Check error logs.",
        image: "img/3.jpg"
    },
    {
        title: "Illustration Basics",
        category: "Design",
        author: "Leo",
        date: "2023-02-28",
        content: "Start with rough shapes.",
        image: "img/4.jpg"
    },
    {
        title: "Fitness at Home",
        category: "Lifestyle",
        author: "Alan",
        date: "2023-01-25",
        content: "Do simple exercises.",
        image: "img/5.jpg"
    },
    {
        title: "Build Leadership",
        category: "Business",
        author: "Joseph",
        date: "2023-05-07",
        content: "Guide your team.",
        image: "img/6.jpg"
    },
    {
        title: "Backend Basics",
        category: "Tech",
        author: "Kishore",
        date: "2023-04-25",
        content: "Know servers.",
        image: "img/7.jpg"
    },
    {
        title: "Better UX Writing",
        category: "Design",
        author: "Anita",
        date: "2023-06-17",
        content: "Write simple text.",
        image: "img/8.jpg"
    },
    {
        title: "Positive Mind",
        category: "Lifestyle",
        author: "Aju",
        date: "2023-03-29",
        content: "Think good things.",
        image: "img/9.jpg"
    }


];

function renderBlogs() {

    const container = document.getElementById("blogContainer");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    // clear old cards
    container.innerHTML = "";
    blogs.filter(b => b.title.toLowerCase().includes(search) &&   // search match
        (category === "" ? true : b.category === category)  // category match
    )

        .forEach(blog => {
            const card = document.createElement("div");
            card.className = "blog-item";

            // use template string to put image + content inside card
            card.innerHTML = `<img src="${blog.image}" class="blog-img">
            <div class="blog-content-wrapper">
                <h3 class="blog-title">${blog.title}</h3>
                <div class="blog-meta">${blog.author} | ${blog.date} | ${blog.category}</div>
                <div class="blog-text">${blog.content}</div>
            </div>`;

            // add card to page
            container.appendChild(card);
        });
}

// run once when page loads
renderBlogs();
