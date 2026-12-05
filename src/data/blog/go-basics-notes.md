---
title: "Go 基础语法学习"
description: "Go 语言基础语法学习笔记：变量、数据类型、切片、map、nil、条件与循环等。"
pubDatetime: 2025-01-30T00:00:00+08:00
tags:
  - Go
  - 基础语法
  - 学习
draft: false
hideEditPost: true
---

## 语法基础

### go的优势

![image-20250126184027316](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126184027316.png?imageMogr2/format/webp)

### 变量

![image-20250126184622456](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126184622456.png?imageMogr2/format/webp)

```c++
go mod init hello
```

创建go.mod初始化项目配置

![image-20250126184656859](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126184656859.png?imageMogr2/format/webp)

标准格式

```c++
var 变量名 数据类型
var age int
```

![image-20250126185105151](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126185105151.png?imageMogr2/format/webp)

 ![image-20250126185416638](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126185416638.png?imageMogr2/format/webp)

**变量声明之后系统会自动赋予类型的零值**

![image-20250126185605137](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126185605137.png?imageMogr2/format/webp)

 不指明变量类型

```c++
var level = 1;
```

go会自动推导编译类型

```c++
package main

import (
	"fmt"
)

func main() {
	var level = 1
	fmt.Printf("%T", level) //
}

```

![image-20250126202811019](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126202811019.png?imageMogr2/format/webp)

批量定义变量

```c++
package main

import (
	"fmt"
)

func main() {
	var (
		a int
		b string
		c float32
	)
	fmt.Printf("%d %s %f", a, b, c)
}

```

![image-20250126203016295](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126203016295.png?imageMogr2/format/webp)

简短格式

```c++
i := 1
```

只能定义在函数内部，定义在函数内部的局部变量必须要被使用

![image-20250126203357553](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126203357553.png?imageMogr2/format/webp)

![image-20250126203455344](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126203455344.png?imageMogr2/format/webp)

```c++
package main

import (
	"fmt"
)

var level int = 1

func main() {
	level := 1
	fmt.Printf("%T", level)
}

```

函数内部优先使用局部变量



```c++
package main

import "fmt"

func main() {
	var level int = 1
	level := 2
	fmt.Println(level)
}

```

变量无法多次初始化



特殊例子

```c++
package main

import (
	"fmt"
	"net"
)

func main() {
	conn, error := net.Dial("tcp", "127.0.0.1:8080")
	conn2, error := net.Dial("tcp", "127.0.0.1:8080")
	fmt.Println(conn, error)
	fmt.Println(conn2, error)

}

```

![image-20250126204212356](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126204212356.png?imageMogr2/format/webp)

a b交换

```c++
package main

import "fmt"

func main() {
	// 第一种
	a := 100
	b := 200
	var c int
	c = b
	b = a
	a = c
	fmt.Println(a)
	fmt.Println(b)
	//第二种
	a = a ^ b
	b = b ^ a
	a = a ^ b
	fmt.Println(a)
	fmt.Println(b)
	//第三种
	a, b = b, a
	fmt.Println(a)
	fmt.Println(b)
}

```

匿名变量

```c++
package main

import (
	"fmt"
	"net"
)

func main() {
	conn, _ := net.Dial("tcp", "127.0.0.1:8080")
	_, error2 := net.Dial("tcp", "127.0.0.1:8080")
	fmt.Println(conn)
	fmt.Println(error2)

}

```

![image-20250126205238706](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126205238706.png?imageMogr2/format/webp)

```c++
_ := 1 不允许
```



![image-20250126205435413](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126205435413.png?imageMogr2/format/webp)

​	![image-20250126205520499](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126205520499.png?imageMogr2/format/webp)



![image-20250126205626792](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126205626792.png?imageMogr2/format/webp)

![image-20250126205746310](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126205746310.png?imageMogr2/format/webp)



![image-20250126205838292](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126205838292.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	var (
		a int = 1
		b int = 2
		c int = sum(a, b)
	)
	fmt.Println(c)
}

func sum(a int, b int) int { // 简写 func sum2(a,b int) int {
	return a + b
}

```

### 数据类型

整型

![image-20250126210217621](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126210217621.png?imageMogr2/format/webp)

![image-20250126210349769](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126210349769.png?imageMogr2/format/webp)

浮点型

![image-20250126210450450](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126210450450.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	float := 3.2
	var float2 float64 = 3.2
	fmt.Printf("%T : %.2f \n", float, float)
	fmt.Printf("%T : %.3f \n", float2, float2)
}

```

![image-20250126211226262](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211226262.png?imageMogr2/format/webp)

![image-20250126211234984](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211234984.png?imageMogr2/format/webp)

```
package main

import "fmt"

func main() {
    var float float32 = 1 << 24
    fmt.Printf("%.0f %.0f", float, float+1)
}
```

![image-20250126211513611](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211513611.png?imageMogr2/format/webp)

![image-20250126211601171](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211601171.png?imageMogr2/format/webp)

![image-20250126211556816](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211556816.png?imageMogr2/format/webp)

布尔型

```c++
var isMine bool
```

![image-20250126211724328](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211724328.png?imageMogr2/format/webp)

![image-20250126211806141](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211806141.png?imageMogr2/format/webp)

![image-20250126211911474](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211911474.png?imageMogr2/format/webp)

![image-20250126211919538](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126211919538.png?imageMogr2/format/webp)

字符型

![image-20250126212229348](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126212229348.png?imageMogr2/format/webp)

![image-20250126212328615](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126212328615.png?imageMogr2/format/webp)

​	

```c++
package main

import "fmt"

func main() {
	var ch byte = 'A'
	// var ch1 byte = 65
	// var ch2 byte = '\x41'
	// var ch3 byte = '\101'
	fmt.Println(ch)
	fmt.Printf("%c\n", ch)
}

```

![image-20250126212521618](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126212521618.png?imageMogr2/format/webp)

byte本身就是uint8，直接输出就是数字

![image-20250126212721409](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126212721409.png?imageMogr2/format/webp)



```c++
package main

import "fmt"

func main() {
	var ch rune = '\u0041'
	var ch1 int64 = '\U00000041'
	// var ch1 byte = 65
	// var ch2 byte = '\x41'
	// var ch3 byte = '\101'
	fmt.Println(ch)
	fmt.Printf("%c\n", ch)
	fmt.Println(ch1)
	fmt.Printf("%c\n", ch1)
}

```

![image-20250126212817456](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126212817456.png?imageMogr2/format/webp)

![image-20250126212852632](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126212852632.png?imageMogr2/format/webp)

```c++
package main

import (
	"fmt"
	"unicode"
)

func main() {
	var ch rune = '\u0041'
	// var ch1 byte = 65
	// var ch2 byte = '\x41'
	// var ch3 byte = '\101'
	fmt.Println(ch)
	fmt.Printf("%c\n", ch)
	fmt.Println(unicode.IsDigit(ch))
	fmt.Println(unicode.IsLetter(ch))
	fmt.Println(unicode.IsSpace(ch))
}

```

![image-20250126213026891](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126213026891.png?imageMogr2/format/webp)

字符串

![image-20250126213651509](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126213651509.png?imageMogr2/format/webp)

![image-20250126213806268](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126213806268.png?imageMogr2/format/webp)

```
package main

import "fmt"

func main() {
    var str string = "he\n\rllo"
    var str2 string = `he
llo`
    fmt.Println(str)
    fmt.Println(str2)
}
```

![image-20250126214007696](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126214007696.png?imageMogr2/format/webp)

![image-20250126213956266](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126213956266.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	var str [5]byte = [5]byte{101, 102, 103, 104, 105}
	fmt.Printf("%s", str)
}

```

![Snipaste_2025-01-26_21-41-55](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/Snipaste_2025-01-26_21-41-55.png?imageMogr2/format/webp)

```c++
一个字母符号占用1个字节，一个汉字占用3个字节
```

![image-20250126214851679](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126214851679.png?imageMogr2/format/webp)

```c++
len(mystring)
```

![image-20250126215002722](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126215002722.png?imageMogr2/format/webp)

![image-20250126215441559](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126215441559.png?imageMogr2/format/webp)

这里获取的只是“码”字的第一个字节



```c++
package main

import (
	"fmt"
	"unicode/utf8"
)

func main() {
	var str string = "你好,k"
	fmt.Printf("%d\n", len(str))
	fmt.Printf("%d", utf8.RuneCountInString(str))
}

```

![image-20250126215714415](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126215714415.png?imageMogr2/format/webp)

![image-20250126215737198](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126215737198.png?imageMogr2/format/webp)

前者获取的是字节长度，后者就是看到的一个就是一个字符

![image-20250126215958378](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126215958378.png?imageMogr2/format/webp)

性能效率高些

![image-20250126220131788](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126220131788.png?imageMogr2/format/webp)

```c++
package main

import (
	"bytes"
	"fmt"
)

func main() {
	str1 := "hello"
	str2 := "world"
	var stringBulider bytes.Buffer
	stringBulider.WriteString(str1)
	stringBulider.WriteString(str2)
	fmt.Println(stringBulider.String())
}

```

![image-20250126221033944](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250126221033944.png?imageMogr2/format/webp)



```
package main

import (
    "fmt"
)

func main() {
    str1 := "你好k"
    fmt.Printf("%s", string([]rune(str1)[0])) // 先把str1 转换为[]rune然后rune的底层是一个字符就对应一个索引包含汉字

}
```

```c++
package main

import (
	"fmt"
)

func main() {
	var str2 []rune = []rune("你好呀")  //所以使用这种汉字字符索引直接可以这样	
	fmt.Printf("%s",str2[0])

}

```



遍历

![image-20250127111406253](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127111406253.png?imageMogr2/format/webp)



```c++
package main

import "fmt"

func main() {
	str := "hello world"
	str2 := "你好世界"
	for i := 0; i < len(str); i++ {
		fmt.Printf("%d %c\n", str[i], str[i])
	}
	fmt.Println("------------------")
	for _, c := range str {
		fmt.Printf("%c\n", c)
	}
	fmt.Println("------------------")
	for _, c := range str2 {
		fmt.Printf("%c\n", c)
	}
}

```

```c++
104 h
101 e
108 l
108 l
111 o
32  
119 w
111 o
114 r
108 l
100 d
------------------
h
e
l
l
o
 
w
o
r
l
d
------------------
你
好
世
界

```

```c++
package main

import "fmt"

func main() {
    str := "Hello"
    for index, c := range str {
        fmt.Printf("Index: %d, Character: %c\n", index, c)
    }
}
```

```c++
Index: 0, Character: H
Index: 1, Character: e
Index: 2, Character: l
Index: 3, Character: l
Index: 4, Character: o
```

![image-20250127113008212](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127113008212.png?imageMogr2/format/webp)

​	

```
package main

import "fmt"

func main() {
    str := "hello world"
    result := ""
    for i := 0; i < len(str); i++ {
       result += fmt.Sprintf("%d %c\n", str[i], str[i])
    }
    fmt.Println(result)

}
```

![image-20250127112716866](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127112716866.png?imageMogr2/format/webp)

字符串查找

![image-20250127113113328](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127113113328.png?imageMogr2/format/webp)



![image-20250127113337036](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127113337036.png?imageMogr2/format/webp)



```c++
package main

import (
	"fmt"
	"strings"
)

func main() {
	str := "世界那么大,我想去看看"
	index1 := strings.Index(str, ",")
	fmt.Println(str[index1+1:])
	index2 := strings.Index(str, "界那")
	fmt.Println(str[index2:])
	fmt.Println(str[index2+3:])
	index3 := strings.LastIndex(str, "想去") // 一个是从后开始寻找，一个是从前
	fmt.Println(str[:index3])

}

```

![image-20250127113848196](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127113848196.png?imageMogr2/format/webp)

比较麻烦的是这里的索引是实际字符的字节位数即一个汉字占三个字节，一个字母英文符号占1个字节

如果寻找不到则返回-1



类型转换

![image-20250127114044260](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127114044260.png?imageMogr2/format/webp)

![image-20250127114152763](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127114152763.png?imageMogr2/format/webp)

![image-20250127114341631](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127114341631.png?imageMogr2/format/webp)

![image-20250127114358961](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127114358961.png?imageMogr2/format/webp)

![image-20250127114608888](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127114608888.png?imageMogr2/format/webp)



![image-20250127114643097](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127114643097.png?imageMogr2/format/webp)

```c++
package main

import (
	"fmt"
	"strings"
)

func main() {
	str := "你好码神之路java教程"
	targetstr := "java"
	exchanestr := "go"
	index1 := strings.Index(str, targetstr)
	strprefix := str[:index1]
	strsuffix := str[index1+len(targetstr):]
	endstr := strprefix + exchanestr + strsuffix
	fmt.Println(endstr)

}

```

常量

![image-20250127122236993](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122236993.png?imageMogr2/format/webp)

![image-20250127122304964](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122304964.png?imageMogr2/format/webp)

```c++
package main

func main() {
	const a = 12
	const (
		b = 123
		c = 123
	)

}

```

![image-20250127122409946](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122409946.png?imageMogr2/format/webp)

![image-20250127122425373](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122425373.png?imageMogr2/format/webp)

iota常量生成器



![image-20250127122532603](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122532603.png?imageMogr2/format/webp)



![image-20250127122547056](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122547056.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	const (
		first = iota
		second
		third
	)
	fmt.Print(first, second, third)
}

```

![image-20250127122635322](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122635322.png?imageMogr2/format/webp)

指针

![image-20250127122826082](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122826082.png?imageMogr2/format/webp)

![image-20250127122933142](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127122933142.png?imageMogr2/format/webp)

![image-20250127123012733](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127123012733.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	var cat int = 1
	var boy bool = true
	fmt.Printf("%v %v", *&cat, *&boy)
}

```

​	![image-20250127123314765](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127123314765.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	cat := 1
	editvalue(&cat)
	fmt.Println(cat)
}
func editvalue(ptr *int) {
	*ptr = 2000
}
func editvaluefake(ptr int)  { // 仅仅会修改函数内部局部变量的值
	ptr = 2000
}

```

![image-20250127123557687](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127123557687.png?imageMogr2/format/webp)

```
package main

import "fmt"

func main() {
    ptr := new(string)
    *ptr = "hello"
    fmt.Print(*ptr)
}
```

案例

go语言提供了运行go程序时候解析命令参数的flag包



```c++
package main

import (
	"flag"
	"fmt"
)

func main() {
	mode := flag.String("mode", "server", "server or client")
	//参数名 参数默认值 参数说明用法
	flag.Parse()       // 要有这行代码才能对命令参数进行解析以及使用--help
	fmt.Println(*mode) //mode参数默认是指针格式
}

```

![image-20250127124314777](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127124314777.png?imageMogr2/format/webp)

变量的声明周期



![image-20250127124354834](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127124354834.png?imageMogr2/format/webp)

![image-20250127124722496](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127124722496.png?imageMogr2/format/webp)

![image-20250127124753793](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127124753793.png?imageMogr2/format/webp)

类型别名

![image-20250127124850072](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127124850072.png?imageMogr2/format/webp)

![image-20250127130055507](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130055507.png?imageMogr2/format/webp)

前者是类型定义是一个新的类型

后者只是别名



注释

```c++
//单行注释

/*
多行注释
*/
```

关键字和标识符

![image-20250127130226941](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130226941.png?imageMogr2/format/webp)

![image-20250127130253827](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130253827.png?imageMogr2/format/webp)

![image-20250127130303611](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130303611.png?imageMogr2/format/webp)

![image-20250127130332182](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130332182.png?imageMogr2/format/webp)

运算符优先级

![image-20250127130400771](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130400771.png?imageMogr2/format/webp)

![image-20250127130412755](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130412755.png?imageMogr2/format/webp)

![image-20250127130434811](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130434811.png?imageMogr2/format/webp)

字符串与其他数据类型的转换

![image-20250127130552314](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130552314.png?imageMogr2/format/webp)

```c++
package main

import (
	"fmt"
	"strconv"
)

func main() {
	num := "1"
	num2, error := strconv.Atoi(num)
	if error == nil {
		fmt.Printf("num2:%T %d\n", num2, num2)
	}
}


```

![image-20250127130806386](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127130806386.png?imageMogr2/format/webp)



如果解析失败就是0值



```
package main

import (
    "fmt"
    "strconv"
)

func main() {
    num := "123asd"
    num2, error := strconv.Atoi(num)
    fmt.Println(error)
    fmt.Printf("num2:%T %d\n", num2, num2)
}
```

![image-20250127131024540](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127131024540.png?imageMogr2/format/webp)





```c++
package main

import (
	"fmt"
	"strconv"
)

func main() {
	num := 1
	num2 := strconv.Itoa(num)
	fmt.Printf("num2:%T %s\n", num2, num2)
}

```

![image-20250127131118022](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127131118022.png?imageMogr2/format/webp)

​	

```c++
package main

import (
	"fmt"
	"strconv"
)

func main() {
	float := "3.1312412"
	num2, error := strconv.ParseFloat(float, 64)
	fmt.Println(error)
	fmt.Printf("num2:%T %v\n", num2, num2)
}

```

![image-20250127132048017](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127132048017.png?imageMogr2/format/webp)

```c++
package main

import (
	"fmt"
	"strconv"
)

func main() {
	float := "3.1312412"
	num2, error := strconv.ParseFloat(float, 64)
	fmt.Println(error)
	fmt.Printf("num2:%T %v\n", num2, num2)
	strfloat := strconv.FormatFloat(num2, 'f', 2, 64)
	fmt.Printf("%T %v\n", strfloat, strfloat)
}

```

![image-20250127155312532](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127155312532.png?imageMogr2/format/webp)

```c++
package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	reader := bufio.NewReader(os.Stdin) // 创建输入的reader
	input, err := reader.ReadString('\n') //读取的输入输入回车键结束
	if err != nil {
		panic(err)
	}
	fmt.Println(input)
}

```

数组

![image-20250127155616665](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127155616665.png?imageMogr2/format/webp)

```c++
var 数组变量名 []Type
```

![image-20250127155758819](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127155758819.png?imageMogr2/format/webp)

数组取值

![image-20250127155805210](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127155805210.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	var num [3]int = [3]int{1, 2, 3}
	for i := 0; i < len(num); i++ {
		fmt.Println(num[i])
	}
	for index, value := range num {
		fmt.Println(index, ": ", value)
	}
}

```

数组初始化

![image-20250127160238769](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127160238769.png?imageMogr2/format/webp)

![image-20250127160308081](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127160308081.png?imageMogr2/format/webp)

![image-20250127160445319](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127160445319.png?imageMogr2/format/webp)

```c++
arr := [3]int{2:3} 索引为2的数字初始化为3，其余的不管就是0
```

![image-20250127160941019](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127160941019.png?imageMogr2/format/webp)

多维数组

![image-20250127162044775](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127162044775.png?imageMogr2/format/webp)

取值

![image-20250127162144104](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127162144104.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	arr := [4][2]int{1: {1, 2}, 3: {3, 4}}
	for index, value := range arr {
		fmt.Println(index, value)
	}

}

```

![image-20250127162340949](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127162340949.png?imageMogr2/format/webp)

赋值



```c++
通过索引
```

类型大小相同的数组可以直接通过变量名相互赋值

![image-20250127162437500](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127162437500.png?imageMogr2/format/webp)

### 切片



![image-20250127172310506](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127172310506.png?imageMogr2/format/webp)



```c++
切片范围左闭右开
```

```c++
package main

import "fmt"

func main() {
	a := [3]int{1, 2, 3}
	fmt.Println(a[0:2])

}

```

![image-20250127172458498](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127172458498.png?imageMogr2/format/webp)

![image-20250127172941347](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127172941347.png?imageMogr2/format/webp)

![image-20250127173131301](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127173131301.png?imageMogr2/format/webp)

直接声明新的切片

![image-20250127173237933](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127173237933.png?imageMogr2/format/webp)



![image-20250127173423271](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127173423271.png?imageMogr2/format/webp)

![image-20250127173507820](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127173507820.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	var a = []string{"ASD"}
	newa := append(a, "asdsad")
	fmt.Print(newa)

}

```

动态创建切片

![image-20250127174138662](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127174138662.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	a := make([]int, 5, 10)
	b := make([]int, 5)
	fmt.Println(len(a)) // cap的值不会影响len值，只是避免多次内存分配问题
	fmt.Println(cap(a))
	fmt.Println(len(b))
	fmt.Println(cap(b)) // 不指定cap默认值就是len的值

}

```

![image-20250127174635245](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127174635245.png?imageMogr2/format/webp)





```c++
package main

import "fmt"

func main() {
	var numbers4 = [...]int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10} //[...]是数组，[]是切片
	myslice := numbers4[4:6]
	/*
			切片实际上是数组的引用，这里切片上myslice实际容量除了6-4=2之外还把4索引以后的全部数组都
		存储进来了，这里实际容量是6
	*/
	fmt.Println(myslice[0:6])
}
输出
    [5 6 7 8 9 10]
```

切片复制

![image-20250127183815995](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250127183815995.png?imageMogr2/format/webp)

![image-20250128094438350](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128094438350.png?imageMogr2/format/webp)

```c++
slice2 := slice1
    slice2和slice1实际上是一个数组的应用，两者修改其一另外一个就会受到影响
slice3 := make([]int,1000,1000)
copy(slice3,slice2) //复制操作后两个切片是独立的
```

### map

![image-20250128095014027](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128095014027.png?imageMogr2/format/webp)

![image-20250128095206696](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128095206696.png?imageMogr2/format/webp)





```c++
package main

import "fmt"

func main() {
	map1 := map[string]int{"one": 1, "two": 2}
	map2 := map1
	// map2和map1被绑定为同一个引用
	map1["one"] = 22222
	fmt.Println(map1)
	fmt.Println(map2)

}


map[one:22222 two:2]
map[one:22222 two:2]

```

```c++
指针 map 切片 Channel Interface 都是引用类型，其中出现这种现象
```

![image-20250128121738985](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128121738985.png?imageMogr2/format/webp)

![image-20250128122109251](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128122109251.png?imageMogr2/format/webp)





![image-20250128122355686](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128122355686.png?imageMogr2/format/webp)



```c++
package main

import "fmt"

func main() {
	mapname := map[int]*[]int{0: {1, 2, 3, 4}, 1: {5, 6, 7, 8}}
	fmt.Println(*mapname[0])
}

```

遍历map

```c++
package main

import "fmt"

func main() {
	mapname := map[int][]int{0: {1, 2, 3, 4}, 1: {5, 6, 7, 8}}
	for k, v := range mapname {
		fmt.Println(k, v)
	}
}

```

新增直接给新的键赋值就行



删除

```c++
delect(mapname,键值)
```

```c++
package main

import "fmt"

func main() {
	mapname := map[int][]int{0: {1, 2, 3, 4}, 1: {5, 6, 7, 8}}
	mapname[3] = []int{3, 123, 12}
	for k, v := range mapname {
		fmt.Println(k, v)
	}
	fmt.Println("\n")
	delete(mapname, 1)
	mapname[3] = []int{3, 123, 12}
	for k, v := range mapname {
		fmt.Println(k, v)
	}
}

```

清空map，重新给map赋空的值

```c++
mapname := map[int][]int{0: {1, 2, 3, 4}, 1: {5, 6, 7, 8}}
mapname = make(map[int][]int)
mapname = map[int][]int{}
```



线程安全的map



 

```c++
package main

func main() {
	m := map[int]int{}
	go func() { //并发协程
		for {
			m[1] = 1
		}
	}()

	go func() { //并发协程
		for {
			_ = m[1]
		}
	}()
	for {

	}
}

```

```c++
fatal error: concurrent map read and map write

goroutine 6 [running]:
main.main.func2()
    代码产生冲突并发的线程对同一map进行读写
```



![image-20250128124112196](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128124112196.png?imageMogr2/format/webp)



![image-20250128124127957](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128124127957.png?imageMogr2/format/webp)



```c++
package main

import (
	"fmt"
	"sync"
)

func main() {
	var scene sync.Map //不可以用make创建
	scene.Store("hello", 1)
	scene.Store("helloxx", 1)
	value, ok := scene.Load("hello")
	if ok {
		fmt.Println(value)
	}
	scene.Delete("hello")
	//遍历
	scene.Range(func(key, value interface{}) bool {
		fmt.Println(key, value)
		return true
	})
}

```

![image-20250128124608596](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128124608596.png?imageMogr2/format/webp)

### nil



![image-20250128124718565](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128124718565.png?imageMogr2/format/webp)

nil的指针是一样的

![image-20250128125043698](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128125043698.png?imageMogr2/format/webp)

![image-20250128125054948](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128125054948.png?imageMogr2/format/webp)

![image-20250128125302664](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128125302664.png?imageMogr2/format/webp)

new和make

![image-20250128125352847](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128125352847.png?imageMogr2/format/webp)

## 流程相关

### if

```c++
package main

import "fmt"

func main() {
	x := 2
	if x > 1 {
		fmt.Println("x>1")
	} else {
		fmt.Println("x>2")
	}
	if x > 1{
		fmt.Println("x<1")
	}else if true {
		fmt.Println(1)
	}else {
		fmt.Println("x<1")
	}
}

```

**格式是固定的else要写在{之后**

![image-20250128130341062](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128130341062.png?imageMogr2/format/webp)

![image-20250128130421603](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250128130421603.png?imageMogr2/format/webp)

```c++
package main

import "fmt"

func main() {
	if a := 10; a > 10 {
		fmt.Println(a)
	}
	fmt.Println(a) //遍历a的值被限制在if else语句之内
}

```

### for



```c++
package main

import "fmt"

func main() {
	for i := 0; i < 10; i++ {
		fmt.Println(i)
	}

	i := 0
	for {

		i++
		if i > 100 {
			break
		}
	}

	n := 0
	for n < 10 {
		n++
		fmt.Println(n)
	}

	a := 0
	for ; a < 10; a++ {
		fmt.Println(a)
	}
}

```

结束循环

```c++
return函数直接跳出
break跳出循环体
panic("报错") //终止程序并输出错误
goto不推荐使用   
```

```c++
package main

import "fmt"

func main() {
	for i := 0; i < 10; i++ {
		fmt.Println(i)
		goto breakHere
	}
	return
breakHere: // breakHere前面最好加一个return避免正常逻辑会执行到这里的问题
	fmt.Print(1)
}

```

```c++
for i:= 0; i < length(s); i++ {     
		println(i, s[i])
	}
//会多次调用Length()
这样写
    
for i,n:= 0,length(s); i < n; i++ {     
		println(i, s[i])
	}
```

乘法表

```c++
package main

import "fmt"

func main() {
	for i := 1; i < 10; i++ {
		for j := 1; j <= i; j++ {
			fmt.Printf("%d * %d = %d ", j, i, i*j)
		}
		fmt.Println()
	}
}

```

---------------------------

后续基础语法学习直接跟进原有文档，记录实际项目代码以及一些不懂的点

![image-20250130093715171](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20250130093715171.png?imageMogr2/format/webp)

```c++
func test(fn func() int) int {
    return fn()
}
func fn()  int{
	return 200
}
func main() {
    //这是直接使用匿名函数
    s1 := test(func() int { return 100 }) 
    //这是传入一个函数
    s1 := test(fn)
	fmt.Println(s1)
}
```





```c++
package main

import "fmt"

func main() {
	call_func(func1) //call_func(func1())是错误的，这里传的是函数的值
	call_func(func(x, y int) int {
		fmt.Println("匿名函调用")
		fmt.Println(x, y)
		return x + y
	})
}

func call_func(f func(x, y int) int) int {
	fmt.Println("call_func")
	f(1, 2)
	return 1
}

func func1(x, y int) int {
	fmt.Println("func1", x, y)
	return 2
}

输出
call_func
func1 1 2
call_func
匿名函调用
1 2

    这里就相当于把一个函数名传入，在里面调用，可以实现对一个han'sh
```
