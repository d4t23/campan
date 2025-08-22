

document.querySelector('.menu-icon').addEventListener('click', () => {
    const menu = document.querySelector('.menu');
    if (menu.style.left === '-250px') {
        menu.style.left = '0px';
    } else {
        menu.style.left = '-250px';
    }
});

document.getElementById("auth-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Logged in successfully!");
    window.location.href = "forum.html";  // Redirect to the forum page
});

document.getElementById("register-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Registration successful!");
    window.location.href = "forum.html";  // Redirect to the forum page
});

document.getElementById("comment-form").addEventListener("submit", function(e) {
    e.preventDefault();
    let commentText = document.getElementById("comment").value;
    if (commentText.trim()) {
        let commentContainer = document.getElementById("discussion-container");
        let newComment = document.createElement("div");
        newComment.classList.add("comment");
        newComment.innerHTML = `<p>${commentText}</p>`;
        commentContainer.appendChild(newComment);
        document.getElementById("comment").value = "";  // Clear the comment input
    }
});

