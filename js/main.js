$(".gnb>li").hover(function () {
    $(this).find(".depth2").stop().fadeToggle();
});

$(".collection ul li").click(function(){
    $(this).addClass("active");
    $(this).siblings().removeClass("active");
});

//search
$(".btn_search").click(function(){
    $(".search").stop().fadeIn();
});
$(".search_close").click(function(){
    $(".search").stop().fadeOut();
});

//mgnb
$(".btn_ham").click(function(){
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({"right":"0"}, 500);
});
$(".mgnb_close").click(function(){
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({"right":"-100%"}, 500);
});



//visual
const visual_list = new Swiper(".visual_list", {
    effect: "fade",
    navigation: { //슬라이드 방향 버튼
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", //이전 슬라이드
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction", // 버튼 종류 설정 'bullets'/ 'fraction' / 'profressbar' 
        clickable: true, // 버튼 클릭 여부 
    },
    loop: true,
});

//about
const about_txt_list = new Swiper(".about_txt_list", {
    effect: "fade",
    fadeEffect: {//배경이 투명할 경우 세부옵션 추가
        crossFade: true
    },
    
    autoplay: { //자동슬라이드
        delay: 2500, //2.5초 대기시간
        disableOnInteraction: false,
    },
});

const about_img_list = new Swiper(".about_img_list", {

    navigation: { //슬라이드 방향 버튼
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", //이전 슬라이드
    },
    pagination: {
        el: ".swiper-pagination",
        type: "bullets", // 버튼 종류 설정 'bullets'/ 'fraction' / 'profressbar' 
        clickable: true, // 버튼 클릭 여부 
    },
    
});

//slide 연결 
about_txt_list.controller.control = about_img_list
about_img_list.controller.control = about_txt_list

//prd_list

const prd_list = new Swiper(".prd_list", {
    slidesPerView: 1,
    breakpoints:{
        750:{
            slidesPerView: 2,
        },
        1200:{
            slidesPerView: 3,
        },
    },
    centeredSlides: true,
    loop: true,
    navigation: { //슬라이드 방향 버튼
        nextEl: ".prd-next", //다음 슬라이드
        prevEl: ".prd-prev", //이전 슬라이드
    },
});




