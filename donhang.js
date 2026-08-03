/* =================================
       SHOP DOLLY ĐƠN HÀNG
================================= */



let donHang = JSON.parse(

localStorage.getItem("donHang")

) || [];







function hienThiDonHang(){



let box = document.getElementById(
"orderList"
);





if(!box) return;



box.innerHTML="";






if(donHang.length===0){


box.innerHTML=`

<h3>
Bạn chưa có đơn hàng nào
</h3>

`;

return;


}








donHang.forEach((don,index)=>{



let ngayDat = new Date(
don.ngay
);



let hienThiSanPham="";



let tong=0;





don.sanPham.forEach(sp=>{


let tien =
sp.gia * sp.soLuong;


tong += tien;



hienThiSanPham += `

<p>

${sp.ten}

x

${sp.soLuong}

</p>

`;



});







let coTheHuy = false;



let hienTai = new Date();



let khoangCach =

hienTai - ngayDat;





// 24 giờ


if(

khoangCach <=

24*60*60*1000

){


coTheHuy=true;


}









box.innerHTML += `



<div class="product-card">


<h3>

Đơn hàng ${index+1}

</h3>



<p>

Khách hàng:

${don.khachHang}

</p>



<p>

SĐT:

${don.sdt}

</p>



<p>

Địa chỉ:

${don.diachi}

</p>




<h4>
Sản phẩm:
</h4>


${hienThiSanPham}





<p>

Thanh toán:

${don.thanhToan}

</p>




<p>

Ngày đặt:

${don.ngay}

</p>




<p>

Tổng tiền:

${tong.toLocaleString()}

VNĐ

</p>





<p>

Trạng thái:

<b>
${don.trangThai}
</b>

</p>





${
coTheHuy ?

`

<button onclick="huyDon(${index})">

Hủy đơn

</button>

`

:

`

<p>
Không thể hủy (quá 24 giờ)
</p>

`

}




</div>



`;




});




}









function huyDon(index){



let xacNhan = confirm(

"Bạn muốn hủy đơn hàng này?"

);




if(!xacNhan)

return;





donHang.splice(index,1);





localStorage.setItem(

"donHang",

JSON.stringify(donHang)

);





alert(

"Đã hủy đơn hàng"

);





hienThiDonHang();


}








window.onload=function(){


hienThiDonHang();


}