/* =================================
       SHOP DOLLY GIỎ HÀNG
================================= */



let gioHang = JSON.parse(

localStorage.getItem("gioHang")

) || [];








// HIỂN THỊ GIỎ HÀNG


function hienThiGioHang(){



let list = document.getElementById(
"cartList"
);



let total = document.getElementById(
"total"
);





if(!list) return;



list.innerHTML="";



let tongTien = 0;





if(gioHang.length===0){



list.innerHTML=`

<tr>

<td colspan="5">

Giỏ hàng đang trống

</td>


</tr>

`;



}








gioHang.forEach((sp,index)=>{


let thanhTien =

sp.gia * sp.soLuong;




tongTien += thanhTien;






list.innerHTML += `



<tr>



<td>

${sp.ten}

</td>




<td>

${sp.gia.toLocaleString()}
VNĐ

</td>





<td>


<button onclick="giam(${index})">

-

</button>




${sp.soLuong}




<button onclick="tang(${index})">

+

</button>


</td>






<td>

${thanhTien.toLocaleString()}
VNĐ

</td>






<td>


<button onclick="xoa(${index})">

Xóa

</button>



</td>




</tr>



`;



});







total.innerHTML =


"Tổng tiền: "

+

tongTien.toLocaleString()

+

" VNĐ";






localStorage.setItem(

"gioHang",

JSON.stringify(gioHang)

);



}









// TĂNG SỐ LƯỢNG


function tang(index){



gioHang[index].soLuong++;



hienThiGioHang();


}









// GIẢM SỐ LƯỢNG


function giam(index){



if(
gioHang[index].soLuong>1
){


gioHang[index].soLuong--;


}

else{


gioHang.splice(index,1);


}





hienThiGioHang();



}








// XÓA SẢN PHẨM


function xoa(index){



gioHang.splice(index,1);



hienThiGioHang();



}








// QUAY LẠI TRANG CHỦ


function quayLai(){



window.location.href=

"index.html";


}









// THANH TOÁN


function thanhToan(){



let dangNhap =

localStorage.getItem(
"dangNhap"
);






if(!dangNhap){


alert(

"Bạn cần đăng nhập trước khi thanh toán!"

);



window.location.href=

"dangnhap.html";



return;


}







if(gioHang.length===0){



alert(

"Giỏ hàng đang trống!"

);



return;


}





window.location.href=

"thanhtoan.html";



}







window.onload=function(){


hienThiGioHang();


}