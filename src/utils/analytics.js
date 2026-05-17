/* ═══════════════════════════════════════════════
   Analytics — GA, FB Pixel, UTM, WhatsApp
   Preserved from original index.php
   ═══════════════════════════════════════════════ */

export function initUTMTracking() {
  const params = new URLSearchParams(window.location.search)

  if (params.get('ref')) {
    localStorage.setItem('referral', params.get('ref'))
  }
  if (params.get('utm_source')) {
    localStorage.setItem('utm_source', params.get('utm_source'))
  }
  if (params.get('utm_medium')) {
    localStorage.setItem('utm_medium', params.get('utm_medium'))
  }
  if (params.get('utm_campaign')) {
    localStorage.setItem('utm_campaign', params.get('utm_campaign'))
  }
  if (params.get('utm_content')) {
    localStorage.setItem('utm_content', params.get('utm_content'))
  }
}

export async function getUserLocation() {
  try {
    const response = await fetch('https://ipinfo.io/json?token=ba8dc67f16ca31')
    const data = await response.json()
    if (data) {
      localStorage.setItem('user_ip', data.ip || 'Unknown')
      localStorage.setItem('coordinates', data.loc || 'Unknown')
      localStorage.setItem('city', data.city || 'Unknown')
      localStorage.setItem('region', data.region || 'Unknown')
      localStorage.setItem('country', data.country || 'Unknown')
    }
  } catch (error) {
    console.error('Error fetching user location:', error)
  }
}

export function orderWa() {
  const ref = localStorage.getItem('referral') || ''
  let wa = `https://mauorder.online/whatsapp-cs-steinppf?ref=${ref}`

  const utm_source = localStorage.getItem('utm_source') || 'Organic'
  const utm_medium = localStorage.getItem('utm_medium') || 'Organic'
  const utm_campaign = localStorage.getItem('utm_campaign') || 'Organic'
  const utm_content = localStorage.getItem('utm_content') || 'Organic'

  wa += `&utm_source=${utm_source}`
  wa += `&utm_medium=${utm_medium}`
  wa += `&utm_campaign=${utm_campaign}`
  wa += `&utm_content=${utm_content}`

  const userIP = localStorage.getItem('user_ip') || 'Unknown'
  const coordinates = localStorage.getItem('coordinates') || 'Unknown'
  const city = localStorage.getItem('city') || 'Unknown'
  const region = localStorage.getItem('region') || 'Unknown'
  const country = localStorage.getItem('country') || 'Unknown'

  wa += `&user_ip=${userIP}`
  wa += `&coordinates=${coordinates}`
  wa += `&city=${city}`
  wa += `&region=${region}`
  wa += `&country=${country}`

  // GA conversion tracking
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: 'AW-11421283815',
    })
  }

  window.location.href = wa
}

export async function fetchWarrantyData(userCode) {
  try {
    const res = await fetch(
      `https://markautodetailing.com/mos/wp-json/mark-order-system/v1/GetUserMaintenance?user_code=${userCode}`,
      {
        method: 'GET',
        headers: {
          Authorization: 'Basic bW9zOm9yZGVyX3N5c3RlbV9hY2Nlc3M',
          'Content-Type': 'application/json',
        },
      }
    )
    const data = await res.json()

    if (data.code === 200) {
      const packages = data.b.packages.map((e) => e.PackageName)
      return {
        success: true,
        invoice_no: data.payments.InvoiceNo,
        name_customer: data.payments.CustName,
        mobil: data.payments.CarType,
        plat: data.payments.CarNo,
        phone_number: data.payments.CustPhone,
        packages,
      }
    } else {
      return { success: false, message: 'Kode Warranty Tidak Terdaftar!' }
    }
  } catch (e) {
    console.error(e)
    return { success: false, message: 'Terjadi kesalahan. Coba lagi.' }
  }
}
