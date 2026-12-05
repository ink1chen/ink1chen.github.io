---
title: "CTF Jar 题调试踩坑记录"
description: "记录调试 Spring Boot Jar 题时如何定位并调用指定类、指定方法，以及遇到的一个坑点。"
pubDatetime: 2024-10-26T00:00:00+08:00
tags:
  - CTF
  - Java
  - Jar
draft: false
hideEditPost: true
---

最近在学习java安全相关，下载了p神的一个靶场，下面说说解决调取spring boot jar包指定类指定方法的办法。

下载

https://www.leavesongs.com/media/attachment/2018/11/23/challenge-0.0.1-SNAPSHOT.jar

导入jar包看这篇



[ctf-idea调试jar包_ctf给一个jar文件-CSDN博客](https://blog.csdn.net/qq_44418229/article/details/135874686)



只提一个坑点

![image-20241026183249384](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241026183249384.png?imageMogr2/format/webp)



```c++
-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005
    修改为
-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=127.0.0.1:5005

    
    运行
java -agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=127.0.0.1:5005 -jar challenge-0.0.1-SNAPSHOT.jar
```

```c++
注意会启动在8080端口，你要用bp记得改bp端口
```



下面说说网上没有的一个坑点，就是我要导入这个jar包的指定类该怎么做呢，直接看我的步骤吧，



把解压jar包的文件夹复制到另外一个文件夹里面

![image-20241026183614977](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241026183614977.png?imageMogr2/format/webp)

把BOOT-INF classes 下的io开头的包名文件

以及BOOT-INF lib文件夹复制出来到解压文件夹的根目录



![image-20241026183705028](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241026183705028.png?imageMogr2/format/webp)



把这些文件夹添加到zip到当中，然后在修改后缀名为jar，把压缩后的jar文件和lib文件复制到另外一个项目的文件夹中



然后添加jar包和lib文件夹依赖

![image-20241026183909834](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241026183909834.png?imageMogr2/format/webp)





![image-20241026183819181](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241026183819181.png?imageMogr2/format/webp)



可以看到idea已经认出来包名了，

![image-20241026183928579](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241026183928579.png?imageMogr2/format/webp)



网上搜到的相关教程都是让重新打包jar包，除去掉boot-inf文件夹，没有相关文章，所以写下这个为大家节省时间
