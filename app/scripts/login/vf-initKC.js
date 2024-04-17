localStorage.setItem(
  'language',
  location.pathname.split('/')[1] == 'en' ? 'en_US' : 'ar_SA'
);

if (localStorage.getItem('loggedUser')) {
  window.isSignedIn = true;
}

//--------------------------- Header ----------------------------------------
var isLogedIn = JSON.parse(localStorage.getItem('isLogedIn'));
var currentLang = localStorage.getItem('language');
var parentUl = document.getElementById('parentUl');
var SignedItem = document.getElementById('SignedItem');
var notSignedItem = document.getElementById('notSignedItem');
var isExpiredToken =
  new Date(localStorage.getItem('tokenExpiryDate') * 1000) <= new Date();

var keycloak = new Keycloak({
  url: 'https://web.vodafone.com.eg/auth',
  realm: 'vf-realm',
  clientId: 'website',
});
var portalPage =
  window.location.href.toLowerCase().indexOf('isportal=true') !== -1;

var portalURL =
  window.location.href.toLowerCase().indexOf('type=portal') !== -1;

if (isLogedIn && !portalPage) {
  keycloakInitializerLogin();
}

if (!isExpiredToken && isLogedIn) {
  // Logged In Case
  $(notSignedItem).remove();
} else {
  // Guest Case
  if (!portalURL) {
    $(SignedItem).remove();
    localStorage.clear();
    localStorage.setItem('isLogedIn', 'false');
    localStorage.setItem('language', currentLang);
  }
}
//--------------------------- Header ----------------------------------------

function keycloakInitializer() {
  var lang = location.pathname.split('/')[1];
  lang = lang == 'en' || lang == 'ar' ? lang : '';
  localStorage.setItem('pageName', 'home');
  keycloak.redirectUri = 'https://web.vodafone.com.eg/spa/myHome';

  keycloak
    .init({
      onLoad: 'login-required',
      checkLoginIframe: false,
      kcLocale: lang,
      responseMode: 'query',
    })
    .then(function (authenticated) {})
    .catch(function () {});
}

// to get token from keycloak
function keycloakInitializerLogin() {
  var lang = location.pathname.split('/')[1];
  lang = lang == 'en' || lang == 'ar' ? lang : '';
  keycloak
    .init({
      onLoad: 'login-required',
      checkLoginIframe: false,
      kcLocale: lang,
      responseMode: 'query',
    })
    .then(function (authenticated) {
      if (authenticated) {
        var loggedUser = keycloak.tokenParsed.userInfo;
        loggedUser['roles'] =
          keycloak.tokenParsed.userInfo.authorities.join(',');
        localStorage.setItem(
          'MSISDNX',
          keycloak.tokenParsed.userInfo.encryptedMsisdn
        );
        localStorage.setItem(
          'userRoles',
          keycloak.tokenParsed.userInfo.authorities.join(',')
        );
        localStorage.setItem(
          'customerType',
          keycloak.tokenParsed.userInfo.customerType
        );
        localStorage.setItem(
          'serviceClassName',
          keycloak.tokenParsed.userInfo.serviceClassName
        );
        localStorage.setItem(
          'rateplanName',
          keycloak.tokenParsed.userInfo.tariffModelName
        );
        localStorage.setItem(
          'contractType',
          keycloak.tokenParsed.userInfo.contractType
        );
        localStorage.setItem('isLogedIn', 'true');
        if (!('Liferay' in window)) {
          window['Liferay'] = {};
        }
        if (!('ThemeDisplay' in window['Liferay'])) {
          window['Liferay']['ThemeDisplay'] = {};
        }
        window['Liferay']['ThemeDisplay']['isSignedIn'] = function () {
          return true;
        };
        var data = Object.assign({}, window.localStorage);

        avatarIconSwitch();
      }
    })
    .catch(function (e) {});
}

//----------------------------------------------------------
function getClientId() {
  var pairs = document.cookie.split(';');
  var cookies = {};
  for (var i = 0; i < pairs.length; i++) {
    var pair = pairs[i].split('=');
    cookies[(pair[0] + '').trim()] = unescape(pair.slice(1).join('='));
  }
  return cookies['seamless'];
}
//----------------------------------------------------------

function deleteAllCookies() {
  var cookies = document.cookie.split(';');
  for (var i = 0; i < cookies.length; i++) {
    var cookie = cookies[i];
    var eqPos = cookie.indexOf('=');
    var name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
    if (!name.includes('visit_') && !name.includes('firstLogin')) {
      document.cookie =
        name +
        '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=.vodafone.com.eg; path=/;';
    }
  }
}

function logoutKeyCloak() {
  var lang = location.pathname.split('/')[1];
  lang = lang == 'en' || lang == 'ar' ? lang : 'ar';
  var clientID = getClientId();
  clientID = !clientID || clientID == 'false' ? 'website' : 'website-seamless';
  var logoutLink =
    window.location.origin +
    '/auth/realms/vf-realm/protocol/openid-connect/logout?post_logout_redirect_uri=https%3A%2F%2Fweb.vodafone.com.eg%2F' +
    lang +
    '%2Fhome&client_id=' +
    clientID +
    '&id_token_hint=' +
    keycloak.idToken;
  deleteAllCookies();
  localStorage.clear();
  localStorage.setItem('language', lang);
  window.location.href = logoutLink;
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
  roleFlexfamily: 'FLEX_FAMILY',
  rolePrepaid: 'ROLE_PREPAID',
  roleredfamily: 'ROLE_RED_FAMILY_OWNER',
  roleSPOC: 'ROLE_SPOC',
};

function routeToRatePlanPage(roles) {
  if (roles.includes(userRolesObj.roleSPOC)) {
    return location.replace('https://web.vodafone.com.eg/business/landing');
  } else if (roles.includes(userRolesObj.roleRed)) {
    if (
      roles.includes(userRolesObj.roleConverged || userRolesObj.roleredfamily)
    ) {
      return location.replace('https://web.vodafone.com.eg/spa/redHome');
    } else {
      if (window.ngMode == 'systemjs') {
        AngularAppsLoader.loadingSemaphore++;
      }
      return location.replace('redmanagement');
    }
  } else if (
    roles.includes(
      userRolesObj.roleFlex ||
        userRolesObj.roleFlexCL ||
        userRolesObj.roleFlexfamily
    )
  ) {
    return location.replace('https://web.vodafone.com.eg/spa/flexHome');
  } else {
    return location.replace('https://web.vodafone.com.eg/spa/myHome');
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

function avatarIconSwitch() {
  !isLogedIn ? $(SignedItem).hide() : $(notSignedItem).hide();

  function addItem(itemId) {
    parentUl.appendChild(itemId);
  }
  function removeItem(itemId) {
    parentUl.removeChild(itemId);
  }
  if (!isExpiredToken && isLogedIn) {
    if (typeof SignedItem != 'undefined' && SignedItem != null) {
      removeItem(notSignedItem);
    } else {
      addItem(SignedItem);
      removeItem(notSignedItem);
    }
  } else {
    if (typeof notSignedItem != 'undefined' && notSignedItem != null) {
      removeItem(SignedItem);
    } else {
      addItem(notSignedItem);
      removeItem(SignedItem);
    }
  }
}
