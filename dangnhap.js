/* ==========================
      SHOP DOLLY ĐĂNG NHẬP
========================== */



function dangNhap(){



let username =

document.getElementById(
"username"
).value;



let password =

document.getElementById(
"password"
).value;





let taiKhoan = JSON.parse(

localStorage.getItem("taiKhoan")

);






// chưa đăng ký


if(!taiKhoan){


alert(

"Bạn chưa có tài khoản! Vui lòng đăng ký."

);



window.location.href=
"dangky.html";



return;


}








// kiểm tra tài khoản



if(

username === taiKhoan.username &&

password === taiKhoan.password

){





localStorage.setItem(

"dangNhap",

"true"

);





localStorage.setItem(

"nguoiDung",

JSON.stringify(taiKhoan)

);







let logo = document.querySelector(
".form-box img"
);




if(logo){


logo.style.animation=

"rgbLight 0.5s infinite";


}






alert(

"Đăng nhập thành công!"

);






setTimeout(()=>{


window.location.href=

"index.html";


},1000);





}

else{


alert(

"Sai tên đăng nhập hoặc mật khẩu!"

);



}



}