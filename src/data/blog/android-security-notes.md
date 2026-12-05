---
title: "Android 安全学习"
description: "Android 安全学习笔记：逆向工具、Frida、Java 层逆向与常见漏洞分析。"
pubDatetime: 2025-05-06T00:00:00+08:00
tags:
  - Android
  - 安全
  - 逆向
draft: false
hideEditPost: true
---

主要为了解决app 抓包 参数加密，以及学习一些android的漏洞挖掘及攻防技术







## newnew

原来用Oneplus6 frida的spwan模式有问题，重新刷了pixel镜像

[全新动态分区！一加6/6T刷入PixelExperience教程!_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV1HP411x7GA/?spm_id_from=333.337.search-card.all.click)



先面具root一下

/storage/emulated/0/Download/tmp/magisk_patched-30200_mYMvm.img



https://www.bilibili.com/video/BV1yWbtzrEBs/?spm_id_fro=333.337.search-card.all.click&vd_source=a8b6186c2ea432e5b17130118eb921c1



proxy droid

[Release 优化安装包大小 · zzzzfeng/proxydroid](https://github.com/zzzzfeng/proxydroid/releases/tag/v1.0.1)



proxydroid不支持目前环境

换httpcarry



```bash
frida-ps -U -a
```

```bash
netstat -tulpn | grep 27042

kill -9 31917


```



## new

[CreditTone (stephen)](https://github.com/CreditTone/hooker)

看着这个项目还行，收集主流的js，windows下安装使用有如下坑点

```verilog
需要安装wsl ubuntu默认在c盘 cn.bing.com搜索如何迁移到d盘（c盘够大的忽略）

wsl需要镜像换源，或者使用clash 放一个Lan的代理加速

我的手机是oneplus6 本来能用的是firda-15.2.2 wsl中使用hooker需要修改hooker.py使用我的frida-server（具体见github使用自定义sevrer说明）版本。并且默认wsl 中的frida版本是16.2需要手动卸载安装之后才能使用。

注意frida-server和电脑端python的版本的都是有对应的，具体服务端安装了啥要问豆包安装具体的对应版本。


```





```bash
frida -U -f com.actorn.netcapture -l 1.js --no-pause
```



```bash
frida -U -n com.actorn.netcapture -l 1.js
```



[通过漏洞靶场学习Android应用安全-先知社区](https://xz.aliyun.com/news/16361)



[安卓应用安全靶场 | Risuxx's blog](https://risuxx.github.io/2020/07/19/安卓应用安全靶场/)

[安卓app练习靶场DIVA_app靶场-CSDN博客](https://blog.csdn.net/led_usk/article/details/145585095)

[一种对QUIC协议的抓包方案（拿某知名APP练手）-Android安全-看雪-安全社区|安全招聘|kanxue.com](https://bbs.kanxue.com/thread-281892.htm)



https://github.com/DERE-ad2001/Frida-Labs)





```verilog
Java.perform(function () {
    // 找到目标枚举类
    var LanguageToast = Java.use('jd.wjlogin_sdk.util.LanguageToast');
    // 获取 Throwable 类用于打印栈跟踪
    var Throwable = Java.use('java.lang.Throwable');
    
    // hook 静态方法 getToastMsg
    LanguageToast.getToastMsg.implementation = function (code) {
        // 打印入参
        console.log('[getToastMsg] 入参 code: ' + code);
        
        // 打印调用栈
        console.log('[getToastMsg] 调用栈:');
        var stackTrace = Throwable.$new().getStackTrace();
        for (var i = 0; i < stackTrace.length; i++) {
            console.log('  ' + stackTrace[i].toString());
        }
        
        // 调用原方法获取返回值
        var originalResult = this.getToastMsg(code);
        
        // 打印原返回值
        console.log('[getToastMsg] 原返回值: ' + originalResult);
        
        // 可以自定义返回值
        // originalResult = "Hooked: 网络请求失败";
        
        return originalResult;
    };
});

```



```verilog
adb shell dumpsys activity top | grep ACTIVITY
```

![image-20250809160401490](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250809160401490.png?imageMogr2/format/webp)











## 安卓基础

### 逆向工具

![image-20250206214007813](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250206214007813.png?imageMogr2/format/webp)

adb常用命令

​	![image-20250206222202486](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250206222202486.png?imageMogr2/format/webp)



![image-20250207134303559](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207134303559.png?imageMogr2/format/webp)



![image-20250207134607598](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207134607598.png?imageMogr2/format/webp)



![image-20250207134850717](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207134850717.png?imageMogr2/format/webp)

Android目录

```c++
1. data/data目录
  存放用户apk数据的目录，每个apk都有自己的目录，以包名命名
  就是在data/data/目录下，会产生一个跟Package一样的目录
  这是一个私有目录，app只能访问各自的目录，除非root权限

2. data/app目录
用户安装的app存放在这个目录下

3. data/local/tmp
临时目录，权限比较大

4. system/app目录
存放系统自带的app

5. system/lib目录、system/lib64
存放app用到so文件

6. system/bin目录
存放shell命令

7. system/framework目录
Android系统所用到框架，如一些jar文件，XposedBridge.jar

8. sd卡目录 不管手机有没有存储卡都会有这个目录，app操作sd卡目录需要申请权限
/sdcard -> /storage/self/primary
/mnt/sdcard
/storage/emulated/0

```

android调试模拟器异常

最后找到是androidstudio和夜神模拟器bin目录下的adb.exe版本不同

把D:\androidsdk\platform-tools下的adb.exe复制替换到夜神bin目录下，替换nox_adb.exe和adb.exe文件

```c++
夜神bin目录下的adb被添加到了环境变量中
```



![image-20250207184046334](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207184046334.png?imageMogr2/format/webp)



![image-20250207184618221](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207184618221.png?imageMogr2/format/webp)



![image-20250207184942932](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207184942932.png?imageMogr2/format/webp)



打开app执行类的顺序

![image-20250207185713243](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207185713243.png?imageMogr2/format/webp)

如果存在

```c++
<application android:name=".myAppliacation"字样就是先从包名下的这个类开始
```

否则

```c++
按照绑定了android.intent.category.LAUNCHER的类开始，这里图片就是.MainActivity
```

一般加固了app会对application类在代码进行处理对class.dex进行加密解密等处理



![image-20250207190117263](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207190117263.png?imageMogr2/format/webp)



按钮事件的实现方法，

1.layout xml文件中button定义绑定的对应方法

![image-20250207222645030](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207222645030.png?imageMogr2/format/webp)

2.根据上图中的按钮id，把方法绑定到对应的按钮id上面

```c++
Button button = binding.button;
```

![image-20250207223006529](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207223006529.png?imageMogr2/format/webp)

实现函数内的接口

![image-20250207223018595](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207223018595.png?imageMogr2/format/webp)

![image-20250207223038372](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207223038372.png?imageMogr2/format/webp)

3.继承方法二中的接口，实现其中的方法，将类的匿名成员传入

![image-20250207223222380](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207223222380.png?imageMogr2/format/webp)

![image-20250207223231876](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207223231876.png?imageMogr2/format/webp)

4.在MainActivity类中继承按钮接口，实现方法，将本类新的对象或者this传入

![image-20250207223530220](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207223530220.png?imageMogr2/format/webp)

多个按钮 传入进去onclick方法之后可以根据按钮id区分



```c++
Toast.makeText(MainActivity.this,"hello")
```

![image-20250207225228456](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207225228456.png?imageMogr2/format/webp)

```c++
点击按钮之后弹出的提示，可以进行hook，定位关键函数位置
```

TextView

layout xml文件配置

仍然是binding.textView获取组件

![image-20250207225454042](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207225454042.png?imageMogr2/format/webp)

android推荐把字符串存储到资源文件当中，以id的形式引入



![image-20250207225906509](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207225906509.png?imageMogr2/format/webp)

引用

![image-20250207225933550](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207225933550.png?imageMogr2/format/webp)

在代码中引用

![image-20250207230024932](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207230024932.png?imageMogr2/format/webp)

```c++
R.string.字符名称
```

便利

```c++
更改语言包方便
更改文字方便
```

通过硬编码定位字符串位置

![image-20250207231027867](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250207231027867.png?imageMogr2/format/webp)

[Android中使用switch-case遇到case R.id.xxx报错_android switch case-CSDN博客](https://blog.csdn.net/qq_56385479/article/details/136320953)



```c++
package com.ink.demo;

import androidx.appcompat.app.AppCompatActivity;

import android.annotation.SuppressLint;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.TextView;
import com.ink.demo.R; // 确保引用正确的 R 类
import com.ink.demo.databinding.ActivityMainBinding;

public class MainActivity extends AppCompatActivity implements View.OnClickListener {

    // 加载本地库
    static {
        System.loadLibrary("demo");
    }

    private ActivityMainBinding binding;
    public Button button1;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        binding = ActivityMainBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        // 调用本地方法
        TextView tv = binding.sampleText;
        tv.setText(stringFromJNI());

        button1 = binding.button;
        button1.setOnClickListener(this);
    }

    // 本地方法声明
    public native String stringFromJNI();

    @SuppressLint("NonConstantResourceId")
    @Override
    public void onClick(View v) {
        switch (v.getId()) {
            case R.id.button:
                // 处理按钮点击事件
                binding.sampleText.setText(R.string.clickedstring);
                break;
            default:
                break;
        }
    }
}
```



jadx中字符串位置

代码中步入

![image-20250208111129799](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250208111129799.png?imageMogr2/format/webp)

![image-20250208111136296](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250208111136296.png?imageMogr2/format/webp)

全局搜索地址值即可

![image-20250208110528817](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250208110528817.png?imageMogr2/format/webp)

![image-20250208111204997](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250208111204997.png?imageMogr2/format/webp)



EditText



![image-20250208112631158](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250208112631158.png?imageMogr2/format/webp)



## java层逆向

![image-20250208113011109](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250208113011109.png?imageMogr2/format/webp)

rocapture

Hook的抓包脚本

![image-20250208114138103](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250208114138103.png?imageMogr2/format/webp)

```c++
目前burpsuite代理走的都是http请求，这里主要注意网络传输层面
```

https的请求原理



![image-20250208153449229](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250208153449229.png?imageMogr2/format/webp)

```c++
客户端访问服务器，服务器返回自己的公钥，之后本地客户端用公钥加密之后用来交流的对称密钥，发送给服务器，之后客户端与服务器使用对称密钥来交换
    这样做即利用了非对称加密安全性高，也利用了对称加密速度快传输数据快的特性，安全高效防止传输数据被窃取
```

代理抓包工具相当于在服务器与客户端中间新建了一个代理服务器，先于真实服务器签发给客户端证书，数据交由代理服务器处理之后再由服务器处理

浏览器的证书路径测相当于检测本地浏览器是否导入了相应的受信任证书签发机构，我们像浏览器中导入证书就是为了让浏览器相信代理服务器的证书是受信任的



app端与服务端是同一人员开发，可以判断访问获取的证书是否是自身的(返回的公钥与自身对比)。app端不存在导入受信任的证书这一说。因此绕过app端对证书的判断是抓包检测很重要的一项（服务端也可以判断app证书，双向验证）



[启用uiautomatorviewer出现闪退解决办法_uiautomatorviewer.bat闪退怎么办-CSDN博客](https://blog.csdn.net/mawenzhe96/article/details/124281050)

使用这个判断界面是java层还是h5层



![image-20250401205321267](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250401205321267.png?imageMogr2/format/webp)

[Android_Uiautomatorviewer闪退问题，已解决 - 肥仔鸭 - 博客园](https://www.cnblogs.com/feizaiya/p/17485760.html)

做了还是不太行，但是发现jar文件可以直接点开

![image-20250401221914024](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250401221914024.png?imageMogr2/format/webp)

最终这篇文章解决哎哎



[解决Android-SDK下uiautomatorviewer工具在高版本jdk下打不开的问题，uiautomatorviewer.bat工具启动报错的解决方法_uiautomatorviewer.bat 修复-CSDN博客](https://blog.csdn.net/weixin_49554079/article/details/130013339)

1.定位组件定位代码

![image-20250401224906356](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250401224906356.png?imageMogr2/format/webp)

如果禁止截屏需要hook掉函数

![image-20250401225205962](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250401225205962.png?imageMogr2/format/webp)

得到登录按钮Id

btn_login

jadx全局搜索



![image-20250402191026673](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250402191026673.png?imageMogr2/format/webp)

实习了按钮的接口，实习的接口方法如下

![image-20250402191058052](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250402191058052.png?imageMogr2/format/webp)

2.

搜索发包链接，发包参数

![image-20250402191534330](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250402191534330.png?imageMogr2/format/webp)

hook方法(推荐)

![image-20250402193049895](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250402193049895.png?imageMogr2/format/webp)

![image-20250402192228717](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250402192228717.png?imageMogr2/format/webp)

可以对函数名参数进行加密避免字符串搜索

![image-20250402192900918](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250402192900918.png?imageMogr2/format/webp)

1.hook 标准java加密代码

2.手动hook系统函数，hashmap

3.自制沙盒运行

```
frida -U -f com.dodonew.online -l D:\BaiduNetdiskDownload\byteDance.js
```



```c++
 frida -H 192.168.137.74:27042 -f com.oneplus.camera -l D:\BaiduNetdiskDownload\byteDance.js
```



[app逆向(8)| frida和frida-rpc_frida rpc-CSDN博客](https://blog.csdn.net/qq_40558166/article/details/125880807)

```c++
adb forward tcp:27042 tcp:27042
adb forward tcp:27043 tcp:27043
```

rpc

```c++
# -*- coding: utf-8 -*-
import sys
import frida


def on_message(message, data):
    if message["type"] == "send":  # 当通过send函数发送时，会打印至控制台
        print(u"[*] {0}".format(message["payload"]))
    else:
        print(message)

try:
    with open('hook.js', 'r', encoding='utf-8') as file:
        jsCode = file.read()
except FileNotFoundError:
    print("未找到 hook.js 文件，请检查文件路径。")
    sys.exit(1)

# process = frida.get_remote_device().enumerate_processes()
# print(process)

process = frida.get_remote_device().attach('易小鲨')
script = process.create_script(jsCode)  # 识别JS字符串
script.on("message", on_message)  # 输出 打印
script.load()  # 加载  注入

try:
    with open('D:/st/fuzzDicts-master/userNameDict/userandphone.txt', 'r', encoding='utf-8') as input_file:
        lines = input_file.readlines()
    with open('2.txt', 'w', encoding='utf-8') as output_file:
        for line in lines:
            line = line.strip()  # 去除行尾的换行符
            if line:
                result = script.exports.encode(line, "12345678")
                output_file.write(str(result) + '\n')
except FileNotFoundError:
    print("未找到 D:/st/fuzzDicts-master/userNameDict/userandphone.txt 文件，请检查文件路径。")
except Exception as e:
    print(f"处理文件时出现错误: {e}")

sys.stdin.read()  # 程序等待, 防止程序结束
```



```c++
var encode = function (str, key){
    var result = '';
    Java.perform(function () {
        var targetClass = Java.use("com.yiche.workerstudio.utils.DesUtil2");
        if (targetClass) {
            result = targetClass.encode(str,key);
        } else {
            console.log("未找到 类");
        }
    });
    return result;
}
rpc.exports = {
    encode: encode
}
```

不过有点慢，建议能看复现java层加密代码直接在本机跑，比较麻烦的，在android跑



[Android Activity详解_安卓activity-CSDN博客](https://blog.csdn.net/fjnu_se/article/details/80703815)

```c++
讲了android activity的介绍，学习一下
    
```

[[原创\]Frida-Hook-Java层操作大全-Android安全-看雪-安全社区|安全招聘|kanxue.com](https://bbs.kanxue.com/thread-280758.htm)

```c++
有一个靶场，跟着做下
```

[DERE-ad2001/Frida-Labs：该存储库包含一系列学习 Frida for Android Exploitation 的挑战。](https://github.com/DERE-ad2001/Frida-Labs)

1.

![image-20250405201205612](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405201205612.png?imageMogr2/format/webp)

提示输入





hook的两种模式，这里我们本地跑js脚本用attach模式

[Frida hook零基础教程Frida hook零基础教程 Frida hook零基础教程 Frida hook零基础 - 掘金](https://juejin.cn/post/7139854934928785439)

```c++
  frida hook有两种模式，如下
        1. attach模式
        attach到已经存在的进程，核心原理是ptrace修改进程内存。如果此时进程已经处于调试状态(比如做了反调试)，则会attach失败。
        2. spawn模式
      启动一个新的进程并挂起，在启动的同时注入frida代码，适用于在进程启动前的一些hook，比如hook RegisterNative函数，注入完成后再调用resume恢复进程。   

```

先来找进程

```c++
# -*- coding: utf-8 -*-
import sys
import frida


def on_message(message, data):
    if message["type"] == "send":  # 当通过send函数发送时，会打印至控制台
        print(u"[*] {0}".format(message["payload"]))
    else:
        print(message)

try:
    with open('hook.js', 'r', encoding='utf-8') as file:
        jsCode = file.read()
except FileNotFoundError:
    print("未找到 hook.js 文件，请检查文件路径。")
    sys.exit(1)

process = frida.get_remote_device().enumerate_processes()
print(process)

# process = frida.get_remote_device().attach('Frida 0x1')
# script = process.create_script(jsCode)  # 识别JS字符串
# script.on("message", on_message)  # 输出 打印
# script.load()  # 加载  注入


sys.stdin.read()  # 程序等待, 防止程序结束
```

![image-20250405201546046](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405201546046.png?imageMogr2/format/webp)

这里默认一般都是app的名字

![image-20250405201611146](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405201611146.png?imageMogr2/format/webp)

附加进程

```c++
# -*- coding: utf-8 -*-
import sys
import frida


def on_message(message, data):
    if message["type"] == "send":  # 当通过send函数发送时，会打印至控制台
        print(u"[*] {0}".format(message["payload"]))
    else:
        print(message)

try:
    with open('hook.js', 'r', encoding='utf-8') as file:
        jsCode = file.read()
except FileNotFoundError:
    print("未找到 hook.js 文件，请检查文件路径。")
    sys.exit(1)

# process = frida.get_remote_device().enumerate_processes()
# print(process)

process = frida.get_remote_device().attach('Frida 0x1')
script = process.create_script(jsCode)  # 识别JS字符串
script.on("message", on_message)  # 输出 打印
script.load()  # 加载  注入


sys.stdin.read()  # 程序等待, 防止程序结束
```

AndroidManifest.xml文件中寻找入口类

![image-20250405201742896](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405201742896.png?imageMogr2/format/webp)

```c++
 <activity
            android:name="com.ad2001.frida0x1.MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/> // 带有这两个标签就是入口类
            </intent-filter>
        </activity>

```

![image-20250405202259052](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405202259052.png?imageMogr2/format/webp)

```c++
在activity创建时会触发onCreate方法，随机生成0-100的变量i,由于i在界面创建以后不会更改，我们只需要输出打印(i * 2) + 4的值传入即可
```

这里直接改掉check方法

#### [【FridaHook整理】Frida安装及Hook安卓常用脚本_frida hook-CSDN博客](https://blog.csdn.net/yi_rui_jie/article/details/115462824)

[frida-java层常用模板_frida java.perform-CSDN博客](https://blog.csdn.net/warmful/article/details/112518031)



#### 正常hook

```c++
Java.perform(function () {


    var utils = Java.use('com.ad2001.frida0x1.MainActivity'); //调用类，包名加类名,这里的类就是反编译后的类名
    utils.check.implementation = function (a, b) {
        console.log("Hook Start...");
		return this.check(a,a*2+4)
    }
});
```

2.

![image-20250405203350165](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405203350165.png?imageMogr2/format/webp)

![image-20250405203510108](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405203510108.png?imageMogr2/format/webp)

#### 需要调用静态方法并传入参数


```c++
Java.perform(function () {


    var hook = Java.use('com.ad2001.frida0x2.MainActivity'); //调用类，包名加类名,这里的类就是反编译后的类名
    hook.get_flag(4919)
});
```

直接运行就会执行hook.get_flag(4919)，调用类中的静态方法

![image-20250405204720156](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405204720156.png?imageMogr2/format/webp)

3

![image-20250405204829141](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405204829141.png?imageMogr2/format/webp)

```c++
  if (Checker.code == 512) {

```

Checker定义

```c++
package com.ad2001.frida0x3;

/* loaded from: classes3.dex */
public class Checker {
    static int code = 0;

    public static void increase() {
        code += 2;
    }
}
```

两种思路，第一种直接修改Checker静态变量的值，第二种是调用increase静态方法256次

我们先走第二种

```c++
Java.perform(function () {


    var hook = Java.use('com.ad2001.frida0x3.Checker'); //调用类，包名加类名,这里的类就是反编译后的类名

    for (var i=0;i<256;i++)
    {
        hook.increase()
    }
});
```

之后再点击按钮即可

#### 修改类的静态变量值

```c++
Java.perform(function () {


    var hook = Java.use('com.ad2001.frida0x3.Checker'); //调用类，包名加类名,这里的类就是反编译后的类名
    hook.code.value = 512;
});
```

4.

![image-20250405210522246](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405210522246.png?imageMogr2/format/webp)

#### 获得flag的是非静态方法，且MainActivity不存在相关的类的对象，需要创建一个新的对象调用方法

```c++
Java.perform(function () {


    var hook = Java.use('com.ad2001.frida0x4.Check'); //调用类，包名加类名,这里的类就是反编译后的类名
    var obj = hook.$new(); // 创建新的对象
    send(obj.get_flag(1337));
});
```

![image-20250405210903766](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405210903766.png?imageMogr2/format/webp)

5使用frida获取创建类的实例



![image-20250405211752161](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405211752161.png?imageMogr2/format/webp)

需要调用类的成员函数

不可以直接创建一个Activitya去调用，

```c++
1.Activity的创建需要有安卓程序中上下文的依赖
2.这里我感觉新建一个Activity的对象也不会显示，因为安卓界面当前就是已经创建好的Activity
```

#### 使用frida获取创建类的实例

```c++
Java.performNow(function() {
  Java.choose('com.ad2001.frida0x5.MainActivity', {
      onMatch: function(instance) { // "instance" is the instance for the MainActivity
        console.log("Instance found");
        instance.flag(1337); // Calling the function
    },
    onComplete: function() {}
  });
});
```

![image-20250405212513019](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405212513019.png?imageMogr2/format/webp)

6



![image-20250405213925313](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405213925313.png?imageMogr2/format/webp)

![image-20250405214409209](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405214409209.png?imageMogr2/format/webp)

算是前两节综合，需要新建一个对象，传入获取的实例的函数之中

```c++
Java.performNow(function() {
  var checker = Java.use('com.ad2001.frida0x6.Checker');
  var checker_obj = checker.$new();
  checker_obj.num1.value = 1234;
  checker_obj.num2.value = 4321;
  Java.choose('com.ad2001.frida0x6.MainActivity', {
      onMatch: function(instance) { // "instance" is the instance for the MainActivity
        console.log("Instance found");
        instance.get_flag(checker_obj);
    },
    onComplete: function() {}
  });
});
```

7

![image-20250405215717807](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250405215717807.png?imageMogr2/format/webp)

hook Checker的构造方法 ，这里使用frida的spawn模式（新开一个app进行hook），用attach模式不会hook到构造函数，因为onCreate方法在app打开已经执行



```c++
Java.performNow(function() {
  var checker = Java.use('com.ad2001.frida0x7.Checker');
  checker.$init.implementation = function() {
    console.log('Checker.init() called');
    return this.$init(1000,1000);
  };
});
```

```c++
frida -U -f com.ad2001.frida0x7 -l D:/PycharmProjects/Frida/hook.js
```

有点恶心似乎，arm64似乎不能hook构造函数,这个问题有点麻烦暂时不解决了，还是注入实例再传入hook

```c++
Java.performNow(function() {
  Java.choose('com.ad2001.frida0x7.MainActivity', {
    onMatch: function(instance) {
    console.log("Instance found");

    var checker = Java.use("com.ad2001.frida0x7.Checker");
    var checker_obj  = checker.$new(600, 600); // Class Object
    instance.flag(checker_obj); // invoking the get_flag method
  },
    onComplete: function() {}
  });
});
```



## so层逆向

先了解下



[移动安全-Frida hook安卓So层函数实战_frida hook so-CSDN博客](https://blog.csdn.net/weixin_39190897/article/details/115582853)



```verilog
frida hook so 是如何实现: 通过内存地址进行函数 hook

 hook so 层的实例根据场景的不同分为“有导出”和“无导出”两类


```

![image-20250810155325184](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810155325184.png?imageMogr2/format/webp)



有导出见0x8，无导出如下

无法找到函数名的，需要找到对应函数的偏移地址



![Snipaste_2025-08-10_16-15-16](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/Snipaste_2025-08-10_16-15-16.png?imageMogr2/format/webp)



```verilog
var str_name_so = "libnative-lib.so";    //要hook的so名
var n_addr_func_offset = 0x7078;         //要hook的函数在函数里面的偏移

//加载到内存后 函数地址 = so地址 + 函数偏移
var n_addr_so = Module.findBaseAddress(str_name_so);
var n_addr_func = parseInt(n_addr_so, 16) + n_addr_func_offset;

var ptr_func = new NativePointer(n_addr_func);
Interceptor.attach(ptr_func, 
{
    onEnter: function(args) 
    {
        console.log("hook on enter no exp");
    },
    onLeave:function(retval)
    {
        console.log("hook on Leave no exp");
    }
});

```



https://github.com/DERE-ad2001/Frida-Labs



### 0x8

![image-20250810160823242](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810160823242.png?imageMogr2/format/webp)



ida打开so文件

有导出，导出表确定函数名字

![image-20250810160850211](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810160850211.png?imageMogr2/format/webp)



hook

```verilog
var str_name_so = "libfrida0x8.so";    //要hook的so名
var str_name_func = "Java_com_ad2001_frida0x8_MainActivity_cmpstr";          //要hook的函数名
//var str_name_func = "_Z12func_exp_cppv";    //这里注意名称粉碎

var n_addr_func = Module.findExportByName(str_name_so , str_name_func);
console.log("func addr is ---" + n_addr_func);

Interceptor.attach(n_addr_func, {
    //在hook函数之前执行的语句
    onEnter: function(args) 
    {
        console.log("hook on enter")
    },
    //在hook函数之后执行的语句
    onLeave:function(retval)
    {
        console.log("hook on leave")
    }
});

```





![image-20250810161220280](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810161220280.png?imageMogr2/format/webp)

通过地址偏移

![image-20250810165106520](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810165106520.png?imageMogr2/format/webp)

![image-20250810165134411](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810165134411.png?imageMogr2/format/webp)





![image-20250810165232815](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810165232815.png?imageMogr2/format/webp)



```verilog
var str_name_so = "libfrida0x8.so";    //要hook的so名
var str_name_func = "Java_com_ad2001_frida0x8_MainActivity_cmpstr";          //要hook的函数名
//var str_name_func = "_Z12func_exp_cppv";    //这里注意名称粉碎

//根据name寻找地址
var n_addr_func = Module.findExportByName(str_name_so , str_name_func);
console.log("func addr is ---" + n_addr_func);

//获取so文件的基地址，实际可以通过基地址+偏移构造固定的函数地址
console.log(Module.getBaseAddress("libfrida0x8.so").add("0x864"));

//直接输出所有导出的符号表，Module.enumerateExports(str_name_so)[0]["address"]
//不要硬编码地址，每次启动地址都不一样
var allExportSignals = Module.enumerateExports(str_name_so);
console.log(JSON.stringify(allExportSignals, null, 2)); 

var allImportSignals = Module.enumerateImports(str_name_so);

console.log(JSON.stringify(allImportSignals, null, 2)); 

Interceptor.attach(n_addr_func, {
    //在hook函数之前执行的语句
    onEnter: function(args) 
    {
        console.log("hook on enter1111")
        console.log(args)
    },
    //在hook函数之后执行的语句
    onLeave:function(retval)
    {
        console.log("hook on leave111")
        console.log("原返回值${retval}")
        var change = 0x1
        retval.replace(change)
        console.log(retval)
    }
});
```



jadx中可以直接生成对应java层的hook代码

```verilog
Java.perform(function () {


   
});
```



```verilog
let AnonymousClass1 = Java.use("com.ad2001.frida0x8.MainActivity$1");
AnonymousClass1["onClick"].implementation = function (v) {
    console.log(`AnonymousClass1.onClick is called: v=${v}`);
    this["onClick"](v);
};
```



![image-20250810170245357](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810170245357.png?imageMogr2/format/webp)

> 利用jadx这个功能我们可以hook任意函数的写法，修改返回值，很简单。。。

```verilog
Java.perform(function () {

let MainActivity = Java.use("com.ad2001.frida0x8.MainActivity");
MainActivity["cmpstr"].implementation = function (str) {
    console.log(`MainActivity.cmpstr is called: str=${str}`);
    let result = this["cmpstr"](str);
    console.log(`MainActivity.cmpstr result=${result}`);
    result = 1;
    return result;
};
   
});
```



### 0x9

1.jadx 直接hook秒杀

```verilog
Java.perform(function () {

let MainActivity = Java.use("com.ad2001.a0x9.MainActivity");
MainActivity["check_flag"].implementation = function () {
    console.log(`MainActivity.check_flag is called`);
    let result = this["check_flag"]();
    console.log(`MainActivity.check_flag result=${result}`);
    result = 1337;
    return result;
};
   
});
```

![image-20250810170824649](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810170824649.png?imageMogr2/format/webp)



说明这个jadx功能真心好用，接着我们去做一遍so层的

```verilog
var allExportSignals = Module.enumerateExports("liba0x9.so");
console.log(JSON.stringify(allExportSignals, null, 2)); 


Interceptor.attach(allExportSignals[0]["address"], {
    //在hook函数之前执行的语句
    onEnter: function(args) 
    {
        console.log("hook on enter1111")
        console.log(args)
    },
    //在hook函数之后执行的语句
    onLeave:function(retval)
    {
        console.log("hook on leave111")
        console.log("原返回值${retval}")
        var change = 1337
        retval.replace(change)
        console.log(retval)
    }
});
```

大致相同的

### 0xa

打开app就会调用so层函数返回字符串，看不都找flag，直接看solution

ghidra 加载看到的函数似乎友好一点，本题主要就是我们主动调用so文件中的函数



![image-20250810172904959](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810172904959.png?imageMogr2/format/webp)

而且ida反编译有的时候显示的参数类型也是不对的



![image-20250810173016784](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810173016784.png?imageMogr2/format/webp)

```verilog
var adr = Module.findBaseAddress("libfrida0xa.so").add(0x1DD60) // so文件，函数偏移地址
var get_flag_ptr = new NativePointer(adr);
const get_flag = new NativeFunction(get_flag_ptr, 'void', ['int', 'int']); 
//第二个参数为函数返回类型，后面为函数的传入参数类型，最后为调用
get_flag(1,2);
```



```verilog
adb logcat --pid=$(adb shell pidof -s com.ad2001.frida0xa)

//powershell下执行
```

![image-20250810173942071](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810173942071.png?imageMogr2/format/webp)





### 0xb

问题比较多

1.ida伪代码看的是空的

![image-20250810175823567](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810175823567.png?imageMogr2/format/webp)



切换graph界面



![image-20250810180836089](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810180836089.png?imageMogr2/format/webp)





这里我们直接用assemble功能

[IDA Pro 9 SP1 安装和插件配置 - 吾爱破解 - 52pojie.cn](https://www.52pojie.cn/thread-2006802-1-1.html)

需要装这个直接安装版本，注意除了要执行那个idaswitchpython.exe以外，还要把python111这个目录写到默认python的环境变量才能正常用assemble功能

![image-20250810204636886](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810204636886.png?imageMogr2/format/webp)

然后

![image-20250810204820204](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810204820204.png?imageMogr2/format/webp)

之后f5就进来了



![image-20250810204917274](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810204917274.png?imageMogr2/format/webp)



之后我们去替换一下这个.so文件



```verilog
// 枚举当前进程中加载的模块，筛选出当前APP私有目录下的SO文件
Process.enumerateModules({
    onMatch: function(module) {
        // 筛选条件：包含.so且路径在当前APP的私有目录（/data/app/...）
        if (module.path.includes(".so") && module.path.includes("/data/app/")) {
            console.log(`SO文件路径: ${module.path}`);
            console.log(`加载基地址: 0x${module.base.toString(16)}`);
            console.log(`大小: 0x${module.size.toString(16)}`);
            console.log("----------------------------------------");
        }
    },
    onComplete: function() {
        console.log("当前APP加载的私有SO文件枚举完成");
    }
});
```

输出位置，虽然这里输出的是在apk压缩包里面的，但是我们推送到lib目录再次打开app会优先加载lib目录的



```verilog
PS D:\androidtools\lib> adb push libfrida0xb.so /data/app/~~H6Ex2r1ZGOFVAq3DgBjQGg==/com.ad2001.frida0xb-seLwDjXEuEXdAalex9nVuQ==/lib/arm64
adb: error: failed to copy 'libfrida0xb.so' to '/data/app/~~H6Ex2r1ZGOFVAq3DgBjQGg==/com.ad2001.frida0xb-seLwDjXEuEXdAalex9nVuQ==/lib/arm64/libfrida0xb.so': remote couldn't create file: Permission denied
libfrida0xb.so: 1 file pushed, 0 skipped. 36.5 MB/s (216432 bytes in 0.006s)
PS D:\androidtools\lib>
```

这里我的adb权限没有root，所以我先push到了tmp目录再拷贝过去，

这样再去看可以发现apk优先加载了lib目录的so文件

![image-20250810211938843](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810211938843.png?imageMogr2/format/webp)

这样我们直接点击不用hook就可以看到内容了

![image-20250810212015069](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250810212015069.png?imageMogr2/format/webp)



相当于把修改so的步骤都留在ida这边，这里修改好so根本不用再用frdia操作了，区别于官方的解法。（怎么简单怎么来吧）。



## 抓包对抗

[APP代理和VPN检测绕过对抗 | 网安人，网安魂! SECURITY GO! GO!! GO!!!](https://sanshiok.com/archive/8.html)



这有个靶场

## capture靶场

[Android渗透-04：安卓抓包之绕过SSL Pinning - FreeBuf网络安全行业门户](https://www.freebuf.com/articles/endpoint/341407.html)

[act0rn/https-capture: android https capture](https://github.com/act0rn/https-capture)



```verilog
ink1chen@LAPTOP-K9GM8KFC:/mnt/d/androidtools/hooker-master$ objection -g com.actorn.netcapture explore
Using USB device `ONEPLUS A6000`
Agent injected and responds ok!
Traceback (most recent call last):
  File "/home/ink1chen/.local/bin/objection", line 8, in <module>
    sys.exit(cli())
             ^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/click/core.py", line 1442, in __call__
    return self.main(*args, **kwargs)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/click/core.py", line 1363, in main
    rv = self.invoke(ctx)
         ^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/click/core.py", line 1830, in invoke
    return _process_result(sub_ctx.command.invoke(sub_ctx))
                           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/click/core.py", line 1226, in invoke
    return ctx.invoke(self.callback, **ctx.params)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/click/core.py", line 794, in invoke
    return callback(*args, **kwargs)
           ^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/objection/console/cli.py", line 156, in explore
    device_info = get_device_info()
                  ^^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/objection/commands/device.py", line 41, in get_device_info
    package_info = api.env_android()
                   ^^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/frida/core.py", line 476, in method
    return script._rpc_request('call', js_name, args, **kwargs)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/frida/core.py", line 34, in wrapper
    return f(*args, **kwargs)
           ^^^^^^^^^^^^^^^^^^
  File "/home/ink1chen/.local/lib/python3.12/site-packages/frida/core.py", line 408, in _rpc_request
    raise result[2]
frida.core.RPCException: TypeError: cannot read property 'getApplicationContext' of null
    at getApplicationContext (/script1.js:19169)
    at <anonymous> (/script1.js:19801)
    at <anonymous> (/script1.js:19157)
    at <anonymous> (frida/node_modules/frida-java-bridge/lib/vm.js:12)
    at _performPendingVmOps (frida/node_modules/frida-java-bridge/index.js:250)
    at <anonymous> (frida/node_modules/frida-java-bridge/index.js:242)
    at apply (native)
    at ne (frida/node_modules/frida-java-bridge/lib/class-factory.js:620)
    at <anonymous> (frida/node_modules/frida-java-bridge/lib/class-factory.js:598)
Asking jobs to stop...
Unloading objection agent...
ink1chen@LAPTOP-K9GM8KFC:/mnt/d/androidtools/hooker-master$
```



本机似乎用不上objection手动拿frida脚本hook吧

绕过http sll pinning

```verilog
Java.perform(function () {
  // Hook X509TrustManager，绕过所有证书校验
  const X509TrustManager = Java.use('javax.net.ssl.X509TrustManager');
  X509TrustManager.checkServerTrusted.implementation = function (chain, authType) {
    console.log('[+] 绕过SSL证书校验（checkServerTrusted）');
    // 不做任何校验，直接返回
  };

  // 部分App会校验主机名，补充Hook HostnameVerifier
  const HostnameVerifier = Java.use('javax.net.ssl.HostnameVerifier');
  HostnameVerifier.verify.implementation = function (hostname, session) {
    console.log(`[+] 绕过主机名校验：${hostname}`);
    return true; // 始终返回信任
  };
});
```



## allsafe靶场

https://github.com/t0thkr1s/allsafe



## Frida

来自小肩膀师傅的视频课程

![image-20250117223722342](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250117223722342.png?imageMogr2/format/webp)



```c++
Hook：函数钩子，拦截，调试中断函数执行的某个位置	
简单容易的调试程序
```

[Index of /anaconda/archive/ | 清华大学开源软件镜像站 | Tsinghua Open Source Mirror](https://mirror.tuna.tsinghua.edu.cn/anaconda/archive/)



anaconda下载，集成了python的很多库方便使用



```c++
conda list 检验安装是否成功
    
pip install frida
pip intsall frida-tolls
    
 
```

frida安装注意和python安装的frida包版本一致



![image-20250117230526545](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250117230526545.png?imageMogr2/format/webp)



[Release Frida 16.5.7 · frida/frida](https://github.com/frida/frida/releases/tag/16.5.7)

![image-20250117230542494](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250117230542494.png?imageMogr2/format/webp)

AndroidManifest.xml

定义程序入口类



![image-20250118090836921](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250118090836921.png?imageMogr2/format/webp)



app加解密可能在

```c++
assests 的js文件 
java层 java代码
so层
```





[超详细图文介绍在夜神模拟器上安装Frida框架_夜神模拟器安装frida-CSDN博客](https://blog.csdn.net/u011546347/article/details/109801982)



```c++
adb devices

adb connect 127.0.0.1:62001
adb shell
```

可能找不到进程，64下包名就是app名字



```c++
process = frida.get_remote_device().enumerate_processes()
print(process)
```

![image-20250118120302270](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250118120302270.png?imageMogr2/format/webp)



![image-20250118120340042](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250118120340042.png?imageMogr2/format/webp)



Hook普通方法



![image-20250118120838313](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250118120838313.png?imageMogr2/format/webp)



```c++
import frida, sys

jscode = """
Java.perform(function () {
    
    
    var utils = Java.use('com.xiaojianbang.app.Utils'); //调用类，包名加类名,这里的类就是反编译后的类名
    utils.getCalc.implementation = function (a, b) {
        console.log("Hook Start...");
		send(arguments[0]);
		send(b);											这几行是我们需要编写的js代码部分，send与console.log相同
        send("Success!");						  			编写的时候注意函数参数值，返回值，返回值会到程序流程中
		var num = this._getCalc(100, 200, 300);
		send(num);
		return num;
    }
    
    
    
});                          
"""

def message(message, data):
    if message["type"] == 'send':
        print("[*] {0}".format(message['payload']))
    else:
        print(message)

process = frida.get_remote_device().attach('交流群497923406') //连接远程的frida服务器，这里包名用下面注释的获取
script= process.create_script(jscode)
script.on("message", message)
script.load()
sys.stdin.read()

# process = frida.get_remote_device().enumerate_processes()
# print(process)

```



![image-20250118121554306](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250118121554306.png?imageMogr2/format/webp)



![image-20250118122104252](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250118122104252.png?imageMogr2/format/webp)

这部分的代码相当于已经进入到hook函数的实例类的内部，可以正常使用在类内编写函数代码的this等等java代码

![image-20250118123816150](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250118123816150.png?imageMogr2/format/webp)

```c++
运行python代码之前需要应用运行，如果碰到应用一打开就运行的代码可以先运行应用再返回再打开进行Hook
```



Hook构造方法



![image-20250118123848349](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250118123848349.png?imageMogr2/format/webp)	

```c++
var money = Java.use('com.xiaojianbang.app.Money');
    money.$init.implementation = function (a, b) {
        console.log("Hook Start...");
		send(arguments[0]);
		send(b);
        send("Success!");
        var num = this.getInfo();
		send(num);
		return this.$init(a,b);
    }
```



## js

[JavaScript零基础入门速通（完整）-CSDN博客](https://blog.csdn.net/beishang_1/article/details/144147414)



[LoseNine/Crack-JS-Spider: JS破解逆向，破解JS反爬虫加密参数，已破解极验滑块w（2022.2.19），QQ音乐sign（2022.2.13），拼多多anti_content，boss直聘zp_token，知乎x-zse-96，酷狗kg_mid/dfid，唯品会mars_cid，中国裁判文书网（2020-06-30更新），淘宝密码，天安保险登录，b站登录，房天下登录，WPS登录，微博登录，有道翻译，网易登录，微信公众号登录，空中网登录，今目标登录，学生信息管理系统登录，共赢金融登录，重庆科技资源共享平台登录，网易云音乐下载，一键解析视频链接，财联社登录。](https://github.com/LoseNine/Crack-JS-Spider)



## b站课程



[app渗透逆向-sign值与vip逻辑分析_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV1vFrrYJEEd/?spm_id_from=333.1387.homepage.video_card.click&vd_source=a8b6186c2ea432e5b17130118eb921c1)



[app抓包-sslping与双向验证-使用frida绕过思路_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV13a6mYZE3p/?spm_id_from=333.337.search-card.all.click&vd_source=a8b6186c2ea432e5b17130118eb921c1)



[文章 - APK逆向分析入门-以某app脱壳为例 - 先知社区](https://xz.aliyun.com/news/12761)



[文章 - APK逆向-以某赛车小游戏为例 - 先知社区](https://xz.aliyun.com/news/13005)

## 看学

[看雪-安全社区|安全招聘|kanxue.com](https://bbs.kanxue.com/homepage-926486.htm)



## 文章

[安卓逆向-脱壳学习记录 - Is Yang's Blog](https://www.isisy.com/1420.html)

[iapp梆梆加固完美脱壳实战_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV1ee411q7uS/?vd_source=a8b6186c2ea432e5b17130118eb921c1)



## new



```verilog
mount -o remount,rw /system
cp /data/local/tmp/9a5ba575.0 /system/etc/security/cacerts/

cp /data/local/tmp/mac/9a5ba575.0 /system/etc/security/cacerts/

chmod 644 /system/etc/security/cacerts/9a5ba575.0

mount -o remount,ro /system

```
