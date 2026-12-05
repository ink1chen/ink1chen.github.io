---
title: "数据结构与算法学习"
description: "基于 AcWing 与 B 站课程的数据结构与算法学习笔记：排序、二分、高精度、前缀和、双指针、位运算与离散化等。"
pubDatetime: 2024-10-30T00:00:00+08:00
tags:
  - 数据结构
  - 算法
  - C++
draft: false
hideEditPost: true
---

针对acwing与b站视频对算法与数据结构以及c++ std的学习



## 基础算法





![image-20240925095807477](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240925095807477.png?imageMogr2/format/webp)

### 排序



#### 快速排序



![image-20240923102857528](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240923102857528.png?imageMogr2/format/webp)



[三分钟学会快速排序_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV1j841197rQ/?spm_id_from=333.337.search-card.all.click&vd_source=a8b6186c2ea432e5b17130118eb921c1)

指定左右两边边界区间指针i,j

选取第一个数作为x，并且i指针指向它，j从右开始判断是否小于x，则移动，移动后i开始移动判断是否大于x，则移动到j位置，





```c++
#include <iostream>
using namespace std;
const int N = 1e6 + 10;
int n,q[N];
void qsort(int q[],int l,int r)
{
    if(l>=r) return;
    int x = q[l], i = l-1,j= r+1;
    while(i<j)
    {
        do i++ ; while(q[i] <x);
        do j-- ; while(q[j] >x);
        if(i<j) swap(q[i],q[j]);
    }
    qsort(q,l,j);
    qsort(q,j+1,r);

}
int main() {
    int i=0,j=0;
    scanf("%d",&n);
    for(int i = 0;i<n;i++) scanf("%d",&q[i]);
    qsort(q,0,n-1);
    for(int i = 0;i<n;i++) printf("%d",q[i]);

}

```

##### 快排这里缺了一个题

#### 归并排序





```c++
#include <iostream>
using namespace std;
const int N = 1e6 + 10;
int q[N],tmp[N],n = 0;
void merge_sort(int q[],int l,int r)
{
    if(l>=r) return;
    int mid = l + r >> 1;
    merge_sort(q,l,mid);
    merge_sort(q,mid+1,r);
    int i = l,j = mid+1,k = 0 ;
    while(i <= mid && j <= r)
    {
        if(q[i] <= q[j]) tmp[k++] = q[i++];
        else tmp[k++] = q[j++];
    }
    while(i<=mid) tmp[k++] = q[i++];
    while(j<=r) tmp[k++] = q[j++];
    for(i = l,j=0;i<=r;i++,j++) q[i] = tmp[j];
}
int main() {
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &q[i]);
    merge_sort(q, 0, n - 1);
    for (int i = 0; i < n; i++) printf("%d", q[i]);
    return 0;
}
```



##### 逆序对的数量

![image-20240925192328056](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240925192328056.png?imageMogr2/format/webp)

```c++
#include <iostream>
using namespace std;
const int N = 1000060;
int q[N],n,tmp[N],sum = 0;
void merge_sort(int q[],int l,int r)
{
    if(l>=r) return;
    int mid = l + r >>1;
    merge_sort(q,l,mid),merge_sort(q,mid+1,r);
    int j = r,i=l;
    while(i<=mid)
    {
        if(q[i] >q[j])
        {
            sum += j - mid;
            i++;
            j =r;
        }
        else
        {
            if(j>=mid+1)
            {
                j--;
            }
            else
            {
                i++;
                j = r;
            }
        }
    }
    i = l,j=mid+1;
    int k = 0;
    while(i<=mid && j<=r)
    {
        if(q[i]<=q[j]) tmp[k++] = q[i++];
        else tmp[k++] = q[j++];
    }
    while(i<=mid) tmp[k++] = q[i++];
    while(j<=r) tmp[k++] = q[j++];

    for(int i = l,a = 0;i<=r;i++,a++) q[i] = tmp[a];

}
int main()
{
    scanf("%d",&n);
    for(int i = 0;i<n;i++) scanf("%d",&q[i]);
    merge_sort(q,0,n-1);
    for(int i = 0;i<n;i++) printf("%d",q[i]);
    cout<<endl;
    cout<<sum;
}
```



上述方法基于归并修改但似乎太麻烦了，看看别人的。





```c++
#include <iostream>
using namespace std;
const long long N = 1e6 + 10;
long long sum = 0;
long long q[N],tmp[N],n = 0;
void merge_sort(long long q[],long long l,long long r)
{
    if(l>=r) return;
    long long mid = l + r >> 1;
    merge_sort(q,l,mid);
    merge_sort(q,mid+1,r);
    long long i = l,j = mid+1,k = 0 ;
    while(i <= mid && j <= r)
    {
        if(q[i] <= q[j]) tmp[k++] = q[i++];
        else
        {
            tmp[k++] = q[j++];
            sum += mid -i +1;
        }
    }
    while(i<=mid) tmp[k++] = q[i++];
    while(j<=r) tmp[k++] = q[j++];
    for(i = l,j=0;i<=r;i++,j++) q[i] = tmp[j];
}
int main() {
    scanf("%d", &n);
    for (long long i = 0; i < n; i++) scanf("%d", &q[i]);
    merge_sort(q, 0, n - 1);
    cout<<sum;
    return 0;
}
```





在归并比较的时候就开始进行判断



比如

```c++
3 4 5

i   m

1 2 3

j
```





3 >1 那么 3左边的数都大于1,3>2 此时3左边的数都大于2，因此每次

q[i]>q[j] 时 sum+= mid -i + 1







### 二分



#### 整数



有单调性一定可以二分，但是没有可能也可以





模板





```c++
bool check(int x) {/* ... */} // 检查x是否满足某种性质

// 区间[l, r]被划分成[l, mid]和[mid + 1, r]时使用：
int bsearch_1(int l, int r)
{
    while (l < r)
    {
        int mid = l + r >> 1;
        if (check(mid)) r = mid;    // check()判断mid是否满足性质
        else l = mid + 1;
    }
    return l;
}
// 区间[l, r]被划分成[l, mid - 1]和[mid, r]时使用：
int bsearch_2(int l, int r)
{
    while (l < r)
    {
        int mid = l + r + 1 >> 1;
        if (check(mid)) l = mid;
        else r = mid - 1;
    }
    return l;
}
```





```c++
AcWing 789. 数的范围
给定一个按照升序排列的长度为 n 的整数数组，以及 q 个查询。

对于每个查询，返回一个元素 k 的起始位置和终止位置（位置从 0 开始计数）。

如果数组中不存在该元素，则返回 -1 -1。

输入格式
第一行包含整数 n 和 q，表示数组长度和询问个数。

第二行包含 n 个整数（均在 1∼10000 范围内），表示完整数组。

接下来 q 行，每行包含一个整数 k，表示一个询问元素。

输出格式
共 q 行，每行包含两个整数，表示所求元素的起始位置和终止位置。

如果数组中不存在该元素，则返回 -1 -1。

数据范围
1≤n≤100000
1≤q≤10000
1≤k≤10000
```





![image-20240925093622138](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20240925093622138.png?imageMogr2/format/webp)





```c++
#include <iostream>
using namespace std;
const int N = 1000060;
int q[N],n,m;
int main()
{
    scanf("%d%d",&n,&m);
    for(int i = 0;i<n;i++) scanf("%d",&q[i]);
    while(m--)
    {
        int x;
        scanf("%d",&x);
        int l = 0,r=n-1;
        while(l<r)
        {
            int mid = l + r >> 1;
            if(q[mid]>=x) r = mid;
            else l = mid +1;
        }
        if(q[l] != x)
        {
            printf("-1 -1");
        }
        else
        {
            printf("%d ",l);
            l = 0,r=n-1;
            while(l<r)
            {
                int mid = l +  r +1 >> 1;
                if(q[mid]<=x) l = mid;
                else r = mid - 1;
            }
            printf("%d\n",l);
        }
    }
}

```










#### 浮点数





```c++
求一个数的平方根，保留6位小数
```

保留几位写的时候就写r-l=1e-6





```c++
#include <iostream>
using namespace std;
int main()
{
    double x;
    cin>>x;
    double l = 0,r=x;
    while(r-l>1e-8)
    {
        double mid = (r + l)/2;
        if(mid*mid>=x) r = mid;
        else l = mid;
    }
    printf("%lf",l);
}
```

注意判断条件

while(r-l>1e-8)



### 高精度

```c++
只有c++需要高精度，java，python都有相应处理
```

#### 两个大整数相+-*

```c++
1e6 + 1e6
1e6 - 1e6
1e6 * 100
1e6 / 1e6
```

![image-20241013104700385](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241013104700385.png?imageMogr2/format/webp)



再大就只能存放到数组当中

```c++
数字存放存数组，数组低位存数字低位
```

![image-20241013104818761](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241013104818761.png?imageMogr2/format/webp)



```c++
原因：如果存在进位，仅仅需要向数组末位增加数字，而向首位增加数字需要移动整个数组
```

![image-20241013105508356](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241013105508356.png?imageMogr2/format/webp)



```c++
#include <iostream>
#include <vector>
using namespace std;
const int N = 1e6 +10;
vector<int> add(vector<int> &A,vector<int> &B)
{
    vector<int> C;
    int x = 0;
    for(int i = 0;i<A.size() || i<B.size();i++)
    {
        if(i<A.size()) x+=A[i];  //x是进位处理
        if(i<B.size()) x+=B[i];
        C.push_back(x%10);
        x /= 10; 
    }
    if(x) C.push_back(x); // 针对10 90这种，不要忘记
    return C;
}
int main()
{
    vector<int> A,B;
    string a,b;
    cin>>a>>b;
    for(int i = a.size() - 1;i>=0;i--) A.push_back(a[i] - '0');
    for(int j = b.size() - 1;j>=0;j--) B.push_back(b[j] - '0');
    auto C = add(A,B);
    for(int i = C.size() - 1;i>=0;i--) printf("%d",C[i]);
}
```

减法

```c++
#include <iostream>
#include <vector>
using namespace std;
const int N = 1e6 +10;
bool cmp(vector<int> &A,vector<int> &B) //判断A是否比B大
{
    if(A.size() != B.size()) return A.size()>B.size();
    for(int i = A.size()-1;i>=0;i--)
    {
        if (A[i]!=B[i]) return A[i]>B[i];
    }
    return true;
}
vector<int> sub(vector<int> &A,vector<int> &B)
{
    vector<int> C; //c是否需要减去借位
    int c = 0;
    for(int i =0;i<A.size();i++)
    {
        A[i]-=c;
        if(i<B.size()) A[i]-=B[i];
        if(A[i]<0) c=1;
        else c=0; //记得这里设置 c =0
        C.push_back((A[i]+10)%10);
    }
    while(C.size() != 1 && C.back() ==0) C.pop_back(); //处理输出003这种情况
    return C;
}
int main()
{
    vector<int> A,B,C;
    string a,b;
    cin>>a>>b;
    for(int i = a.size() - 1;i>=0;i--) A.push_back(a[i] - '0');
    for(int j = b.size() - 1;j>=0;j--) B.push_back(b[j] - '0');
    if(cmp(A,B))
    {
        C = sub(A,B);
        for(int i = C.size() - 1;i>=0;i--) printf("%d",C[i]);
    }
    else
    {
        C = sub(B,A);
        printf("-");
        for(int i = C.size() - 1;i>=0;i--) printf("%d",C[i]);
    }

}
```

乘法 类似于加法

![image-20241013125928288](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241013125928288.png?imageMogr2/format/webp)

```c++
#include <iostream>
#include <vector>
using namespace std;
const int N = 1e6 +10;
vector<int> mul(vector<int> &A,int b)
{
    vector<int> C;
    int c = 0;
    for(int i =0;i<A.size() || c;i++)
    {
        if(i<A.size()) c+=A[i]*b;
        C.push_back(c%10);
        c/=10;
    }
    return C;
}
int main()
{
    vector<int> A,C;
    string a;
    int b;
    cin>>a>>b;
    for(int i = a.size() - 1;i>=0;i--) A.push_back(a[i] - '0');
    C = mul(A,b);
    for(int i = C.size() - 1;i>=0;i--) printf("%d",C[i]);
}
```

除法

```c++
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
const int N = 1e6 +10;
vector<int> div(vector<int> &A,int b,int &c) // c 为最终余数
{
    vector<int> C;
    c = 0;
    for(int i =A.size()-1;i>=0;i--)  //除法从高位开始处理
    {
        A[i]+=c*10;
        C.push_back(A[i]/b);
        c = A[i]%b;
    }
    reverse(C.begin(),C.end()); //C的结果存储方式统一。
    while(C.size()!=0 && C.back()==0) C.pop_back();//去除前导0
    return C;
}
int main()
{
    vector<int> A,C;
    string a;
    int b;
    cin>>a>>b;
    for(int i = a.size() - 1;i>=0;i--) A.push_back(a[i] - '0');
    int c;
    C = div(A,b,c);
    for(int i = C.size() - 1;i>=0;i--) printf("%d",C[i]);
    cout<<endl;
    printf("%d",c);
}
```

### 前缀和

![image-20241013141202503](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241013141202503.png?imageMogr2/format/webp)

```c++
#include <iostream>
using namespace std;
const int N = 1e5 + 10;
int main()
{
    int n,m;
    scanf("%d%d",&n,&m);
    int a[N],s[N];
    s[0] = 0;
    for(int i = 1;i<=n;i++) scanf("%d",&a[i]),s[i] = a[i]+s[i-1]; //这里a[i]也可以换为变量省去数组；
    while(m)
    {
        int l,r;
        scanf("%d%d",&l,&r);
        printf("%d\n",s[r] - s[l-1]);
        m--;
    }
}
```

A(n) = S(n) -S(n-1) 的思路 对于每次查询就不用多去遍历



二位求矩阵的Sij

![image-20241013210540983](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241013210540983.png?imageMogr2/format/webp)

```c++
这里说的就是把要算的数字位置分割出来计算Aij,和Sij都要根据之前算出的进行推出，lei's
```

![image-20241013210842335](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241013210842335.png?imageMogr2/format/webp)





### 差分

```c++
向长数据区间内批量要去整体添加或减少同样的值会用到
```

前缀和的逆运算





![image-20241017193558959](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241017193558959.png?imageMogr2/format/webp)







```c++
A1 A2 A3 A4 A5 是差分

S1 S2 S3 S4 S5 是前缀和

已知A1 A2 A3 A4 A5构造S前缀和
S1 = A1
S2 = A1 + A2
    
------------------
    
已知A1 A2 A3 A4 A5把A1看成是前缀和构造差分
    S1 = A1
    S2 = A2 - A1
    S3 = A3 - A2
    
    这样A1 = S1
    A2 = S1 + S2
    A3 = S3 + S2 + S1
    
    
前缀和快速处理区间l，r内的和
    
-----------------
    要让前缀和Sl - Sr 加上去c
    差分Al + c  差分A(r+1) -c
    
    这样处理之后，处理前缀和需要L-R O(n)复杂度，而去处理差分只需要O（1） 666
    
```

![image-20241017195004362](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241017195004362.png?imageMogr2/format/webp)

 

```c++
#include <iostream>
using namespace std;
const int N = 100010;
int a[N],s[N];
void insert(int l,int r,int c) //向前缀l,r+1和插入c，达到向差分l-r区间添加c的效果
{
    s[l] += c;
    s[r+1] -=c;
}
int main()
{
    a[0] = 0;
    s[0] = 0;
    int n,m,l,r,c;
    scanf("%d%d",&n,&m);
    for(int i = 1;i<=n;i++) //序列从1开始
    {
        scanf("%d",&a[i]);
         s[i] = a[i] - a[i-1]; // 输入的同时构造差分
    }
    for(int i = 1;i<=n;i++) //序列从1开始
    {
        // insert(i,i,a[i]); 也可以继续调用差分构造，注释掉19行后使用
    }
    while(m--)
    {
        scanf("%d%d%d",&l,&r,&c);
        insert(l,r,c);
    }
    for(int i = 1;i<=n;i++)
    {
        s[i] += s[i-1];
        printf("%d",s[i]);
    }
}
```



二维差分矩阵



```c++
其中aij是前缀和矩阵，bij是差分矩阵
```

![image-20241017212525930](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241017212525930.png?imageMogr2/format/webp)

向bij加值，会影响其这一点到左下角的所有的值





![image-20241017213005028](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241017213005028.png?imageMogr2/format/webp)



```c++
#include <iostream>
using namespace std;
const int N = 1010;
int s[N][N] = {}; int a[N][N] = {};
int n,m,q;
void insert(int x1,int y1,int x2,int y2,int c)
{
    //这里对差分进行值的插入操作，可以画图理解下
    a[x1][y1] += c;
    a[x1][y2+1] -= c;
    a[x2+1][y1] -=c;
    a[x2+1][y2+1] +=c;
}
int main()
{
    int x1,y1,x2,y2,c;
    scanf("%d%d%d",&n,&m,&q);
    for(int i = 1;i<=n;i++)
    {
        for(int j = 1;j<=m;j++)
        {
            scanf("%d",&s[i][j]);
        }
    }
    for(int i = 1;i<=n;i++)
    {
        for(int j = 1;j<=m;j++)
        {
            insert(i,j,i,j,s[i][j]); // 构造差分序列,相当于我们现在每次向1大小的格子里面插入a[i][j]
        }
    }

    while(q--)
    {
        scanf("%d%d%d%d%d",&x1,&y1,&x2,&y2,&c);
        insert(x1,y1,x2,y2,c);
    }
    for(int i = 1;i<=n;i++)
    {
        for(int j = 1;j<=m;j++)
        {
            a[i][j] += a[i-1][j] + a[i][j-1] - a[i-1][j-1]; //构造前缀和
            printf("%d ",a[i][j]);
        }
        printf("\n");
    }

}
```



### 双指针算法



![image-20241018110812613](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241018110812613.png?imageMogr2/format/webp)

输入

apple banana orange

输出

apple

banana

orange



```c++
#include <iostream>
#include <string.h>
using namespace std;
int main()
{
    char str[1024];
    gets(str);
    int n = strlen(str);
    for(int i = 0;i<n;i++)
    {
        int j = i;
        while(j<n && str[j] != ' ') j++;
        for(int k = i;k<j;k++) cout<<str[k];
        cout<<endl;
        i=j;
    }
}
```

![image-20241019185743677](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241019185743677.png?imageMogr2/format/webp)







```c++
#include <iostream>
#include <string.h>
const int N = 10010;
int a[N],s[N];
int result = -1;
using namespace std;
int main()
{
    int n;
    cin>>n;
    for(int i = 0;i<n;i++) scanf("%d",&a[i]);
    for(int i = 0,j = 0;i<n;i++)
    {
       s[a[i]]++;
       while(s[a[i]] > 1)
       {
           s[a[j]]--;
           j++;
       }
       if(i-j+1 > result) result = i-j+1;
    }
    cout<<result;
}

```

```c++
这里存在单调性，就是i往后走的时候，j一定往后走
```

![image-20241019195300717](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241019195300717.png?imageMogr2/format/webp)



```c++
使用了s[N]数组来处理重复值的情况，当 while(s[a[i]] > 1)的时候，就把j往后移动，除去重复的值，之后继续向前移动i，并且每次移动i都会记录当前最大值
```

### 位运算

```c++
#include <iostream>
#include <string.h>
const int N = 10010;
int a[N],s[N];
int result = -1;
using namespace std;
int main()
{
    int n =10;
    for(int k  = 3;k>=0;k--) cout<< (n>>k&1);
}
```



```c++
右移配和&1可以取到每次的数字最低位
```

```c++
lowbit(x) 返回x的最后一位1
```

![image-20241019201708157](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241019201708157.png?imageMogr2/format/webp)

```c++
x & -x
-x是x的补码（取反+1）
x & -x = x&(~x + 1)

```

![image-20241019202058267](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241019202058267.png?imageMogr2/format/webp)



lowbit()

用途

#### 返回二进制数中1的个数

```c++
#include <iostream>
#include <string.h>
const int N = 10010;
int a[N],s[N];
int result = -1;
using namespace std;
int lowbit(int x)
{
    return x&-x;
}
int main()
{
    int x;
    cin>>x;
}
```

### 离散化

```c++
需要将较大值作为下表使用，但是数组开不了那么大，所以用映射的方法把原数组映射到下表为0~n排序去重的新数组当中
标志，数据分布很稀疏，范围大但是实际遇到的值少
```

模板

![image-20241019204519748](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241019204519748.png?imageMogr2/format/webp)



```c++
vector<int> alls: //存储所有等待离散化的值
sort(alls.begin(),alls.end());
alls.erase(unique(alls.begin(),alls.end()),alls.end()); //去掉所有重复元素
//二分法求出x对应离散化的值
int find(int x)
{
    int l = 0,r = alls.size() - 1;
    while(l<r)
    {
        int mid = l+r >>1;
        if(alls[mid]>=x) r=mid;
        else l = mid+1;
    }
    return r+1; //映射到1，2，3，，n，return r也可以映射到0，1，2，3，，，n
}
```

![image-20241019204504933](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241019204504933.png?imageMogr2/format/webp)

#### 区间和

![image-20241019205225281](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241019205225281.png?imageMogr2/format/webp)





```c++
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
const int N = 300010;
int n,m;
int a[N],s[N]; // a数组存储离散化后的数据，从下到大，从1下表开始，因为find函数返回的是l+1
vector<int> alls; //存储未离散化的数据
typedef pair<int,int> PII;
vector<PII> add,query; //这两行记下，构建两个整形的键值。
using namespace std;
int find(int x) //查找数据离散化后在a数组对应的元素下标，从1开始
{
    int l = 0;
    int r = alls.size()-1; //区间右边元素位置
    while(l<r)
    {
        int mid = l+r >> 1;
        if(alls[mid]>=x)  r=mid; //这里r=mid l+r的值就不需要加1了
        else l = mid+1;
    }
    return l+1;
}
int main()
{
    a[0] = 0;
    s[0] = 0;
    cin>>n>>m;
    for(int i = 0;i<n;i++)
    {
        int x,c;
        cin>>x>>c;
        add.push_back({x,c}); //将插入元素的坐标和值插入的add数组中
        alls.push_back(x); //记录插入元素的坐标
    }
    for(int i =0;i<m;i++)
    {
        int l,r;
        cin>>l>>r;
        query.push_back({l,r}); //增加元素添加进query数组
        alls.push_back(l); //记录对应位置
        alls.push_back(r);
    }
    sort(alls.begin(),alls.end());
    alls.erase(unique(alls.begin(),alls.end()),alls.end()); //将所有插入元素位置，以及查询的元素的位置，映射为从1到alls.size()中
    for(auto &item : add)
    {
        int x = find(item.first); //查找增加元素位置对应a数组的位置
        a[x] += item.second;
    }
    for(int i =1;i<=alls.size();i++)
    {
        s[i] = s[i-1] + a[i]; //构建前缀和
    }
    for(auto &item : query)
    {
        int l = find(item.first); //查找查询位置在元素的位置
        int r = find(item.second);
        cout<<s[r]-s[l-1]<<endl;
    }

}
```



[AcWing 802. 区间和(详细图解) - AcWing](https://cdn.acwing.com/solution/content/183690/)

```c++
所以这里的离散化实际上是在离散化较大的位置下标，比如-100000，1，10000000，10000000位置很大有排序关系，不可能去搞成数组，我们就利用如下代码
     sort(alls.begin(),alls.end());
    alls.erase(unique(alls.begin(),alls.end()),alls.end());
 将其构建为
     -100000，1，10000000
     1        2    3
     这样每个元素都有对应的下标，然后在用到元素位置的时候使用二分查找找到对应元素下标
     
     int find(int x) //查找数据离散化后在a数组对应的元素下标，从1开始
{
    int l = 0;
    int r = alls.size()-1; //区间右边元素位置
    while(l<r)
    {
        int mid = l+r >> 1;
        if(alls[mid]>=x)  r=mid; //这里r=mid l+r的值就不需要加1了
        else l = mid+1;
    }
    return l+1;
}

这里其实就是一种元素大化小的映射关系，很nb。
    
    这里
     sort(alls.begin(),alls.end());
    alls.erase(unique(alls.begin(),alls.end()),alls.end());
做如下说明
    alls.end()指向的迭代器末尾元素的后一个位置。
    unique(alls.begin(),alls.end())返回的是第一个重复元素的位置
    alls.erase（fir,sec）删除范围是[fir,sec)
    这里的迭代器就是指针的概念，可以使用*去解引用
                             
    #include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {10, 20, 30, 40};

    // 使用 begin() 获取第一个元素的值
    if (!a.empty()) {
        std::cout << "第一个元素: " << *a.begin() << std::endl; // 输出: 第一个元素: 10
    } else {
        std::cout << "容器是空的。" << std::endl;
    }

    // 使用 begin() 和 end() 进行遍历
    std::cout << "容器中的所有元素: ";
    for (auto it = a.begin(); it != a.end(); ++it) {
        std::cout << *it << " "; // 输出: 10 20 30 40 
    }
    std::cout << std::endl;

    return 0;
}

                             
```

unique函数实现

![image-20241020101149683](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241020101149683.png?imageMogr2/format/webp)

![image-20241020103042953](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241020103042953.png?imageMogr2/format/webp)







```c++
vector<int>::iterator unique(vector<int> &a)
{
    int j = 0;
    for(int i = 0;i<a.size();i++)
    {
        if(!i ||a[i]!=a[i-1]) a[j++] = a[i]; //a[0] - a[j-1]不重复的数字 ,并且这里会保证i始终大于等于j
    }
    return a.begin() + j;
}
```

### 区间和并

模板

```c++
// 将所有存在交集的区间合并
void merge(vector<PII> &segs)
{
    vector<PII> res;

    sort(segs.begin(), segs.end());

    int st = -2e9, ed = -2e9;
    for (auto seg : segs)
        if (ed < seg.first)
        {
            if (st != -2e9) res.push_back({st, ed});
            st = seg.first, ed = seg.second;
        }
        else ed = max(ed, seg.second);

    if (st != -2e9) res.push_back({st, ed});

    segs = res;
}
```

![image-20241020104030573](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241020104030573.png?imageMogr2/format/webp)

![image-20241020104217242](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241020104217242.png?imageMogr2/format/webp)



```c++
区间存在交集（有相同端点也算）可以将区间合并
```

![image-20241020110154945](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241020110154945.png?imageMogr2/format/webp)



```c++
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
typedef pair<int,int> PII;
vector<PII> segs; //定义segs存储区间
void merge(vector<PII> &segs) //对区间左端点从左到右排序，按从左到右的顺序判断区间是否合并，可以合并就更新ed并继续判断，不可以就把当前区间push到res中，更新区间,这里注意st,ed初始值的选取以及一些值的判断
{
    vector<PII> res;
    int st = -2e9,ed=-2e9;
    sort(segs.begin(),segs.end()); //先对first进行排序，再对second进行排序
    for(auto &seg : segs)
    {
        if(seg.first > ed)
        {
            if(st != -2e9) res.push_back({st,ed});
            st = seg.first,ed=seg.second;
        }
        else
        {
            ed = max(st,seg.second);
        }
    }
    if(st != -2e9) res.push_back({st,ed});
    segs = res;
}
int main()
{
    int n;
    cin>>n;
    for(int i = 0;i<n;i++)
    {
        int l,r;
        cin>>l>>r;
        segs.push_back({l,r});
    }
    merge(segs);
    cout<<segs.size();
}
```

## 数据结构









## 搜索与图论

### dfs



![image-20241021092109399](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241021092109399-1729473670007-1.png?imageMogr2/format/webp)



![image-20241021092410536](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241021092410536.png?imageMogr2/format/webp)





```c++
#include <iostream>
using namespace std;
const int N = 10;
int path[N] = {}; //记录当前路径
int s[N] = {}; //记录数字是否被访问过
int n;
void dfs(int x)
{
    if(x==n)
    {
        for(int i = 0;i<n;i++) cout<<path[i];
        cout<<endl;
        return;
    }
    for(int i = 1;i<=n;i++)
    {
        if(!s[i])
        {
            path[x] = i;
            s[i] = 1;
            dfs(x+1);
            s[i] = 0; //回溯，回溯过来不经过的点标记为未访问
        }
    }
}
int main()
{
    cin>>n;
    dfs(0);

}
```







![image-20241021095714614](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241021095714614.png?imageMogr2/format/webp)





![image-20241021101022887](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241021101022887.png?imageMogr2/format/webp)



y = x +b 



![image-20241021101256707](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241021101256707.png?imageMogr2/format/webp)

#### n皇后



```c++
#include <iostream>
using namespace std;
const int N = 30;
char str[N][N] = {}; //存储字符n皇后数组
int pla[N] = {}; //存储放置列函数
bool col[N],dg[N],udg[N]; //存储列，正反斜线的访问数组
int n;
int result = 0;
void dfs(int x)
{
    if(x == n)
    {
        for(int i = 0;i<n;i++) puts(str[i]);
        puts("");
        result++;
        return;
    }
    for(int i = 0;i<n;i++)
    {
        if(!col[i] && !dg[x+i] && !udg[x+n-i])
        {
            col[i] = dg[x+i] = udg[x+n-i] = true;
            str[x][i] = 'Q';
            dfs(x+1);
            str[x][i] = '.';
            col[i] = dg[x+i] = udg[x+n-i] = false;
        }
    }
}
int main()
{
    cin>>n;
    for(int i = 0;i<n;i++)
    {
        for(int j = 0;j<n;j++)
        {
            str[i][j] = '.';
        }
    }
    dfs(0);
    cout<<"\n"<<result;
}
```

```c++
这个算法是以dfs递归层次x为行，实际去寻找i为列数，使用了dg[x+i] && !udg[x+n-i]作为对角线处理，这里x+i是正对角线，这里可以想成是斜线上一点到两边的距离之和为固定值去确定每条斜线。x+（n-i） n-i是i点到边的距离
    
    for(int i = 0;i<n;i++) puts(str[i]); 会输出一行字符串
        puts(""); 会输出换行
```

![image-20241021115533960](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241021115533960.png?imageMogr2/format/webp)

```c++
另外一种暴力判断每个格子是否放皇后的做法，效率低一点
```

### bfs

![image-20241021204630328](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241021204630328.png?imageMogr2/format/webp)



bfs一般求边权为1



![image-20241021205610266](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241021205610266-1729515371181-1.png?imageMogr2/format/webp)

```c++
#include <cstring>
#include <iostream>
#include <algorithm>
using namespace std;
typedef pair<int,int> PII;
const int N = 110;
int n,m;
int g[N][N]; //存储输入迷宫
int d[N][N]; //存储可到达点距离起点距离
PII q[N*N]; //记录队列当前的位置
int bfs()
{
    int hh = 0,tt=0;
    q[0] = {0,0}; //初始化队列起点为左上角
    memset(d,-1,sizeof d); //初始化所有点到原点的距离为-1不可达
    d[0][0] = 0; //设置到起点到起点的距离为0
    int dx[4] = {-1,0,1,0}; int dy[4] = {0,1,0,-1}; //定义上下左右4个点的位移
    while(hh<=tt)//维护队列不为空
    {
        auto t = q[hh++]; //取出队首的坐标值，第一次为0，0
        for(int i = 0;i<4;i++)
        {
            int x = t.first + dx[i], y = t.second + dy[i];
            if(x>=0 && x<n && y>=0 && y<m && g[x][y] ==0 && d[x][y] == -1)//确保点在边际之内并且是可以走的并且没有被访问过
            {
                d[x][y] = d[t.first][t.second] + 1; //上下左右的点距离一定是1，并且每次都离起点距离+1
                q[++tt] = {x,y}; //将新加入的点加入队列中
            }
        }
    }
    return d[n-1][m-1];


}
int main()
{
    cin>>n>>m;
    for(int i = 0;i<n;i++)
    {
        for(int j =0;j<m;j++)
        {
            cin>>g[i][j];
        }
    }
    cout<<bfs();
}
```

![image-20241022203902530](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241022203902530.png?imageMogr2/format/webp)



![image-20241023090120209](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241023090120209.png?imageMogr2/format/webp)

记录最端路径



```c++
#include <cstring>
#include <iostream>
#include <algorithm>
using namespace std;
typedef pair<int,int> PII;
const int N = 110;
int n,m;
int g[N][N]; //存储输入迷宫
int d[N][N]; //存储可到达点距离起点距离
PII q[N*N],Prev[N][N]; //记录队列当前的位置，以及记录该点上一个点位置的数组
int bfs()
{
    int hh = 0,tt=0;
    q[0] = {0,0}; //初始化队列起点为左上角
    memset(d,-1,sizeof d); //初始化所有点到原点的距离为-1不可达
    d[0][0] = 0; //设置到起点到起点的距离为0
    int dx[4] = {-1,0,1,0}; int dy[4] = {0,1,0,-1}; //定义上下左右4个点的位移
    while(hh<=tt)//维护队列不为空
    {
        auto t = q[hh++]; //取出队首的坐标值，第一次为0，0
        for(int i = 0;i<4;i++)
        {
            int x = t.first + dx[i], y = t.second + dy[i];
            if(x>=0 && x<n && y>=0 && y<m && g[x][y] ==0 && d[x][y] == -1)//确保点在边际之内并且是可以走的并且没有被访问过
            {
                d[x][y] = d[t.first][t.second] + 1; //上下左右的点距离一定是1，并且每次都离起点距离+1
                Prev[x][y] = t;
                q[++tt] = {x,y}; //将新加入的点加入队列中
            }
        }
    }
    int x = n-1;int y = m-1;
    while(x || y)
    {
        cout<< x <<" "<<y<<endl;
        auto t = Prev[x][y];;
        x = t.first;
        y= t.second;
    } //这里非常奇怪 ，如果写成这样x = Prev[x][y].first;y=Prev[x][y].second;就不能输出正确结果，暂时还没搞清楚是怎么回事。。。。。
        
    return d[n-1][m-1];


}
int main()
{
    cin>>n>>m;
    for(int i = 0;i<n;i++)
    {
        for(int j =0;j<m;j++)
        {
            cin>>g[i][j];
        }
    }
    cout<<bfs();
}
```

#### 搜索与图论树的搜索wait for learn



#### 最短路



### 动态规划

![image-20241023102349314](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241023102349314.png?imageMogr2/format/webp)

#### 背包问题

01背包

```c++
背包容量N，物品体积v，价值w，物品只能用0次或者1次，求当V总<=V时候，w的最大值
```

![image-20241023103739605](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241023103739605.png?imageMogr2/format/webp)

[【0-1背包问题 】详细解析+图解+详细代码-CSDN博客](https://blog.csdn.net/qq_40802813/article/details/119579370)

```c++
#include <iostream>
using namespace std;
const int N = 1010;
int f[N][N]; //f[i][j] 表示在前i个物品中选择容量不超过j的最大价值
int w[N]; //存储重量
int v[N]; //存储价值
int main()
{
    int n,tw;
    cin>>n>>tw; 
    for(int i = 1;i<=n;i++)
    {
        cin>>w[i]>>v[i];
    }
    for(int i = 0;i<=tw;i++)
    {
        f[0][i] = 0;
    } //将选取数量为0的都初始化空
    for(int i = 1;i<=n;i++)
    {
        for(int j = 1;j<=tw;j++)
        {
            if(j>=w[i])
            {
                f[i][j] = max(f[i-1][j],f[i-1][j-w[i]]+v[i]); //判断是否可以放进去物品，可以放进去则比较放进去物品之后（会损失空间，到上一层最好的结果哪里去）与不放物品谁的价值更大些。
            }
            else
            {
                f[i][j] = f[i-1][j];
            }
        }
    }
    cout<<f[n][tw];
}
```

一维数组优化



```c++
#include <iostream>
using namespace std;
const int N = 1010;
int f[N];
int w[N];
int v[N];
int main()
{
    int n,tw;
    cin>>n>>tw;
    for(int i = 1;i<=n;i++)
    {
        cin>>w[i]>>v[i];
    }
    for(int i = 0;i<=tw;i++)
    {
        f[i] = 0;
    }
    for(int i = 1;i<=n;i++)
    {
        for(int j = tw;j>=w[i];j--)
        {
                f[j] = max(f[j],f[j-w[i]]+v[i]);
            /*
            这里使用了滚动数组的想法，之所以逆序是因为确保每次更新当前值都用的是上一次的值
            f[j] = max(f[j],f[j-w[i]]+v[i])
            可以看到用的上一次值是j-w[i]，而每次更新的值是j，倒序就不会导致把更新的值当作上一轮的值
            并且也优化了循环条件为j>=w[i]，当j<w[i]不做任何处理
            */
        }
    }
    cout<<f[tw];
}
```

完全背包

```c++
背包容量N，物品体积v，价值w，物品用次不管，求当V总<=V时候，w的最大值
```

[3. 完全背包问题 - AcWing题库](https://www.acwing.com/problem/content/3/)

![image-20241030203155289](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241030203155289.png?imageMogr2/format/webp)

朴素写法

```c++
#include <iostream>
using namespace std;
const int N = 1010;
int f[N][N]; //f[i][j] 表示在前i个物品中选择容量不超过j的最大价值
int w[N]; //存储重量
int v[N]; //存储价值
int main()
{
    int n,tw;
    cin>>n>>tw;
    for(int i = 1;i<=n;i++)
    {
        cin>>w[i]>>v[i];
    }
    for(int i = 1;i<=n;i++)
    {
        for(int j = 0;j<=tw;j++)
        {
            for(int k = 0;k*w[i]<=j;k++)
            {
                f[i][j] = max(f[i][j],f[i-1][j-k*w[i]]+v[i]*k);
            }
        }
    }
    cout<<f[n][tw];
}
```



```c++
针对 
    for(int k = 1;w[i]*k<=j;k++)
            {
                f[j] = max(f[j], f[j - w[i]*k] + v[i]*k);
            }
优化
```





```c++
优化为f[j] = max(f[j], f[j-w[i]]+v[i])  //我这里统一w代表weight，v代表value呢
```

![image-20241030212310741](https://inkblog-1304016053.cos.ap-hongkong.myqcloud.com/blog/image-20241030212310741.png?imageMogr2/format/webp)



```c++
#include <iostream>
using namespace std;
const int N = 1010;
int f[N][N]; //f[i][j] 表示在前i个物品中选择容量不超过j的最大价值
int w[N]; //存储重量
int v[N]; //存储价值
int main()
{
    int n,tw;
    cin>>n>>tw;
    for(int i = 1;i<=n;i++)
    {
        cin>>w[i]>>v[i];
    }
    for(int i = 1;i<=n;i++)
    {
        for(int j = 0;j<=tw;j++)
        {
            f[i][j] = f[i-1][j];
            if(j>=w[i])
            {
                f[i][j] = max(f[i][j],f[i][j-w[i]]+v[i]);
            }
        }
    }
    cout<<f[n][tw];
}
```

一维优化



```c++
#include <iostream>
using namespace std;
const int N = 1010;
int f[N]; //f[i][j] 表示在前i个物品中选择容量不超过j的最大价值
int w[N]; //存储重量
int v[N]; //存储价值
int main()
{
    int n,tw;
    cin>>n>>tw;
    for(int i = 1;i<=n;i++)
    {
        cin>>w[i]>>v[i];
    }
    for(int i = 1;i<=n;i++)
    {
        for(int j = w[i];j<=tw;j++)
        {
            f[j] = max(f[j],f[j-w[i]]+v[i]); //这里不涉及访问上一次状态了，只会比较一次，所以不需要逆序了。
        }
    }
    cout<<f[tw];
}
```



多重背包

```c++
背包容量N，物品体积v，价值w，物品最多有Si个，求当V总<=V时候，w的最大值
```

分组背包

```c++
背包容量N，物品体积v，价值w，将物品分为组，每一组只能选一个，求当V总<=V时候，w的最大值
```
