$(document).ready(main);
var contador =1;
function main(){
    $('.Nav-barCart').click(function(){
    if(contador ==1){
        $('.Nav-DrawerCart').animate({
            right:'0'
         
        });
        contador=0;
        
 $('body').addClass('noscroll');
        
 $('.PageOverlay').addClass('is-visible');
    } else{
         contador=1;
        $('.Nav-DrawerCart').animate({
            right:'-100%'
        });
        $('body').removeClass('noscroll');  
        
 $('.PageOverlay').removeClass('is-visible');
    }
        
        $(window).resize(function(){ 
    contador = 1; 
    if(window.innerWidth > 900) { 
        $('.Nav-DrawerCart').removeAttr('style'); $('body').removeClass('noscroll'); 
    } });
                        });
}
