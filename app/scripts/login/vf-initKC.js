window.localStorage.setItem('language', location.pathname.split('/')[1] == 'en' ? 'en_US' : 'ar_SA');

if (window.localStorage.getItem('loggedUser')) {
	window.isSignedIn = true;
}

//--------------------------- Header ----------------------------------------
var isLogedIn = localStorage.getItem('isLogedIn');
var parentUl = document.getElementById('parentUl');
var SignedItem = document.getElementById('SignedItem');
var notSignedItem = document.getElementById('notSignedItem');

if (isLogedIn) {
	$(notSignedItem).remove();
} else {
	$(SignedItem).remove();
}
//---------------------------------------------------------------------

var keycloak = new Keycloak({
	url: 'https://web.vodafone.com.eg/auth',
	realm: 'vf-realm',
	clientId: 'website',
});
var deepLink;

function keycloakInitializer(deepLink) {
	var urlParams = new URLSearchParams(window.location.search);
	var lang = location.pathname.split('/')[1];
	lang = lang == 'en' || lang == 'ar' ? lang : '';

	if (!deepLink) {
		keycloak.redirectUri = lang ? 'https://web.vodafone.com.eg/' + lang + '/KClogin' : 'https://web.vodafone.com.eg/ar/KClogin';
	}

	keycloak.init({
		onLoad: 'login-required',
		checkLoginIframe: false,
		kcLocale: lang,
		responseMode: 'query'
	}).then(function (authenticated) {
		// console.log('test' + authenticated);
	}).catch(function () {
		//console.log('failed to initialize outer');
	});
}

tokenExp();
// checkTokenExpiration(localStorage.getItem('bearer'));

// To get token from keycloak
(function () {
	var lang = location.pathname.split('/')[1];
	lang = lang == 'en' || lang == 'ar' ? lang : '';

	if (window.location.href.indexOf('code') !== -1) {
		keycloak = new Keycloak({
			url: 'https://web.vodafone.com.eg/auth',
			realm: 'vf-realm',
			clientId: window.location.href.indexOf('seamless') !== -1 ? 'website-seamless' : 'website'
		});

		keycloak.init({
			onLoad: 'login-required',
			checkLoginIframe: false,
			kcLocale: lang,
			responseMode: 'query'
		}).then(function (authenticated) {
			//console.log('test' + authenticated);
			if (authenticated) {
				var loggedUser = keycloak.tokenParsed.userInfo;
				var logindate = keycloak.tokenParsed.iat;
				var lastLoginDate = new Date(logindate * 1000);
				var isVPN = false, isBusinessUse = false;
				loggedUser['roles'] = keycloak.tokenParsed.userInfo.authorities.join(',');
				window.localStorage.setItem('loggedUser', JSON.stringify(loggedUser));
				window.localStorage.setItem('MSISDNX', keycloak.tokenParsed.userInfo.encryptedMsisdn);
				window.localStorage.setItem('userRoles', keycloak.tokenParsed.userInfo.authorities.join(','))
				window.localStorage.setItem('bearer', keycloak.token);
				window.localStorage.setItem('authorities', keycloak.tokenParsed.userInfo.authorities.join(','));
				window.localStorage.setItem('contractSubType', keycloak.tokenParsed.userInfo.contractSubType);
				window.localStorage.setItem('customerType', keycloak.tokenParsed.userInfo.customerType);
				window.localStorage.setItem('customerID', keycloak.tokenParsed.userInfo.customerID);
				window.localStorage.setItem('userId', keycloak.tokenParsed.userInfo.msisdn);
				window.localStorage.setItem('MSISDN', keycloak.tokenParsed.userInfo.msisdn);
				///////////////////////////////////////////////////////////////
				window.localStorage.setItem('key', keycloak.tokenParsed.userInfo.key);
				window.localStorage.setItem('userPrivilige', '4');
				window.localStorage.setItem('BillStartDate', keycloak.tokenParsed.userInfo.billCycleDate);
				window.localStorage.setItem('billCycleDate', keycloak.tokenParsed.userInfo.billCycleDate);
				window.localStorage.setItem('customerName', keycloak.tokenParsed.userInfo.firstName);
				window.localStorage.setItem('email', keycloak.tokenParsed.email);
				window.localStorage.setItem('serviceClassCode', keycloak.tokenParsed.userInfo.serviceClassCode);
				window.localStorage.setItem('accountNumber', keycloak.tokenParsed.userInfo.accountNumber);
				window.localStorage.setItem('serviceClassName', keycloak.tokenParsed.userInfo.serviceClassName);
				window.localStorage.setItem('rateplanName', keycloak.tokenParsed.userInfo.tariffModelName);
				window.localStorage.setItem('contractType', keycloak.tokenParsed.userInfo.contractType);
				window.localStorage.setItem('isLogedIn', 'true');

				isVPN = isVPN || (['Employee VPN', 'Employee VPN with Desk phone', 'VPN Partners', 'V2V'].indexOf(loggedUser.tariffModelName) >= 0);
				isBusinessUse = isBusinessUse || (['Business Use VPN'].indexOf(loggedUser.tariffModelName) >= 0);
				loggedUser['isVPN'] = isVPN;
				loggedUser['isBusinessUse'] = isBusinessUse;
				window.localStorage.setItem('isVPN', loggedUser['isVPN']);
				window.localStorage.setItem('isBusinessUse', loggedUser['isBusinessUse']);

				if (!('Liferay' in window)) {
					window['Liferay'] = {};
				}
				if (!('ThemeDisplay' in window['Liferay'])) {
					window['Liferay']['ThemeDisplay'] = {};
				}
				window['Liferay']['ThemeDisplay']['isSignedIn'] = function () { return true; }
				let data = Object.assign({}, window.localStorage);
				//setTimeout(() => {
				// window.document.cookie = "vf-eg-NG-http=" + btoa(encodeURIComponent(data)) + ";domain=" + window.location.host + ";path=/";
				//window.document.cookie = "vf-eg-NG-https=" + btoa(encodeURIComponent(data)) + ";domain=" + window.location.host + ";path=/";
				// this.authenticateWithServer(keycloak.tokenParsed.userInfo.authorities);
				// }, 300);
				avatarIconSwitch();
			}
			
		}).catch(function (e) {
			//console.log('error', e);
		});
	}
}());

//----------------------------------------------------------
function logoutKeyCloak() {
	var url = window.location.href;
	var curentLang = url.split('/')[3];
	var logoutLink = 'https://web.vodafone.com.eg/auth/realms/vf-realm/protocol/openid-connect/logout?redirect_uri=https%3A%2F%2Fweb.vodafone.com.eg%2F' + curentLang + '%2Fhome';
	window.location.href = logoutLink;
	// keycloak.logout(logoutLink);
	window.localStorage.setItem('isLogedIn', 'false');
	localStorage.clear();
}
// New Routing no liferay auth 
var userRoles = window.localStorage.getItem('userRoles');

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
	roleSPOC: 'ROLE_SPOC'
};

function routeToRatePlanPage(roles) {
	// var userRoles = window.localStorage.setItem('userRoles', keycloak.tokenParsed.userInfo.authorities.join(','))

	if (roles.includes(userRolesObj.roleSPOC)) {
		return window.location.replace('https://web.vodafone.com.eg/business/landing');
	}
	else if (roles.includes(userRolesObj.roleRed)) {
		if (roles.includes(userRolesObj.roleConverged || userRolesObj.roleredfamily)) {
			return window.location.replace('https://web.vodafone.com.eg/spa/redHome');
		} else {
			if (window.ngMode == 'systemjs') {
				AngularAppsLoader.loadingSemaphore++;
			}
			return window.location.replace('redmanagement');
		}
	}
	else if (roles.includes(userRolesObj.roleFlex || userRolesObj.roleFlexCL || userRolesObj.roleFlexfamily)) {
		return window.location.replace('https://web.vodafone.com.eg/spa/flexHome');
	}
	else {
		return window.location.replace('https://web.vodafone.com.eg/spa/myHome');
	}
}

//----------------------------------------------------------

if (document.getElementById('loginIcon') || document.getElementById('InnerloginBtn')) {
	document.getElementById('loginIcon').addEventListener('click', function () { keycloakInitializer(); })
	document.getElementById('InnerloginBtn').addEventListener('click', function () { keycloakInitializer(); })
};

// if (document.getElementById("InnerloginBtn") ) {
//     document.getElementById("InnerloginBtn").addEventListener("click", function () {
//         keycloakInitializer();
//     });
// }

function avatarIconSwitch() {
	if (!isLogedIn) {
		$(SignedItem).hide();
	} else {
		$(notSignedItem).hide();
	}

	function addItem(itemId) {
		parentUl.appendChild(itemId);
	}

	function removeItem(itemId) {
		parentUl.removeChild(itemId);
	}

	if (isLogedIn) {
		// console.log('isLogedI---fromHeader',isLogedIn);
		if (typeof (SignedItem) != 'undefined' && SignedItem != null) {
			removeItem(notSignedItem);
		} else {
			addItem(SignedItem);
			removeItem(notSignedItem);
		}
	} else {
		if (typeof (notSignedItem) != 'undefined' && notSignedItem != null) {
			removeItem(SignedItem);
		} else {
			addItem(notSignedItem);
			removeItem(SignedItem);
		}
	}
}

// function checkTokenExpiration(token) {
// 	if (token) {
// 		let expTime;
// 		let currentTime;
		
// 		// JWT Decoding
// 		let base64Url = token.split('.')[1];
// 		let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
// 		let jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
// 			return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
// 		}).join(''));
		
// 		expTime = new Date(JSON.parse(jsonPayload).exp * 1000).getTime();
// 		currentTime = new Date().getTime();
		
// 		if (expTime <= currentTime) {
// 			clearLocalStorage();
// 		} else {
// 			setTimeout(() => {
// 				clearLocalStorage();
// 			}, (currentTime - expTime));
// 		}
// 	} else if (!token && localStorage.getItem('isLogedIn')) {
// 		clearLocalStorage();
// 	}
// };

// function clearLocalStorage() {
// 	localStorage.clear();
// 	location.reload();
// }

function tokenExp() {
	// Current time in milliseconds
	let currentTime = new Date().getTime();
	
	// Expiry time in milliseconds
	let expTime = (parseInt(window.localStorage.getItem('tokenExpDate') ) * 1000);
	
	// In case the token has already expired
	if(currentTime > expTime) {
		logoutKeyCloak();              
		location.reload();
	}
}