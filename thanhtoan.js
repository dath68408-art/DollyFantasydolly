/* ==================================
       SHOP DOLLY THANH TOÁN
================================== */



let gioHang = JSON.parse(

localStorage.getItem("gioHang")

) || [];





let donHang = JSON.parse(

localStorage.getItem("donHang")

) || [];







// HIỂN THỊ THÔNG TIN KHÁCH


function hienThiKhach(){



let user = JSON.parse(

localStorage.getItem("nguoiDung")

);





if(!user){


alert(
"Vui lòng đăng nhập!"
);


window.location.href="dangnhap.html";


return;


}





document.getElementById(
"hoten"
).value=user.hoten;



document.getElementById(
"sdt"
).value=user.sdt;



document.getElementById(
"diachi"
).value=user.diachi;



}









// HIỂN THỊ SẢN PHẨM


function hienThiSanPham(){



let box =
document.getElementById(
"sanphamMua"
);



let tong=0;



box.innerHTML="";





gioHang.forEach(sp=>{



let tien =
sp.gia * sp.soLuong;



tong += tien;



box.innerHTML += `


<p>

${sp.ten}

x

${sp.soLuong}

-

${tien.toLocaleString()} VNĐ

</p>


`;



});




document.getElementById(
"tongTien"
).innerHTML=


"Tổng tiền: "

+

tong.toLocaleString()

+

" VNĐ";



}









// CHỌN THANH TOÁN


function chonThanhToan(){



let loai =

document.getElementById(
"payment"
).value;



let qr =

document.getElementById(
"qrBox"
);




if(loai==="ATM"){


qr.style.display="block";


}

else{


qr.style.display="none";


}



}









// XÁC NHẬN ĐẶT HÀNG


function xacNhanDon(){



let user = JSON.parse(

localStorage.getItem("nguoiDung")

);





let phuongThuc =

document.getElementById(
"payment"
).value;






let don = {



khachHang:user.hoten,


sdt:user.sdt,


diachi:user.diachi,



sanPham:gioHang,



thanhToan:phuongThuc,



ngay:new Date()
.toLocaleString(),



trangThai:

"Đang xử lý"



};







donHang.push(don);





localStorage.setItem(

"donHang",

JSON.stringify(donHang)

);







localStorage.removeItem(

"gioHang"

);






alert(

"Đặt hàng thành công!"

);







window.location.href=

"donhang.html";



}







window.onload=function(){


hienThiKhach();


hienThiSanPham();


}