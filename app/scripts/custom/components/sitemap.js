document.addEventListener("DOMContentLoaded", () => {
  const col1Links = document.querySelectorAll(".sitemap-list .column-1 li");
  const col2Lists = document.querySelectorAll(".sitemap-list .column-2");
  const col3Lists = document.querySelectorAll(".sitemap-list .column-3");

  document.querySelectorAll(".sitemap-list li[data-target]").forEach(li => {
    li.classList.add("has-submenu");
  });

  function clearColumnLists(lists) {
    lists.forEach(list => {
      list.classList.add("d-none");
      list.classList.remove("d-block"); // مهم جداً علشان ما تتراكمش القوائم
    });
  }

  function showListByParent(lists, parentAttr, target) {
    lists.forEach(list => {
      if (list.dataset[parentAttr] === target) {
        list.classList.remove("d-none");   // إظهار العنصر
        list.classList.add("d-block");     // مع تطبيق نمط العرض
      }
    });
  }

  // أول عمود (Parent)
  col1Links.forEach(item => {
    item.addEventListener("click", (e) => {
      const target = item.dataset.target;
      if (target) {
        e.preventDefault();
        clearColumnLists(col2Lists);
        clearColumnLists(col3Lists);
        showListByParent(col2Lists, "parent", target);
      }
    });
  });

  // عمود الأطفال (Child)
  col2Lists.forEach(list => {
    list.querySelectorAll("li").forEach(li => {
      li.addEventListener("click", (e) => {
        const target = li.dataset.target;
        if (target) {
          e.preventDefault();
          clearColumnLists(col3Lists);
          showListByParent(col3Lists, "parent", target);
        }
      });
    });
  });

  // إخفاء الأعمدة في البداية
  clearColumnLists(col2Lists);
  clearColumnLists(col3Lists);
});
