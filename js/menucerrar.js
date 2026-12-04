function showContent() {
        element = document.getElementById("content");
        check = document.getElementById("check");
        if (check.checked) {
             element.style.left='-100%';
            
 $('body').removeClass('noscroll');
 $('.PageOverlay').removeClass('is-visible');
 $('input:checkbox[name=check]').attr('checked',false);
        }
    }