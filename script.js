/* =====================================
          SHOP DOLLY SCRIPT
===================================== */



// ================================
// DANH SÁCH SẢN PHẨM
// ================================


let sanPham = [


{
ten:"Áo Dolly Basic",
loai:"Áo",
gia:250000,
anh:"images/ao/ao1.jpg"
},


{
ten:"Áo Dolly Premium",
loai:"Áo",
gia:350000,
anh:"images/ao/ao2.jpg"
},


{
ten:"Quần Dolly Style",
loai:"Quần",
gia:350000,
anh:"images/quan/quan1.jpg"
},


{
ten:"Nón Dolly",
loai:"Nón",
gia:150000,
anh:"images/non/non1.jpg"
},


{
ten:"Giày Dolly Premium",
loai:"Giày",
gia:550000,
anh:"images/giay/giay1.jpg"
}


];







// ================================
// HIỂN THỊ SẢN PHẨM NGẪU NHIÊN
// ================================



function hienThiSanPham(){


let khuVuc = document.getElementById(
"productList"
);



if(!khuVuc) return;



khuVuc.innerHTML="";



// trộn sản phẩm


let random = sanPham.sort(
()=>0.5-Math.random()
);





random.forEach(sp=>{


khuVuc.innerHTML += `


<div class="product-card">


<img src="${sp.anh}">


<h3>

${sp.ten}

</h3>


<p>

${sp.gia.toLocaleString()} VNĐ

</p>



<button onclick="themGioHang('${sp.ten}',${sp.gia})">

Thêm giỏ hàng

</button>


</div>


`;



});



}









// ================================
// TÌM KIẾM SẢN PHẨM
// ================================



function timKiem(){



let tuKhoa =

document.getElementById(
"search"
).value.toLowerCase();




let khuVuc = document.getElementById(
"productList"
);



khuVuc.innerHTML="";




let ketQua = sanPham.filter(sp=>


sp.ten.toLowerCase()
.includes(tuKhoa)

||
sp.loai.toLowerCase()
.includes(tuKhoa)


);






ketQua.forEach(sp=>{


khuVuc.innerHTML += `


<div class="product-card">


<img src="${sp.anh}">


<h3>
${sp.ten}
</h3>


<p>
${sp.gia.toLocaleString()} VNĐ
</p>



<button onclick="themGioHang('${sp.ten}',${sp.gia})">

Thêm giỏ hàng

</button>


</div>


`;



});




}









// ================================
// THÊM GIỎ HÀNG
// ================================



function themGioHang(ten,gia){



let gioHang = JSON.parse(

localStorage.getItem("gioHang")

) || [];





let tim = gioHang.find(

sp=>sp.ten===ten

);






if(tim){


tim.soLuong++;


}

else{


gioHang.push({


ten:ten,

gia:gia,

soLuong:1


});


}






localStorage.setItem(

"gioHang",

JSON.stringify(gioHang)

);






alert(

"Đã thêm vào giỏ hàng!"

);



}









// ================================
// HIỂN THỊ KHÁCH HÀNG
// ================================



function hienThiKhachHang(){



let box =
document.getElementById(
"customerInfo"
);




if(!box)return;





let user = JSON.parse(

localStorage.getItem(
"nguoiDung"
)

);






if(user){



box.innerHTML=`

<p>
Tên:
${user.hoten}
</p>


<p>
Gmail:
${user.email}
</p>


<p>
SĐT:
${user.sdt}
</p>


<p>
Địa chỉ:
${user.diachi}
</p>

`;



}

else{


box.innerHTML=

`

<p>
Bạn chưa đăng nhập
</p>

<a href="dangnhap.html">

Đăng nhập ngay

</a>

`;


}



}









// ================================
// NÚT MUA NGAY
// ================================



function xemSanPham(){



document.getElementById(
"ao"
).scrollIntoView();



}









// ================================
// ĐĂNG XUẤT
// ================================



function dangXuat(){



localStorage.removeItem(
"nguoiDung"
);



localStorage.removeItem(
"dangNhap"
);



alert(

"Đã đăng xuất"

);



location.reload();


}









// ================================
// CHẠY KHI MỞ TRANG
// ================================



window.onload=function(){


hienThiSanPham();


hienThiKhachHang();


}
document.addEventListener("DOMContentLoaded",()=>{


let buttons=document.querySelectorAll(".add-cart");


buttons.forEach(btn=>{


btn.onclick=function(){


let product=this.closest(".product-card");


let item={

name:product.dataset.name,

price:Number(product.dataset.price),

image:product.dataset.image,

quantity:1

};


let cart=JSON.parse(localStorage.getItem("cart")) || [];


cart.push(item);


localStorage.setItem(
"cart",
JSON.stringify(cart)
);


alert("Đã thêm vào giỏ hàng");


};


});


});