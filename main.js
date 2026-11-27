(function(){
  var d=document;
  var drawer=d.getElementById('mob-drawer'),overlay=d.getElementById('mob-overlay'),toggle=d.getElementById('nav-toggle'),closeBtn=d.getElementById('drawer-close');
  function setOpen(o){
    if(!drawer)return;
    drawer.classList.toggle('open',o);overlay.classList.toggle('open',o);
    toggle.setAttribute('aria-expanded',o?'true':'false');
    d.documentElement.style.overflow=o?'hidden':'';
    if(o){closeBtn.focus();}else{toggle.focus();}
  }
  if(toggle){toggle.addEventListener('click',function(){setOpen(true);});}
  if(closeBtn){closeBtn.addEventListener('click',function(){setOpen(false);});}
  if(overlay){overlay.addEventListener('click',function(){setOpen(false);});}
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer&&drawer.classList.contains('open')){setOpen(false);}});
  if(window.matchMedia){
    var mq=window.matchMedia('(min-width:769px)');
    var h=function(){if(mq.matches&&drawer&&drawer.classList.contains('open')){setOpen(false);}};
    if(mq.addEventListener){mq.addEventListener('change',h);}else if(mq.addListener){mq.addListener(h);}
  }
  var qs=d.querySelectorAll('.faq-q');
  for(var i=0;i<qs.length;i++){
    qs[i].addEventListener('click',function(){
      var item=this.parentNode.parentNode;
      var open=item.classList.toggle('open');
      this.setAttribute('aria-expanded',open?'true':'false');
    });
  }
})();
