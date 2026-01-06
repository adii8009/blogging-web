
let blogs = JSON.parse(localStorage.getItem("blogs")) || [];


if (document.getElementById("blog-title")) {
    const title = localStorage.getItem("title");
    const author = localStorage.getItem("author");
    const content = localStorage.getItem("content");

    if (title) {
        document.getElementById("blog-title").innerText = title;
        document.getElementById("blog-author").innerText = author;
        document.getElementById("blog-content").innerText = content;
    }
}


function openBlog(id) {
    
    const selectedBlog = blogs.find(b => b.id === id);
    
    if (selectedBlog) {
        localStorage.setItem("title", selectedBlog.title);
        localStorage.setItem("author", `By ${selectedBlog.author}`);
        localStorage.setItem("content", selectedBlog.content);
        
        window.location.href = "blog.html";
    }
}

function addBlog(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    blogs.push({
        id: Date.now(),
        title: title,
        content: content,
        author: "Admin"
    });

    localStorage.setItem("blogs", JSON.stringify(blogs));
    window.location.href = "index.html";
}

function loadBlogs() {
    const container = document.getElementById("bloglist");
    
    if (!container) return; 

    container.innerHTML = ""; 
    blogs.forEach(blog => {
        container.innerHTML += `
            <div class="card">
                <h3>${blog.title}</h3>
                <p>By ${blog.author}</p>
                <p>${blog.content.substring(0, 80)}...</p>
                <button onclick="openBlog(${blog.id})">Read More</button>
            </div>
        `;
    });
}


if (document.getElementById("bloglist")) {
    loadBlogs();
}