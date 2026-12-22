document.getElementById("viewMoreBtn").addEventListener("click", function(e) 
   {
  e.preventDefault();
  const extraBlogs = document.querySelectorAll(".extra-blog");

  const hidden = Array.from(extraBlogs).some(card => card.classList.contains("d-none"));
  if (hidden) 
  {
    extraBlogs.forEach(card => card.classList.remove("d-none"));
    this.innerHTML = 'Visit All Blogs &ensp; <i class="fa-solid fa-angle-right"></i>';
  } 
  else 
  {
    window.location.href = "https://www.scoutagentics.com/blog/";
  }
});