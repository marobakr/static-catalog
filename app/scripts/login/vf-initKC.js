
window.localStorage.setItem('language',  location.pathname.split('/')[1] == 'en' ? 'en_US' : 'ar_SA');

function loadJSFile(url, successCB, failureCB) {
    var _element = document.createElement('script');
    _element.type = 'text/javascript';
    _element.async = true;
    _element.src = url;
    if (successCB) {
        _element.onload = successCB;
    }
    if (failureCB) {
        _element.onerror = failureCB;
    }
    var _insertScript = document.getElementsByTagName('script')[0];
    _insertScript.parentNode.insertBefore(_element, _insertScript);
}

//loadJSFile(jsPath + "../keycloak.js");


var keycloak = new Keycloak({
    url: 'http://web.vodafone.com.eg/checkSeamless',
    realm: 'vf-realm',
    clientId: 'website',
	redirect_uri : 'https://web.vodafone.com.eg/ar/account'

});

function keycloakInitializer() {
    var urlParams = new URLSearchParams(window.location.search);
    keycloak.init({
        onLoad: 'login-required',
        checkLoginIframe: false,
        responseMode: 'query'
    }).then(function (authenticated) {
        console.log('test' + authenticated);
    }).catch(function () {
        console.log('failed to initialize outer');
    });

}



// to get token from keycloak

(function () {
    if (window.location.href.indexOf('code') !== -1) {
        keycloak = new Keycloak({
            url: 'https://web.vodafone.com.eg/auth',
            realm: 'vf-realm',
            clientId: window.location.href.indexOf('seamless') !== -1 ? 'website-seamless' : 'website',
			redirect_uri : 'https://web.vodafone.com.eg/ar/account'

        });

        keycloak.init({
            onLoad: 'login-required',
            checkLoginIframe: false,
            responseMode: 'query'
        }).then(function (authenticated) {
            console.log('test' + authenticated);
            if (authenticated) {
                console.log('keycloak.token:', keycloak.token, 'keycloak.token:', keycloak.tokenParsed.userInfo);
                console.log('keycloak.tokenParsed:', keycloak.tokenParsed.userInfo);
                window.localStorage.setItem('loggedUser', JSON.stringify(keycloak.tokenParsed.userInfo));
                window.localStorage.setItem('MSISDNX', keycloak.tokenParsed.userInfo.encryptedMsisdn);
                window.localStorage.setItem('userRoles', keycloak.tokenParsed.userInfo.authorities.join(','))
                window.localStorage.setItem('bearer', keycloak.token);
                window.localStorage.setItem('authorities', keycloak.tokenParsed.userInfo.authorities.join(','));
                window.localStorage.setItem('contractSubType', keycloak.tokenParsed.userInfo.contractSubType);
                window.localStorage.setItem('customerType', keycloak.tokenParsed.userInfo.customerType);
                window.localStorage.setItem('customerID', keycloak.tokenParsed.userInfo.customerID);
                window.localStorage.setItem('userId', keycloak.tokenParsed.userInfo.msisdn);
                window.localStorage.setItem('MSISDN', keycloak.tokenParsed.userInfo.msisdn);

                console.log('LOCALLLLLLL userRoles :', window.localStorage.userRoles)

                if (!('Liferay' in window)) {
                    window['Liferay'] = {};
                }
                if (!('ThemeDisplay' in window['Liferay'])) {
                    window['Liferay']['ThemeDisplay'] = {};
                }
                window['Liferay']['ThemeDisplay']['isSignedIn'] = function () { return true; }
                let data = Object.assign({}, window.localStorage);
                setTimeout(() => {
                    window.document.cookie = 'vf-eg-NG-http=' + btoa(encodeURIComponent(data)) + ';domain=' + window.location.host + ';path=/';
                    window.document.cookie = 'vf-eg-NG-https=' + btoa(encodeURIComponent(data)) + ';domain=' + window.location.host + ';path=/';
                    this.authenticateWithServer(keycloak.tokenParsed.userInfo.authorities,routingFunction());
                }, 300);

            }

        }).catch(function (e) {
            console.log('error', e);
        });

    }
}());



function routingFunction(){
    document.addEventListener('DOMContentLoaded', function () {
        if(window.isSignedin){
        var roleList = localStorage.getItem('userRoles').replace(/,/g, '-');
            var myform = document.createElement('form');
            myform.method = 'POST';
            myform.action = window.location.href;
            var inputoauth2 = document.createElement('input');
            inputoauth2.value = roleList;
            inputoauth2.name = 'Landing';
            myform.appendChild(inputoauth2);
            document.body.appendChild(myform);
            myform.submit();
        }else{
            console.log('notSignedIn');
        }
        });
  }
   
  function authenticateWithServer(roles , callback){
    var newRoles = '';
    var j = 0;
    for (i = 0; i < roles.length; i++) {
        if (roles[i].split('_').length == 2) {
            if (j > 0)
                newRoles += ',';
            newRoles += roles[i];
            j++;
        }
    }
    loginParams = {};
    loginParams['oauth2'] = 'true';
    loginParams['roles'] = newRoles.toString().replace(new RegExp(',', 'g'), '-').replace(new RegExp('ROLE_OWNER', 'g'), 'ROLE_VFOWNER');
    // loginParams['targetPage'] = "https://web.vodafone.com.eg/ar/account";
    console.log('jwt Roles :', loginParams['roles'])

    var myform = document.createElement('form');
    myform.method = 'POST';
    // if (!window['loginParams'])
    //     window['loginParams'] = {};
    var loginData = loginParams;// window['loginParams'];
    var loginDataKeys = Object.keys(loginData);
    for (var key of loginDataKeys) {
        var inputElem = document.createElement('input');
        inputElem.name = key;
        console.log('key: ', key);
        inputElem.value = loginData[key];
        console.log('key: ', inputElem.value);
        myform.appendChild(inputElem);
    }
    if (loginData['targetPage']) {
        var inputElem = document.createElement('input');
        inputElem.name = 'noLanding';
        inputElem.value = 'true';
        myform.appendChild(inputElem);
    }
    myform.action = loginData['targetPage'] ? loginData['targetPage'] : window.location.href;
    document.body.appendChild(myform);
    console.log('my form : ', myform);
    myform.submit();
    // location.href = this.redirect('ccr')
    callback();
}
function logoutKeyCloak() {

    localStorage.clear();
    window.keycloak.logout('https://web.vodafone.com.eg/c/portal/logout');


}


if(document.getElementById('loginIcon')){
    document.getElementById('loginIcon').addEventListener('click', function () {
        keycloakInitializer();
    })
};
if (document.getElementById('InnerloginBtn') ) {
    document.getElementById('InnerloginBtn').addEventListener('click', function () {
        keycloakInitializer();
    });
}