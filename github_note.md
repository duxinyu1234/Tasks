# GitHub 学习笔记
## 1. 什么是Geek，什么是Geek精神
我理解的Geek是热爱技术、喜欢主动钻研、坚持不懈、愿意折腾、喜欢探索底层原理的人。
Geek精神：保持好奇心，自主学习，遇到问题先自己检索尝试，乐于分享知识，追求弄懂事物本质，而不是只满足于“能用”。

## 2. GitHub、Fork、Pull Request理解
- GitHub：基于Git的代码托管平台，可以用来保存代码、管理版本、多人协作开发，也适合存放我的学习笔记。
- Fork：把别人的仓库复制一份到自己账号下，我可以自由修改这份副本，不会影响原作者仓库。
- Pull Request（PR）：我Fork修改完内容之后，发起一个请求，通知原仓库作者，希望他把我的修改合并进原仓库。
学习渠道：本次Geek考核文档。

## 3. GitHub访问缓慢的经历
我现在就遇到了GitHub加载慢、加载失败的情况。
判断：属于国内网络访问GitHub的连通性问题，不是网站本身代码报错。
可以尝试：切换网络、使用加速镜像，不使用翻墙工具。

我还尝试向GPT询问原因，最好虽然登上去了但是还是有点卡卡的，能正常使用（用樱花猫VPN之后要好点）

![GPT解答GitHub访问缓慢的问题](https://cdn.jsdelivr.net/gh/duxinyu1234/Tasks@7322c7e19e724dfff0da03c7911c403dbf5af3a9/images/scr1.png)

## 4. 文档规范
我遵循的规范：
1. 文件使用英文命名，小写；（学长之前说的）
2. Markdown标题层级清晰，#、##依次使用，（其实我觉得ctrl+数字更方便，毕竟每个人想法不一样，还是根据自己的习惯来）
3. 排版整齐，列表分段清晰；
4. 不使用杂乱特殊符号，方便别人阅读。

## 5. Git Bash完整提交推送流程
```bash
# 1. 进入仓库文件夹
cd 你的仓库路径
# 2. 初始化git（第一次才需要）
git init
# 3. 把文件加入暂存区
git add hello.md
# 4. 填写本次提交说明
git commit -m "add hello.md"
# 5. 关联远程仓库
git remote add origin https://github.com/duxinyu1234/Tasks.git
# 6. 推送到远程main分支
git push origin main
```

我还在联想应用商店下载了desktop，其实还可以用GitHub Desktop图形化工具，可视化操作，不用敲命令，适合新手；也可以直接网页上传文件。
缺点：过度依赖图形化工具会不熟悉底层Git命令。
