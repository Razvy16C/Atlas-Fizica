(function(){
'use strict';
var button=document.getElementById('translateBtn');
if(!button)return;

button.addEventListener('click',function(){
  var pageUrl=window.location.href;
  var translateUrl='https://translate.google.com/translate?sl=ro&tl=en&u='+encodeURIComponent(pageUrl);
  window.location.assign(translateUrl);
});
})();
