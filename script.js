$(".project").hover(function(){
    $(this).children(".cover").hide();
    $(this).children(".hover").show();
  }, function(){
   $(this).children(".cover").show();
    $(this).children(".hover").hide();
});