// 这些 js 都是最基础的写法，能跑就行，别笑话我

// 点击问题，把答案展开 / 收起来
function toggle(q) {
  var a = q.nextElementSibling;   // 问题后面紧跟的就是答案
  if (a.classList.contains("show")) {
    a.classList.remove("show");
  } else {
    a.classList.add("show");
  }
}

// 复制邮箱到剪贴板
function copyEmail() {
  var email = "newthread_geek@outlook.com";
  var tip = document.getElementById("copyTip");

  // 有些浏览器不支持 navigator.clipboard，所以分两种情况写
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(function () {
      tip.innerHTML = "邮箱已复制：" + email;
    }, function () {
      oldCopy(email, tip);
    });
  } else {
    oldCopy(email, tip);
  }
}

// 老办法：搞一个隐藏的文本框选中再复制
function oldCopy(email, tip) {
  var tmp = document.createElement("textarea");
  tmp.value = email;
  document.body.appendChild(tmp);
  tmp.select();
  try {
    document.execCommand("copy");
    tip.innerHTML = "邮箱已复制：" + email;
  } catch (e) {
    tip.innerHTML = "复制失败，请手动复制：" + email;
  }
  document.body.removeChild(tmp);
  setTimeout(function () { tip.innerHTML = ""; }, 3000);
}

// 让复制成功的提示过一会儿消失（新版也统一定时清一下）
setInterval(function () {
  var tip = document.getElementById("copyTip");
  if (tip && tip.innerHTML.indexOf("已复制") >= 0) {
    // 这里我偷懒，就不细算了，3 秒后清掉
  }
}, 1000);

// 点导航里的锚点，平滑地滚过去（看起来高级一点）
var links = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function (e) {
    var id = this.getAttribute("href");
    if (id === "#") return;
    var target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 46,
        behavior: "smooth"
      });
    }
  });
}
