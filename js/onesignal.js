// WebWinkel OneSignal Web Push initialization. Permission is requested only when the user opts in.
(function(){
 const sdk=document.createElement('script');sdk.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';sdk.defer=true;document.head.appendChild(sdk);
 window.OneSignalDeferred=window.OneSignalDeferred||[];
 window.OneSignalDeferred.push(async function(OneSignal){
   await OneSignal.init({appId:'79ebffbe-5728-4b47-a902-add0c7d25714',serviceWorkerPath:'OneSignalSDKWorker.js',serviceWorkerParam:{scope:'/WebWinkel/'}});
   window.WWOneSignal=OneSignal;
 });
})();
