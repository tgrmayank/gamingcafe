/* Bookings need a login: open the login popup on entering the page, and refresh after login */
(function(){
var _go=window.go;
if(typeof _go==='function'){
  window.go=function(t){
    var r=_go.apply(this,arguments);
    if(t==='book'&&typeof hgLoggedIn==='function'&&!hgLoggedIn()){try{renderBookList()}catch(e){}hgLogin()}
    return r;
  };
}
document.addEventListener('hg:login',function(){try{renderBookList()}catch(e){}});
})();
