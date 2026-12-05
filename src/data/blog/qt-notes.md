---
title: "qt学习"
description: "Qt 学习笔记：文件读写、配置文件、输入输出对象、键盘/鼠标事件与 TCP 等基础用法。"
pubDatetime: 2024-09-27T00:00:00+08:00
tags:
  - Qt
  - C++
  - 学习
draft: false
hideEditPost: true
---

2.

![image-20240503162747258](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240503162747258.png?imageMogr2/format/webp)





![image-20240503163511531](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240503163511531.png?imageMogr2/format/webp)





[QT入门看这一篇就够了——超详细讲解（40000多字详细讲解，涵盖qt大量知识）-CSDN博客](https://blog.csdn.net/m0_65635427/article/details/130780280)



![image-20240503171128505](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240503171128505.png?imageMogr2/format/webp)





![image-20240503174344118](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240503174344118.png?imageMogr2/format/webp)



![image-20240715212216952](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240715212216952.png?imageMogr2/format/webp)



支持css



![image-20240715214221038](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240715214221038.png?imageMogr2/format/webp)



![image-20240717191436337](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240717191436337.png?imageMogr2/format/webp)

![image-20240717194436854](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240717194436854.png?imageMogr2/format/webp)



![image-20240717195817201](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240717195817201.png?imageMogr2/format/webp)





->void就是[](){}

![image-20240717201905126](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240717201905126.png?imageMogr2/format/webp)





传参





![image-20240718150854387](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240718150854387.png?imageMogr2/format/webp)



![image-20240718151316659](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240718151316659.png?imageMogr2/format/webp)



![image-20240718153712061](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240718153712061.png?imageMogr2/format/webp)



![image-20240718203708423](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240718203708423.png?imageMogr2/format/webp)

![image-20240718203727332](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240718203727332.png?imageMogr2/format/webp)



![image-20240718205154662](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240718205154662.png?imageMogr2/format/webp)



重载写法



```c++
#include "widget.h"
#include<QPushButton>
Widget::Widget(QWidget *parent)
    : QWidget(parent)
{
    s1 = new Student(this);
    t1 = new Teacher(this);
    void (Teacher::*hungry)() = &Teacher::hungry;
    void (Teacher::*hungryQString)(QString) = &Teacher::hungry;
    void (Student::*treat)() = &Student::treat;
    void (Student::*treatQString)(QString) = &Student::treat;
    connect(t1,hungryQString,s1,treatQString);
    connect(t1,hungry,s1,treat);
    connect(t1,hungryQString,s1,treat);
    this->ClassIsOver();

}

void Widget::ClassIsOver()
{
    emit t1->hungry("你好");
}

Widget::~Widget() {}


```



![image-20240720172105185](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240720172105185.png?imageMogr2/format/webp)



![image-20240721181139769](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240721181139769.png?imageMogr2/format/webp)





![image-20240721181834433](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240721181834433.png?imageMogr2/format/webp)





## qt文件

### 读取

```c++
#include "mainwindow.h"
#include "ui_mainwindow.h"
#include <QFileDialog>
MainWindow::MainWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::MainWindow)
{
    ui->setupUi(this);
}

MainWindow::~MainWindow()
{
    delete ui;
}

void MainWindow::on_pushButton_clicked()
{
    auto filename = QFileDialog::getOpenFileName(this,"select your file","c:/");
    ui->lineEdit->setText(filename);
    QFile file(filename);
    if(file.open(QIODevice::ReadOnly))
    {
        QString temps;
        while(!file.atEnd())
        {
            temps = file.readLine();
            ui->textEdit->append(temps);
        }
        file.close();
    }
    else
    {
        ui->textEdit->setText("文件打开失败");
    }
}


```

### 写入

```c++
void MainWindow::on_savebutton_clicked()
{
    auto savefilename = QFileDialog::getSaveFileName(this,"select save path filename","c:/newfile.txt","*.txt");
    ui->savelinetext->setText(savefilename);
    QFile savefile(savefilename);
    if(savefile.open(QIODevice::WriteOnly))
    {
        auto temps = ui->textEdit->toPlainText();
        savefile.write(temps.toUtf8());
        savefile.close();
    }
    else
    {
        QMessageBox::warning(this,"警告","文件保存失败");
    }
}
```



### 二进制文件写入读写

```c++
void MainWindow::on_savebinbutton_clicked()
{
    auto tempf = QFileDialog::getSaveFileName(this,"选择二进制文件保存路径","c:/newfile.bin","*.bin");
    QFile file(tempf);
    if(file.open(QIODevice::WriteOnly))
    {

        QDataStream outs(&file);
        QString s1 = "你";
        outs << 123456;
        outs << s1;
        file.close();
    }
    else
    {
        QMessageBox::warning(this,"警告","保存失败","确认");
    }

}


void MainWindow::on_readbinbutton_clicked()
{
    auto filename = QFileDialog::getOpenFileName(this,"选择二进制文件","C:/","*.bin");
    QFile file(filename);
    if(file.open(QIODevice::ReadOnly))
    {
        int num;
        QString s1;
        QDataStream outs(&file);
        outs >> num;
        outs >>s1;
        qDebug() << num;
        qDebug() << s1;

    }
}
```

### 配置文件



```c++
MainWindow::MainWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::MainWindow)
{
    ui->setupUi(this);
    ui->verticalSlider->setMaximum(100);
    QSettings ConfigFile("config.ini",QSettings::IniFormat);
    ui->verticalSlider->setValue(ConfigFile.value("volume").toInt());
    qDebug() << "Config file path:" << ConfigFile.fileName();
}


void MainWindow::on_verticalSlider_valueChanged(int value)
{
    ui->label->setText("音量值："+QString::number(value));
    QSettings ConfigFile("config.ini",QSettings::IniFormat);
    qDebug() << "Config file path:" <<ConfigFile.fileName();
    ConfigFile.setValue("volume",value);
}

ConfigFile("config.ini",QSettings::IniFormat);
```



### 输入输出对象

```c++
#include "mainwindow.h"
#include "ui_mainwindow.h"
#include <QFileDialog>
#include <QMessageBox>
#include <QSettings>
struct Student
{
    QString name;
    int age;
    bool sex;
    friend QDataStream& operator<<(QDataStream& stream,Student& s);
    friend QDataStream& operator>>(QDataStream& stream,Student& s);

};

QDataStream& operator<<(QDataStream& stream,Student& s)
{
    stream<<s.name<<s.age<<s.sex;
    return stream;
}
QDataStream& operator>>(QDataStream& stream,Student& s)
{
    stream>>s.name>>s.age>>s.sex;
    return stream;
}
MainWindow::MainWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::MainWindow)
{
    ui->setupUi(this);
    ui->verticalSlider->setMaximum(100);
    QSettings ConfigFile("config.ini",QSettings::IniFormat);
    ui->verticalSlider->setValue(ConfigFile.value("volume").toInt());
    qDebug() << "Config file path:" << ConfigFile.fileName();
}

MainWindow::~MainWindow()
{
    delete ui;
}

void MainWindow::on_pushButton_clicked()
{
    auto filename = QFileDialog::getOpenFileName(this,"select your file","c:/");
    ui->lineEdit->setText(filename);
    QFile file(filename);
    if(file.open(QIODevice::ReadOnly))
    {
        QString temps;
        while(!file.atEnd())
        {
            temps = file.readLine();
            ui->textEdit->append(temps);
        }
        file.close();
    }
    else
    {
        ui->textEdit->setText("文件打开失败");
    }
}


void MainWindow::on_savebutton_clicked()
{
    auto savefilename = QFileDialog::getSaveFileName(this,"select save path filename","c:/newfile.txt","*.txt");
    ui->savelinetext->setText(savefilename);
    QFile savefile(savefilename);
    if(savefile.open(QIODevice::WriteOnly))
    {
        auto temps = ui->textEdit->toPlainText();
        savefile.write(temps.toUtf8());
        savefile.close();
    }
    else
    {
        QMessageBox::warning(this,"警告","文件保存失败","确认");
    }
}


void MainWindow::on_savebinbutton_clicked()
{
    auto tempf = QFileDialog::getSaveFileName(this,"选择二进制文件保存路径","c:/newfile.bin","*.bin");
    QFile file(tempf);
    if(file.open(QIODevice::WriteOnly))
    {

        QDataStream outs(&file);
        Student s1{"ink",18,1};
        outs<<s1;
        file.close();
    }
    else
    {
        QMessageBox::warning(this,"警告","保存失败","确认");
    }

}


void MainWindow::on_readbinbutton_clicked()
{
    auto filename = QFileDialog::getOpenFileName(this,"选择二进制文件","C:/","*.bin");
    QFile file(filename);
    if(file.open(QIODevice::ReadOnly))
    {
        int num;
        Student s1;
        QDataStream outs(&file);
        outs>>s1;
        QString temps = "姓名: "+s1.name+"年龄: "+QString::number(s1.age)+"性别: ";
        temps += s1.sex ? "男" : "女";
        ui->textEdit->setText(temps);
    }
}


void MainWindow::on_verticalSlider_valueChanged(int value)
{
    ui->label->setText("音量值："+QString::number(value));
    QSettings ConfigFile("config.ini",QSettings::IniFormat);
    qDebug() << "Config file path:" <<ConfigFile.fileName();
    ConfigFile.setValue("volume",value);
}


```



## 事件

### 键盘事件

```c++
#ifndef MAINWINDOW_H
#define MAINWINDOW_H

#include <QMainWindow>

QT_BEGIN_NAMESPACE
namespace Ui {
class MainWindow;
}
QT_END_NAMESPACE

class MainWindow : public QMainWindow
{
    Q_OBJECT

public:
    MainWindow(QWidget *parent = nullptr);
    virtual void keyPressEvent(QKeyEvent *event);
    virtual void keyReleaseEvent(QKeyEvent *event);

    ~MainWindow();

private:
    Ui::MainWindow *ui;
};
#endif // MAINWINDOW_H




----
    
#include "mainwindow.h"
#include "ui_mainwindow.h"
#include <QKeyEvent>
MainWindow::MainWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::MainWindow)
{
    ui->setupUi(this);
}

void MainWindow::keyPressEvent(QKeyEvent *event)
{
    // qDebug() << "键盘按下";
    switch (event->key()) {
    case Qt::Key_W:
        qDebug() << "w";
        break;
    case Qt::Key_A:
        qDebug() << "a";
        break;
    case Qt::Key_S:
        qDebug() << "s";
        break;
    case Qt::Key_D:
        qDebug() << "d";
        break;
    }
}

void MainWindow::keyReleaseEvent(QKeyEvent *event)
{
    // qDebug() << "键盘松下";
}

MainWindow::~MainWindow()
{
    delete ui;
}

```



### 鼠标事件



```c++
#ifndef MAINWINDOW_H
#define MAINWINDOW_H

#include <QMainWindow>

QT_BEGIN_NAMESPACE
namespace Ui {
class MainWindow;
}
QT_END_NAMESPACE

class MainWindow : public QMainWindow
{
    Q_OBJECT

public:
    MainWindow(QWidget *parent = nullptr);
    virtual void keyPressEvent(QKeyEvent *event);
    virtual void keyReleaseEvent(QKeyEvent *event);
    virtual void enterEvent(QEnterEvent *event);
    virtual void leaveEvent(QEvent *event);
    virtual void mouseDoubleClickEvent(QMouseEvent *event);
    virtual void mouseMoveEvent(QMouseEvent *event);
    virtual void mousePressEvent(QMouseEvent *event);
    virtual void mouseReleaseEvent(QMouseEvent *event);
    virtual void wheelEvent(QWheelEvent *event);

    ~MainWindow();

private:
    Ui::MainWindow *ui;
};
#endif // MAINWINDOW_H


=====================
    
#include "mainwindow.h"
#include "ui_mainwindow.h"
#include <QKeyEvent>
MainWindow::MainWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::MainWindow)
{
    ui->setupUi(this);
}

void MainWindow::keyPressEvent(QKeyEvent *event)
{
    // qDebug() << "键盘按下";
    switch (event->key()) {
    case Qt::Key_W:
        qDebug() << "w";
        break;
    case Qt::Key_A:
        qDebug() << "a";
        break;
    case Qt::Key_S:
        qDebug() << "s";
        break;
    case Qt::Key_D:
        qDebug() << "d";
        break;
    }
}

void MainWindow::keyReleaseEvent(QKeyEvent *event)
{
    // qDebug() << "键盘松下";
}

void MainWindow::enterEvent(QEnterEvent *event)
{
    qDebug() <<"鼠标进入";
}

void MainWindow::leaveEvent(QEvent *event)
{
    qDebug() <<"鼠标离开";
}

void MainWindow::mouseDoubleClickEvent(QMouseEvent *event)
{
    if(event->button() == Qt::LeftButton)
    {
        qDebug()<<"双击左键";
    }
    else if(event->button() == Qt::RightButton)
    {
        qDebug()<<"双击右键";
    }
}

void MainWindow::mouseMoveEvent(QMouseEvent *event)
{
    qDebug() <<"鼠标移动"<<"全局位置: "<<event->globalPosition()<<"相对位置: "<<event->position();
}

void MainWindow::mousePressEvent(QMouseEvent *event)
{
    if(event->button() == Qt::MiddleButton)
    {
        qDebug() <<"中键点击";
    }
    else if(event->button() == Qt::LeftButton)
    {
        qDebug() <<"左键点击";
    }
    else if(event->button() == Qt::RightButton)
    {
        qDebug() <<"右键点击";
    }
    
}

void MainWindow::mouseReleaseEvent(QMouseEvent *event)
{
    qDebug() <<"鼠标释放";
}

void MainWindow::wheelEvent(QWheelEvent *event)
{
    qDebug() <<"滚轮滑动";
}

MainWindow::~MainWindow()
{
    delete ui;
}

//鼠标移动需要在ui界面开启mousetracking
```





## TCP

![image-20240927201352539](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240927201352539.png?imageMogr2/format/webp)



![image-20240927220436950](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240927220436950.png?imageMogr2/format/webp)

使用之前

![image-20240927220717262](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240927220717262.png?imageMogr2/format/webp)

```c++
.pro文件
    += network
```







获取本地网络信息



```c++
#include "widget.h"
#include "ui_widget.h"
#include <QTcpServer> //服务器
#include <QTcpSocket>// 网络通信对象（套接字）
#include <QHostInfo>
Widget::Widget(QWidget *parent)
    : QWidget(parent)
    , ui(new Ui::Widget)
{
    ui->setupUi(this);
}

Widget::~Widget()
{
    delete ui;
}

void Widget::on_ShowNetInfoButton_clicked()
{
    QString hostname = QHostInfo::localHostName(); //获取当前计算机主机名
    auto info = QHostInfo::fromName(hostname); // 以本地主机名创建一个 QHostInfo对象
    QList<QHostAddress> address =  info.addresses();  // 接收info.addresses()返回的QHostAddress address
    ui->textEdit->append(hostname);
    foreach(QHostAddress _address,address) // _address是取出来的值，address是数据组
    {
        ui->textEdit->append(_address.toString()); // 转换le
    }

}


```
