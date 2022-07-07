let myTaggingBtn = $('.js-tagging-btn');

myTaggingBtn.on('click', function () {
  let trackingName = $(this).attr('data-tracking');
  let trackingPath = $(this).attr('data-href');
  clickTagging(trackingName); 
  
  setTimeout(function(){
    window.location.href = trackingPath;
  },500);
});

function clickTagging(trackingId) {
  if(trackingId) {
    const data = getTrackingObject({ trackingId: trackingId, trackingObject: '' });
    trackEvent(data);
  }
}

function getTrackingObject({ trackingId, trackingObject }) {

  let data = {};
  if (trackingId) {
    const parts = trackingId.split('_');
    data =  trackingConfig[parts[0]][parts[1]][parts[2]];
  }
  if (trackingObject) {
     data =  Object.assign(data, trackingObject);
  }
  return data;
}
const trackingConfig = {  
  home: {
    watchitPage: {
      bundle15: {
        button_name: 'WatchIT:Bundle:15',
        button_click: 'click',
      },
      bundle50: {
        button_name: 'WatchIT:Bundle:50',
        button_click: 'click',
      }
    },
    ramadan22: {
      // Main Cards
      miCard: {
        button_name: 'Ramadan22:MI Card',
        button_click: 'click'
      },
      redCard: {
        button_name: 'Ramadan22:RED Card',
        button_click: 'click'
      },
      flexCard: {
        button_name: 'Ramadan22:Flex Card',
        button_click: 'click'
      },
      massCard: {
        button_name: 'Ramadan22:Mass Card',
        button_click: 'click'
      },
      contentCard: {
        button_name: 'Ramadan22:Content Card',
        button_click: 'click'
      },
      spocCard: {
        button_name: 'Ramadan22:SPOC Card',
        button_click: 'click'
      },

      // Redirect Actions
      miMobile: {
        button_name: 'Ramadan22:MI:Redirect to App',
        button_click: 'click'
      },
      miDesktop: {
        button_name: 'Ramadan22:MI:Redirect to MI MGMT',
        button_click: 'click'
      },
      contentMobile: {
        button_name: 'Ramadan22:Content:Redirect to App',
        button_click: 'click'
      },
      contentDesktop: {
        button_name: 'Ramadan22:Content:Redirect to Web Page',
        button_click: 'click'
      },
      massMobile: {
        button_name: 'Ramadan22:Mass:Redirect to App',
        button_click: 'click'
      },
      massDesktop: {
        button_name: 'Ramadan22:Mass:Redirection to Recharge Page',
        button_click: 'click'
      },
      redRedirection: {
        button_name: 'Ramadan22:Red:Redirect to eShop Red',
        button_click: 'click'
      },
      flexRedirection: {
        button_name: 'Ramadan22:Flex:Redirect to Flex Page',
        button_click: 'click'
      },
      dslRedirection: {
        button_name: 'Ramadan22:Flex:Redirect to eShop DSL',
        button_click: 'click'
      },
      googlePlayRedirection: {
        button_name: 'Ramadan22:SPOC:Redirect to Google Play',
        button_click: 'click'
      },
      appleStoreRedirection: {
        button_name: 'Ramadan22:SPOC:Redirect to Apple Store',
        button_click: 'click'
      }
    },
    summerPromo22: {
      // Main Cards
      cardRecharge: {
        button_name: 'SummerPromos2022:Recharge',
        button_click: 'click'
      },
      cardNetwork: {
        button_name: 'SummerPromos2022:Network Promo',
        button_click: 'click'
      },

      // Redirect Actions
      rechargeMobile: {
        button_name: 'SummerPromos2022:Recharge:Redirection to App',
        button_click: 'click'
      },
      rechargeDesktop: {
        button_name: 'SummerPromos2022:Recharge:Redirection to Web Page',
        button_click: 'click'
      },
      networkMobile: {
        button_name: 'SummerPromos2022:NetworkPromo:Redirect to App',
        button_click: 'click'
      },
      networkDesktop: {
        button_name: 'SummerPromos2022:NetworkPromo:Redirect to Web Page',
        button_click: 'click'
      },
      plusMobile: {
        button_name: 'SummerPromos2022:PlusPromo:Redirect to App',
        button_click: 'click'
      },
      plusDesktop: {
        button_name: 'SummerPromos2022:PlusPromo:Redirect to Web Page',
        button_click: 'click'
      }
    }
  }
}
const fixedParamtersForAllTaggig={
  page_server:'web.vodafone.com.eg',
  page_channel: 'Consumer',
  page_market: 'EG',
}

function trackEvent(trackingData) {
  const currentLang = localStorage.getItem('language').substr(0,2).toUpperCase();
  let visitor_customer_id;
  if (!localStorage.getItem('MSISDNX')) {
    visitor_customer_id = 'NoID';
    trackingData.visitor_login_status = 'Logged Out';
    trackingData.rate_plan = 'NoRatePlan';
  }
  else {
    visitor_customer_id = localStorage.getItem('MSISDNX');
    trackingData.visitor_login_status = 'Logged In';
    if (localStorage.getItem('MSISDNX')) {
      fixedParamtersForAllTaggig['rate_plan'] =localStorage.getItem('contractType') === 'prepaid'?
      localStorage.getItem('serviceClassName') : localStorage.getItem('rateplanName');
      fixedParamtersForAllTaggig['visitor_new_or_repeat'] = getCookie('visit_'+localStorage.getItem('MSISDN'));
      fixedParamtersForAllTaggig.page_url = window.location.href.split('?')[0];
    }
  }
  var trackObj = Object.assign({visitor_customer_id: visitor_customer_id, page_language: currentLang},trackingData, fixedParamtersForAllTaggig);
  track('link', JSON.parse(JSON.stringify(trackObj)));

}

function track(tealiumEvent, data) {
  if(window.utag) {
    (window).utag.track(tealiumEvent, data);
  }
}

function getCookie(cname) {
  const cookies = Object.fromEntries(
    document.cookie.split(/; /).map(c => {
      const [key, v] = c.split('=', 2);
      return [key, decodeURIComponent(v)];
    })
  );
  return cookies[cname] || '';
}