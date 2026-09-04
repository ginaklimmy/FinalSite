$(".project").hover(function(){
    $(this).children(".cover").hide();
    $(this).children(".hover").show();
  }, function(){
   $(this).children(".cover").show();
    $(this).children(".hover").hide();
});

let scrollContainer = document.querySelector(".container");
let backbutton = document.getElementById("backbutton");
let nextbutton = document.getElementById("nextbutton");

scrollContainer.addEventListener("wheel", (evt) => {
    evt.preventDefault();
    scrollContainer.scrollLeft += evt.deltaY;
})


$(".kiwiphoto").hover(
   function() {
      $(".kiwi").show();
   },
   function() {
      $(".kiwi").hide();
   }
);

$(".stormiphoto").hover(
   function() {
      $(".stormi").show();
   },
   function() {
      $(".stormi").hide();
   }
);

