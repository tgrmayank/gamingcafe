window.hgErase=function(){
 if(!confirm('This will delete your name, mobile number, bookings, notifications, tickets and consent record from this device, and log you out. Continue?'))return;
 ['hg_name','hg_phone','hg_bookings','hg_nbase','hg_nread','hg_consent','hg_sound','hg_tickets'].forEach(function(k){try{store(k,null)}catch(e){}});
 try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('hg_')===0)localStorage.removeItem(k)})}catch(e){}
 try{sessionStorage.clear()}catch(e){}try{window.name=''}catch(e){}
 location.reload();
};
