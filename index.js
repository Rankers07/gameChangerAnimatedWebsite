const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnim(){
    var tl = gsap.timeline();

    tl.from("#nav",{
        y:'-10',
        opacity:0,
        delay:-1,
        duration:1.5,
        ease:Expo.easeInOut
    })
    .to(".boundingelem",{
        y:0,
        ease:Expo.easeInOut,
        delay:-1,
        duration:2,
        stagger: .2
    })
    .from("#herofooter",{
        y:-10,
        ease:Expo.easeInOut,
        duration:1.5,
        delay:-1,
        opacity:0
        
    })
}

var timeout;

function circleChaptaKaro(){
    // define default scale value
    var xscale= 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;
    window.addEventListener("mousemove",function(dets){
        clearTimeout(timeout);
      var xdiff = dets.clientX - xprev;
      var ydiff = dets.clientY - yprev;

      xscale =  gsap.utils.clamp(.8,1.2, xdiff);
     yscale =  gsap.utils.clamp(.8,1.2, ydiff);

      xprev = dets.clientX;
      yprev = dets.clientY;

      circleMouseFollower(xscale , yscale);

      timeout = setTimeout(function(){
        document.querySelector("#minicircle").style.transform=`translate(${dets.clientX}px, ${dets.clientY}px) scale(1 , 1)`;
      },100);
     
    });
}

function circleMouseFollower(xscale , yscale){
    window.addEventListener("mousemove",function(dets){
    document.querySelector("#minicircle").style.transform=`translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale} , ${yscale})`;
    })
}
    circleChaptaKaro();
    circleMouseFollower();
    firstPageAnim();


    // teeno element ko select karo , uske bad teeno par ek moesemove
    //LargestContentfulPaint, jab mouse move ho to ye pata karo ki mouse kaha par hai,
    // jiska matlab hai  mouse ki x and y position pata karo  , ab mouse ki a and y
    // position ke badle us image ko show karo
    // and us image ko move kro  ,move karte wqtr move kro ,and jaise jaise mouse tez chale waise awise rotation bhi tez ho jaye
    
    document.querySelectorAll(".elem").forEach(function (elem){
        elem.addEventListener("mousemove",function(dets){
        var diff =  dets.clientY - elem.getBoundingClientRect().top;
        gsap.to(elem.querySelector("img"),{
            opacity:1,
            ease:Power1,  
            // top:dets.clientY,
            // left:dets.clientX,
         });
        });
     });
