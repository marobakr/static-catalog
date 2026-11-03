let myTaggingBtn = $('.js-tagging-btn');
let appName = 'website';
let categoryType = 'action';
let monthsNames = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

myTaggingBtn.on('click', function () {
  let trackingName = $(this).attr('data-tracking');
  let trackingPath = $(this).attr('data-href');
  clickTagging(trackingName);

  setTimeout(function () {
    window.location.href = trackingPath;
  }, 500);
});

function clickTagging(trackingId) {
  if (trackingConfig && trackingId) {
    const data = getTrackingObject({
      trackingId: trackingId,
      trackingObject: '',
    });
    trackEvent(data);
  }
}

function getTrackingObject({ trackingId, trackingObject }) {
  let data = {};

  if (trackingConfig) {
    if (trackingId) {
      const parts = trackingId.split('_');
      data = trackingConfig[parts[0]][parts[1]][parts[2]];
    }
    if (trackingObject) {
      data = Object.assign(data, trackingObject);
    }
    return data;
  }
}

const fixedParamtersForAllTaggig = {
  page_server: 'web.vodafone.com.eg',
  page_channel: 'Consumer',
  page_market: 'EG',
};

function trackEvent(trackingData) {
  const currentLang = localStorage
    .getItem('language')
    .substr(0, 2)
    .toUpperCase();
  const finalData = setSharedData();
  trackingData.app_name = appName;
  trackingData.event_category = categoryType;
  trackingData.day = finalData.day;
  trackingData.month = finalData.month;
  trackingData.year = finalData.year;
  let visitor_customer_id;
  if (!localStorage.getItem('MSISDNX')) {
    visitor_customer_id = 'NoID';
    trackingData.visitor_login_status = 'Logged Out';
    trackingData.rate_plan = 'NoRatePlan';
  } else {
    visitor_customer_id = localStorage.getItem('MSISDNX');
    trackingData.visitor_login_status = 'Logged In';
    if (localStorage.getItem('MSISDNX')) {
      fixedParamtersForAllTaggig['rate_plan'] =
        localStorage.getItem('contractType') === 'prepaid'
          ? localStorage.getItem('serviceClassName')
          : localStorage.getItem('rateplanName');
      fixedParamtersForAllTaggig['visitor_new_or_repeat'] = getCookie(
        'visit_' + localStorage.getItem('MSISDN')
      );
      fixedParamtersForAllTaggig.page_url = window.location.href.split('?')[0];
    }
  }
  var trackObj = Object.assign(
    { visitor_customer_id: visitor_customer_id, page_language: currentLang },
    trackingData,
    fixedParamtersForAllTaggig
  );
  track('link', JSON.parse(JSON.stringify(trackObj)));
}

function track(tealiumEvent, data) {
  if (window.utag) {
    window.utag.track(tealiumEvent, data);
  }
}

function getCookie(cname) {
  const cookies = Object.fromEntries(
    document.cookie.split(/; /).map((c) => {
      const [key, v] = c.split('=', 2);
      return [key, decodeURIComponent(v)];
    })
  );
  return cookies[cname] || '';
}

function setSharedData() {
  let data = {};
  const commonDate = getCommonData();
  let monthName = monthsNames[commonDate.month];
  data['year'] = commonDate.year;
  data['month'] = monthName + '_' + commonDate.year;
  data['day'] = commonDate.day;
  return data;
}

function getCommonData() {
  const dateObj = new Date();
  const day = formatDay(dateObj);
  const month = dateObj.getMonth();
  const year = dateObj.getFullYear();
  return { day: day, month: month, year: year };
}

function formatDay(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
