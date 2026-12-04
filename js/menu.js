$(document).ready(main);
var contador =1;

function main(){
    $('.Btn-Nav').click(function(){
    if(contador ==1){
        $('.Nav-Drawer').animate({
            left:'0'
         
        });
        
 $('body').addClass('noscroll');
 $('.PageOverlay').addClass('is-visible');
        
    } /*else{
         contador=1;
        $('.Nav-Drawer').animate({
            left:'-100%'
        });
        $('body').removeClass('noscroll'); 
        
 $('.PageOverlay').removeClass('is-visible');
    }
        */
        $(window).resize(function(){ 
    contador = 1; 
    if(window.innerWidth > 800) { 
        $('.Nav-Drawer').removeAttr('style'); $('body').removeClass('noscroll'); 
    } });
                        });
}   
/*-----------------------Cerrra----------------------*/


