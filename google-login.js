document.getElementById('auG').addEventListener('click',function(){
  /* TODO: connect Google sign-in here. Define window.hgGoogleLogin = function(){...} and it will be called on click. */
  if(typeof window.hgGoogleLogin==='function')return window.hgGoogleLogin();
  if(typeof window.hgGoogleDone==='function')window.hgGoogleDone({});
});
