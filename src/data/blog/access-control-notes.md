---
title: "一种越权漏洞挖掘思路"
description: "前后端分离 Java 站点的一种通用逻辑漏洞挖掘思路：通过可控用户属性实现越权与权限提升。"
pubDatetime: 2025-05-15T00:00:00+08:00
tags:
  - 越权
  - Web安全
  - 漏洞挖掘
draft: false
hideEditPost: true
---

2026.12.5 review 

```
其实这里之前说的就是批量赋值漏洞问题。，不过例子里面的是从22年到25年。
```



## 前后端分离背景下java站点的一种通用逻辑漏洞挖掘思路             



### 1.某系统





![image-20261205213323751](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205213323751.png?imageMogr2/format/webp)

是一个正常用户注册界面



账户类型有这两种



![image-20261205213343904](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205213343904.png?imageMogr2/format/webp)



参数值为b1,b4

![image-20240510175431873](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510175431873.png?imageMogr2/format/webp)





注册数据包长这个样子



![image-20261205213455911](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205213455911.png?imageMogr2/format/webp)



其中user.usertype=b1,也就是注册用户类型我们可控。



我们尝试注册b2  b3

发现都注册成功了，并且成功登录，且是后台管理用户权限。



我们不妨思考下这里的逻辑思路是什么。

代码写入我们输入的usertype到用户属性中，usertype有 b1~b4

登录后台鉴权根据用户的usertype，我们改为了管理的usertype导致注册管理员账户



### 2.某政府

登录口长这样。



![image-20240510175914392](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510175914392.png?imageMogr2/format/webp)



看到注册按钮，但是即使没有注册按钮，还是建议各位师傅试下register的路由，或者加到扫描工具里面



我们正常注册一个账户看看



![image-20240510195202384](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510195202384.png?imageMogr2/format/webp)

这里漏洞已经修复但是不影响我们说思路

之前的返回包是

会返回我们注册之后的信息，显示已经提交注册，请等待审核。





正常我们这里就没什么办法了，但是看到json返回包里面存在一个"status":0的参数，我们猜想这个参数就是账户是否被审核激活的选项



于是尝试在原先数据包增加status参数值为1



![image-20240510195218962](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510195218962.png?imageMogr2/format/webp)

成功返现我们修改了参数值，之后就可以正常登录后台了无需被审核了。



### 3.某企业

首先注册一个账户抓包



![image-20240510180429385](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510180429385.png?imageMogr2/format/webp)



![image-20240510180443113](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510180443113-redacted.png?imageMogr2/format/webp)



抓包，观察到userStatus参数，将0修改为1，可以修改某系用户属性，这很轻易，我们不说了。



我们登录之后到个人信息界面查看个人信息看看返回参数





![image-20240510180816948](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510180816948.png?imageMogr2/format/webp)

几个关键参数我们注意下，

参数authed是否实名认证，参数userType用户类型，参数balance用户余额



我们再来看看我们此时修改用户信息是怎样的



![image-20240510181801628](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510181801628-redacted.png?imageMogr2/format/webp)



我们可以看到我们可控authed，修改authed为1之后访问用户发现成功实名认证。



那我们思考下可不可以进一步扩大危害，

我们尝试增加balance字段修改金钱

![image-20240510195302862](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510195302862.png?imageMogr2/format/webp)







![image-20240510182938556](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510182938556.png?imageMogr2/format/webp)



成功实现了余额的刷取



我们思考下为什么会产生这种漏洞

我还没学过java的具体开发，这里说下我的理解



我们借助一个swagger接口来理解



![image-20240510183751059](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510183751059.png?imageMogr2/format/webp)



可以看到这是一个swagger的接口，现在大多数站点都是javaspringboot下借助api接口进行数据交换，实现前后端分离。



我们注意下这里的definitions，就是定义的一些对象



我们着重看下user对象



![image-20240510183930990](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510183930990.png?imageMogr2/format/webp)



可以看到用户信息的所有字段，这个字段值我们在用户查询个人信息也能获取到。



开发人员在java springboot接口开发过程中，这里以修改个人信息的接口为例，与之前不同的是，之前是以get，post接受传递参数值，



然后对参数值进行修改。但现在是通过定义一系列对象，比如上述的user对象，大都通过json格式传递对象参数的值，后端修改时获取传递对象参数的值，对对象进行修改。但是某些敏感的参数交由用户可控修改明显是具有很大危害的，比如用户的用户类型，用户余额，用户权限等等所有用户属性。也就是碰到这种接口站，我们可以自定义自己用户的所有已知属性。





利用场景：java站点前后端分离调用api接口传递json数据居多。

功能点位置：用户信息注册，用户信息修改



步骤：

1.访问个人信息主页获取个人信息敏感参数值

2.尝试在修改个人信息或者注册账户的时候

### 4.某银行

1.查看个人资料获取关键字段



GET /**/userdetail?id=**



{"code":200,"success":true,"data":{"auditState":"未实名认证","userId":"","userName":"testuser","userType":"12","isRealName":"0","isSign":"0","profileImg":"","description":"","isFreeze":"0","pwdLevel":"4","signUpTime":"","freezeComments":"","isImport":"0","email":"","phone":"","registerDate":"2024-04-16 23:25:57","roleId":"1"},"msg":"操作成功"}



获取到关键key userType roleId isRealName 



找到修改个人邮箱界面

![image-20240510193813217](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510193813217.png?imageMogr2/format/webp)

修改下自身邮箱抓包





```c
POST /***/updateuser HTTP/1.1

    

{"userId":"*********","email":"test@example.com"}
```





![image-20240510194841179](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510194841179.png?imageMogr2/format/webp)





修改权限



![image-20240510194909924](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510194909924.png?imageMogr2/format/webp)



修改用户类型



![image-20240510194935498](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240510194935498.png?imageMogr2/format/webp)





借此，我们完全可以实现从普通用户到管理用户的权限提升。



也就与案例1 jsp站点遥相呼应。



一种逻辑漏洞挖掘思路的前世今生
