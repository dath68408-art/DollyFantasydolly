/* ==========================
       SHOP DOLLY ĐĂNG KÝ
========================== */



function dangKy(){



let hoten =
document.getElementById("hoten").value;



let sdt =
document.getElementById("sdt").value;



let email =
document.getElementById("email").value;



let diachi =
document.getElementById("diachi").value;



let username =
document.getElementById("username").value;



let password =
document.getElementById("password").value;





if(

hoten==="" ||

sdt==="" ||

email==="" ||

username==="" ||

password===""

){


alert(
"Vui lòng nhập đầy đủ thông tin!"
);


return;


}








let taiKhoanCu = JSON.parse(

localStorage.getItem("taiKhoan")

);





// chống trùng


if(taiKhoanCu){


if(
taiKhoanCu.username===username
){


alert(
"Tên đăng nhập đã tồn tại!"
);


return;


}




if(
taiKhoanCu.email===email
){


alert(
"Gmail đã được sử dụng!"
);


return;


}




if(
taiKhoanCu.sdt===sdt
){


alert(
"Số điện thoại đã được sử dụng!"
);


return;


}



}









let taiKhoan = {


hoten:hoten,

sdt:sdt,

email:email,

diachi:diachi,

username:username,

password:password


};








localStorage.setItem(

"taiKhoan",

JSON.stringify(taiKhoan)

);







// hiệu ứng logo


let logo = document.querySelector(
".form-box img"
);



if(logo){


logo.style.animation=
"rgbLight 0.5s infinite";


}






alert(

"Đăng ký thành công!"

);





setTimeout(()=>{


window.location.href="dangnhap.html";


},1000);






}