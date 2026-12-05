---
title: "利用 CDP 解决数据包加解密问题"
description: "利用 Chrome DevTools Protocol（CDP）远程调试，解决 JS 逆向中的数据包加解密问题。"
pubDatetime: 2025-04-05T00:00:00+08:00
tags:
  - CDP
  - 逆向
  - 数据包
draft: false
hideEditPost: true
---

参考文章先阅读下了解原理

[奇安信攻防社区-巧用Chrome-CDP远程调用Debug突破JS逆向](https://forum.butian.net/share/4062)

https://github.com/f0ng/autoDecoder-usages

1.首先打开谷歌浏览器根目录，执行如下

```(空)
"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=3000 --user-data-dir="D:\chromeremote" --remote-allow-origins=*
```

vbs脚本后台启动代码

```(空)
Set oShell = CreateObject("WScript.Shell")
' 定义 Chrome 可执行文件路径
strPath = """C:\Program Files\Google\Chrome\Application\chrome.exe"""
' 定义 Chrome 启动参数
strArgs = "--remote-debugging-port=3000 --user-data-dir=""D:\chromeremote"" --remote-allow-origins=*"
' 以无窗口模式运行 Chrome
oShell.Run strPath & " " & strArgs, 0, False    
```

之后访问

http://127.0.0.1:3000/json

返回如下结果说明google浏览器远程调用功能开启成功

![image-20250505182320584](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250505182320584.png?imageMogr2/format/webp)

之后在



[f0ng/autoDecoder: Burp插件，根据自定义来达到对数据包的处理（适用于加解密、爆破等），类似mitmproxy，不同点在于经过了burp中转，在自动加解密的基础上，不影响APP、网站加解密正常逻辑等。](https://github.com/f0ng/autoDecoder)

安装插件



然后开始google浏览器的调试

首先打开google浏览器的调试界面

![image-20261205215913219](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215913219.png?imageMogr2/format/webp)

不要勾选这个

![image-20250505182720084](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250505182720084.png?imageMogr2/format/webp)



勾选

![image-20261205215129490](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215129490.png?imageMogr2/format/webp)

然后关闭调试器即可

访问

https://xxx/index.html#/



点击重置抓包





![image-20261205215151438](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215151438.png?imageMogr2/format/webp)



存在sign签名验证



![image-20261205215223026](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215223026.png?imageMogr2/format/webp)



打开google浏览器调试界面 全局搜索Signature

![image-20261205215304760](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215304760.png?imageMogr2/format/webp)



发现生成sign的代码位置



![image-20261205215314468](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215314468.png?imageMogr2/format/webp)



发现生成sign的位置，打端点，之后再次点击重置按钮，会在这里停下

![image-20261205215419648](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215419648.png?imageMogr2/format/webp)



控制台输入

```(空)
(0,i.default)(_).toString().toUpperCase()
```

![image-20261205215454367](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215454367.png?imageMogr2/format/webp)



发现就是sign的加密函数

而传入参数_

![image-20261205215508143](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215508143.png?imageMogr2/format/webp)

就说我们数据包里面的内容



点击这三个点

![image-20261205215531734](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215531734.png?imageMogr2/format/webp)

![image-20261205215552136](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215552136.png?imageMogr2/format/webp)



再次输入

```(空)
(0,i.default)(_).toString().toUpperCase()
```



![image-20261205215608955](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215608955.png?imageMogr2/format/webp)

然后在协议监视器过滤搜索

D1FB556D487A569C7F5181597A02FE1B

查看请求

![image-20261205215627304](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215627304.png?imageMogr2/format/webp)



记录下如下两个值



```(空)
callFrameId
: 
"7954988822212752962.1.0"
expression
: 
"(0,i.default)(_).toString().toUpperCase()"
```



之后访问

```(空)
http://127.0.0.1:3000/json
```



![image-20261205215710497](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215710497.png?imageMogr2/format/webp)



```
ws://127.0.0.1:3000/devtools/page/44837B2B69C533BC16ADE80AD09DBD4A
```

记住这三个值，要修改下面代码的位置



```(空)
# -*- coding:utf-8 -*-
# author:f0ngf0ng
import json
import websocket
import re
from flask import Flask, Response, request
from pyDes import des, CBC, PAD_PKCS5
import base64


def evaluate_expression(expression):
    try:
        webSocketDebuggerUrl = "ws://127.0.0.1:3000/devtools/page/7205969769AA5EBFA599D6871D07B431"
        command = {
           'method': 'Debugger.evaluateOnCallFrame',
            'id': 123,
            'params': {
                'callFrameId': "909537207911667168.1.0",
                'expression': expression,
                'objectGroup': 'console',
                'includeCommandLineAPI': True,
            }
        }
        connection = websocket.create_connection(webSocketDebuggerUrl)
        connection.send(json.dumps(command))
        response = connection.recv()
        parsed_response = json.loads(response)
        print(parsed_response)

        # 尝试从响应中取出 value 的值
        if'result' in parsed_response and'result' in parsed_response['result'] and 'value' in \
                parsed_response['result']['result']:
            value = parsed_response['result']['result']['value']
            return value
        else:
            print("响应中未找到 value 值。")

    except websocket.WebSocketException as e:
        print(f"WebSocket 连接或通信出错: {e}")
    except json.JSONDecodeError as e:
        print(f"JSON 解析出错: {e}")
    except Exception as e:
        print(f"发生未知错误: {e}")
    finally:
        if 'connection' in locals() and connection.connected:
            connection.close()


def des_encrypt(s):
    """
    DES 加密
    :param s: 原始字符串
    :return: 加密后字符串，base64 编码
    """
    secret_key = "f0ngtest"
    iv = "f0ngf0ng"
    k = des(secret_key, CBC, iv, pad=None, padmode=PAD_PKCS5)
    try:
        en = k.encrypt(s, padmode=PAD_PKCS5)
        return base64.encodebytes(en).decode()
    except Exception as e:
        print(f"加密出错: {e}")
        return None


def des_decrypt(s):
    """
    DES 解密
    :param s: 加密后的字符串，base64 编码
    :return: 解密后的字符串
    """
    secret_key = "f0ngtest"
    iv = "f0ngf0ng"
    k = des(secret_key, CBC, iv, pad=None, padmode=PAD_PKCS5)
    try:
        de = k.decrypt(base64.decodebytes(bytes(s, encoding="utf-8")), padmode=PAD_PKCS5)
        return de.decode()
    except Exception as e:
        print(f"解密出错: {e}")
        return None


app = Flask(__name__)


@app.route('/encode', methods=["POST"])
def encrypt():
    param = request.form.get('dataBody')  # 获取 post 参数
    param_headers = request.form.get('dataHeaders')
    strBodyParam = param.replace("body=", "").replace("&mode=online","")
    if param is None:
        return Response("缺少 dataBody 参数", status=400)

    # 使用正则表达式获取 /service/xxx 的值
    post_match = re.search(r'POST\s+([^ ]+)', param_headers)
    if post_match:
        path = post_match.group(1)
        service_match = re.search(r'/service/([^ ]+)', path)
        if service_match:
            target = service_match.group(1)
        else:
            return Response("未找到 /service/ 路径", status=400)
    else:
        return Response("未找到 POST 请求行", status=400)

    # 使用正则表达式获取 Timestamp
    timestamp_match = re.search(r'Timestamp:\s+(\S+)', param_headers)
    if timestamp_match:
        Timestamp = timestamp_match.group(1)
    else:
        return Response("未找到 Timestamp", status=400)

    appid_match = re.search(r'Appid:\s+(\S+)', param_headers)
    if timestamp_match:
        appid = appid_match.group(1)
    else:
        return Response("未找到 Appid", status=400)

    strEnd = Timestamp + appid+'babel_api_sign_' + target + strBodyParam
    strEnd = strEnd.replace("'", "\\'")
    expression = '(0,i.default)(\'{}\').toString().toUpperCase()'.format(strEnd)
    print(expression)
    encry_param = evaluate_expression(expression)
    if encry_param is not None:
        # 去除 encry_param 中的换行符
        encry_param = encry_param.replace("\n", "").replace('\r', '')
    if encry_param is None:
        return Response("加密失败", status=500)

    # 提取原有的 signature 值
    old_signature = re.findall(r"Signature:\s*([a-zA-Z0-9+/=]+)\r?\n?", param_headers)
    old_signature = old_signature[0] if old_signature else None
    # 替换请求头中的 signature 值
    param_headers = param_headers.replace(f"{old_signature}", f"{encry_param}", 1) if old_signature else param_headers

    param_headers = param_headers
    encry_param = param
    if param_headers is not None:
        return param_headers.strip() + "\r\n\r\n\r\n\r\n" + encry_param
    return encry_param


@app.route('/decode', methods=["POST"])
def decrypt():
    param = request.form.get('dataBody')  # 获取 post 参数
    param_headers = request.form.get('dataHeaders')  # 获取 post 参数
    param_requestorresponse = request.form.get('requestorresponse')  # 获取 post 参数
    if param is None:
        return Response("缺少 dataBody 参数", status=400)
    decrypt_param = des_decrypt(param.strip("\n"))
    if decrypt_param is None:
        return Response("解密失败", status=500)
    print(decrypt_param)
    print(param_headers)
    print(param_requestorresponse)
    if param_requestorresponse == "request":
        return request.form.get('dataHeaders')
    return request.form.get('dataHeaders')


if __name__ == '__main__':
    app.debug = True  # 设置调试模式，生产模式的时候要关掉 debug
    app.run(host="0.0.0.0", port=8888)
```

![image-20250505183259133](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250505183259133.png?imageMogr2/format/webp)

修改这两个值即可，expression就是调试要执行的代码，这里我已经修改了



这个大概意思就是在encode接口起一个路由读取传入的body hedaer参数，然后通过websocket远程调用谷歌浏览器websocket调试接口，执行对应的调试代码，然后把加密的返回值sign return输出出来，这样burp插件只需要传入调用，即可获取返回的sign利用



encode接口

```(空)
http://127.0.0.1:8888/encode
```

decode接口

```(空)
http://127.0.0.1:8888/decode
```

之后就不要动那个调试的窗口和那个窗口的调试工具了





![image-20261205215745187](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215745187.png?imageMogr2/format/webp)

点击加密就可以看到生成的sign



然后平时要修改数据包，你就先把数据包发在repeater

![image-20261205215802568](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215802568.png?imageMogr2/format/webp)

然后点击保存配置即可

不用repater的时候关掉，不然数据包会出错



![image-20261205215814854](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215814854.png?imageMogr2/format/webp)

开着的时候就可以实现sign自动修改



![image-20261205215840228](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20261205215840228.png?imageMogr2/format/webp)
