localStorage.setItem('language',  location.pathname.split('/')[1] == 'en' ? 'en_US' : 'ar_SA');

if(localStorage.getItem('loggedUser')){
  window.isSignedIn = true;
}

//--------------------------- Header ----------------------------------------
var isLogedIn = JSON.parse(localStorage.getItem('isLogedIn'));
var currentLang = JSON.parse(localStorage.getItem('language'));
var parentUl = document.getElementById('parentUl');
var SignedItem = document.getElementById('SignedItem');
var notSignedItem = document.getElementById('notSignedItem');
var isExpiredToken =  new Date(localStorage.getItem('tokenExpiryDate') * 1000) <= new Date();

if (!isExpiredToken && isLogedIn) {
  // Logged In Case
  $(notSignedItem).remove()
} else {
  // Guest Case
  $(SignedItem).remove();
  localStorage.clear();
  localStorage.setItem('isLogedIn', 'false');
  localStorage.setItem('language', currentLang);
}
//--------------------------- Header ----------------------------------------


var keycloak = new Keycloak({
  url: 'https://web.vodafone.com.eg/auth',
  realm: 'vf-realm',
  clientId: 'website',
});
function keycloakInitializer() {
  var lang =  location.pathname.split('/')[1];
  lang = lang =='en' || lang =='ar' ? lang : '';
  localStorage.setItem('pageName', 'home');
  keycloak.redirectUri = 'https://web.vodafone.com.eg/spa/myHome';

  keycloak.init({
    onLoad: 'login-required',
    checkLoginIframe: false,
    kcLocale: lang,
    responseMode: 'query'}).then(function(authenticated) {}).catch(function() {});
}
// to get token from keycloak
(function () {
  var lang =  location.pathname.split('/')[1];
  lang = lang =='en' || lang =='ar' ? lang : '';

  if (location.href.indexOf('code') !== -1) {
    keycloak = new Keycloak({
      url: 'https://web.vodafone.com.eg/auth',
      realm: 'vf-realm',
      clientId: location.href.indexOf('seamless') !== -1 ? 'website-seamless' : 'website',
    });

    keycloak.init({
      onLoad: 'login-required',
      checkLoginIframe: false,
      kcLocale: lang,
      responseMode: 'query'
    }).then(function (authenticated) {

      if (authenticated) {
        var loggedUser = keycloak.tokenParsed.userInfo;
        var logindate = keycloak.tokenParsed.iat;
        var lastLoginDate = new Date(logindate * 1000);

        let isVPN = false, isBusinessUse = false;
        loggedUser['roles'] = keycloak.tokenParsed.userInfo.authorities.join(',');
        localStorage.setItem('loggedUser', JSON.stringify(loggedUser));
        localStorage.setItem('MSISDNX', keycloak.tokenParsed.userInfo.encryptedMsisdn);
        localStorage.setItem('userRoles', keycloak.tokenParsed.userInfo.authorities.join(','));
        localStorage.setItem('bearer', keycloak.token);
        localStorage.setItem('authorities', keycloak.tokenParsed.userInfo.authorities.join(','));
        localStorage.setItem('contractSubType', keycloak.tokenParsed.userInfo.contractSubType);
        localStorage.setItem('customerType', keycloak.tokenParsed.userInfo.customerType);
        localStorage.setItem('customerID', keycloak.tokenParsed.userInfo.customerID);
        localStorage.setItem('userId', keycloak.tokenParsed.userInfo.msisdn);
        localStorage.setItem('MSISDN', keycloak.tokenParsed.userInfo.msisdn);
        ///////////////////////////////////////////////////////////////
        localStorage.setItem('key', keycloak.tokenParsed.userInfo.key);
        localStorage.setItem('userPrivilige', '4');
        localStorage.setItem('BillStartDate', keycloak.tokenParsed.userInfo.billCycleDate);
        localStorage.setItem('billCycleDate', keycloak.tokenParsed.userInfo.billCycleDate);
        localStorage.setItem('customerName', keycloak.tokenParsed.userInfo.firstName);
        localStorage.setItem('email', keycloak.tokenParsed.email);
        localStorage.setItem('serviceClassCode', keycloak.tokenParsed.userInfo.serviceClassCode);
        localStorage.setItem('accountNumber', keycloak.tokenParsed.userInfo.accountNumber);
        localStorage.setItem('serviceClassName', keycloak.tokenParsed.userInfo.serviceClassName);
        localStorage.setItem('rateplanName', keycloak.tokenParsed.userInfo.tariffModelName);
        localStorage.setItem('contractType', keycloak.tokenParsed.userInfo.contractType);
        localStorage.setItem('isLogedIn', 'true' );

        isVPN = isVPN || (['Employee VPN', 'Employee VPN with Desk phone', 'VPN Partners', 'V2V'].indexOf(loggedUser.tariffModelName) >= 0);
        isBusinessUse = isBusinessUse || (['Business Use VPN'].indexOf(loggedUser.tariffModelName) >= 0);
        loggedUser['isVPN'] = isVPN;
        loggedUser['isBusinessUse'] = isBusinessUse;
        localStorage.setItem('isVPN', loggedUser['isVPN']);
        localStorage.setItem('isBusinessUse', loggedUser['isBusinessUse']);

        if (!('Liferay' in window)) {
          window['Liferay'] = {};
        }
        if (!('ThemeDisplay' in window['Liferay'])) {
          window['Liferay']['ThemeDisplay'] = {};
        }
        window['Liferay']['ThemeDisplay']['isSignedIn'] = function () { return true; }
        let data = Object.assign({}, window.localStorage);

        avatarIconSwitch();
      }
    }).catch(function (e) {
    });
  }
}());

//----------------------------------------------------------
function logoutKeyCloak() {
  var url = location.href;
  var curentLang = url.split('/')[3];
  var logoutLink = 'https://web.vodafone.com.eg/auth/realms/vf-realm/protocol/openid-connect/logout?redirect_uri=https%3A%2F%2Fweb.vodafone.com.eg%2F'+curentLang+'%2Fhome';
  location.href = logoutLink;
  localStorage.setItem('isLogedIn', 'false');
  localStorage.clear();
}
//new Routing functions for other links in home page
var userRoles = localStorage.getItem('userRoles');

var userRolesObj = {
  rolePostpaid: 'ROLE_POSTPAID',
  roleRed: 'ROLE_RED',
  roleFlex: 'ROLE_FLEX',
  roleFlexCL: 'ROLE_FLEX_CL',
  roleConverged: 'ROLE_CONVERGED',
  roleseparator: 'ROLE_SEPARATOR',
  roleFlexfamily:'FLEX_FAMILY',
  rolePrepaid:'ROLE_PREPAID',
  roleredfamily:'ROLE_RED_FAMILY_OWNER',
  roleSPOC:'ROLE_SPOC'
};

function routeToRatePlanPage(roles){
  if (roles.includes(userRolesObj.roleSPOC)) {
    return  location.replace('https://web.vodafone.com.eg/business/landing');
  }
  else if (roles.includes(userRolesObj.roleRed)) {
    if (roles.includes(userRolesObj.roleConverged || userRolesObj.roleredfamily )) {
      return  location.replace('https://web.vodafone.com.eg/spa/redHome');
    } else {
      if (window.ngMode == 'systemjs'){
        AngularAppsLoader.loadingSemaphore++;
      }
      return  location.replace('redmanagement');
    }
  }
  else if (roles.includes(userRolesObj.roleFlex ||  userRolesObj.roleFlexCL || userRolesObj.roleFlexfamily)) {
    return  location.replace('https://web.vodafone.com.eg/spa/flexHome');
  }
  else {
    return  location.replace('https://web.vodafone.com.eg/spa/myHome');
  }
}

//---------------------------------------------------------------------
var loginIcon = document.getElementById('loginIcon'),
  innerloginBtn = document.getElementById('InnerloginBtn');

if (loginIcon) {
  loginIcon.addEventListener('click', keycloakInitializer);
} else if (innerloginBtn) {
  innerloginBtn.addEventListener('click', keycloakInitializer);
}

function avatarIconSwitch(){
  !isLogedIn ? $(SignedItem).hide() : $(notSignedItem).hide();

  function addItem(itemId){
    parentUl.appendChild(itemId);
  }
  function removeItem(itemId){
    parentUl.removeChild(itemId);
  }
  if (!isExpiredToken && isLogedIn) {
    if (typeof(SignedItem) != 'undefined' && SignedItem != null) {
      removeItem(notSignedItem);
    } else {
      addItem(SignedItem);
      removeItem(notSignedItem);
    }
  } else {
    if (typeof(notSignedItem) != 'undefined' && notSignedItem != null) {
      removeItem (SignedItem);
    } else {
      addItem(notSignedItem);
      removeItem (SignedItem);
    }
  }
}
