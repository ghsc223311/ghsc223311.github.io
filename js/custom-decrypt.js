window.addEventListener("hexo-blog-decrypt", function () {
  // 恢復文章目錄
  const toc = document.querySelector("#card-toc .toc-div-class");
  if (toc) {
    toc.style.display = "block";
  }

  // 重新初始化圖片放大功能
  if (typeof anzhiyu !== "undefined") {
    anzhiyu.loadLightbox(
      document.querySelectorAll(
        "#article-container img:not(.no-lightbox)"
      )
    );
  }
});